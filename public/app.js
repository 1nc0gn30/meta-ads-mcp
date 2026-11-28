// meta-ads-mcp Local-First Blank Vault, Storybook Guide & 24-Tool Workbench

const STORAGE_KEY = "meta_ads_mcp_local_vault_v1";
const SOLANA_TIP_ADDRESS = "GG2eQbVh8ut1BK6j1A2tz7pSySdLpD38BgyEhGcxdXoK";

// Optional Practice Demo Data (only loaded when the user explicitly clicks "Load Practice Demo")
const PRACTICE_DEMO = {
  accounts: [
    { id: "act_100200300400", name: "Practice Store — US Scale", account_status_label: "ACTIVE", currency: "USD", amount_spent: "4821590" },
    { id: "act_500600700800", name: "Practice Retargeting — Global", account_status_label: "ACTIVE", currency: "USD", amount_spent: "1290400" },
  ],
  campaigns: [
    { id: "120210000000001", name: "US | Prospecting | Advantage+ Shopping", objective: "OUTCOME_SALES", status: "ACTIVE", daily_budget: "50000" },
    { id: "120210000000002", name: "US | Retargeting | 30d Site Visitors", objective: "OUTCOME_SALES", status: "ACTIVE", daily_budget: "18000" },
    { id: "120210000000003", name: "US | Top-of-Funnel | Video Awareness Test", objective: "OUTCOME_AWARENESS", status: "ACTIVE", daily_budget: "15000" },
    { id: "120210000000004", name: "US | Lead Gen | B2B Demo", objective: "OUTCOME_LEADS", status: "PAUSED", daily_budget: "20000" },
  ],
  insights: [
    {
      campaign_id: "120210000000001",
      campaign_name: "US | Prospecting | Advantage+ Shopping",
      impressions: "612400",
      frequency: "1.90",
      clicks: "14085",
      ctr: "2.30",
      spend: "14789.25",
      actions: [{ action_type: "purchase", value: "412" }],
      action_values: [{ action_type: "purchase", value: "51500.00" }],
      purchase_roas: [{ action_type: "omni_purchase", value: "3.48" }],
    },
    {
      campaign_id: "120210000000002",
      campaign_name: "US | Retargeting | 30d Site Visitors",
      impressions: "188500",
      frequency: "4.80",
      clicks: "3204",
      ctr: "1.70",
      spend: "5190.48",
      actions: [{ action_type: "purchase", value: "154" }],
      action_values: [{ action_type: "purchase", value: "21560.00" }],
      purchase_roas: [{ action_type: "omni_purchase", value: "4.15" }],
    },
    {
      campaign_id: "120210000000003",
      campaign_name: "US | Top-of-Funnel | Video Awareness Test",
      impressions: "210000",
      frequency: "1.45",
      clicks: "945",
      ctr: "0.45",
      spend: "3893.40",
      actions: [],
      action_values: [],
      purchase_roas: [],
    },
  ],
};

// 6-Page Kids-Book Style Interactive Course ("Pip & The Ad Robot")
const STORY_PAGES = [
  {
    page: "Page 1 of 6 · Welcome!",
    title: "Meet Pip & The Polite Ad Robot",
    copy: "Imagine you have a tiny robot helper named Pip who can read your Meta Ads scoreboard and help you build ads. Pip uses a universal plug called MCP (Model Context Protocol), which means Claude, Cursor, Windsurf, and Antigravity all know how to talk to Pip!",
    tip: "<strong>Good to know:</strong> Pip NEVER guesses or spends money behind your back. You are always the captain.",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Friendly blue robot Pip waving beside a glowing scoreboard">
      <rect width="360" height="250" rx="18" fill="#EEF6FF"/>
      <circle cx="290" cy="54" r="28" fill="#FDE68A"/>
      <rect x="44" y="196" width="272" height="16" rx="8" fill="#DBEAFE"/>
      <!-- Robot body -->
      <rect x="122" y="92" width="116" height="96" rx="22" fill="#2F81F7"/>
      <rect x="138" y="110" width="84" height="44" rx="12" fill="#0F172A"/>
      <circle cx="164" cy="132" r="7" fill="#38BDF8"/>
      <circle cx="196" cy="132" r="7" fill="#38BDF8"/>
      <path d="M168 144 Q180 152 192 144" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Antenna -->
      <line x1="180" y1="92" x2="180" y2="66" stroke="#1D4ED8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="180" cy="58" r="10" fill="#F59E0B"/>
      <!-- Waving arm -->
      <path d="M122 132 Q84 126 76 92" stroke="#1D4ED8" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="74" cy="86" r="10" fill="#F59E0B"/>
      <!-- Right arm -->
      <path d="M238 132 Q272 138 278 164" stroke="#1D4ED8" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="280" cy="168" r="10" fill="#F59E0B"/>
    </svg>`,
    actionLabel: null,
  },
  {
    page: "Page 2 of 6 · The Secret Pocket",
    title: "Keep Your Magic Key Safe at Home",
    copy: "To talk to Meta, Pip needs a special password called a Meta Access Token. Think of it like your house key! You should NEVER post it on GitHub or paste it on a random website. Instead, keep it in your own private pocket: either your browser's Local Vault right here, or a locked folder on your computer.",
    tip: "<strong>Secret Pocket Rule:</strong> On your computer, we lock the file with <code>chmod 600</code> so only YOU can open it — and we put it in <code>.gitignore</code> so it never sneaks into GitHub.",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Golden key tucked safely inside a locked cobalt treasure vault">
      <rect width="360" height="250" rx="18" fill="#FEF9C3"/>
      <!-- Safe box -->
      <rect x="108" y="64" width="144" height="128" rx="20" fill="#1E3A8A"/>
      <rect x="122" y="78" width="116" height="100" rx="12" fill="#2F81F7"/>
      <circle cx="180" cy="128" r="28" fill="#0F172A"/>
      <circle cx="180" cy="128" r="14" fill="#F59E0B"/>
      <!-- Golden key -->
      <circle cx="80" cy="128" r="18" fill="none" stroke="#D97706" stroke-width="8"/>
      <line x1="98" y1="128" x2="148" y2="128" stroke="#D97706" stroke-width="8" stroke-linecap="round"/>
      <line x1="128" y1="128" x2="128" y2="142" stroke="#D97706" stroke-width="6" stroke-linecap="round"/>
      <!-- Sparkles -->
      <circle cx="284" cy="78" r="7" fill="#22C55E"/>
      <circle cx="298" cy="108" r="5" fill="#F59E0B"/>
    </svg>`,
    actionLabel: "Open My Local Vault",
    actionTab: "vault",
  },
  {
    page: "Page 3 of 6 · Finding Your Mailbox",
    title: "Find Your Ad Account Number (act_...)",
    copy: "Every Meta Ads account has its own mailbox number that starts with act_, like act_1234567890. You can find it in the top-left dropdown of Meta Ads Manager (or right in the URL after act=). Even if you forget to type 'act_', Pip adds it for you automatically!",
    tip: "<strong>Where to get your token:</strong> Open Meta Business Settings → System Users → Generate Token with <code>ads_read</code> and <code>ads_management</code>.",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Friendly blue mailbox labeled act_123456">
      <rect width="360" height="250" rx="18" fill="#ECFDF5"/>
      <rect x="168" y="156" width="24" height="68" rx="6" fill="#92400E"/>
      <path d="M96 156 L96 102 Q96 66 132 66 L228 66 Q264 66 264 102 L264 156 Z" fill="#2F81F7"/>
      <rect x="116" y="96" width="128" height="36" rx="8" fill="#FFFFFF"/>
      <text x="180" y="120" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#0F172A">act_123456</text>
      <!-- Red flag -->
      <line x1="252" y1="106" x2="252" y2="54" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
      <rect x="252" y="54" width="32" height="18" rx="4" fill="#EF4444"/>
    </svg>`,
    actionLabel: null,
  },
  {
    page: "Page 4 of 6 · The Safety Helmet",
    title: "Practice Without Spending a Penny",
    copy: "Before riding a bike, you put on a helmet! Pip has TWO built-in safety helmets: First, every new campaign or ad Pip creates starts PAUSED. Second, you can turn on dry_run=true to see the exact blueprint Pip would send to Meta — with zero live changes.",
    tip: "<strong>Try it safely:</strong> Whenever you ask your AI agent to create or edit an ad, just say: <em>\"Use dry_run=true first so I can check it!\"</em>",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Bright yellow safety helmet with a green shield checkmark">
      <rect width="360" height="250" rx="18" fill="#FFF7ED"/>
      <!-- Helmet dome -->
      <path d="M92 152 A88 84 0 0 1 268 152 Z" fill="#F59E0B"/>
      <rect x="78" y="148" width="204" height="22" rx="11" fill="#D97706"/>
      <rect x="166" y="72" width="28" height="76" rx="8" fill="#FDE68A"/>
      <!-- Green Shield -->
      <path d="M250 132 L292 146 L292 178 Q292 204 250 220 Q208 204 208 178 L208 146 Z" fill="#22C55E"/>
      <path d="M234 176 L246 188 L268 162" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    actionLabel: "Try Dry-Run in Playground",
    actionTab: "playground",
  },
  {
    page: "Page 5 of 6 · Let Your AI Set It Up",
    title: "Ask Your AI Agent to Build the Safe Spot",
    copy: "Don't like typing terminal commands? No problem! In the 'My Local Vault' tab, click 'Copy Agent Safe-Vault Prompt' and paste it into Claude, Cursor, Windsurf, or Antigravity. Your AI agent will create the private folder, lock the permissions, and wire up the MCP server for you!",
    tip: "<strong>Zero stress:</strong> You can also download our <code>setup-safe-vault.sh</code> helper script with one click.",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Sparkling AI wand building a clean config card">
      <rect width="360" height="250" rx="18" fill="#EEF2FF"/>
      <rect x="74" y="54" width="212" height="142" rx="16" fill="#0F172A"/>
      <circle cx="98" cy="76" r="6" fill="#EF4444"/>
      <circle cx="116" cy="76" r="6" fill="#F59E0B"/>
      <circle cx="134" cy="76" r="6" fill="#22C55E"/>
      <rect x="94" y="100" width="124" height="12" rx="6" fill="#38BDF8"/>
      <rect x="94" y="124" width="164" height="12" rx="6" fill="#22C55E"/>
      <rect x="94" y="148" width="96" height="12" rx="6" fill="#F59E0B"/>
      <circle cx="292" cy="64" r="14" fill="#F59E0B"/>
    </svg>`,
    actionLabel: "Copy AI Agent Vault Prompt",
    actionTab: "vault",
  },
  {
    page: "Page 6 of 6 · Ready to Go!",
    title: "You're Officially Ready — Pick Your Path!",
    copy: "Hooray! You now know how Pip works, where to keep your keys safe, and how dry_run protects your budget. You can either fill out your blank Local Vault right now, or load our optional Practice Demo to click around and test the ROAS Audit first.",
    tip: "<strong>Anytime review:</strong> You can always come back to this Storybook Guide using the golden <strong>Friendly Guide</strong> button in the top bar.",
    art: `<svg viewBox="0 0 360 250" role="img" aria-label="Celebration rocket launching with golden stars">
      <rect width="360" height="250" rx="18" fill="#F0FDF4"/>
      <!-- Stars -->
      <circle cx="76" cy="66" r="8" fill="#F59E0B"/>
      <circle cx="284" cy="76" r="10" fill="#2F81F7"/>
      <circle cx="268" cy="186" r="7" fill="#22C55E"/>
      <!-- Rocket -->
      <path d="M180 42 Q216 86 212 154 L148 154 Q144 86 180 42 Z" fill="#2F81F7"/>
      <circle cx="180" cy="108" r="18" fill="#FFFFFF"/>
      <circle cx="180" cy="108" r="10" fill="#38BDF8"/>
      <path d="M148 134 L120 166 L148 162 Z" fill="#EF4444"/>
      <path d="M212 134 L240 166 L212 162 Z" fill="#EF4444"/>
      <path d="M164 156 Q180 206 196 156 Z" fill="#F59E0B"/>
    </svg>`,
    actionLabel: "Go Fill Out My Local Vault",
    actionTab: "vault",
    secondaryDemo: true,
  },
];

// All 24 MCP Tools
const TOOLS = [
  { name: "meta_check_auth", kind: "read", desc: "Verify token validity, granted permissions, API version, and default account.", fields: [] },
  { name: "meta_list_ad_accounts", kind: "read", desc: "List accessible Meta Ad Accounts with currency, status, and spend cap.", fields: [{ key: "limit", label: "limit", type: "number", value: 25 }] },
  { name: "meta_get_ad_account", kind: "read", desc: "Fetch metadata, balance, and funding details for an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }] },
  { name: "meta_list_pages", kind: "read", desc: "List Facebook Pages and linked Instagram Business Accounts.", fields: [{ key: "limit", label: "limit", type: "number", value: 25 }] },
  { name: "meta_list_campaigns", kind: "read", desc: "List campaigns in an ad account with status filtering.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }, { key: "limit", label: "limit", type: "number", value: 50 }] },
  { name: "meta_get_campaign", kind: "read", desc: "Retrieve full configuration and budget for a single campaign.", fields: [{ key: "campaign_id", label: "campaign_id", type: "text", value: "" }] },
  {
    name: "meta_create_campaign",
    kind: "write",
    desc: "Create an ODAX campaign. Defaults to PAUSED for safety; supports dry_run=true.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "name", label: "name", type: "text", value: "My First Safe Campaign" },
      { key: "objective", label: "objective", type: "select", value: "OUTCOME_SALES", options: ["OUTCOME_SALES", "OUTCOME_LEADS", "OUTCOME_TRAFFIC", "OUTCOME_AWARENESS", "OUTCOME_ENGAGEMENT", "OUTCOME_APP_PROMOTION"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 2500 },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE"] },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_update_campaign",
    kind: "write",
    desc: "Update campaign status, name, daily budget, or bid strategy.",
    fields: [
      { key: "campaign_id", label: "campaign_id", type: "text", value: "" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 2500 },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  { name: "meta_list_adsets", kind: "read", desc: "List ad sets for an ad account or a specific campaign.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }, { key: "campaign_id", label: "campaign_id (optional)", type: "text", value: "" }] },
  { name: "meta_get_adset", kind: "read", desc: "Get full details including targeting spec and schedule for an ad set.", fields: [{ key: "adset_id", label: "adset_id", type: "text", value: "" }] },
  {
    name: "meta_create_adset",
    kind: "write",
    desc: "Create an ad set inside a campaign. Defaults to PAUSED with dry_run support.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "campaign_id", label: "campaign_id", type: "text", value: "" },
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
      { key: "adset_id", label: "adset_id", type: "text", value: "" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "daily_budget", label: "daily_budget (cents)", type: "number", value: 2500 },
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
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "countries", label: "countries (CSV)", type: "text", value: "US" },
    ],
  },
  { name: "meta_list_ads", kind: "read", desc: "List ads across an account, campaign, or ad set.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }] },
  { name: "meta_get_ad", kind: "read", desc: "Get full details and linked creative for a specific ad ID.", fields: [{ key: "ad_id", label: "ad_id", type: "text", value: "" }] },
  {
    name: "meta_create_ad_creative",
    kind: "write",
    desc: "Create a link/image ad creative using object_story_spec.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "name", label: "name", type: "text", value: "My Creative V1" },
      { key: "page_id", label: "page_id", type: "text", value: "" },
      { key: "link", label: "link", type: "text", value: "https://example.com" },
      { key: "message", label: "message", type: "text", value: "Check out our latest offer." },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_create_ad",
    kind: "write",
    desc: "Create an ad inside an ad set referencing a creative ID.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "adset_id", label: "adset_id", type: "text", value: "" },
      { key: "name", label: "name", type: "text", value: "My First Ad" },
      { key: "creative_id", label: "creative_id", type: "text", value: "" },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  {
    name: "meta_update_ad",
    kind: "write",
    desc: "Update an existing ad's name, status, or creative_id.",
    fields: [
      { key: "ad_id", label: "ad_id", type: "text", value: "" },
      { key: "status", label: "status", type: "select", value: "PAUSED", options: ["PAUSED", "ACTIVE", "ARCHIVED"] },
      { key: "dry_run", label: "dry_run", type: "select", value: "true", options: ["true", "false"] },
    ],
  },
  { name: "meta_list_ad_images", kind: "read", desc: "List uploaded ad images and their hashes for an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }] },
  {
    name: "meta_get_insights",
    kind: "read",
    desc: "Pull performance insights with breakdowns and automatic blended ROAS/CPA/CTR summary.",
    fields: [
      { key: "object_id", label: "object_id", type: "text", value: "" },
      { key: "level", label: "level", type: "select", value: "campaign", options: ["account", "campaign", "adset", "ad"] },
      { key: "date_preset", label: "date_preset", type: "select", value: "last_30d", options: ["last_7d", "last_14d", "last_30d", "last_90d"] },
    ],
  },
  {
    name: "meta_audit_account_performance",
    kind: "read",
    desc: "Automated audit flagging creative fatigue, zero-conversion spend bleed, low CTR, and scaling winners.",
    fields: [
      { key: "ad_account_id", label: "ad_account_id", type: "text", value: "" },
      { key: "date_preset", label: "date_preset", type: "select", value: "last_30d", options: ["last_7d", "last_14d", "last_30d", "last_90d"] },
      { key: "fatigue_frequency_threshold", label: "fatigue_frequency_threshold", type: "number", value: 3.5 },
      { key: "min_scale_roas", label: "min_scale_roas", type: "number", value: 3.0 },
    ],
  },
  { name: "meta_list_custom_audiences", kind: "read", desc: "List custom and lookalike audiences with approximate count.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }] },
  { name: "meta_list_pixels", kind: "read", desc: "List Meta Pixels (Datasets) attached to an ad account.", fields: [{ key: "ad_account_id", label: "ad_account_id", type: "text", value: "" }] },
];

// Blank-first state
const state = {
  mode: "blank", // "blank" | "demo" | "live"
  vault: {
    workspace: "",
    accountId: "",
    token: "",
    pageId: "",
    pixelId: "",
    dailyCap: "",
    apiVersion: "v22.0",
  },
  accounts: [],
  campaigns: [],
  insights: [],
  storyPage: 0,
  selectedTool: "meta_create_campaign",
  selectedClient: "claude-desktop",
};

function loadVaultFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    state.vault = { ...state.vault, ...parsed };
    return Boolean(state.vault.workspace || state.vault.accountId || state.vault.token);
  } catch {
    return false;
  }
}

function saveVaultToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.vault));
}

function normAccount(id) {
  const clean = (id || state.vault.accountId || "").trim();
  if (!clean) return "";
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
    const id = r.campaign_id || "entity";
    const name = r.campaign_name || id;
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
        entity_name: name,
        metric: `frequency=${freq.toFixed(2)} (threshold=${opts.freq})`,
        recommendation: "Rotate fresh creative hooks or broaden audience targeting.",
      });
    }
    if (spend >= opts.bleed && purchases === 0) {
      findings.push({
        severity: "critical",
        category: "spend_bleed",
        entity_name: name,
        metric: `spend=${fmtMoney(spend)}, purchases=0`,
        recommendation: "Pause or re-allocate budget unless validated as upper-funnel brand lift.",
      });
    }
    if (ctr > 0 && ctr < opts.ctr && spend >= 50) {
      findings.push({
        severity: "warning",
        category: "low_ctr",
        entity_name: name,
        metric: `ctr=${ctr.toFixed(2)}% (threshold=${opts.ctr}%)`,
        recommendation: "Test stronger first-3-second hooks and native vertical creative.",
      });
    }
    if (roas >= opts.roas && spend >= 200 && freq < opts.freq) {
      findings.push({
        severity: "info",
        category: "winner_scale",
        entity_name: name,
        metric: `roas=${roas.toFixed(2)}x, spend=${fmtMoney(spend)}, freq=${freq.toFixed(2)}`,
        recommendation: "Scale budget by 15–20% every 48–72 hours while monitoring CPA.",
      });
    }
  }
  return findings;
}

async function metaFetch(endpoint, params = {}) {
  const ver = state.vault.apiVersion || "v22.0";
  const url = new URL(`https://graph.facebook.com/${ver}/${endpoint.replace(/^\/+/, "")}`);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, typeof v === "string" ? v : JSON.stringify(v));
    }
  }
  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${state.vault.token}`, Accept: "application/json" },
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data?.error?.error_user_msg || data?.error?.message || `HTTP ${res.status}`);
  }
  return data;
}

// Render Vault form & Agent Safe-Spot Prompt
function syncVaultInputs() {
  document.getElementById("v-workspace").value = state.vault.workspace;
  document.getElementById("v-account").value = state.vault.accountId;
  document.getElementById("v-token").value = state.vault.token;
  document.getElementById("v-page").value = state.vault.pageId;
  document.getElementById("v-pixel").value = state.vault.pixelId;
  document.getElementById("v-cap").value = state.vault.dailyCap;
  document.getElementById("v-version").value = state.vault.apiVersion || "v22.0";

  const hasSaved = Boolean(state.vault.workspace || state.vault.accountId || state.vault.token);
  document.getElementById("vault-saved-badge").textContent = hasSaved ? "Saved Locally" : "Blank Vault";
  document.getElementById("kpi-vault-state").textContent = hasSaved ? "Saved" : "Blank";
  document.getElementById("kpi-vault-meta").textContent = hasSaved
    ? `${state.vault.workspace || "Local Profile"} · browser localStorage`
    : "Saved only in this browser";

  const cfgAcc = document.getElementById("cfg-account");
  if (state.vault.accountId) cfgAcc.value = normAccount(state.vault.accountId);
}

function renderAgentVaultPrompt() {
  const os = document.getElementById("safe-os").value;
  const agent = document.getElementById("safe-client").value;
  const acc = normAccount(state.vault.accountId) || "act_YOUR_ACCOUNT_ID";
  const cap = state.vault.dailyCap || "50";
  const vaultPath = os === "windows" ? "%USERPROFILE%\\.meta-ads-mcp\\.env" : "~/.config/meta-ads-mcp/.env";
  const lockStep =
    os === "windows"
      ? "Restrict folder permissions with icacls so only my current Windows user can read it."
      : "Run chmod 700 ~/.config/meta-ads-mcp and chmod 600 ~/.config/meta-ads-mcp/.env so only my user account can read it.";

  const prompt = `Please set up a safe local secrets vault for meta-ads-mcp for ${agent}:
1. Clone https://github.com/1nc0gn30/meta-ads-mcp and run npm install && npm run build.
2. Create a private secrets file OUTSIDE any git repository at ${vaultPath} with:
   META_ACCESS_TOKEN=<ask me to paste privately or read from my secure store>
   META_AD_ACCOUNT_ID=${acc}
   META_API_VERSION=${state.vault.apiVersion || "v22.0"}
   META_DAILY_GUARDRAIL_USD=${cap}
3. ${lockStep}
4. Never print or log my META_ACCESS_TOKEN in chat, and ensure .env is in .gitignore.
5. Configure ${agent}'s MCP config to launch meta-ads-mcp using those values, and verify with meta_check_auth and a dry_run=true test.`;

  document.getElementById("agent-vault-prompt").textContent = prompt;
}

function renderStatusHeader() {
  const dot = document.getElementById("conn-dot");
  const label = document.getElementById("conn-status-label");
  const badge = document.getElementById("conn-account-badge");
  const heroDemoBtn = document.getElementById("hero-demo-toggle");
  const stripDemoBtn = document.getElementById("strip-demo-btn");

  dot.classList.remove("dot-ready", "dot-live");
  if (state.mode === "live") {
    dot.classList.add("dot-live");
    label.textContent = "Live Meta Marketing API Connected";
    badge.textContent = normAccount(state.vault.accountId) || "Live";
  } else if (state.mode === "demo") {
    dot.classList.add("dot-ready");
    label.textContent = "Practice Demo Loaded (Optional Sample Data)";
    badge.textContent = "act_100200300400 (Demo)";
    heroDemoBtn.textContent = "Clear Demo (Back to Blank)";
    stripDemoBtn.textContent = "Back to Blank";
  } else {
    const hasSaved = Boolean(state.vault.accountId || state.vault.token);
    if (hasSaved) dot.classList.add("dot-ready");
    label.textContent = hasSaved
      ? "Local Vault Saved — Click 'Test & Fetch Live Account' or Connect Your AI Agent"
      : "Blank Workspace — Ready for Your Details";
    badge.textContent = normAccount(state.vault.accountId) || "No account set";
    heroDemoBtn.textContent = "Load Practice Demo";
    stripDemoBtn.textContent = "Load Practice Demo";
  }
}

function renderStorybook() {
  const page = STORY_PAGES[state.storyPage];
  document.getElementById("story-page-num").textContent = page.page;
  document.getElementById("story-title").textContent = page.title;
  document.getElementById("story-copy").textContent = page.copy;
  document.getElementById("story-tip").innerHTML = page.tip;
  document.getElementById("story-art").innerHTML = page.art;
  document.getElementById("story-progress-label").textContent = `Chapter ${state.storyPage + 1} of ${STORY_PAGES.length}`;

  document.getElementById("story-prev").disabled = state.storyPage === 0;
  document.getElementById("story-next").textContent = state.storyPage === STORY_PAGES.length - 1 ? "Start Over" : "Next Page";

  document.getElementById("story-dots").innerHTML = STORY_PAGES.map(
    (_, idx) => `<button type="button" class="story-dot ${idx === state.storyPage ? "active" : idx < state.storyPage ? "done" : ""}" data-story-idx="${idx}" aria-label="Go to page ${idx + 1}">${idx + 1}</button>`,
  ).join("");

  document.querySelectorAll("[data-story-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.storyPage = Number(btn.dataset.storyIdx);
      renderStorybook();
    });
  });

  const actionRow = document.getElementById("story-action-row");
  let html = "";
  if (page.actionLabel && page.actionTab) {
    html += `<button type="button" class="story-btn story-btn-primary" data-story-jump="${page.actionTab}">${page.actionLabel}</button>`;
  }
  if (page.secondaryDemo) {
    html += `<button type="button" class="story-btn" id="story-demo-btn">Load Practice Demo</button>`;
  }
  actionRow.innerHTML = html;

  actionRow.querySelectorAll("[data-story-jump]").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.storyJump));
  });
  const demoBtn = document.getElementById("story-demo-btn");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      loadPracticeDemo();
      switchTab("overview");
    });
  }
}

function renderOverview() {
  const hasData = state.insights.length > 0 || state.campaigns.length > 0;
  document.getElementById("overview-empty").style.display = hasData ? "none" : "block";
  document.getElementById("overview-data").style.display = hasData ? "block" : "none";

  if (!hasData) {
    document.getElementById("kpi-spend").textContent = "—";
    document.getElementById("kpi-spend-meta").textContent = "Connect account or load demo";
    document.getElementById("kpi-roas").textContent = "—";
    document.getElementById("kpi-rev-meta").textContent = "No live spend loaded";
    return;
  }

  const sum = summarize(state.insights);
  document.getElementById("kpi-spend").textContent = fmtMoney(sum.total_spend);
  document.getElementById("kpi-spend-meta").textContent = `${state.campaigns.filter((c) => c.status === "ACTIVE").length} active campaigns`;
  document.getElementById("kpi-roas").textContent = `${sum.blended_roas.toFixed(2)}x`;
  document.getElementById("kpi-rev-meta").textContent = `${fmtMoney(sum.total_purchase_value)} purchase value`;

  document.getElementById("accounts-count-badge").textContent = `${state.accounts.length} account${state.accounts.length === 1 ? "" : "s"}`;
  document.getElementById("accounts-tbody").innerHTML = state.accounts
    .map(
      (a) => `<tr>
      <td><strong>${a.name}</strong><div class="mono" style="font-size:11px;color:var(--ink-3);">${a.id}</div></td>
      <td><span class="badge badge-green">${a.account_status_label || "ACTIVE"}</span></td>
      <td class="mono">${a.currency || "USD"}</td>
      <td class="mono">${fmtMoney((Number(a.amount_spent) || 0) / 100)}</td>
    </tr>`,
    )
    .join("");

  const maxSpend = Math.max(...state.insights.map((r) => Number(r.spend) || 0), 1);
  document.getElementById("spend-bars").innerHTML = state.insights
    .map((r) => {
      const spend = Number(r.spend) || 0;
      const pct = Math.max(4, Math.round((spend / maxSpend) * 100));
      const roas = r.purchase_roas?.[0]?.value ? `${Number(r.purchase_roas[0].value).toFixed(2)}x` : "0.00x";
      return `<div class="bar-row">
        <div style="font-size:13px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.campaign_name}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
        <div class="mono" style="font-size:12px;">${fmtMoney(spend)} · <span style="color:var(--green);">${roas}</span></div>
      </div>`;
    })
    .join("");

  const filter = document.getElementById("campaign-status-filter").value;
  const insightMap = new Map(state.insights.map((i) => [i.campaign_id, i]));
  const rows = state.campaigns.filter((c) => filter === "ALL" || c.status === filter);
  document.getElementById("campaigns-tbody").innerHTML = rows
    .map((c) => {
      const ins = insightMap.get(c.id);
      const badgeCls = c.status === "ACTIVE" ? "badge-green" : "badge-amber";
      const nextStatus = c.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
      return `<tr>
        <td><strong>${c.name}</strong><div class="mono" style="font-size:11px;color:var(--ink-3);">${c.id}</div></td>
        <td class="mono" style="font-size:12px;">${c.objective}</td>
        <td><span class="badge ${badgeCls}">${c.status}</span></td>
        <td class="mono">${c.daily_budget ? fmtMoney(Number(c.daily_budget) / 100) + "/d" : "—"}</td>
        <td class="mono">${ins ? fmtMoney(ins.spend) : "$0.00"}</td>
        <td class="mono">${ins?.purchase_roas?.[0]?.value ? Number(ins.purchase_roas[0].value).toFixed(2) + "x" : "—"}</td>
        <td class="mono">${ins?.ctr ? Number(ins.ctr).toFixed(2) + "%" : "—"}</td>
        <td class="mono">${ins?.frequency ? Number(ins.frequency).toFixed(2) : "—"}</td>
        <td><button type="button" class="btn btn-sm" data-dry-toggle="${c.id}" data-next-status="${nextStatus}">Dry-Run ${nextStatus === "PAUSED" ? "Pause" : "Activate"}</button></td>
      </tr>`;
    })
    .join("");

  document.querySelectorAll("[data-dry-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTool = "meta_update_campaign";
      switchTab("playground");
      renderSelectedTool({ campaign_id: btn.dataset.dryToggle, status: btn.dataset.nextStatus, dry_run: "true" });
      document.getElementById("run-tool-btn").click();
    });
  });
}

function renderAudit() {
  const grid = document.getElementById("audit-findings-grid");
  if (!state.insights.length) {
    document.getElementById("audit-badges").innerHTML = `<span class="badge">Blank Workspace</span>`;
    grid.innerHTML = `<div class="empty-state" style="grid-column:1 / -1;">
      <h3>No Insights Loaded Yet</h3>
      <p>Connect your account in <strong>My Local Vault</strong> or load the optional Practice Demo to run the live ROAS &amp; fatigue audit.</p>
      <button type="button" class="btn btn-primary" id="audit-demo-btn">Load Practice Demo</button>
    </div>`;
    document.getElementById("audit-demo-btn")?.addEventListener("click", loadPracticeDemo);
    return;
  }

  const opts = {
    freq: Number(document.getElementById("th-freq").value) || 3.5,
    ctr: Number(document.getElementById("th-ctr").value) || 0.8,
    bleed: Number(document.getElementById("th-bleed").value) || 150,
    roas: Number(document.getElementById("th-roas").value) || 3.0,
  };
  const findings = computeFindings(state.insights, opts);
  document.getElementById("audit-badges").innerHTML = `
    <span class="badge badge-red">${findings.filter((f) => f.severity === "critical").length} Critical</span>
    <span class="badge badge-amber">${findings.filter((f) => f.severity === "warning").length} Warning</span>
    <span class="badge badge-green">${findings.filter((f) => f.severity === "info").length} Winner</span>
  `;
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
        let val = overrides[f.key] !== undefined ? overrides[f.key] : f.value;
        if ((f.key === "ad_account_id" || f.key === "object_id") && !val) val = normAccount(state.vault.accountId);
        if (f.key === "page_id" && !val) val = state.vault.pageId;
        if (f.type === "select") {
          const opts = f.options.map((o) => `<option value="${o}" ${String(val) === o ? "selected" : ""}>${o}</option>`).join("");
          return `<div class="field"><label for="arg-${f.key}">${f.label}</label><select id="arg-${f.key}" name="${f.key}" class="select">${opts}</select></div>`;
        }
        return `<div class="field"><label for="arg-${f.key}">${f.label}</label><input id="arg-${f.key}" name="${f.key}" type="${f.type}" class="input" placeholder="${f.label}" value="${val ?? ""}" /></div>`;
      })
      .join("");
  }
}

async function executeTool(toolName, args) {
  const ver = state.vault.apiVersion || "v22.0";
  const acc = normAccount(args.ad_account_id || args.object_id) || "act_YOUR_ACCOUNT_ID";
  if (String(args.dry_run) === "true") {
    const payload = { ...args };
    delete payload.dry_run;
    return {
      dry_run: true,
      method: "POST",
      endpoint: `/${ver}/${acc}/${toolName.includes("campaign") ? "campaigns" : toolName.includes("adset") ? "adsets" : "ads"}`,
      payload,
      note: "Dry-run validated locally. No live changes sent to Meta Marketing API.",
    };
  }
  if (state.mode === "live" && state.vault.token) {
    if (toolName === "meta_check_auth") return metaFetch("me", { fields: "id,name" });
    if (toolName === "meta_list_ad_accounts") return metaFetch("me/adaccounts", { fields: "id,name,currency,amount_spent" });
    if (toolName === "meta_list_campaigns") return metaFetch(`${acc}/campaigns`, { fields: "id,name,objective,status,daily_budget" });
    if (toolName === "meta_get_insights") return metaFetch(`${acc}/insights`, { level: args.level || "campaign", date_preset: args.date_preset || "last_30d", fields: "campaign_name,spend,impressions,clicks,ctr,frequency" });
    return { note: "Use dry_run=true in browser or run via your local stdio MCP server for live writes." };
  }
  if (state.mode === "demo") {
    if (toolName === "meta_list_campaigns") return { mode: "demo", data: PRACTICE_DEMO.campaigns };
    if (toolName === "meta_get_insights") return { mode: "demo", summary: summarize(PRACTICE_DEMO.insights), data: PRACTICE_DEMO.insights };
    if (toolName === "meta_audit_account_performance") {
      return { mode: "demo", summary: summarize(PRACTICE_DEMO.insights), findings: computeFindings(PRACTICE_DEMO.insights, { freq: 3.5, ctr: 0.8, bleed: 150, roas: 3.0 }) };
    }
    return { mode: "demo", tool: toolName, args, ok: true };
  }
  return {
    status: "blank_workspace",
    message: "Your workspace is blank. Fill out My Local Vault to run live calls, enable dry_run=true to preview payloads, or click 'Load Practice Demo'.",
  };
}

function renderAgentConfig() {
  const mode = document.getElementById("cfg-mode").value;
  const account = normAccount(document.getElementById("cfg-account").value) || "act_YOUR_ACCOUNT_ID";
  const distPath = document.getElementById("cfg-path").value.trim() || "/path/to/meta-ads-mcp/dist/index.js";
  const envObj =
    mode === "demo"
      ? { META_ADS_DEMO_MODE: "true" }
      : { META_ACCESS_TOKEN: "YOUR_META_ACCESS_TOKEN", META_AD_ACCOUNT_ID: account, META_API_VERSION: state.vault.apiVersion || "v22.0" };

  const hints = {
    "claude-desktop": "~/Library/Application Support/Claude/claude_desktop_config.json",
    cursor: "~/.cursor/mcp.json",
    windsurf: "~/.codeium/windsurf/mcp_config.json",
    "claude-code": "Run in terminal (Claude Code CLI)",
    antigravity: "~/.gemini/antigravity/mcp_config.json",
  };
  document.getElementById("cfg-file-hint").textContent = hints[state.selectedClient];

  if (state.selectedClient === "claude-code") {
    const flags = Object.entries(envObj).map(([k, v]) => `-e ${k}=${v}`).join(" ");
    document.getElementById("agent-config-code").textContent = `claude mcp add meta-ads ${flags} -- node ${distPath}`;
    return;
  }
  document.getElementById("agent-config-code").textContent = JSON.stringify(
    { mcpServers: { "meta-ads": { command: "node", args: [distPath], env: envObj } } },
    null,
    2,
  );
}

function loadPracticeDemo() {
  state.mode = "demo";
  state.accounts = PRACTICE_DEMO.accounts;
  state.campaigns = PRACTICE_DEMO.campaigns;
  state.insights = PRACTICE_DEMO.insights;
  renderStatusHeader();
  renderOverview();
  renderAudit();
}

function clearToBlank() {
  state.mode = "blank";
  state.accounts = [];
  state.campaigns = [];
  state.insights = [];
  renderStatusHeader();
  renderOverview();
  renderAudit();
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tabId)));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${tabId}`));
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

function downloadFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Event Listeners
document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
document.querySelectorAll("[data-jump-tab]").forEach((b) =>
  b.addEventListener("click", () => {
    switchTab(b.dataset.jumpTab);
    document.querySelector(".tab-nav").scrollIntoView({ behavior: "smooth", block: "start" });
  }),
);

document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  document.documentElement.setAttribute("data-theme", isLight ? "dark" : "light");
  e.currentTarget.textContent = isLight ? "Light Mode" : "Dark Mode";
});

document.getElementById("hero-demo-toggle").addEventListener("click", () => {
  if (state.mode === "demo") clearToBlank();
  else {
    loadPracticeDemo();
    switchTab("overview");
  }
});

document.getElementById("strip-demo-btn").addEventListener("click", () => {
  if (state.mode === "demo") clearToBlank();
  else {
    loadPracticeDemo();
    switchTab("overview");
  }
});

document.getElementById("empty-load-demo-btn").addEventListener("click", loadPracticeDemo);

document.getElementById("toggle-token-vis").addEventListener("click", (e) => {
  const inp = document.getElementById("v-token");
  const showing = inp.type === "text";
  inp.type = showing ? "password" : "text";
  e.currentTarget.textContent = showing ? "Show" : "Hide";
});

document.getElementById("vault-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.vault = {
    workspace: document.getElementById("v-workspace").value.trim(),
    accountId: document.getElementById("v-account").value.trim(),
    token: document.getElementById("v-token").value.trim(),
    pageId: document.getElementById("v-page").value.trim(),
    pixelId: document.getElementById("v-pixel").value.trim(),
    dailyCap: document.getElementById("v-cap").value.trim(),
    apiVersion: document.getElementById("v-version").value,
  };
  saveVaultToStorage();
  syncVaultInputs();
  renderStatusHeader();
  renderAgentVaultPrompt();
  renderAgentConfig();
  renderSelectedTool();
  const btn = document.getElementById("save-vault-btn");
  btn.textContent = "Saved Locally!";
  setTimeout(() => (btn.textContent = "Save Locally"), 1500);
});

document.getElementById("wipe-vault-btn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state.vault = { workspace: "", accountId: "", token: "", pageId: "", pixelId: "", dailyCap: "", apiVersion: "v22.0" };
  syncVaultInputs();
  clearToBlank();
  renderAgentVaultPrompt();
  renderAgentConfig();
  renderSelectedTool();
});

document.getElementById("download-env-btn").addEventListener("click", () => {
  const envContent = [
    "# Local Meta Ads MCP Vault — NEVER commit this file to Git",
    `META_ACCESS_TOKEN=${state.vault.token || ""}`,
    `META_AD_ACCOUNT_ID=${normAccount(state.vault.accountId)}`,
    `META_API_VERSION=${state.vault.apiVersion || "v22.0"}`,
    `META_PAGE_ID=${state.vault.pageId || ""}`,
    `META_PIXEL_ID=${state.vault.pixelId || ""}`,
    `META_DAILY_GUARDRAIL_USD=${state.vault.dailyCap || "50"}`,
  ].join("\n") + "\n";
  downloadFile(".env", envContent);
});

document.getElementById("download-vault-script-btn").addEventListener("click", () => {
  const script = `#!/usr/bin/env bash
set -euo pipefail
VAULT_DIR="$HOME/.config/meta-ads-mcp"
mkdir -p "$VAULT_DIR"
chmod 700 "$VAULT_DIR"
cat > "$VAULT_DIR/.env" <<'EOF'
META_ACCESS_TOKEN=${state.vault.token || "PASTE_YOUR_META_ACCESS_TOKEN_HERE"}
META_AD_ACCOUNT_ID=${normAccount(state.vault.accountId) || "act_YOUR_ACCOUNT_ID"}
META_API_VERSION=${state.vault.apiVersion || "v22.0"}
EOF
chmod 600 "$VAULT_DIR/.env"
echo "Safe vault created at $VAULT_DIR/.env (permissions: 600)"
`;
  downloadFile("setup-safe-vault.sh", script);
});

document.getElementById("connect-live-btn").addEventListener("click", async () => {
  state.vault.token = document.getElementById("v-token").value.trim();
  state.vault.accountId = document.getElementById("v-account").value.trim();
  if (!state.vault.token) {
    document.getElementById("conn-status-label").textContent = "Add your Meta Access Token in My Local Vault first.";
    return;
  }
  saveVaultToStorage();
  document.getElementById("conn-status-label").textContent = "Connecting to Meta Graph API...";
  try {
    const accRes = await metaFetch("me/adaccounts", { fields: "id,name,account_status,currency,amount_spent", limit: 25 });
    state.accounts = accRes.data || [];
    const targetAcc = normAccount(state.vault.accountId) || state.accounts[0]?.id;
    if (targetAcc) {
      state.vault.accountId = targetAcc;
      const [campRes, insRes] = await Promise.all([
        metaFetch(`${targetAcc}/campaigns`, { fields: "id,name,objective,status,daily_budget", limit: 50 }),
        metaFetch(`${targetAcc}/insights`, { level: "campaign", date_preset: "last_30d", fields: "campaign_id,campaign_name,impressions,frequency,clicks,ctr,spend,actions,action_values,purchase_roas" }),
      ]);
      state.campaigns = campRes.data || [];
      state.insights = insRes.data || [];
    }
    state.mode = "live";
    syncVaultInputs();
    renderStatusHeader();
    renderOverview();
    renderAudit();
    switchTab("overview");
  } catch (err) {
    document.getElementById("conn-status-label").textContent = `Live API Error: ${err.message}`;
  }
});

["safe-os", "safe-client"].forEach((id) => document.getElementById(id).addEventListener("change", renderAgentVaultPrompt));
document.getElementById("copy-vault-prompt-btn").addEventListener("click", (e) => {
  copyText(document.getElementById("agent-vault-prompt").textContent, e.currentTarget, "Copied Prompt!");
});

document.getElementById("story-prev").addEventListener("click", () => {
  if (state.storyPage > 0) {
    state.storyPage -= 1;
    renderStorybook();
  }
});

document.getElementById("story-next").addEventListener("click", () => {
  state.storyPage = state.storyPage === STORY_PAGES.length - 1 ? 0 : state.storyPage + 1;
  renderStorybook();
});

document.getElementById("campaign-status-filter").addEventListener("change", renderOverview);
document.getElementById("refresh-data-btn").addEventListener("click", () => {
  if (state.mode === "live") document.getElementById("connect-live-btn").click();
  else renderOverview();
});
document.getElementById("tool-search").addEventListener("input", (e) => renderToolList(e.target.value));

document.getElementById("tool-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const args = Object.fromEntries(new FormData(e.currentTarget).entries());
  const t0 = performance.now();
  try {
    const res = await executeTool(state.selectedTool, args);
    document.getElementById("tool-latency").textContent = `200 OK · ${Math.max(1, Math.round(performance.now() - t0))}ms`;
    document.getElementById("tool-output").textContent = JSON.stringify(res, null, 2);
  } catch (err) {
    document.getElementById("tool-latency").textContent = "Error";
    document.getElementById("tool-output").textContent = JSON.stringify({ error: err.message }, null, 2);
  }
});

document.getElementById("copy-output-btn").addEventListener("click", (e) => copyText(document.getElementById("tool-output").textContent, e.currentTarget));
["th-freq", "th-ctr", "th-bleed", "th-roas"].forEach((id) => document.getElementById(id).addEventListener("input", renderAudit));

document.querySelectorAll("[data-client]").forEach((b) =>
  b.addEventListener("click", () => {
    state.selectedClient = b.dataset.client;
    document.querySelectorAll("[data-client]").forEach((x) => x.classList.toggle("active", x === b));
    renderAgentConfig();
  }),
);
["cfg-mode", "cfg-account", "cfg-path"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderAgentConfig);
  document.getElementById(id).addEventListener("change", renderAgentConfig);
});
document.getElementById("copy-config-btn").addEventListener("click", (e) => copyText(document.getElementById("agent-config-code").textContent, e.currentTarget));
document.querySelectorAll("[data-copy-prompt]").forEach((b) => b.addEventListener("click", () => copyText(b.dataset.copyPrompt, b)));
document.getElementById("copy-sol-btn").addEventListener("click", (e) => copyText(SOLANA_TIP_ADDRESS, e.currentTarget, "Copied SOL"));

// Initial render (strictly blank unless user previously saved to localStorage)
loadVaultFromStorage();
syncVaultInputs();
renderStatusHeader();
renderAgentVaultPrompt();
renderStorybook();
renderOverview();
renderAudit();
renderToolList();
renderSelectedTool();
renderAgentConfig();
const initialTab = new URLSearchParams(window.location.search).get("tab");
if (initialTab && ["vault", "storybook", "overview", "playground", "audit", "connect"].includes(initialTab)) {
  switchTab(initialTab);
}
document.getElementById("tool-output").textContent = JSON.stringify(
  {
    tip: "Click 'Execute Tool' with dry_run=true to preview the exact Meta Graph API v22.0 request without spending a dollar.",
  },
  null,
  2,
);
