// Preview-only wrapper around the OpenNext worker. Local to /workspace/defensestackhq-preview;
// never commit to the GitHub repo. Adds X-Robots-Tag to every response the Worker produces
// (server-rendered pages, prerendered pages, route handlers, middleware redirects).
// Static files served straight from the ASSETS binding get the same header from public/_headers.
// It does not change canonicals, data, or copy.
// @ts-ignore: produced by `opennextjs-cloudflare build`
import handler from "./.open-next/worker.js";
// @ts-ignore
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

export default {
  async fetch(request, env, ctx) {
    const response = await handler.fetch(request, env, ctx);
    const out = new Response(response.body, response);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};
