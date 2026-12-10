# meta-ads-mcp

TypeScript MCP server and Netlify web workbench wrapping 24 Meta Marketing API v22.0 tools for ad campaigns and audits.

## What It Does

- **24 Meta Marketing API v22.0 MCP Tools**: Covers Account Discovery, Campaigns, Ad Sets & Targeting, Ads & Creatives, Insights & Automated Audits, Custom Audiences, and Pixels, plus 2 MCP Resources (`meta-ads://config/status`, `meta-ads://reference/objectives`) and 2 MCP Prompts (`audit-ad-account`, `draft-campaign-plan`).
- **Spend Safety Guardrails**: Defaults newly created campaigns, ad sets, and ads to `status: "PAUSED"` and supports `dry_run: true` on every mutating tool to preview Graph API endpoints and payloads without live spend.
- **Resilient Graph API Client (`src/meta-client.ts`)**: Normalizes `act_` account IDs, handles cursor pagination (`fetchAllPages`), retries transient Meta error codes (`1`, `2`, `4`, `17`, `32`, `613`, `80000`, `80004`) with exponential backoff, and exposes rate-limit header telemetry (`x-app-usage`, `x-ad-account-usage`, `x-business-use-case-usage`) and structured Meta error details (`error_user_title`, `error_user_msg`, `code`, `error_subcode`, `fbtrace_id`).
- **Built-In Demo Mode & Static Workbench**: Set `META_ADS_DEMO_MODE=true` to test all tools with mock data (`src/demo-data.ts`), or explore the static 24-tool playground in `public/`.

## Tech Stack & Structure

- **Runtime & Language**: TypeScript (`tsconfig.json`), Node.js `>=18.18.0` (ESM), `@modelcontextprotocol/sdk` (`^1.12.1`), `zod` (`^3.25.0`)
- **Static Workbench**: Vanilla HTML/CSS/JS in `public/` deployed via `netlify.toml` (`publish = "public"`)

| Path | Role |
| :--- | :--- |
| `src/index.ts` | MCP server CLI entrypoint (`dist/index.js`) |
| `src/server.ts` | 24 MCP tools, 2 resources, and 2 prompt registrations |
| `src/meta-client.ts` | Meta Marketing API v22.0 HTTP client, pagination, and retry logic |
| `src/analytics.ts` | Account audit and performance insight helpers |
| `src/demo-data.ts` | Mock ad accounts and insights for `META_ADS_DEMO_MODE=true` |
| `src/types.ts` | TypeScript interfaces and schemas |
| `src/tests/meta-ads-mcp.test.ts` | Automated Node test suite |
| `public/` | Static web workbench (`index.html`, `app.js`, `styles.css`, `robots.txt`, `sitemap.xml`) |
| `.env.example` | Environment variable template (`META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID`, `META_API_VERSION`) |

## Quickstart

```bash
git clone https://github.com/1nc0gn30/meta-ads-mcp.git
cd meta-ads-mcp
npm install
npm run build
npm test
```

Run the compiled MCP server (`node dist/index.js`) or serve the static web workbench locally on `http://127.0.0.1:8199`:

```bash
npm start
npm run web
```

### MCP Client Configuration

```json
{
  "mcpServers": {
    "meta-ads": {
      "command": "node",
      "args": ["/absolute/path/to/meta-ads-mcp/dist/index.js"],
      "env": {
        "META_ACCESS_TOKEN": "<your-meta-access-token>",
        "META_AD_ACCOUNT_ID": "act_1234567890",
        "META_API_VERSION": "v22.0",
        "META_ADS_DEMO_MODE": "true"
      }
    }
  }
}
```

## Live URL

- **Web Workbench**: [https://ads-mcp-workbench.netlify.app](https://ads-mcp-workbench.netlify.app)

---

Engineered by Neal Frazier Tech ([@1nc0gn30](https://github.com/1nc0gn30)) • [NullAI Platform](https://nullai.tech)
