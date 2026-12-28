// Production Worker entry for defensestackhq.com.
// Re-exports the OpenNext worker with no noindex wrapper. Preview-only
// noindex lives only on defensestackhq-preview.
// @ts-ignore: produced by `opennextjs-cloudflare build`
import handler from "./.open-next/worker.js";
// @ts-ignore
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

export default handler;
