import { mcpHandler } from "./handler.js";

/** Cloudflare Workers entry. The connector URL is https://mcp.seedwall.suryansh.work/mcp; everything else is the static docs site in public/. */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/api/mcp") return mcpHandler.fetch(request);
    if (pathname === "/health") return new Response("ok\n", { headers: { "Content-Type": "text/plain" } });
    return env.ASSETS.fetch(request);
  },
};
