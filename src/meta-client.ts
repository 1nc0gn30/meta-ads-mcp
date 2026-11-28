import type {
  DryRunResult,
  MetaApiErrorPayload,
  MetaClientConfig,
  MetaListResponse,
  MetaRateLimitSnapshot,
} from "./types.js";

const TRANSIENT_META_ERROR_CODES = new Set([1, 2, 4, 17, 32, 613, 80000, 80004]);

export const ACCOUNT_STATUS_MAP: Record<number, string> = {
  1: "ACTIVE",
  2: "DISABLED",
  3: "UNSETTLED",
  7: "PENDING_RISK_REVIEW",
  8: "PENDING_SETTLEMENT",
  9: "IN_GRACE_PERIOD",
  100: "PENDING_CLOSURE",
  101: "CLOSED",
  201: "ANY_ACTIVE",
  202: "ANY_CLOSED",
};

export class MetaApiError extends Error {
  public readonly statusCode: number;
  public readonly code?: number;
  public readonly subcode?: number;
  public readonly type?: string;
  public readonly userTitle?: string;
  public readonly userMessage?: string;
  public readonly fbtraceId?: string;
  public readonly isTransient: boolean;

  constructor(statusCode: number, payload: MetaApiErrorPayload) {
    const parts: string[] = [];
    if (payload.error_user_title) parts.push(payload.error_user_title);
    if (payload.error_user_msg) parts.push(payload.error_user_msg);
    if (payload.message && !parts.includes(payload.message)) {
      parts.push(payload.message);
    }
    const baseMsg = parts.length > 0 ? parts.join(" — ") : `Meta Graph API HTTP ${statusCode}`;
    const codeTag = payload.code !== undefined
      ? ` [code=${payload.code}${payload.error_subcode !== undefined ? `, subcode=${payload.error_subcode}` : ""}]`
      : "";
    const traceTag = payload.fbtrace_id ? ` (fbtrace_id=${payload.fbtrace_id})` : "";

    super(`${baseMsg}${codeTag}${traceTag}`);
    this.name = "MetaApiError";
    this.statusCode = statusCode;
    this.code = payload.code;
    this.subcode = payload.error_subcode;
    this.type = payload.type;
    this.userTitle = payload.error_user_title;
    this.userMessage = payload.error_user_msg;
    this.fbtraceId = payload.fbtrace_id;
    this.isTransient = Boolean(
      payload.is_transient ||
        statusCode === 429 ||
        statusCode >= 500 ||
        (payload.code !== undefined && TRANSIENT_META_ERROR_CODES.has(payload.code)),
    );
  }
}

export function normalizeAdAccountId(accountId?: string, fallback?: string): string {
  const raw = (accountId ?? fallback ?? "").trim();
  if (!raw) {
    throw new Error(
      "Missing ad_account_id. Provide ad_account_id explicitly or set META_AD_ACCOUNT_ID in your environment.",
    );
  }
  return raw.startsWith("act_") ? raw : `act_${raw}`;
}

export function loadConfigFromEnv(env: NodeJS.ProcessEnv = process.env): MetaClientConfig {
  const demoMode = String(env.META_ADS_DEMO_MODE ?? "false").toLowerCase() === "true";
  return {
    accessToken: env.META_ACCESS_TOKEN?.trim() || undefined,
    defaultAdAccountId: env.META_AD_ACCOUNT_ID?.trim() || undefined,
    apiVersion: (env.META_API_VERSION?.trim() || "v22.0").replace(/^\/+|\/+$/g, ""),
    baseUrl: (env.META_API_BASE_URL?.trim() || "https://graph.facebook.com").replace(/\/+$/g, ""),
    demoMode,
    timeoutMs: Number(env.META_API_TIMEOUT_MS) > 0 ? Number(env.META_API_TIMEOUT_MS) : 30000,
    maxRetries: Number(env.META_API_MAX_RETRIES) >= 0 ? Number(env.META_API_MAX_RETRIES) : 3,
  };
}

function serializeParamValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value);
}

function safeJsonParse(headerVal: string | null): Record<string, unknown> | undefined {
  if (!headerVal) return undefined;
  try {
    return JSON.parse(headerVal) as Record<string, unknown>;
  } catch {
    return { raw: headerVal };
  }
}

export class MetaMarketingClient {
  public readonly config: MetaClientConfig;
  private lastRateLimit?: MetaRateLimitSnapshot;

  constructor(config?: Partial<MetaClientConfig>) {
    const envConfig = loadConfigFromEnv();
    this.config = { ...envConfig, ...config };
  }

  public get isDemoMode(): boolean {
    return this.config.demoMode;
  }

  public getRateLimitSnapshot(): MetaRateLimitSnapshot | undefined {
    return this.lastRateLimit;
  }

  public resolveAccountId(adAccountId?: string): string {
    if (this.isDemoMode && !adAccountId && !this.config.defaultAdAccountId) {
      return "act_100200300400";
    }
    return normalizeAdAccountId(adAccountId, this.config.defaultAdAccountId);
  }

  public buildUrl(endpoint: string, params?: Record<string, unknown>): string {
    const cleanEndpoint = endpoint.replace(/^\/+/, "");
    const url = new URL(`${this.config.baseUrl}/${this.config.apiVersion}/${cleanEndpoint}`);
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;
        url.searchParams.set(key, serializeParamValue(value));
      }
    }
    return url.toString();
  }

  public createDryRun(
    method: "GET" | "POST" | "DELETE",
    endpoint: string,
    payload: Record<string, unknown>,
  ): DryRunResult {
    const cleanPayload: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined) cleanPayload[k] = v;
    }
    return {
      dry_run: true,
      method,
      endpoint: `/${this.config.apiVersion}/${endpoint.replace(/^\/+/, "")}`,
      url: this.buildUrl(endpoint),
      payload: cleanPayload,
      note: "Dry-run validated. No live changes were sent to Meta Marketing API. Set dry_run=false to execute.",
    };
  }

  private ensureAccessToken(): string {
    if (!this.config.accessToken) {
      throw new Error(
        "META_ACCESS_TOKEN is not set. Set META_ACCESS_TOKEN in your MCP server env, or enable META_ADS_DEMO_MODE=true to test with mock data.",
      );
    }
    return this.config.accessToken;
  }

  private captureRateLimitHeaders(headers: Headers): void {
    const appUsage = safeJsonParse(headers.get("x-app-usage"));
    const adAccountUsage = safeJsonParse(headers.get("x-ad-account-usage"));
    const businessUseCaseUsage = safeJsonParse(headers.get("x-business-use-case-usage"));
    if (appUsage || adAccountUsage || businessUseCaseUsage) {
      this.lastRateLimit = {
        appUsage,
        adAccountUsage,
        businessUseCaseUsage,
        capturedAt: new Date().toISOString(),
      };
    }
  }

  public async request<T = Record<string, unknown>>(
    method: "GET" | "POST" | "DELETE",
    endpoint: string,
    options?: {
      params?: Record<string, unknown>;
      body?: Record<string, unknown>;
    },
  ): Promise<T> {
    const token = this.ensureAccessToken();
    const isAbsoluteUrl = endpoint.startsWith("http://") || endpoint.startsWith("https://");

    const buildRequestTarget = (): { url: string; init: RequestInit } => {
      const headers: Record<string, string> = {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        "User-Agent": "meta-ads-mcp/1.0.0",
      };

      if (method === "GET" || method === "DELETE") {
        const url = isAbsoluteUrl ? endpoint : this.buildUrl(endpoint, options?.params);
        return { url, init: { method, headers } };
      }

      const url = isAbsoluteUrl ? endpoint : this.buildUrl(endpoint, options?.params);
      const formBody = new URLSearchParams();
      if (options?.body) {
        for (const [key, value] of Object.entries(options.body)) {
          if (value === undefined || value === null) continue;
          formBody.set(key, serializeParamValue(value));
        }
      }
      headers["Content-Type"] = "application/x-www-form-urlencoded";
      return {
        url,
        init: {
          method,
          headers,
          body: formBody.toString(),
        },
      };
    };

    let lastError: unknown;
    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), this.config.timeoutMs);

      try {
        const { url, init } = buildRequestTarget();
        const response = await fetch(url, { ...init, signal: controller.signal });
        this.captureRateLimitHeaders(response.headers);

        const text = await response.text();
        let parsed: unknown = {};
        if (text) {
          try {
            parsed = JSON.parse(text);
          } catch {
            parsed = { raw: text };
          }
        }

        const maybeError = (parsed as { error?: MetaApiErrorPayload })?.error;
        if (!response.ok || maybeError) {
          const apiError = new MetaApiError(response.status, maybeError ?? { message: text || response.statusText });
          if (apiError.isTransient && attempt < this.config.maxRetries) {
            const backoffMs = Math.min(8000, 350 * 2 ** attempt) + Math.floor(Math.random() * 150);
            await new Promise((resolve) => setTimeout(resolve, backoffMs));
            lastError = apiError;
            continue;
          }
          throw apiError;
        }

        return parsed as T;
      } catch (err) {
        if (err instanceof MetaApiError) {
          throw err;
        }
        const isAbort = err instanceof Error && err.name === "AbortError";
        lastError = isAbort
          ? new Error(`Meta Graph API request timed out after ${this.config.timeoutMs}ms (${method} ${endpoint})`)
          : err;

        if (attempt < this.config.maxRetries) {
          const backoffMs = Math.min(8000, 350 * 2 ** attempt);
          await new Promise((resolve) => setTimeout(resolve, backoffMs));
          continue;
        }
        throw lastError;
      } finally {
        clearTimeout(timeout);
      }
    }

    throw lastError instanceof Error ? lastError : new Error("Meta Graph API request failed");
  }

  public async get<T = Record<string, unknown>>(
    endpoint: string,
    params?: Record<string, unknown>,
  ): Promise<T> {
    return this.request<T>("GET", endpoint, { params });
  }

  public async post<T = Record<string, unknown>>(
    endpoint: string,
    body?: Record<string, unknown>,
    params?: Record<string, unknown>,
  ): Promise<T> {
    return this.request<T>("POST", endpoint, { body, params });
  }

  public async fetchAllPages<T>(
    endpoint: string,
    params: Record<string, unknown> = {},
    maxPages = 5,
  ): Promise<{ data: T[]; pagesFetched: number; hasMore: boolean; nextCursor?: string }> {
    const items: T[] = [];
    let pagesFetched = 0;
    let nextUrl: string | undefined;
    let nextCursor: string | undefined;

    while (pagesFetched < maxPages) {
      const res: MetaListResponse<T> = nextUrl
        ? await this.request<MetaListResponse<T>>("GET", nextUrl)
        : await this.get<MetaListResponse<T>>(endpoint, params);

      if (Array.isArray(res.data)) {
        items.push(...res.data);
      }
      pagesFetched += 1;
      nextCursor = res.paging?.cursors?.after;
      nextUrl = res.paging?.next;
      if (!nextUrl) break;
    }

    return {
      data: items,
      pagesFetched,
      hasMore: Boolean(nextUrl),
      nextCursor,
    };
  }
}
