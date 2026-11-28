// meta-ads-mcp Web Workbench — 100% Client-Side Demo + Live Meta Marketing API v22.0 Engine

const API_VERSION = "v22.0";
const GRAPH_BASE = `https://graph.facebook.com/${API_VERSION}`;
const SOLANA_TIP_ADDRESS = "GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK";

const DEMO = {
  user: {
    id: "102299001122334",
    name: "Demo Media Buyer",
    permissions: [
      { permission: "ads_read", status: "granted" },
      { permission: "ads_management", status: "granted" },
      { permission: "business_management", status: "granted" },
      { permission: "pages_read_engagement", status: "granted" },
    ],
  },
  accounts: [
    {
      id: "act_100200300400",
      account_id: "100200300400",
      name: "NullAI Commerce — US Scale",
      account_status: 1,
      account_status_label: "ACTIVE",
      currency: "USD",
      timezone_name: "America/New_York",
      amount_spent: "4821590",
      spend_cap: "15000000",
      balance: "142310",
    },
    {
      id: "act_500600700800",
      account_id: "500600700800",
      name: "NullAI Retargeting — Global",
      account_status: 1,
      account_status_label: "ACTIVE",
      currency: "USD",
      timezone_name: "America/Los_Angeles",
      amount_spent: "1290400",
      spend_cap: "5000000",
      balance: "41200",
    },
  ],
  pages: [
    { id: "112233445566", name: "NullAI Tech", category: "Software", fan_count: 18420, instagram_business_account: { id: "17841400112233445" } },
  ],
  campaigns: [
    { id: "120210000000001", name: "US | Prospecting | Advantage+ Shopping", objective: "OUTCOME_SALES", status: "ACTIVE", effective_status: "ACTIVE", daily_budget: "50000", bid_strategy: "LOWEST_COST_WITHOUT_CAP" },
    { id: "120210000000002", name: "US | Retargeting | 30d Site Visitors", objective: "OUTCOME_SALES", status: "ACTIVE", effective_status: "ACTIVE", daily_budget: "18000", bid_strategy: "LOWEST_COST_WITHOUT_CAP" },
    { id: "120210000000003", name: "US | Top-of-Funnel | Video Awareness Test", objective: "OUTCOME_AWARENESS", status: "ACTIVE", effective_status: "ACTIVE", daily_budget: "15000", bid_strategy: "LOWEST_COST_WITHOUT_CAP" },
    { id: "120210000000004", name: "US | Lead Gen | B2B SaaS Demo", objective: "OUTCOME_LEADS", status: "PAUSED", effective_status: "PAUSED", daily_budget: "20000", bid_strategy: "COST_CAP" },
  ],
  adsets: [
    { id: "120220000000001", campaign_id: "120210000000001", name: "Broad | US 25-54 | All Placements", status: "ACTIVE", effective_status: "ACTIVE", optimization_goal: "OFFSITE_CONVERSIONS", daily_budget: "35000" },
    { id: "120220000000002", campaign_id: "120210000000002", name: "WCA 30d | Exclude Purchasers 180d", status: "ACTIVE", effective_status: "ACTIVE", optimization_goal: "OFFSITE_CONVERSIONS", daily_budget: "18000" },
    { id: "120220000000003", campaign_id: "120210000000003", name: "Interest Stack | AI & SaaS Founders", status: "ACTIVE", effective_status: "LEARNING_LIMITED", optimization_goal: "THRUPLAY", daily_budget: "15000" },
  ],
  ads: [
    { id: "120230000000001", adset_id: "120220000000001", campaign_id: "120210000000001", name: "UGC Hook A — 15s Problem/Solution", status: "ACTIVE", effective_status: "ACTIVE" },
    { id: "120230000000002", adset_id: "120220000000002", campaign_id: "120210000000002", name: "Dynamic Testimonial Carousel", status: "ACTIVE", effective_status: "ACTIVE" },
    { id: "120230000000003", adset_id: "120220000000003", campaign_id: "120210000000003", name: "Static Banner V1 — Generic", status: "ACTIVE", effective_status: "ACTIVE" },
  ],
  insights: [
    {
      campaign_id: "120210000000001",
      campaign_name: "US | Prospecting | Advantage+ Shopping",
      impressions: "612400",
      reach: "322300",
      frequency: "1.90",
      clicks: "14085",
      ctr: "2.30",
      cpc: "1.05",
      cpm: "24.15",
      spend: "14789.25",
      actions: [{ action_type: "purchase", value: "412" }],
      action_values: [{ action_type: "purchase", value: "51500.00" }],
      purchase_roas: [{ action_type: "omni_purchase", value: "3.48" }],
    },
    {
      campaign_id: "120210000000002",
      campaign_name: "US | Retargeting | 30d Site Visitors",
      impressions: "188500",
      reach: "39270",
      frequency: "4.80",
      clicks: "3204",
      ctr: "1.70",
      cpc: "1.62",
      cpm: "27.54",
      spend: "5190.48",
      actions: [{ action_type: "purchase", value: "154" }],
      action_values: [{ action_type: "purchase", value: "21560.00" }],
      purchase_roas: [{ action_type: "omni_purchase", value: "4.15" }],
    },
    {
      campaign_id: "120210000000003",
      campaign_name: "US | Top-of-Funnel | Video Awareness Test",
      impressions: "210000",
      reach: "145000",
      frequency: "1.45",
      clicks: "945",
      ctr: "0.45",
      cpc: "4.12",
      cpm: "18.54",
      spend: "3893.40",
      actions: [],
      action_values: [],
      purchase_roas: [],
    },
  ],
  audiences: [
    { id: "23850000000001", name: "Website Visitors — 30 Days", subtype: "WEBSITE", approximate_count_lower_bound: 42000, approximate_count_upper_bound: 49000 },
    { id: "23850000000002", name: "Purchasers — 180 Days", subtype: "WEBSITE", approximate_count_lower_bound: 4800, approximate_count_upper_bound: 5600 },
    { id: "23850000000003", name: "Lookalike (US, 1%) — High LTV", subtype: "LOOKALIKE", approximate_count_lower_bound: 2400000, approximate_count_upper_bound: 2900000 },
  ],
  pixels: [
    { id: "987654321098765", name: "NullAI Commerce Pixel", last_fired_time: "2026-11-28T10:30:12+0000", is_unavailable: false },
  ],
  images: [
    { hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90", name: "hero_ugc_thumb.jpg", width: 1080, height: 1080 },
    { hash: "09f8e7d6c5b4a39281706f5e4d3c2b1a", name: "retargeting_card_01.png", width: 1200, height: 628 },
  ],
};

// All 24 MCP Tools
const TOOLS = [
  { name: "meta_check_auth", kind: "read", desc: "Verify token validity, granted permissions, API version, and default account.", fields: [] },
  { name: "meta_list_ad_accounts", kind: "read", desc: "List accessible Meta Ad Accounts with currency, status, and spend cap.", fields: [{ key: "limit", label: "limit", type: "number", value: 25 }] },
  { name: "meta_get_ad_account", kind: "read", desc: "Fetch metadata, balance, and funding details for an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }] },
  { name: "meta_list_pages", kind: "read", desc: "List Facebook Pages and linked Instagram Business Accounts.", fields: [{ key: "limit", label: "limit", type: "number", value: 25 }] },
  { name: "meta_list_campaigns", kind: "read", desc: "List campaigns in an ad account with status filtering.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }, { key: "limit", label: "limit", type: "number", value: 50 }] },
  { name: "meta_get_campaign", kind: "read", desc: "Retrieve full configuration and budget for a single campaign.", fields: [{ key: "campaign_id", label: "campaign_id", type: "text", value: "120210000000001" }] },
  {
    name: "meta_create_campaign",
    kind: "write",
    desc: "Create an ODAX campaign. Defaults to PAUSED for safety; supports dry_run=true.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "name", label: "name", type: "text", value: "US | Q4 | Advantage+ Sales" },
      { key: "objective", label: "objective", type: "select", value: "OUTCOME_SALES", options: ["OUTCOME_SALES", "OUTCOME_LEADS", "OUTCOME_TRAFFIC", "OUTCOME_AWARENESS", "OUTCOME_ENGAGEMENT", "OUTCOME_APP_PROMOTION"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 5000 },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE"] },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_update_campaign",
    kind: "write",
    desc: "Update campaign status, name, daily budget, or bid strategy.",
    fields: [
      { key: "campaign_id", label: "campaign_id", type: "text", value: "120210000000003" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 15000 },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  { name: "meta_list_adsets", kind: "read", desc: "List ad sets for an ad account or a specific campaign.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }, { key: "campaign_id", label: "campaign_id (optional)", type: "text", value: "" }] },
  { name: "meta_get_adset", kind: "read", desc: "Get full details including targeting spec and schedule for an ad set.", fields: [{ key: "adset_id", label: "adset_id", type: "text", value: "120220000000001" }] },
  {
    name: "meta_create_adset",
    kind: "write",
    desc: "Create an ad set inside a campaign. Defaults to PAUSED with dry_run support.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "campaign_id", label: "campaign_id", type: "text", value: "120210000000001" },
      { key: "name", label: "name", type: "text", value: "Broad | US 25-54" },
      { key: "optimization_goal", label: "optimization_goal", type: "select", value: "OFFSITE_CONVERSIONS", options: ["OFFSITE_CONVERSIONS", "LINK_CLICKS", "LEAD_GENERATION", "THRUPLAY", "REACH"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 2500 },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_update_adset",
    kind: "write",
    desc: "Update ad set status, budget, bid amount, or end time.",
    fields: [
      { key: "adset_id", label: "adset_id", type: "text", value: "120220000000001" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 42000 },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_search_targeting",
    kind: "read",
    desc: "Search Meta's targeting taxonomy for interests, geos, job titles, or employers.",
    fields: [
      { key: "query", label: "query", type: "text", value: "Software as a service" },
      { key: "type", label: "type", type: "select", value: "adinterest", options: ["adinterest", "adgeolocation", "adworkposition", "adworkemployer"] },
    ],
  },
  {
    name: "meta_estimate_reach",
    kind: "read",
    desc: "Estimate potential audience size for a targeting spec before launching.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "countries", label: "countries (CSV)", type: "text", value: "US,CA" },
    ],
  },
  { name: "meta_list_ads", kind: "read", desc: "List ads across an account, campaign, or ad set.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }] },
  { name: "meta_get_ad", kind: "read", desc: "Get full details and linked creative for a specific ad ID.", fields: [{ key: "ad_id", label: "ad_id", type: "text", value: "120230000000001" }] },
  {
    name: "meta_create_ad_creative",
    kind: "write",
    desc: "Create a link/image ad creative using object_story_spec.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "name", label: "name", type: "text", value: "UGC Hook B" },
      { key: "page_id", label: "page_id", type: "text", value: "112233445566" },
      { key: "link", label: "link", type: "text", value: "https://nullai.tech" },
      { key: "message", label: "message", type: "text", value: "Automate Meta Ads with MCP." },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_create_ad",
    kind: "write",
    desc: "Create an ad inside an ad set referencing a creative ID.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "adset_id", label: "adset_id", type: "text", value: "120220000000001" },
      { key: "name", label: "name", type: "text", value: "UGC Hook B Ad" },
      { key: "creative_id", label: "creative_id", type: "text", value: "120240000000001" },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_update_ad",
    kind: "write",
    desc: "Update an existing ad's name, status, or creative_id.",
    fields: [
      { key: "ad_id", label: "ad_id", type: "text", value: "120230000000003" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  { name: "meta_list_ad_images", kind: "read", desc: "List uploaded ad images and their hashes for an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }] },
  {
    name: "meta_get_insights",
    kind: "read",
    desc: "Pull performance insights with breakdowns and automatic blended ROAS/CPA/CTR summary.",
    fields: [
      { key: "object_id", label: "object_id", type: "text", value: "act_100200300400" },
      { key: "level", label: "level", type: "select", value: "campaign", options: ["account", "campaign", "adset", "ad"] },
      { key: "date_preset", label: "date_preset", type: "select", value: "last_30d", options: ["last_7d", "last_14d", "last_30d", "last_90d", "this_month"] },
    ],
  },
  {
    name: "meta_audit_account_performance",
    kind: "read",
    desc: "Automated audit flagging creative fatigue, zero-conversion spend bleed, low CTR, and scaling winners.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" },
      { key: "date_preset", label: "date_preset", type: "select", value: "last_30d", options: ["last_7d", "last_14d", "last_30d", "last_90d"] },
      { key: "fatigue_frequency_threshold", label: "fatigue_frequency_threshold", type: "number", value: 3.5 },
      { key: "min_scale_roas", label: "min_scale_roas", type: "number", value: 3.0 },
    ],
  },
  { name: "meta_list_custom_audiences", kind: "read", desc: "List custom and lookalike audiences with approximate count.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }] },
  { name: "meta_list_pixels", kind: "read", desc: "List Meta Pixels (Datasets) attached to an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "act_100200300400" }] },
];

const state = {
  mode: "demo", // "demo" | "live"
  token: "",
  accountId: "act_100200300400",
  accounts: DEMO.accounts,
  campaigns: DEMO.campaigns,
  insights: DEMO.insights,
  selectedTool: "meta_audit_account_performance",
  selectedClient: "claude-desktop",
};

function normAccount(id) {
  const clean = (id || state.accountId || "").trim();
  if (!clean) return "act_100200300400";
  return clean.startsWith("act_") ? clean : `act_${clean}`;
}

function fmtMoney(n) {
  return "$" + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getAction(list, types) {
  if (!Array.isArray(list)) return 0;
  for (const t of types) {
    const found = list.find((a) => a.action_type === t);
    if (found) return Number(found.value) || 0;
  }
  return 0;
}

function summarize(rows) {
  let spend = 0, impressions = 0, clicks = 0, purchases = 0, value = 0;
  for (const r of rows) {
    spend += Number(r.spend) || 0;
    impressions += Number(r.impressions) || 0;
    clicks += Number(r.clicks) || 0;
    purchases += getAction(r.actions, ["purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"]);
    value += getAction(r.action_values, ["purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"]);
  }
  return {
    rows: rows.length,
    total_spend: Math.round(spend * 100) / 100,
    total_impressions: Math.round(impressions),
    total_clicks: Math.round(clicks),
    total_purchases: Math.round(purchases),
    total_purchase_value: Math.round(value * 100) / 100,
    blended_ctr_pct: impressions > 0 ? Math.round((clicks / impressions) * 10000) / 100 : 0,
    blended_roas: spend > 0 ? Math.round((value / spend) * 100) / 100 : 0,
    blended_cpa: purchases > 0 ? Math.round((spend / purchases) * 100) / 100 : null,
  };
}

function computeFindings(rows, opts) {
  const findings = [];
  for (const r of rows) {
    const id = r.campaign_id || r.adset_id || r.ad_id || "entity";
    const name = r.campaign_name || r.adset_name || r.ad_name || id;
    const spend = Number(r.spend) || 0;
    const freq = Number(r.frequency) || 0;
    const ctr = Number(r.ctr) || 0;
    const purchases = getAction(r.actions, ["purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"]);
    const value = getAction(r.action_values, ["purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"]);
    const roas = spend > 0 ? value / spend : 0;

    if (freq >= opts.freq && spend > 0) {
      findings.push({
        severity: freq >= opts.freq + 1 ? "critical" : "warning",
        category: "creative_fatigue",
        entity_id: id,
        entity_name: name,
        metric: `frequency=${freq.toFixed(2)} (threshold=${opts.freq})`,
        recommendation: "Rotate fresh creative hooks or broaden audience targeting to curb rising CPMs.",
      });
    }
    if (spend >= opts.bleed && purchases === 0) {
      findings.push({
        severity: "critical",
        category: "spend_bleed",
        entity_id: id,
        entity_name: name,
        metric: `spend=${fmtMoney(spend)}, purchases=0`,
        recommendation: "Pause or re-allocate budget unless strictly validated as an upper-funnel brand lift test.",
      });
    }
    if (ctr > 0 && ctr < opts.ctr && spend >= 50) {
      findings.push({
        severity: "warning",
        category: "low_ctr",
        entity_id: id,
        entity_name: name,
        metric: `ctr=${ctr.toFixed(2)}% (threshold=${opts.ctr}%)`,
        recommendation: "Test stronger first-3-second visual hooks and native 4:5 or 9:16 vertical creative.",
      });
    }
    if (roas >= opts.roas && spend >= 200 && freq < opts.freq) {
      findings.push({
        severity: "info",
        category: "winner_scale",
        entity_id: id,
        entity_name: name,
        metric: `roas=${roas.toFixed(2)}x, spend=${fmtMoney(spend)}, freq=${freq.toFixed(2)}`,
        recommendation: "Increase daily budget by 15–20% every 48–72 hours while monitoring marginal CPA.",
      });
    }
  }
  return findings;
}

async function metaFetch(endpoint, params = {}) {
  const url = new URL(`${GRAPH_BASE}/${endpoint.replace(/^\/+/, "")}`);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, typeof v === "string" ? v : JSON.stringify(v));
    }
  }
  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${state.token}`, Accept: "application/json" },
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data?.error?.error_user_msg || data?.error?.message || `HTTP ${res.status}`);
  }
  return data;
}

async function executeTool(toolName, args) {
  const acc = normAccount(args.ad_account_id || args.object_id);
  const isDryRun = String(args.dry_run) === "true";

  if (isDryRun) {
    const endpointMap = {
      meta_create_campaign: `${acc}/campaigns`,
      meta_update_campaign: args.campaign_id || "120210000000001",
      meta_create_adset: `${acc}/adsets`,
      meta_update_adset: args.adset_id || "120220000000001",
      meta_create_ad_creative: `${acc}/adcreatives`,
      meta_create_ad: `${acc}/ads`,
      meta_update_ad: args.ad_id || "120230000000001",
    };
    const ep = endpointMap[toolName] || acc;
    const payload = { ...args };
    delete payload.dry_run;
    delete payload.ad_account_id;
    return {
      dry_run: true,
      method: "POST",
      endpoint: `/${API_VERSION}/${ep}`,
      url: `${GRAPH_BASE}/${ep}`,
      payload,
      note: "Dry-run validated. No live changes sent to Meta Marketing API.",
    };
  }

  if (state.mode === "live" && state.token) {
    switch (toolName) {
      case "meta_check_auth": {
        const [me, perms] = await Promise.all([
          metaFetch("me", { fields: "id,name" }),
          metaFetch("me/permissions"),
        ]);
        return { ok: true, mode: "live", api_version: API_VERSION, user: me, permissions: perms.data || [] };
      }
      case "meta_list_ad_accounts":
        return metaFetch("me/adaccounts", { fields: "id,account_id,name,account_status,currency,amount_spent,spend_cap", limit: args.limit || 25 });
      case "meta_get_ad_account":
        return metaFetch(acc, { fields: "id,name,account_status,currency,timezone_name,amount_spent,spend_cap,balance" });
      case "meta_list_pages":
        return metaFetch("me/accounts", { fields: "id,name,category,fan_count", limit: args.limit || 25 });
      case "meta_list_campaigns":
        return metaFetch(`${acc}/campaigns`, { fields: "id,name,objective,status,effective_status,daily_budget,bid_strategy", limit: args.limit || 50 });
      case "meta_get_campaign":
        return metaFetch(args.campaign_id, { fields: "id,name,objective,status,effective_status,daily_budget,bid_strategy" });
      case "meta_list_adsets":
        return metaFetch(`${args.campaign_id || acc}/adsets`, { fields: "id,campaign_id,name,status,effective_status,optimization_goal,daily_budget" });
      case "meta_get_adset":
        return metaFetch(args.adset_id, { fields: "id,campaign_id,name,status,effective_status,optimization_goal,daily_budget,targeting" });
      case "meta_search_targeting":
        return metaFetch("search", { type: args.type || "adinterest", q: args.query, limit: 20 });
      case "meta_estimate_reach":
        return metaFetch(`${acc}/reachestimate`, { targeting_spec: { geo_locations: { countries: (args.countries || "US").split(",").map((s) => s.trim()) } } });
      case "meta_list_ads":
        return metaFetch(`${acc}/ads`, { fields: "id,name,adset_id,campaign_id,status,effective_status", limit: 50 });
      case "meta_get_ad":
        return metaFetch(args.ad_id, { fields: "id,name,adset_id,campaign_id,status,effective_status,creative{id,name,title,body}" });
      case "meta_list_ad_images":
        return metaFetch(`${acc}/adimages`, { fields: "hash,name,url,width,height", limit: 25 });
      case "meta_get_insights": {
        const res = await metaFetch(`${acc}/insights`, {
          level: args.level || "campaign",
          date_preset: args.date_preset || "last_30d",
          fields: "campaign_id,campaign_name,impressions,reach,frequency,clicks,ctr,cpc,cpm,spend,actions,action_values,purchase_roas",
        });
        return { mode: "live", summary: summarize(res.data || []), data: res.data || [] };
      }
      case "meta_audit_account_performance": {
        const res = await metaFetch(`${acc}/insights`, {
          level: "campaign",
          date_preset: args.date_preset || "last_30d",
          fields: "campaign_id,campaign_name,impressions,reach,frequency,clicks,ctr,cpc,cpm,spend,actions,action_values,purchase_roas",
        });
        const rows = res.data || [];
        return {
          mode: "live",
          ad_account_id: acc,
          summary: summarize(rows),
          findings: computeFindings(rows, {
            freq: Number(args.fatigue_frequency_threshold) || 3.5,
            ctr: 0.8,
            bleed: 150,
            roas: Number(args.min_scale_roas) || 3.0,
          }),
        };
      }
      case "meta_list_custom_audiences":
        return metaFetch(`${acc}/customaudiences`, { fields: "id,name,subtype,approximate_count_lower_bound,approximate_count_upper_bound" });
      case "meta_list_pixels":
        return metaFetch(`${acc}/adspixels`, { fields: "id,name,last_fired_time,is_unavailable" });
      default:
        return { note: "For live write execution from the browser, keep dry_run=true or run via the local stdio MCP server." };
    }
  }

  // Demo Mode execution
  switch (toolName) {
    case "meta_check_auth":
      return { ok: true, mode: "demo", api_version: API_VERSION, default_ad_account_id: acc, user: DEMO.user };
    case "meta_list_ad_accounts":
      return { mode: "demo", count: DEMO.accounts.length, data: DEMO.accounts };
    case "meta_get_ad_account":
      return { mode: "demo", ...(DEMO.accounts.find((a) => a.id === acc) || DEMO.accounts[0]) };
    case "meta_list_pages":
      return { mode: "demo", count: DEMO.pages.length, data: DEMO.pages };
    case "meta_list_campaigns":
      return { mode: "demo", ad_account_id: acc, count: DEMO.campaigns.length, data: DEMO.campaigns };
    case "meta_get_campaign":
      return { mode: "demo", ...(DEMO.campaigns.find((c) => c.id === args.campaign_id) || DEMO.campaigns[0]) };
    case "meta_create_campaign":
      return { mode: "demo", id: `12021${Date.now().toString().slice(-10)}`, ad_account_id: acc, ...args };
    case "meta_update_campaign":
      return { mode: "demo", success: true, updated: args };
    case "meta_list_adsets":
      return { mode: "demo", count: DEMO.adsets.length, data: args.campaign_id ? DEMO.adsets.filter((a) => a.campaign_id === args.campaign_id) : DEMO.adsets };
    case "meta_get_adset":
      return { mode: "demo", ...(DEMO.adsets.find((a) => a.id === args.adset_id) || DEMO.adsets[0]) };
    case "meta_create_adset":
      return { mode: "demo", id: `12022${Date.now().toString().slice(-10)}`, ad_account_id: acc, ...args };
    case "meta_update_adset":
      return { mode: "demo", success: true, updated: args };
    case "meta_search_targeting":
      return { mode: "demo", query: args.query, type: args.type, data: [{ id: "6003139266461", name: `${args.query} (Demo Match)`, audience_size_lower_bound: 14500000, audience_size_upper_bound: 17200000 }] };
    case "meta_estimate_reach":
      return { mode: "demo", ad_account_id: acc, countries: args.countries, users_lower_bound: 112000000, users_upper_bound: 131800000 };
    case "meta_list_ads":
      return { mode: "demo", count: DEMO.ads.length, data: DEMO.ads };
    case "meta_get_ad":
      return { mode: "demo", ...(DEMO.ads.find((a) => a.id === args.ad_id) || DEMO.ads[0]) };
    case "meta_create_ad_creative":
      return { mode: "demo", id: `12024${Date.now().toString().slice(-10)}`, ad_account_id: acc, ...args };
    case "meta_create_ad":
      return { mode: "demo", id: `12023${Date.now().toString().slice(-10)}`, ad_account_id: acc, ...args };
    case "meta_update_ad":
      return { mode: "demo", success: true, updated: args };
    case "meta_list_ad_images":
      return { mode: "demo", count: DEMO.images.length, data: DEMO.images };
    case "meta_get_insights":
      return { mode: "demo", object_id: acc, level: args.level || "campaign", summary: summarize(DEMO.insights), data: DEMO.insights };
    case "meta_audit_account_performance": {
      const findings = computeFindings(DEMO.insights, {
        freq: Number(args.fatigue_frequency_threshold) || 3.5,
        ctr: 0.8,
        bleed: 150,
        roas: Number(args.min_scale_roas) || 3.0,
      });
      return { mode: "demo", ad_account_id: acc, summary: summarize(DEMO.insights), findings };
    }
    case "meta_list_custom_audiences":
      return { mode: "demo", count: DEMO.audiences.length, data: DEMO.audiences };
    case "meta_list_pixels":
      return { mode: "demo", count: DEMO.pixels.length, data: DEMO.pixels };
    default:
      return { mode: "demo", ok: true };
  }
}

// Rendering functions
function renderOverview() {
  const sum = summarize(state.insights);
  document.getElementById("kpi-spend").textContent = fmtMoney(sum.total_spend);
  document.getElementById("kpi-spend-meta").textContent = `${state.campaigns.filter((c) => c.status === "ACTIVE").length} active campaigns`;
  document.getElementById("kpi-roas").textContent = `${sum.blended_roas.toFixed(2)}x`;
  document.getElementById("kpi-rev-meta").textContent = `${fmtMoney(sum.total_purchase_value)} purchase value`;
  document.getElementById("kpi-cpa").textContent = sum.blended_cpa ? fmtMoney(sum.blended_cpa) : "—";
  document.getElementById("kpi-conv-meta").textContent = `${sum.total_purchases} purchases · ${sum.blended_ctr_pct.toFixed(2)}% CTR`;

  // Accounts table
  document.getElementById("accounts-count-badge").textContent = `${state.accounts.length} account${state.accounts.length === 1 ? "" : "s"}`;
  const accTbody = document.getElementById("accounts-tbody");
  accTbody.innerHTML = state.accounts
    .map(
      (a) => `<tr>
      <td><strong>${a.name}</strong><div class="mono" style="font-size:11px;color:var(--ink-3);">${a.id}</div></td>
      <td><span class="badge badge-green">${a.account_status_label || "ACTIVE"}</span></td>
      <td class="mono">${a.currency || "USD"}</td>
      <td class="mono">${fmtMoney((Number(a.amount_spent) || 0) / 100)}</td>
    </tr>`,
    )
    .join("");

  // Spend bars
  const maxSpend = Math.max(...state.insights.map((r) => Number(r.spend) || 0), 1);
  document.getElementById("spend-bars").innerHTML = state.insights
    .map((r) => {
      const spend = Number(r.spend) || 0;
      const pct = Math.max(4, Math.round((spend / maxSpend) * 100));
      const roas = r.purchase_roas?.[0]?.value ? `${Number(r.purchase_roas[0].value).toFixed(2)}x` : "0.00x";
      return `<div class="bar-row">
        <div style="font-size:13px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${r.campaign_name}">${r.campaign_name}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
        <div class="mono" style="font-size:12px;">${fmtMoney(spend)} · <span style="color:var(--green);">${roas}</span></div>
      </div>`;
    })
    .join("");

  // Campaigns table
  const filter = document.getElementById("campaign-status-filter").value;
  const insightMap = new Map(state.insights.map((i) => [i.campaign_id, i]));
  const rows = state.campaigns.filter((c) => filter === "ALL" || c.status === filter);
  document.getElementById("campaigns-tbody").innerHTML = rows
    .map((c) => {
      const ins = insightMap.get(c.id);
      const spend = ins ? fmtMoney(ins.spend) : "$0.00";
      const roas = ins?.purchase_roas?.[0]?.value ? `${Number(ins.purchase_roas[0].value).toFixed(2)}x` : "—";
      const ctr = ins?.ctr ? `${Number(ins.ctr).toFixed(2)}%` : "—";
      const freq = ins?.frequency ? Number(ins.frequency).toFixed(2) : "—";
      const budget = c.daily_budget ? `${fmtMoney(Number(c.daily_budget) / 100)}/d` : "—";
      const badgeCls = c.status === "ACTIVE" ? "badge-green" : "badge-amber";
      const nextStatus = c.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
      return `<tr>
        <td><strong>${c.name}</strong><div class="mono" style="font-size:11px;color:var(--ink-3);">${c.id}</div></td>
        <td class="mono" style="font-size:12px;">${c.objective}</td>
        <td><span class="badge ${badgeCls}">${c.status}</span></td>
        <td class="mono">${budget}</td>
        <td class="mono">${spend}</td>
        <td class="mono">${roas}</td>
        <td class="mono">${ctr}</td>
        <td class="mono">${freq}</td>
        <td><button type="button" class="btn btn-sm" data-dry-toggle="${c.id}" data-next-status="${nextStatus}">Dry-Run ${nextStatus === "PAUSED" ? "Pause" : "Activate"}</button></td>
      </tr>`;
    })
    .join("");

  document.querySelectorAll("[data-dry-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTool = "meta_update_campaign";
      switchTab("playground");
      renderSelectedTool({
        campaign_id: btn.dataset.dryToggle,
        status: btn.dataset.nextStatus,
        dry_run: "true",
      });
      document.getElementById("run-tool-btn").click();
    });
  });
}

function renderToolList(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = TOOLS.filter((t) => !q || t.name.includes(q) || t.desc.toLowerCase().includes(q));
  document.getElementById("tool-count-badge").textContent = String(filtered.length);
  document.getElementById("tool-list").innerHTML = filtered
    .map(
      (t) => `<button type="button" class="tool-item ${t.name === state.selectedTool ? "active" : ""}" data-tool="${t.name}">
      <span class="tool-name">${t.name}</span>
      <span class="badge ${t.kind === "write" ? "badge-amber" : "badge-accent"}">${t.kind === "write" ? "WRITE" : "READ"}</span>
    </button>`,
    )
    .join("");

  document.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTool = btn.dataset.tool;
      renderToolList(document.getElementById("tool-search").value);
      renderSelectedTool();
    });
  });
}

function renderSelectedTool(overrides = {}) {
  const tool = TOOLS.find((t) => t.name === state.selectedTool) || TOOLS[0];
  document.getElementById("selected-tool-name").textContent = tool.name;
  document.getElementById("selected-tool-desc").textContent = tool.desc;
  const kindEl = document.getElementById("selected-tool-kind");
  kindEl.textContent = tool.kind === "write" ? "WRITE (DRY-RUN SAFE)" : "READ-ONLY";
  kindEl.className = `badge ${tool.kind === "write" ? "badge-amber" : "badge-accent"}`;

  const fieldsEl = document.getElementById("tool-fields");
  if (!tool.fields.length) {
    fieldsEl.innerHTML = `<div class="field" style="grid-column:1 / -1;"><label>No parameters required</label></div>`;
  } else {
    fieldsEl.innerHTML = tool.fields
      .map((f) => {
        const val = overrides[f.key] !== undefined ? overrides[f.key] : f.key === "ad_account_id" || f.key === "object_id" ? state.accountId : f.value;
        if (f.type === "select") {
          const opts = f.options.map((o) => `<option value="${o}" ${String(val) === o ? "selected" : ""}>${o}</option>`).join("");
          return `<div class="field"><label for="arg-${f.key}">${f.label}</label><select id="arg-${f.key}" name="${f.key}" class="select">${opts}</select></div>`;
        }
        return `<div class="field"><label for="arg-${f.key}">${f.label}</label><input id="arg-${f.key}" name="${f.key}" type="${f.type}" class="input" value="${val ?? ""}" /></div>`;
      })
      .join("");
  }
}

function renderAudit() {
  const opts = {
    freq: Number(document.getElementById("th-freq").value) || 3.5,
    ctr: Number(document.getElementById("th-ctr").value) || 0.8,
    bleed: Number(document.getElementById("th-bleed").value) || 150,
    roas: Number(document.getElementById("th-roas").value) || 3.0,
  };
  const findings = computeFindings(state.insights, opts);
  const crit = findings.filter((f) => f.severity === "critical").length;
  const warn = findings.filter((f) => f.severity === "warning").length;
  const info = findings.filter((f) => f.severity === "info").length;

  document.getElementById("audit-badges").innerHTML = `
    <span class="badge badge-red">${crit} Critical</span>
    <span class="badge badge-amber">${warn} Warning</span>
    <span class="badge badge-green">${info} Winner</span>
  `;

  const grid = document.getElementById("audit-findings-grid");
  if (!findings.length) {
    grid.innerHTML = `<div class="panel" style="grid-column:1 / -1;">No findings triggered at current thresholds.</div>`;
    return;
  }

  grid.innerHTML = findings
    .map(
      (f) => `<article class="finding-card ${f.severity}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:14px;">${f.entity_name}</strong>
        <span class="badge ${f.severity === "critical" ? "badge-red" : f.severity === "warning" ? "badge-amber" : "badge-green"}">${f.category.replace("_", " ").toUpperCase()}</span>
      </div>
      <div class="mono" style="font-size:12px;color:var(--accent);">${f.metric}</div>
      <p style="margin:0;font-size:13px;color:var(--ink-2);">${f.recommendation}</p>
    </article>`,
    )
    .join("");
}

function renderAgentConfig() {
  const mode = document.getElementById("cfg-mode").value;
  const account = document.getElementById("cfg-account").value.trim() || "act_100200300400";
  const distPath = document.getElementById("cfg-path").value.trim() || "/path/to/meta-ads-mcp/dist/index.js";

  const envObj =
    mode === "demo"
      ? { META_ADS_DEMO_MODE: "true" }
      : { META_ACCESS_TOKEN: "YOUR_META_ACCESS_TOKEN", META_AD_ACCOUNT_ID: account, META_API_VERSION: API_VERSION };

  const hints = {
    "claude-desktop": "~/Library/Application Support/Claude/claude_desktop_config.json",
    cursor: "~/.cursor/mcp.json",
    windsurf: "~/.codeium/windsurf/mcp_config.json",
    "claude-code": "Run in terminal (Claude Code CLI)",
    antigravity: "~/.gemini/antigravity/mcp_config.json",
  };
  document.getElementById("cfg-file-hint").textContent = hints[state.selectedClient];

  if (state.selectedClient === "claude-code") {
    const envFlags = Object.entries(envObj)
      .map(([k, v]) => `-e ${k}=${v}`)
      .join(" ");
    document.getElementById("agent-config-code").textContent = `claude mcp add meta-ads ${envFlags} -- node ${distPath}`;
    return;
  }

  const config = {
    mcpServers: {
      "meta-ads": {
        command: "node",
        args: [distPath],
        env: envObj,
      },
    },
  };
  document.getElementById("agent-config-code").textContent = JSON.stringify(config, null, 2);
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.tab === tabId));
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${tabId}`);
  });
}

async function copyText(text, btn, doneLabel = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    const orig = btn.textContent;
    btn.textContent = doneLabel;
    setTimeout(() => (btn.textContent = orig), 1400);
  } catch {
    btn.textContent = "Copy failed";
  }
}

// Wire events
document.querySelectorAll(".tab-btn").forEach((b) => {
  b.addEventListener("click", () => switchTab(b.dataset.tab));
});

document.querySelectorAll("[data-jump-tab]").forEach((b) => {
  b.addEventListener("click", () => {
    switchTab(b.dataset.jumpTab);
    document.querySelector(".tab-nav").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  document.documentElement.setAttribute("data-theme", isLight ? "dark" : "light");
  e.currentTarget.textContent = isLight ? "Light Mode" : "Dark Mode";
});

document.getElementById("campaign-status-filter").addEventListener("change", renderOverview);
document.getElementById("tool-search").addEventListener("input", (e) => renderToolList(e.target.value));

document.getElementById("tool-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const args = Object.fromEntries(fd.entries());
  const latencyEl = document.getElementById("tool-latency");
  const outEl = document.getElementById("tool-output");
  const t0 = performance.now();
  latencyEl.textContent = "Running...";
  try {
    const res = await executeTool(state.selectedTool, args);
    const ms = Math.max(1, Math.round(performance.now() - t0));
    latencyEl.textContent = `200 OK · ${ms}ms`;
    outEl.textContent = JSON.stringify(res, null, 2);
  } catch (err) {
    latencyEl.textContent = "Error";
    outEl.textContent = JSON.stringify({ error: err.message }, null, 2);
  }
});

document.getElementById("copy-output-btn").addEventListener("click", (e) => {
  copyText(document.getElementById("tool-output").textContent, e.currentTarget);
});

["th-freq", "th-ctr", "th-bleed", "th-roas"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderAudit);
});

document.querySelectorAll("[data-client]").forEach((b) => {
  b.addEventListener("click", () => {
    state.selectedClient = b.dataset.client;
    document.querySelectorAll("[data-client]").forEach((x) => x.classList.toggle("active", x === b));
    renderAgentConfig();
  });
});

["cfg-mode", "cfg-account", "cfg-path"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderAgentConfig);
  document.getElementById(id).addEventListener("change", renderAgentConfig);
});

document.getElementById("copy-config-btn").addEventListener("click", (e) => {
  copyText(document.getElementById("agent-config-code").textContent, e.currentTarget);
});

document.querySelectorAll("[data-copy-prompt]").forEach((b) => {
  b.addEventListener("click", () => copyText(b.dataset.copyPrompt, b));
});

document.getElementById("copy-sol-btn").addEventListener("click", (e) => {
  copyText(SOLANA_TIP_ADDRESS, e.currentTarget, "Copied SOL");
});

async function loadLiveAccount() {
  const token = document.getElementById("live-token-input").value.trim();
  const accInput = document.getElementById("live-account-input").value.trim();
  if (!token) return;
  state.mode = "live";
  state.token = token;
  if (accInput) state.accountId = normAccount(accInput);

  const label = document.getElementById("conn-status-label");
  label.textContent = "Connecting to Meta Graph API...";
  try {
    const accountsRes = await metaFetch("me/adaccounts", {
      fields: "id,account_id,name,account_status,currency,amount_spent,spend_cap",
      limit: 25,
    });
    state.accounts = accountsRes.data || [];
    if (!accInput && state.accounts[0]?.id) state.accountId = state.accounts[0].id;
    const [campRes, insRes] = await Promise.all([
      metaFetch(`${state.accountId}/campaigns`, { fields: "id,name,objective,status,effective_status,daily_budget", limit: 50 }),
      metaFetch(`${state.accountId}/insights`, {
        level: "campaign",
        date_preset: "last_30d",
        fields: "campaign_id,campaign_name,impressions,reach,frequency,clicks,ctr,cpc,cpm,spend,actions,action_values,purchase_roas",
      }),
    ]);
    state.campaigns = campRes.data || [];
    state.insights = insRes.data || [];
    document.getElementById("conn-dot").classList.add("dot-live");
    document.getElementById("conn-account-badge").textContent = state.accountId;
    label.textContent = "Live Meta API Connected";
    renderOverview();
    renderAudit();
  } catch (err) {
    label.textContent = `Live Error: ${err.message}`;
  }
}

document.getElementById("connect-live-btn").addEventListener("click", loadLiveAccount);
document.getElementById("refresh-data-btn").addEventListener("click", () => {
  if (state.mode === "live") loadLiveAccount();
  else {
    renderOverview();
    renderAudit();
  }
});

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  state.mode = "demo";
  state.token = "";
  state.accountId = "act_100200300400";
  state.accounts = DEMO.accounts;
  state.campaigns = DEMO.campaigns;
  state.insights = DEMO.insights;
  document.getElementById("live-token-input").value = "";
  document.getElementById("conn-dot").classList.remove("dot-live");
  document.getElementById("conn-status-label").textContent = "Demo Mode Active";
  document.getElementById("conn-account-badge").textContent = state.accountId;
  renderOverview();
  renderAudit();
});

// Initial render + initial playground output
renderOverview();
renderToolList();
renderSelectedTool();
renderAudit();
renderAgentConfig();
executeTool(state.selectedTool, { ad_account_id: state.accountId, date_preset: "last_30d", fatigue_frequency_threshold: 3.5, min_scale_roas: 3.0 }).then((res) => {
  document.getElementById("tool-output").textContent = JSON.stringify(res, null, 2);
  document.getElementById("tool-latency").textContent = "Demo · 1ms";
});
