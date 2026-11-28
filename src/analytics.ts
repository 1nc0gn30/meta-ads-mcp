import type { MetaActionValue, MetaInsightRow } from "./types.js";

const PURCHASE_ACTION_TYPES = new Set([
  "purchase",
  "omni_purchase",
  "offsite_conversion.fb_pixel_purchase",
]);

const LEAD_ACTION_TYPES = new Set([
  "lead",
  "onsite_conversion.lead_grouped",
  "offsite_conversion.fb_pixel_lead",
]);

export function sumMatchingActions(actions: MetaActionValue[] | undefined, allowedTypes: Set<string>): number {
  if (!Array.isArray(actions)) return 0;
  // Prefer omni_purchase / purchase without double counting if both appear
  const exact = actions.find((a) => a.action_type === "purchase" || a.action_type === "omni_purchase");
  if (exact && allowedTypes === PURCHASE_ACTION_TYPES) {
    return Number(exact.value) || 0;
  }
  for (const a of actions) {
    if (allowedTypes.has(a.action_type)) {
      return Number(a.value) || 0;
    }
  }
  return 0;
}

export interface InsightsSummary {
  rows: number;
  total_spend: number;
  total_impressions: number;
  total_clicks: number;
  total_purchases: number;
  total_purchase_value: number;
  total_leads: number;
  blended_ctr_pct: number;
  blended_cpc: number;
  blended_cpm: number;
  blended_roas: number;
  blended_cpa: number | null;
  blended_cpl: number | null;
}

export function summarizeInsights(rows: MetaInsightRow[]): InsightsSummary {
  let spend = 0;
  let impressions = 0;
  let clicks = 0;
  let purchases = 0;
  let purchaseValue = 0;
  let leads = 0;

  for (const row of rows) {
    spend += Number(row.spend) || 0;
    impressions += Number(row.impressions) || 0;
    clicks += Number(row.clicks) || 0;
    purchases += sumMatchingActions(row.actions, PURCHASE_ACTION_TYPES);
    purchaseValue += sumMatchingActions(row.action_values, PURCHASE_ACTION_TYPES);
    leads += sumMatchingActions(row.actions, LEAD_ACTION_TYPES);
  }

  const round2 = (n: number): number => Math.round(n * 100) / 100;

  return {
    rows: rows.length,
    total_spend: round2(spend),
    total_impressions: Math.round(impressions),
    total_clicks: Math.round(clicks),
    total_purchases: Math.round(purchases),
    total_purchase_value: round2(purchaseValue),
    total_leads: Math.round(leads),
    blended_ctr_pct: impressions > 0 ? round2((clicks / impressions) * 100) : 0,
    blended_cpc: clicks > 0 ? round2(spend / clicks) : 0,
    blended_cpm: impressions > 0 ? round2((spend / impressions) * 1000) : 0,
    blended_roas: spend > 0 ? round2(purchaseValue / spend) : 0,
    blended_cpa: purchases > 0 ? round2(spend / purchases) : null,
    blended_cpl: leads > 0 ? round2(spend / leads) : null,
  };
}

export interface AuditFinding {
  severity: "critical" | "warning" | "info";
  category: "creative_fatigue" | "spend_bleed" | "low_ctr" | "delivery_bottleneck" | "winner_scale";
  entity_id: string;
  entity_name: string;
  metric: string;
  recommendation: string;
}

export function buildAuditFindings(
  rows: MetaInsightRow[],
  options: {
    fatigueFrequencyThreshold?: number;
    lowCtrThresholdPct?: number;
    zeroConversionSpendThreshold?: number;
    minScaleRoas?: number;
  } = {},
): AuditFinding[] {
  const fatigueFreq = options.fatigueFrequencyThreshold ?? 3.5;
  const lowCtr = options.lowCtrThresholdPct ?? 0.8;
  const bleedSpend = options.zeroConversionSpendThreshold ?? 150;
  const minScaleRoas = options.minScaleRoas ?? 3.0;

  const findings: AuditFinding[] = [];

  for (const row of rows) {
    const id = row.ad_id || row.adset_id || row.campaign_id || row.account_id || "unknown";
    const name = row.ad_name || row.adset_name || row.campaign_name || row.account_name || id;
    const spend = Number(row.spend) || 0;
    const freq = Number(row.frequency) || 0;
    const ctr = Number(row.ctr) || 0;
    const purchases = sumMatchingActions(row.actions, PURCHASE_ACTION_TYPES);
    const leads = sumMatchingActions(row.actions, LEAD_ACTION_TYPES);
    const purchaseValue = sumMatchingActions(row.action_values, PURCHASE_ACTION_TYPES);
    const roas = spend > 0 ? purchaseValue / spend : 0;

    if (freq >= fatigueFreq && spend > 0) {
      findings.push({
        severity: freq >= fatigueFreq + 1 ? "critical" : "warning",
        category: "creative_fatigue",
        entity_id: id,
        entity_name: name,
        metric: `frequency=${freq.toFixed(2)} (threshold=${fatigueFreq})`,
        recommendation:
          "Rotate fresh creative angles or expand audience breadth to prevent rising CPMs and declining CTR.",
      });
    }

    if (spend >= bleedSpend && purchases === 0 && leads === 0) {
      findings.push({
        severity: "critical",
        category: "spend_bleed",
        entity_id: id,
        entity_name: name,
        metric: `spend=$${spend.toFixed(2)}, purchases=0, leads=0`,
        recommendation:
          "Pause or re-allocate budget unless this is strictly an upper-funnel brand awareness test with clear view-through lift.",
      });
    }

    if (ctr > 0 && ctr < lowCtr && spend >= 50) {
      findings.push({
        severity: "warning",
        category: "low_ctr",
        entity_id: id,
        entity_name: name,
        metric: `ctr=${ctr.toFixed(2)}% (threshold=${lowCtr}%)`,
        recommendation:
          "Test stronger first-3-second hooks, sharper headline contrast, and native vertical (4:5 / 9:16) formats.",
      });
    }

    if (roas >= minScaleRoas && spend >= 200 && freq < fatigueFreq) {
      findings.push({
        severity: "info",
        category: "winner_scale",
        entity_id: id,
        entity_name: name,
        metric: `roas=${roas.toFixed(2)}x, spend=$${spend.toFixed(2)}, frequency=${freq.toFixed(2)}`,
        recommendation:
          "Strong scaling candidate. Increase daily budget by 15–20% every 48–72 hours while monitoring marginal CPA.",
      });
    }
  }

  return findings;
}
