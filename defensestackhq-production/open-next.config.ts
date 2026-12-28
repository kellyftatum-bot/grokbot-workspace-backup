import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Read-only incremental cache served from the Worker's own static assets (no R2/KV/D1, nothing
// created in the Cloudflare account). Needed because PR #4 sets dynamicParams = false on
// /tools/[slug] and /categories/[slug]: without a cache, OpenNext can't find the prerendered
// pages and every known slug returns 404. This site has no ISR/revalidation, so read-only is fine.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
