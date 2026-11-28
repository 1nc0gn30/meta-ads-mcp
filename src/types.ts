export interface MetaClientConfig {
  accessToken?: string;
  defaultAdAccountId?: string;
  apiVersion: string;
  baseUrl: string;
  demoMode: boolean;
  timeoutMs: number;
  maxRetries: number;
}

export interface MetaApiErrorPayload {
  message?: string;
  type?: string;
  code?: number;
  error_subcode?: number;
  error_user_title?: string;
  error_user_msg?: string;
  fbtrace_id?: string;
  is_transient?: boolean;
}

export interface MetaRateLimitSnapshot {
  appUsage?: Record<string, unknown>;
  adAccountUsage?: Record<string, unknown>;
  businessUseCaseUsage?: Record<string, unknown>;
  capturedAt: string;
}

export interface MetaPaging {
  cursors?: {
    before?: string;
    after?: string;
  };
  next?: string;
  previous?: string;
}

export interface MetaListResponse<T> {
  data: T[];
  paging?: MetaPaging;
  summary?: Record<string, unknown>;
}

export interface MetaActionValue {
  action_type: string;
  value: string;
}

export interface MetaInsightRow {
  account_id?: string;
  account_name?: string;
  campaign_id?: string;
  campaign_name?: string;
  adset_id?: string;
  adset_name?: string;
  ad_id?: string;
  ad_name?: string;
  date_start: string;
  date_stop: string;
  impressions?: string;
  reach?: string;
  frequency?: string;
  clicks?: string;
  inline_link_clicks?: string;
  ctr?: string;
  cpc?: string;
  cpm?: string;
  spend?: string;
  actions?: MetaActionValue[];
  action_values?: MetaActionValue[];
  cost_per_action_type?: MetaActionValue[];
  purchase_roas?: MetaActionValue[];
  [key: string]: unknown;
}

export interface DryRunResult {
  dry_run: true;
  method: "GET" | "POST" | "DELETE";
  endpoint: string;
  url: string;
  payload: Record<string, unknown>;
  note: string;
}
