import assert from "node:assert/strict";
import http from "node:http";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { buildAuditFindings, summarizeInsights } from "../analytics.js";
import { DEMO_INSIGHTS_BY_CAMPAIGN } from "../demo-data.js";
import { MetaApiError, MetaMarketingClient, normalizeAdAccountId } from "../meta-client.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_INDEX = path.resolve(__dirname, "..", "index.js");

function parseToolText(result: { content: Array<{ type: string; text?: string }> }): Record<string, unknown> {
  const first = result.content[0];
  assert.ok(first && first.type === "text" && first.text, "Expected text content from MCP tool");
  return JSON.parse(first.text) as Record<string, unknown>;
}

describe("MetaMarketingClient unit tests", () => {
  it("normalizes ad account IDs with act_ prefix", () => {
    assert.equal(normalizeAdAccountId("123456789"), "act_123456789");
    assert.equal(normalizeAdAccountId("act_123456789"), "act_123456789");
    assert.equal(normalizeAdAccountId(undefined, "999888"), "act_999888");
    assert.throws(() => normalizeAdAccountId(undefined, undefined), /Missing ad_account_id/);
  });

  it("handles retries on transient Meta errors, pagination, and rate limit headers", async () => {
    let attempts = 0;
    const server = http.createServer((req, res) => {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      assert.equal(req.headers.authorization, "Bearer test-token-123");

      if (url.pathname.endsWith("/retry-test")) {
        attempts += 1;
        if (attempts === 1) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              error: {
                message: "User request limit reached",
                code: 17,
                is_transient: true,
                fbtrace_id: "TRACE_RETRY_1",
              },
            }),
          );
          return;
        }
        res.writeHead(200, {
          "Content-Type": "application/json",
          "x-app-usage": JSON.stringify({ call_count: 12, total_cputime: 4, total_time: 6 }),
        });
        res.end(JSON.stringify({ ok: true, attempts }));
        return;
      }

      if (url.pathname.endsWith("/act_123/campaigns")) {
        const after = url.searchParams.get("after");
        res.writeHead(200, { "Content-Type": "application/json" });
        if (!after) {
          res.end(
            JSON.stringify({
              data: [{ id: "c1", name: "Page 1 Campaign" }],
              paging: {
                cursors: { after: "CURSOR_2" },
                next: `http://127.0.0.1:${(server.address() as { port: number }).port}/v22.0/act_123/campaigns?after=CURSOR_2`,
              },
            }),
          );
          return;
        }
        res.end(
          JSON.stringify({
            data: [{ id: "c2", name: "Page 2 Campaign" }],
          }),
        );
        return;
      }

      if (url.pathname.endsWith("/bad-request")) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            error: {
              message: "Invalid parameter",
              code: 100,
              error_subcode: 1487390,
              error_user_title: "Invalid Targeting Spec",
              error_user_msg: "Countries list cannot be empty.",
              fbtrace_id: "TRACE_ERR_100",
            },
          }),
        );
        return;
      }

      res.writeHead(404).end();
    });

    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = (server.address() as { port: number }).port;

    try {
      const client = new MetaMarketingClient({
        accessToken: "test-token-123",
        baseUrl: `http://127.0.0.1:${port}`,
        apiVersion: "v22.0",
        demoMode: false,
        maxRetries: 2,
      });

      const retryRes = await client.get<{ ok: boolean; attempts: number }>("retry-test");
      assert.equal(retryRes.ok, true);
      assert.equal(retryRes.attempts, 2);
      assert.deepEqual(client.getRateLimitSnapshot()?.appUsage, {
        call_count: 12,
        total_cputime: 4,
        total_time: 6,
      });

      const paged = await client.fetchAllPages<{ id: string }>("act_123/campaigns");
      assert.equal(paged.data.length, 2);
      assert.equal(paged.pagesFetched, 2);
      assert.equal(paged.hasMore, false);

      await assert.rejects(
        () => client.get("bad-request"),
        (err: unknown) => {
          assert.ok(err instanceof MetaApiError);
          assert.equal(err.code, 100);
          assert.equal(err.subcode, 1487390);
          assert.match(err.message, /Invalid Targeting Spec/);
          assert.match(err.message, /TRACE_ERR_100/);
          return true;
        },
      );
    } finally {
      server.close();
    }
  });
});

describe("Analytics & Audit engine tests", () => {
  it("computes blended summary and flags fatigue, bleed, low CTR, and winners", () => {
    const summary = summarizeInsights(DEMO_INSIGHTS_BY_CAMPAIGN);
    assert.equal(summary.rows, 3);
    assert.equal(summary.total_purchases, 566);
    assert.ok(summary.blended_roas > 3.0);
    assert.ok(summary.blended_cpa !== null && summary.blended_cpa > 0);

    const findings = buildAuditFindings(DEMO_INSIGHTS_BY_CAMPAIGN);
    const categories = new Set(findings.map((f) => f.category));
    assert.ok(categories.has("creative_fatigue"), "Expected creative_fatigue finding");
    assert.ok(categories.has("spend_bleed"), "Expected spend_bleed finding");
    assert.ok(categories.has("low_ctr"), "Expected low_ctr finding");
    assert.ok(categories.has("winner_scale"), "Expected winner_scale finding");
  });
});

describe("End-to-End MCP Server over stdio", () => {
  it("exposes all 24 tools, resources, and prompts in DEMO mode", async () => {
    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [DIST_INDEX],
      env: {
        ...process.env,
        META_ADS_DEMO_MODE: "true",
      },
    });
    const client = new Client({ name: "meta-ads-mcp-test-client", version: "1.0.0" });
    await client.connect(transport);

    try {
      const toolsList = await client.listTools();
      assert.equal(toolsList.tools.length, 24, `Expected 24 tools, got ${toolsList.tools.length}`);

      const resourcesList = await client.listResources();
      assert.equal(resourcesList.resources.length, 2);

      const promptsList = await client.listPrompts();
      assert.equal(promptsList.prompts.length, 2);

      const authRes = parseToolText(
        (await client.callTool({ name: "meta_check_auth", arguments: {} })) as never,
      );
      assert.equal(authRes.ok, true);
      assert.equal(authRes.mode, "demo");

      const accountsRes = parseToolText(
        (await client.callTool({ name: "meta_list_ad_accounts", arguments: {} })) as never,
      );
      assert.equal(accountsRes.count, 2);

      const dryRunRes = parseToolText(
        (await client.callTool({
          name: "meta_create_campaign",
          arguments: {
            ad_account_id: "100200300400",
            name: "Dry Run Launch",
            objective: "OUTCOME_SALES",
            daily_budget: 5000,
            dry_run: true,
          },
        })) as never,
      );
      assert.equal(dryRunRes.dry_run, true);
      assert.equal(dryRunRes.endpoint, "/v22.0/act_100200300400/campaigns");

      const auditRes = parseToolText(
        (await client.callTool({
          name: "meta_audit_account_performance",
          arguments: { date_preset: "last_30d" },
        })) as never,
      );
      assert.equal(auditRes.mode, "demo");
      assert.ok(Array.isArray(auditRes.findings) && auditRes.findings.length >= 4);

      const resource = await client.readResource({ uri: "meta-ads://config/status" });
      assert.ok(resource.contents.length === 1);
      const statusText = "text" in resource.contents[0] ? resource.contents[0].text : "";
      assert.equal(JSON.parse(statusText).demo_mode, true);

      const prompt = await client.getPrompt({
        name: "audit-ad-account",
        arguments: { ad_account_id: "act_100200300400" },
      });
      assert.ok(prompt.messages.length > 0);
    } finally {
      await client.close();
    }
  });

  it("executes live HTTP requests against mock Meta Graph API over stdio", async () => {
    const mockApi = http.createServer((req, res) => {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (url.pathname === "/v22.0/me") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ id: "999", name: "Live Test Buyer" }));
        return;
      }
      if (url.pathname === "/v22.0/me/permissions") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ data: [{ permission: "ads_management", status: "granted" }] }));
        return;
      }
      if (url.pathname === "/v22.0/act_777/campaigns" && req.method === "POST") {
        let raw = "";
        req.on("data", (chunk) => (raw += chunk));
        req.on("end", () => {
          const form = new URLSearchParams(raw);
          assert.equal(form.get("name"), "Live Created Campaign");
          assert.equal(form.get("objective"), "OUTCOME_LEADS");
          assert.equal(form.get("status"), "PAUSED");
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ id: "120299999999" }));
        });
        return;
      }
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: { message: "Not found", code: 803 } }));
    });

    await new Promise<void>((resolve) => mockApi.listen(0, "127.0.0.1", resolve));
    const port = (mockApi.address() as { port: number }).port;

    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [DIST_INDEX],
      env: {
        ...process.env,
        META_ADS_DEMO_MODE: "false",
        META_ACCESS_TOKEN: "live-mock-token",
        META_AD_ACCOUNT_ID: "777",
        META_API_BASE_URL: `http://127.0.0.1:${port}`,
      },
    });
    const client = new Client({ name: "meta-ads-mcp-live-test", version: "1.0.0" });
    await client.connect(transport);

    try {
      const auth = parseToolText(
        (await client.callTool({ name: "meta_check_auth", arguments: {} })) as never,
      );
      assert.equal(auth.mode, "live");
      assert.deepEqual(auth.user, { id: "999", name: "Live Test Buyer" });

      const created = parseToolText(
        (await client.callTool({
          name: "meta_create_campaign",
          arguments: {
            name: "Live Created Campaign",
            objective: "OUTCOME_LEADS",
          },
        })) as never,
      );
      assert.equal(created.id, "120299999999");
    } finally {
      await client.close();
      mockApi.close();
    }
  });
});
