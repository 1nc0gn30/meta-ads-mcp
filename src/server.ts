import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { buildAuditFindings, summarizeInsights } from "./analytics.js";
import {
  DEMO_AD_ACCOUNTS,
  DEMO_AD_IMAGES,
  DEMO_ADS,
  DEMO_ADSETS,
  DEMO_CAMPAIGNS,
  DEMO_CUSTOM_AUDIENCES,
  DEMO_INSIGHTS_BY_CAMPAIGN,
  DEMO_PAGES,
  DEMO_PIXELS,
  DEMO_USER,
} from "./demo-data.js";
import { ACCOUNT_STATUS_MAP, MetaApiError, MetaMarketingClient } from "./meta-client.js";
import type { MetaInsightRow, MetaListResponse } from "./types.js";

const DEFAULT_CAMPAIGN_FIELDS = [
  "id",
  "name",
  "objective",
  "status",
  "effective_status",
  "daily_budget",
  "lifetime_budget",
  "budget_remaining",
  "bid_strategy",
  "special_ad_categories",
  "start_time",
  "stop_time",
  "created_time",
  "updated_time",
];

const DEFAULT_ADSET_FIELDS = [
  "id",
  "campaign_id",
  "name",
  "status",
  "effective_status",
  "optimization_goal",
  "billing_event",
  "bid_amount",
  "bid_strategy",
  "daily_budget",
  "lifetime_budget",
  "budget_remaining",
  "targeting",
  "promoted_object",
  "start_time",
  "end_time",
  "created_time",
];

const DEFAULT_AD_FIELDS = [
  "id",
  "name",
  "adset_id",
  "campaign_id",
  "status",
  "effective_status",
  "creative{id,name,title,body,call_to_action_type,object_story_spec,thumbnail_url}",
  "tracking_specs",
  "created_time",
  "updated_time",
];

const DEFAULT_INSIGHT_FIELDS = [
  "account_id",
  "account_name",
  "campaign_id",
  "campaign_name",
  "adset_id",
  "adset_name",
  "ad_id",
  "ad_name",
  "impressions",
  "reach",
  "frequency",
  "clicks",
  "inline_link_clicks",
  "ctr",
  "cpc",
  "cpm",
  "spend",
  "actions",
  "action_values",
  "cost_per_action_type",
  "purchase_roas",
];

const ODAX_OBJECTIVES = [
  "OUTCOME_AWARENESS",
  "OUTCOME_TRAFFIC",
  "OUTCOME_ENGAGEMENT",
  "OUTCOME_LEADS",
  "OUTCOME_APP_PROMOTION",
  "OUTCOME_SALES",
] as const;

const ENTITY_STATUSES = ["ACTIVE", "PAUSED", "ARCHIVED", "DELETED"] as const;

const DATE_PRESETS = [
  "today",
  "yesterday",
  "this_month",
  "last_month",
  "this_quarter",
  "maximum",
  "last_3d",
  "last_7d",
  "last_14d",
  "last_28d",
  "last_30d",
  "last_90d",
  "last_year",
] as const;

function jsonResult(data: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(data, null, 2),
      },
    ],
  };
}

function errorResult(err: unknown) {
  const payload =
    err instanceof MetaApiError
      ? {
          error: err.message,
          status_code: err.statusCode,
          meta_error_code: err.code,
          meta_error_subcode: err.subcode,
          fbtrace_id: err.fbtraceId,
          is_transient: err.isTransient,
        }
      : {
          error: err instanceof Error ? err.message : String(err),
        };

  return {
    isError: true,
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

async function runTool<T>(fn: () => Promise<T>) {
  try {
    const result = await fn();
    return jsonResult(result);
  } catch (err) {
    return errorResult(err);
  }
}

export function createMetaAdsServer(client: MetaMarketingClient = new MetaMarketingClient()): McpServer {
  const server = new McpServer({
    name: "meta-ads-mcp",
    version: "1.0.0",
  });

  // ---------------------------------------------------------------------------
  // 1. AUTH & ACCOUNT DISCOVERY
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_check_auth",
    "Verify Meta Marketing API access token, granted permissions, API version, default ad account, and rate limit telemetry.",
    {},
    { readOnlyHint: true, openWorldHint: true },
    async () =>
      runTool(async () => {
        if (client.isDemoMode) {
          return {
            ok: true,
            mode: "demo",
            api_version: client.config.apiVersion,
            default_ad_account_id: client.config.defaultAdAccountId ?? "act_100200300400",
            user: { id: DEMO_USER.id, name: DEMO_USER.name },
            permissions: DEMO_USER.permissions,
          };
        }
        const [me, perms] = await Promise.all([
          client.get<{ id: string; name: string }>("me", { fields: "id,name" }),
          client.get<{ data: Array<{ permission: string; status: string }> }>("me/permissions"),
        ]);
        return {
          ok: true,
          mode: "live",
          api_version: client.config.apiVersion,
          default_ad_account_id: client.config.defaultAdAccountId ?? null,
          user: me,
          permissions: perms.data ?? [],
          rate_limits: client.getRateLimitSnapshot() ?? null,
        };
      }),
  );

  server.tool(
    "meta_list_ad_accounts",
    "List all Meta Ad Accounts accessible to the configured token, including currency, status, timezone, spend cap, and business owner.",
    {
      limit: z.number().int().min(1).max(200).optional().default(50),
      max_pages: z.number().int().min(1).max(10).optional().default(3),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ limit, max_pages }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          return { mode: "demo", count: DEMO_AD_ACCOUNTS.length, data: DEMO_AD_ACCOUNTS };
        }
        const res = await client.fetchAllPages<Record<string, unknown>>(
          "me/adaccounts",
          {
            fields:
              "id,account_id,name,account_status,currency,timezone_name,amount_spent,spend_cap,balance,business{id,name},disable_reason",
            limit,
          },
          max_pages,
        );
        const enriched = res.data.map((acc) => ({
          ...acc,
          account_status_label:
            typeof acc.account_status === "number"
              ? ACCOUNT_STATUS_MAP[acc.account_status] ?? `UNKNOWN_${acc.account_status}`
              : undefined,
        }));
        return {
          count: enriched.length,
          has_more: res.hasMore,
          next_cursor: res.nextCursor,
          data: enriched,
        };
      }),
  );

  server.tool(
    "meta_get_ad_account",
    "Fetch detailed metadata, spend caps, balance, and funding status for a specific Meta Ad Account.",
    {
      ad_account_id: z
        .string()
        .optional()
        .describe("Meta Ad Account ID (with or without act_ prefix). Falls back to META_AD_ACCOUNT_ID."),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          const found = DEMO_AD_ACCOUNTS.find((a) => a.id === accountId) ?? DEMO_AD_ACCOUNTS[0];
          return { mode: "demo", ...found };
        }
        const acc = await client.get<Record<string, unknown>>(accountId, {
          fields:
            "id,account_id,name,account_status,currency,timezone_name,timezone_offset_hours_utc,amount_spent,spend_cap,balance,min_daily_budget,business{id,name},funding_source_details,disable_reason,created_time",
        });
        return {
          ...acc,
          account_status_label:
            typeof acc.account_status === "number"
              ? ACCOUNT_STATUS_MAP[acc.account_status] ?? `UNKNOWN_${acc.account_status}`
              : undefined,
        };
      }),
  );

  server.tool(
    "meta_list_pages",
    "List Facebook Pages (and linked Instagram Business Accounts) accessible to the token for creating ad creatives.",
    {
      limit: z.number().int().min(1).max(100).optional().default(25),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ limit }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          return { mode: "demo", count: DEMO_PAGES.length, data: DEMO_PAGES };
        }
        const res = await client.get<MetaListResponse<Record<string, unknown>>>("me/accounts", {
          fields: "id,name,category,fan_count,instagram_business_account{id,username}",
          limit,
        });
        return { count: res.data?.length ?? 0, data: res.data ?? [] };
      }),
  );

  // ---------------------------------------------------------------------------
  // 2. CAMPAIGNS
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_list_campaigns",
    "List campaigns in an ad account with optional effective_status filter and pagination.",
    {
      ad_account_id: z.string().optional(),
      effective_status: z
        .array(z.enum(["ACTIVE", "PAUSED", "DELETED", "ARCHIVED", "IN_PROCESS", "WITH_ISSUES"]))
        .optional()
        .describe("Filter campaigns by effective_status."),
      limit: z.number().int().min(1).max(200).optional().default(50),
      max_pages: z.number().int().min(1).max(10).optional().default(3),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, effective_status, limit, max_pages }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          const filtered = effective_status?.length
            ? DEMO_CAMPAIGNS.filter((c) => effective_status.includes(c.effective_status as never))
            : DEMO_CAMPAIGNS;
          return { mode: "demo", ad_account_id: accountId, count: filtered.length, data: filtered };
        }
        const params: Record<string, unknown> = {
          fields: DEFAULT_CAMPAIGN_FIELDS.join(","),
          limit,
        };
        if (effective_status?.length) params.effective_status = effective_status;
        const res = await client.fetchAllPages<Record<string, unknown>>(
          `${accountId}/campaigns`,
          params,
          max_pages,
        );
        return {
          ad_account_id: accountId,
          count: res.data.length,
          has_more: res.hasMore,
          next_cursor: res.nextCursor,
          data: res.data,
        };
      }),
  );

  server.tool(
    "meta_get_campaign",
    "Retrieve full configuration and budget details for a single Meta campaign by ID.",
    {
      campaign_id: z.string().min(1),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ campaign_id }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          const found = DEMO_CAMPAIGNS.find((c) => c.id === campaign_id) ?? DEMO_CAMPAIGNS[0];
          return { mode: "demo", ...found };
        }
        return client.get(campaign_id, { fields: DEFAULT_CAMPAIGN_FIELDS.join(",") });
      }),
  );

  server.tool(
    "meta_create_campaign",
    "Create a new Meta Ads ODAX campaign. Defaults to PAUSED for spend safety. Supports dry_run=true to preview the API payload without creating a live campaign.",
    {
      ad_account_id: z.string().optional(),
      name: z.string().min(1).max(255),
      objective: z.enum(ODAX_OBJECTIVES),
      status: z.enum(["PAUSED", "ACTIVE"]).optional().default("PAUSED"),
      special_ad_categories: z
        .array(z.enum(["NONE", "EMPLOYMENT", "HOUSING", "CREDIT", "ISSUES_ELECTIONS_POLITICS"]))
        .optional()
        .default([]),
      daily_budget: z
        .number()
        .int()
        .positive()
        .optional()
        .describe("Campaign Budget Optimization (CBO) daily budget in minor currency units (e.g. 5000 = $50.00)."),
      lifetime_budget: z
        .number()
        .int()
        .positive()
        .optional()
        .describe("CBO lifetime budget in minor currency units."),
      bid_strategy: z
        .enum([
          "LOWEST_COST_WITHOUT_CAP",
          "LOWEST_COST_WITH_BID_CAP",
          "COST_CAP",
          "LOWEST_COST_WITH_MIN_ROAS",
        ])
        .optional(),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    async ({
      ad_account_id,
      name,
      objective,
      status,
      special_ad_categories,
      daily_budget,
      lifetime_budget,
      bid_strategy,
      dry_run,
    }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        const categories = special_ad_categories.filter((c) => c !== "NONE");
        const body: Record<string, unknown> = {
          name,
          objective,
          status,
          special_ad_categories: categories,
          daily_budget,
          lifetime_budget,
          bid_strategy,
        };
        if (dry_run) {
          return client.createDryRun("POST", `${accountId}/campaigns`, body);
        }
        if (client.isDemoMode) {
          return {
            mode: "demo",
            id: `12021${Date.now().toString().slice(-10)}`,
            ad_account_id: accountId,
            ...body,
          };
        }
        return client.post(`${accountId}/campaigns`, body);
      }),
  );

  server.tool(
    "meta_update_campaign",
    "Update an existing campaign's name, status (ACTIVE/PAUSED/ARCHIVED), budget, or bid strategy. Supports dry_run=true.",
    {
      campaign_id: z.string().min(1),
      name: z.string().min(1).max(255).optional(),
      status: z.enum(ENTITY_STATUSES).optional(),
      daily_budget: z.number().int().positive().optional(),
      lifetime_budget: z.number().int().positive().optional(),
      bid_strategy: z
        .enum([
          "LOWEST_COST_WITHOUT_CAP",
          "LOWEST_COST_WITH_BID_CAP",
          "COST_CAP",
          "LOWEST_COST_WITH_MIN_ROAS",
        ])
        .optional(),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async ({ campaign_id, name, status, daily_budget, lifetime_budget, bid_strategy, dry_run }) =>
      runTool(async () => {
        const body: Record<string, unknown> = {
          name,
          status,
          daily_budget,
          lifetime_budget,
          bid_strategy,
        };
        const hasFields = Object.values(body).some((v) => v !== undefined);
        if (!hasFields) {
          throw new Error("Provide at least one field to update (name, status, daily_budget, lifetime_budget, bid_strategy).");
        }
        if (dry_run) {
          return client.createDryRun("POST", campaign_id, body);
        }
        if (client.isDemoMode) {
          return { mode: "demo", success: true, campaign_id, updated: body };
        }
        return client.post(campaign_id, body);
      }),
  );

  // ---------------------------------------------------------------------------
  // 3. AD SETS & TARGETING
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_list_adsets",
    "List ad sets for an ad account or a specific campaign.",
    {
      ad_account_id: z.string().optional(),
      campaign_id: z.string().optional().describe("If provided, lists ad sets belonging only to this campaign."),
      effective_status: z
        .array(z.enum(["ACTIVE", "PAUSED", "DELETED", "ARCHIVED", "IN_PROCESS", "WITH_ISSUES"]))
        .optional(),
      limit: z.number().int().min(1).max(200).optional().default(50),
      max_pages: z.number().int().min(1).max(10).optional().default(3),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, campaign_id, effective_status, limit, max_pages }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          let rows = campaign_id ? DEMO_ADSETS.filter((a) => a.campaign_id === campaign_id) : DEMO_ADSETS;
          if (effective_status?.length) {
            rows = rows.filter((a) => effective_status.includes(a.effective_status as never));
          }
          return { mode: "demo", count: rows.length, data: rows };
        }
        const parent = campaign_id ? campaign_id : client.resolveAccountId(ad_account_id);
        const params: Record<string, unknown> = {
          fields: DEFAULT_ADSET_FIELDS.join(","),
          limit,
        };
        if (effective_status?.length) params.effective_status = effective_status;
        const res = await client.fetchAllPages<Record<string, unknown>>(`${parent}/adsets`, params, max_pages);
        return {
          parent_id: parent,
          count: res.data.length,
          has_more: res.hasMore,
          next_cursor: res.nextCursor,
          data: res.data,
        };
      }),
  );

  server.tool(
    "meta_get_adset",
    "Get full details for a single ad set including targeting spec, optimization goal, schedule, and budget.",
    {
      adset_id: z.string().min(1),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ adset_id }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          const found = DEMO_ADSETS.find((a) => a.id === adset_id) ?? DEMO_ADSETS[0];
          return { mode: "demo", ...found };
        }
        return client.get(adset_id, { fields: DEFAULT_ADSET_FIELDS.join(",") });
      }),
  );

  server.tool(
    "meta_create_adset",
    "Create an ad set inside a campaign. Defaults to PAUSED for safety and supports dry_run=true.",
    {
      ad_account_id: z.string().optional(),
      campaign_id: z.string().min(1),
      name: z.string().min(1).max(255),
      optimization_goal: z
        .enum([
          "OFFSITE_CONVERSIONS",
          "LINK_CLICKS",
          "LANDING_PAGE_VIEWS",
          "IMPRESSIONS",
          "REACH",
          "LEAD_GENERATION",
          "THRUPLAY",
          "VALUE",
        ])
        .default("OFFSITE_CONVERSIONS"),
      billing_event: z.enum(["IMPRESSIONS", "LINK_CLICKS", "THRUPLAY"]).default("IMPRESSIONS"),
      targeting: z
        .record(z.unknown())
        .describe("Meta targeting spec JSON, e.g. { geo_locations: { countries: ['US'] }, age_min: 21, age_max: 55 }."),
      daily_budget: z.number().int().positive().optional().describe("In minor currency units (e.g. 2500 = $25.00)."),
      lifetime_budget: z.number().int().positive().optional(),
      bid_amount: z.number().int().positive().optional(),
      promoted_object: z.record(z.unknown()).optional().describe("e.g. { pixel_id: '...', custom_event_type: 'PURCHASE' }"),
      start_time: z.string().optional().describe("ISO-8601 timestamp"),
      end_time: z.string().optional().describe("ISO-8601 timestamp"),
      status: z.enum(["PAUSED", "ACTIVE"]).optional().default("PAUSED"),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    async ({
      ad_account_id,
      campaign_id,
      name,
      optimization_goal,
      billing_event,
      targeting,
      daily_budget,
      lifetime_budget,
      bid_amount,
      promoted_object,
      start_time,
      end_time,
      status,
      dry_run,
    }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        const body: Record<string, unknown> = {
          campaign_id,
          name,
          optimization_goal,
          billing_event,
          targeting,
          daily_budget,
          lifetime_budget,
          bid_amount,
          promoted_object,
          start_time,
          end_time,
          status,
        };
        if (dry_run) {
          return client.createDryRun("POST", `${accountId}/adsets`, body);
        }
        if (client.isDemoMode) {
          return {
            mode: "demo",
            id: `12022${Date.now().toString().slice(-10)}`,
            ad_account_id: accountId,
            ...body,
          };
        }
        return client.post(`${accountId}/adsets`, body);
      }),
  );

  server.tool(
    "meta_update_adset",
    "Update an ad set's name, status, daily/lifetime budget, bid_amount, end_time, or targeting spec. Supports dry_run=true.",
    {
      adset_id: z.string().min(1),
      name: z.string().min(1).max(255).optional(),
      status: z.enum(ENTITY_STATUSES).optional(),
      daily_budget: z.number().int().positive().optional(),
      lifetime_budget: z.number().int().positive().optional(),
      bid_amount: z.number().int().positive().optional(),
      end_time: z.string().optional(),
      targeting: z.record(z.unknown()).optional(),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async ({ adset_id, name, status, daily_budget, lifetime_budget, bid_amount, end_time, targeting, dry_run }) =>
      runTool(async () => {
        const body: Record<string, unknown> = {
          name,
          status,
          daily_budget,
          lifetime_budget,
          bid_amount,
          end_time,
          targeting,
        };
        if (!Object.values(body).some((v) => v !== undefined)) {
          throw new Error("Provide at least one field to update on the ad set.");
        }
        if (dry_run) {
          return client.createDryRun("POST", adset_id, body);
        }
        if (client.isDemoMode) {
          return { mode: "demo", success: true, adset_id, updated: body };
        }
        return client.post(adset_id, body);
      }),
  );

  server.tool(
    "meta_search_targeting",
    "Search Meta's targeting taxonomy for interests, geos, job titles, employers, or locales.",
    {
      query: z.string().min(1),
      type: z
        .enum([
          "adinterest",
          "adinterestsuggestion",
          "adgeolocation",
          "adworkemployer",
          "adworkposition",
          "adlocale",
        ])
        .default("adinterest"),
      location_types: z
        .array(z.enum(["country", "region", "city", "zip", "geo_market"]))
        .optional()
        .describe("Used when type=adgeolocation."),
      limit: z.number().int().min(1).max(100).optional().default(20),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ query, type, location_types, limit }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          return {
            mode: "demo",
            type,
            query,
            data: [
              {
                id: "6003139266461",
                name: `${query} (Demo Targeting Match)`,
                audience_size_lower_bound: 14500000,
                audience_size_upper_bound: 17200000,
                path: ["Interests", "Business and industry", "Technology"],
              },
            ],
          };
        }
        const params: Record<string, unknown> = { type, q: query, limit };
        if (type === "adinterestsuggestion") {
          delete params.q;
          params.interest_list = [query];
        }
        if (location_types?.length) params.location_types = location_types;
        return client.get("search", params);
      }),
  );

  server.tool(
    "meta_estimate_reach",
    "Estimate potential audience size for a given Meta targeting specification before launching an ad set.",
    {
      ad_account_id: z.string().optional(),
      targeting_spec: z
        .record(z.unknown())
        .describe("Meta targeting spec JSON, e.g. { geo_locations: { countries: ['US'] }, age_min: 25, age_max: 54 }."),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, targeting_spec }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          return {
            mode: "demo",
            ad_account_id: accountId,
            targeting_spec,
            data: {
              users_lower_bound: 112000000,
              users_upper_bound: 131800000,
              estimate_ready: true,
            },
          };
        }
        return client.get(`${accountId}/reachestimate`, { targeting_spec });
      }),
  );

  // ---------------------------------------------------------------------------
  // 4. ADS & CREATIVES
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_list_ads",
    "List ads across an ad account, a specific campaign, or a specific ad set.",
    {
      ad_account_id: z.string().optional(),
      campaign_id: z.string().optional(),
      adset_id: z.string().optional(),
      effective_status: z
        .array(z.enum(["ACTIVE", "PAUSED", "DELETED", "ARCHIVED", "IN_PROCESS", "WITH_ISSUES"]))
        .optional(),
      limit: z.number().int().min(1).max(200).optional().default(50),
      max_pages: z.number().int().min(1).max(10).optional().default(3),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, campaign_id, adset_id, effective_status, limit, max_pages }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          let rows = DEMO_ADS;
          if (adset_id) rows = rows.filter((a) => a.adset_id === adset_id);
          else if (campaign_id) rows = rows.filter((a) => a.campaign_id === campaign_id);
          if (effective_status?.length) {
            rows = rows.filter((a) => effective_status.includes(a.effective_status as never));
          }
          return { mode: "demo", count: rows.length, data: rows };
        }
        const parent = adset_id || campaign_id || client.resolveAccountId(ad_account_id);
        const params: Record<string, unknown> = {
          fields: DEFAULT_AD_FIELDS.join(","),
          limit,
        };
        if (effective_status?.length) params.effective_status = effective_status;
        const res = await client.fetchAllPages<Record<string, unknown>>(`${parent}/ads`, params, max_pages);
        return {
          parent_id: parent,
          count: res.data.length,
          has_more: res.hasMore,
          next_cursor: res.nextCursor,
          data: res.data,
        };
      }),
  );

  server.tool(
    "meta_get_ad",
    "Get full details and creative metadata for a specific ad ID.",
    {
      ad_id: z.string().min(1),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_id }) =>
      runTool(async () => {
        if (client.isDemoMode) {
          const found = DEMO_ADS.find((a) => a.id === ad_id) ?? DEMO_ADS[0];
          return { mode: "demo", ...found };
        }
        return client.get(ad_id, { fields: DEFAULT_AD_FIELDS.join(",") });
      }),
  );

  server.tool(
    "meta_create_ad_creative",
    "Create a Meta link/image ad creative using object_story_spec. Supports dry_run=true.",
    {
      ad_account_id: z.string().optional(),
      name: z.string().min(1).max(255),
      page_id: z.string().min(1).describe("Facebook Page ID that publishes the ad."),
      instagram_actor_id: z.string().optional().describe("Optional linked Instagram Business Account ID."),
      link: z.string().url().describe("Destination landing page URL."),
      message: z.string().min(1).describe("Primary ad copy text."),
      headline: z.string().optional().describe("Link headline."),
      description: z.string().optional().describe("Secondary link description."),
      image_hash: z.string().optional().describe("Uploaded Meta ad image hash (from meta_list_ad_images)."),
      call_to_action_type: z
        .enum([
          "LEARN_MORE",
          "SHOP_NOW",
          "SIGN_UP",
          "DOWNLOAD",
          "GET_QUOTE",
          "BOOK_TRAVEL",
          "CONTACT_US",
          "SUBSCRIBE",
        ])
        .optional()
        .default("LEARN_MORE"),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    async ({
      ad_account_id,
      name,
      page_id,
      instagram_actor_id,
      link,
      message,
      headline,
      description,
      image_hash,
      call_to_action_type,
      dry_run,
    }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        const link_data: Record<string, unknown> = {
          link,
          message,
          call_to_action: { type: call_to_action_type, value: { link } },
        };
        if (headline) link_data.name = headline;
        if (description) link_data.description = description;
        if (image_hash) link_data.image_hash = image_hash;

        const object_story_spec: Record<string, unknown> = {
          page_id,
          link_data,
        };
        if (instagram_actor_id) object_story_spec.instagram_actor_id = instagram_actor_id;

        const body: Record<string, unknown> = { name, object_story_spec };
        if (dry_run) {
          return client.createDryRun("POST", `${accountId}/adcreatives`, body);
        }
        if (client.isDemoMode) {
          return {
            mode: "demo",
            id: `12024${Date.now().toString().slice(-10)}`,
            ad_account_id: accountId,
            ...body,
          };
        }
        return client.post(`${accountId}/adcreatives`, body);
      }),
  );

  server.tool(
    "meta_create_ad",
    "Create an ad inside an ad set referencing an existing creative ID. Defaults to PAUSED and supports dry_run=true.",
    {
      ad_account_id: z.string().optional(),
      adset_id: z.string().min(1),
      name: z.string().min(1).max(255),
      creative_id: z.string().min(1),
      status: z.enum(["PAUSED", "ACTIVE"]).optional().default("PAUSED"),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
    async ({ ad_account_id, adset_id, name, creative_id, status, dry_run }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        const body: Record<string, unknown> = {
          name,
          adset_id,
          creative: { creative_id },
          status,
        };
        if (dry_run) {
          return client.createDryRun("POST", `${accountId}/ads`, body);
        }
        if (client.isDemoMode) {
          return {
            mode: "demo",
            id: `12023${Date.now().toString().slice(-10)}`,
            ad_account_id: accountId,
            ...body,
          };
        }
        return client.post(`${accountId}/ads`, body);
      }),
  );

  server.tool(
    "meta_update_ad",
    "Update an existing ad's name, status (ACTIVE/PAUSED/ARCHIVED), or creative_id. Supports dry_run=true.",
    {
      ad_id: z.string().min(1),
      name: z.string().min(1).max(255).optional(),
      status: z.enum(ENTITY_STATUSES).optional(),
      creative_id: z.string().optional(),
      dry_run: z.boolean().optional().default(false),
    },
    { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async ({ ad_id, name, status, creative_id, dry_run }) =>
      runTool(async () => {
        const body: Record<string, unknown> = {
          name,
          status,
          creative: creative_id ? { creative_id } : undefined,
        };
        if (!Object.values(body).some((v) => v !== undefined)) {
          throw new Error("Provide at least one field to update (name, status, creative_id).");
        }
        if (dry_run) {
          return client.createDryRun("POST", ad_id, body);
        }
        if (client.isDemoMode) {
          return { mode: "demo", success: true, ad_id, updated: body };
        }
        return client.post(ad_id, body);
      }),
  );

  server.tool(
    "meta_list_ad_images",
    "List uploaded ad images and their hashes for an ad account.",
    {
      ad_account_id: z.string().optional(),
      limit: z.number().int().min(1).max(100).optional().default(25),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, limit }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          return { mode: "demo", ad_account_id: accountId, count: DEMO_AD_IMAGES.length, data: DEMO_AD_IMAGES };
        }
        const res = await client.get<MetaListResponse<Record<string, unknown>>>(`${accountId}/adimages`, {
          fields: "hash,name,url,width,height,created_time",
          limit,
        });
        return { ad_account_id: accountId, count: res.data?.length ?? 0, data: res.data ?? [] };
      }),
  );

  // ---------------------------------------------------------------------------
  // 5. INSIGHTS, REPORTING & AUTOMATED AUDIT
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_get_insights",
    "Fetch Meta Ads performance insights at account, campaign, adset, or ad level with optional breakdowns, attribution windows, and automatic blended ROAS/CPA/CTR summary.",
    {
      object_id: z
        .string()
        .optional()
        .describe("Ad account ID (act_...), campaign ID, adset ID, or ad ID. Defaults to META_AD_ACCOUNT_ID."),
      level: z.enum(["account", "campaign", "adset", "ad"]).optional().default("campaign"),
      date_preset: z.enum(DATE_PRESETS).optional().default("last_30d"),
      since: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("Start date YYYY-MM-DD (overrides date_preset when paired with until)."),
      until: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("End date YYYY-MM-DD."),
      time_increment: z
        .union([z.number().int().min(1).max(90), z.literal("monthly"), z.literal("all_days")])
        .optional()
        .describe("1 for daily, 7 for weekly, 'monthly', or 'all_days'."),
      breakdowns: z
        .array(
          z.enum([
            "age",
            "gender",
            "country",
            "region",
            "publisher_platform",
            "platform_position",
            "device_platform",
          ]),
        )
        .optional(),
      fields: z.array(z.string()).optional(),
      limit: z.number().int().min(1).max(500).optional().default(100),
      max_pages: z.number().int().min(1).max(10).optional().default(3),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ object_id, level, date_preset, since, until, time_increment, breakdowns, fields, limit, max_pages }) =>
      runTool(async () => {
        const targetId = object_id
          ? /^\d+$/.test(object_id) && level === "account"
            ? `act_${object_id}`
            : object_id
          : client.resolveAccountId();

        if (client.isDemoMode) {
          return {
            mode: "demo",
            object_id: targetId,
            level,
            summary: summarizeInsights(DEMO_INSIGHTS_BY_CAMPAIGN),
            data: DEMO_INSIGHTS_BY_CAMPAIGN,
          };
        }

        const params: Record<string, unknown> = {
          level,
          fields: (fields?.length ? fields : DEFAULT_INSIGHT_FIELDS).join(","),
          limit,
        };
        if (since && until) {
          params.time_range = { since, until };
        } else {
          params.date_preset = date_preset;
        }
        if (time_increment !== undefined) params.time_increment = time_increment;
        if (breakdowns?.length) params.breakdowns = breakdowns.join(",");

        const res = await client.fetchAllPages<MetaInsightRow>(`${targetId}/insights`, params, max_pages);
        return {
          object_id: targetId,
          level,
          summary: summarizeInsights(res.data),
          has_more: res.hasMore,
          next_cursor: res.nextCursor,
          data: res.data,
        };
      }),
  );

  server.tool(
    "meta_audit_account_performance",
    "Run an automated performance audit on a Meta Ad Account: computes blended ROAS/CPA/CTR/CPM, flags creative fatigue (high frequency), zero-conversion spend bleed, low-CTR ads, and scaling winners.",
    {
      ad_account_id: z.string().optional(),
      date_preset: z.enum(DATE_PRESETS).optional().default("last_30d"),
      level: z.enum(["campaign", "adset", "ad"]).optional().default("campaign"),
      fatigue_frequency_threshold: z.number().positive().optional().default(3.5),
      low_ctr_threshold_pct: z.number().positive().optional().default(0.8),
      zero_conversion_spend_threshold: z.number().positive().optional().default(150),
      min_scale_roas: z.number().positive().optional().default(3.0),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({
      ad_account_id,
      date_preset,
      level,
      fatigue_frequency_threshold,
      low_ctr_threshold_pct,
      zero_conversion_spend_threshold,
      min_scale_roas,
    }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        let rows: MetaInsightRow[];
        if (client.isDemoMode) {
          rows = DEMO_INSIGHTS_BY_CAMPAIGN;
        } else {
          const res = await client.fetchAllPages<MetaInsightRow>(
            `${accountId}/insights`,
            {
              level,
              date_preset,
              fields: DEFAULT_INSIGHT_FIELDS.join(","),
              limit: 200,
            },
            3,
          );
          rows = res.data;
        }

        const summary = summarizeInsights(rows);
        const findings = buildAuditFindings(rows, {
          fatigueFrequencyThreshold: fatigue_frequency_threshold,
          lowCtrThresholdPct: low_ctr_threshold_pct,
          zeroConversionSpendThreshold: zero_conversion_spend_threshold,
          minScaleRoas: min_scale_roas,
        });

        return {
          mode: client.isDemoMode ? "demo" : "live",
          ad_account_id: accountId,
          date_preset,
          level,
          summary,
          findings_count: {
            critical: findings.filter((f) => f.severity === "critical").length,
            warning: findings.filter((f) => f.severity === "warning").length,
            info: findings.filter((f) => f.severity === "info").length,
          },
          findings,
        };
      }),
  );

  // ---------------------------------------------------------------------------
  // 6. AUDIENCES & PIXELS
  // ---------------------------------------------------------------------------

  server.tool(
    "meta_list_custom_audiences",
    "List custom audiences and lookalike audiences for an ad account.",
    {
      ad_account_id: z.string().optional(),
      limit: z.number().int().min(1).max(200).optional().default(50),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, limit }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          return {
            mode: "demo",
            ad_account_id: accountId,
            count: DEMO_CUSTOM_AUDIENCES.length,
            data: DEMO_CUSTOM_AUDIENCES,
          };
        }
        const res = await client.get<MetaListResponse<Record<string, unknown>>>(`${accountId}/customaudiences`, {
          fields:
            "id,name,subtype,approximate_count_lower_bound,approximate_count_upper_bound,delivery_status,operation_status,time_updated",
          limit,
        });
        return { ad_account_id: accountId, count: res.data?.length ?? 0, data: res.data ?? [] };
      }),
  );

  server.tool(
    "meta_list_pixels",
    "List Meta Pixels (Datasets) attached to an ad account for conversion tracking.",
    {
      ad_account_id: z.string().optional(),
      limit: z.number().int().min(1).max(100).optional().default(25),
    },
    { readOnlyHint: true, openWorldHint: true },
    async ({ ad_account_id, limit }) =>
      runTool(async () => {
        const accountId = client.resolveAccountId(ad_account_id);
        if (client.isDemoMode) {
          return { mode: "demo", ad_account_id: accountId, count: DEMO_PIXELS.length, data: DEMO_PIXELS };
        }
        const res = await client.get<MetaListResponse<Record<string, unknown>>>(`${accountId}/adspixels`, {
          fields: "id,name,last_fired_time,is_unavailable,data_use_setting,creation_time",
          limit,
        });
        return { ad_account_id: accountId, count: res.data?.length ?? 0, data: res.data ?? [] };
      }),
  );

  // ---------------------------------------------------------------------------
  // MCP RESOURCES
  // ---------------------------------------------------------------------------

  server.resource(
    "config-status",
    "meta-ads://config/status",
    { description: "Current Meta Ads MCP configuration status (non-secret) and rate-limit snapshot." },
    async () => ({
      contents: [
        {
          uri: "meta-ads://config/status",
          mimeType: "application/json",
          text: JSON.stringify(
            {
              api_version: client.config.apiVersion,
              base_url: client.config.baseUrl,
              demo_mode: client.isDemoMode,
              token_configured: Boolean(client.config.accessToken),
              default_ad_account_id: client.config.defaultAdAccountId ?? null,
              rate_limits: client.getRateLimitSnapshot() ?? null,
            },
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.resource(
    "odax-objectives",
    "meta-ads://reference/objectives",
    { description: "Reference table of Meta ODAX campaign objectives and matching optimization goals." },
    async () => ({
      contents: [
        {
          uri: "meta-ads://reference/objectives",
          mimeType: "application/json",
          text: JSON.stringify(
            {
              OUTCOME_AWARENESS: ["REACH", "IMPRESSIONS", "THRUPLAY"],
              OUTCOME_TRAFFIC: ["LINK_CLICKS", "LANDING_PAGE_VIEWS"],
              OUTCOME_ENGAGEMENT: ["THRUPLAY", "IMPRESSIONS", "OFFSITE_CONVERSIONS"],
              OUTCOME_LEADS: ["LEAD_GENERATION", "OFFSITE_CONVERSIONS"],
              OUTCOME_APP_PROMOTION: ["APP_INSTALLS", "OFFSITE_CONVERSIONS"],
              OUTCOME_SALES: ["OFFSITE_CONVERSIONS", "VALUE"],
            },
            null,
            2,
          ),
        },
      ],
    }),
  );

  // ---------------------------------------------------------------------------
  // MCP PROMPTS
  // ---------------------------------------------------------------------------

  server.prompt(
    "audit-ad-account",
    "Run a full Meta Ads account health & ROAS optimization audit.",
    { ad_account_id: z.string().optional(), date_preset: z.string().optional() },
    ({ ad_account_id, date_preset }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Audit Meta Ad Account ${ad_account_id ?? "(default account)"} for ${date_preset ?? "last_30d"}.
1. Call meta_get_ad_account and meta_audit_account_performance.
2. Call meta_list_campaigns and meta_get_insights at campaign and ad levels.
3. Produce a prioritized action plan separating:
   - Immediate budget cuts (zero-conversion bleed)
   - Creative refreshes (frequency > 3.5 or CTR < 0.8%)
   - Safe 15-20% budget increases on top ROAS winners.`,
          },
        },
      ],
    }),
  );

  server.prompt(
    "draft-campaign-plan",
    "Draft a safe, dry-run Meta Ads campaign structure before publishing.",
    {
      goal: z.string().describe("Business goal, e.g. e-commerce purchases or B2B SaaS demos"),
      daily_budget_usd: z.string().describe("Daily budget in USD"),
    },
    ({ goal, daily_budget_usd }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Design a Meta Ads campaign for: ${goal} with a daily budget of $${daily_budget_usd}.
1. Call meta_list_pages, meta_list_pixels, and meta_list_custom_audiences to inspect available assets.
2. Use meta_search_targeting and meta_estimate_reach to validate audience sizes.
3. Call meta_create_campaign and meta_create_adset with dry_run=true first so I can review exact payloads before going live.`,
          },
        },
      ],
    }),
  );

  return server;
}
