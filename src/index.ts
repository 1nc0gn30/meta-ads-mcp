#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { MetaMarketingClient } from "./meta-client.js";
import { createMetaAdsServer } from "./server.js";

async function main() {
  const client = new MetaMarketingClient();
  const server = createMetaAdsServer(client);
  const transport = new StdioServerTransport();

  await server.connect(transport);

  const mode = client.isDemoMode ? "DEMO" : "LIVE";
  console.error(
    `[meta-ads-mcp] v1.0.0 ready on stdio (mode=${mode}, api=${client.config.apiVersion})`,
  );
}

main().catch((err) => {
  console.error("[meta-ads-mcp] Fatal startup error:", err);
  process.exit(1);
});
