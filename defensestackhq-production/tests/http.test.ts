import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { data } from "../lib/data";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");

let child: ChildProcess | undefined;
let base = "";
let logs = "";

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Could not reserve a port"));
        return;
      }
      const { port } = address;
      server.close(() => resolve(port));
    });
  });
}

async function request(path: string): Promise<Response> {
  return fetch(`${base}${path}`, { redirect: "manual" });
}

test.before(async () => {
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  const built = existsSync(join(root, ".next", "BUILD_ID"));
  const args = built
    ? [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)]
    : [nextBin, "dev", "-H", "127.0.0.1", "-p", String(port)];
  child = spawn(process.execPath, args, {
    cwd: root,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout?.on("data", (chunk: Buffer) => {
    logs += chunk.toString();
  });
  child.stderr?.on("data", (chunk: Buffer) => {
    logs += chunk.toString();
  });
  const deadline = Date.now() + 90_000;
  let lastError = "server did not start";
  while (Date.now() < deadline) {
    if (child.exitCode !== null) break;
    try {
      const health = await request("/api/health");
      if (health.status === 200) return;
      lastError = `health status ${health.status}`;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`${lastError}\n${logs.slice(-4000)}`);
});

test.after(() => {
  if (child && child.exitCode === null) child.kill("SIGTERM");
});

test("unknown tool and county slugs return 404 and known slugs return 200", async () => {
  const unknownTool = await request("/tools/not-a-real-tool/");
  assert.equal(unknownTool.status, 404);
  const toolHtml = await unknownTool.text();
  assert.match(toolHtml, /Page not found/);
  assert.match(toolHtml, /href="\/"/);
  assert.match(toolHtml, /href="\/tools\/"/);
  assert.match(toolHtml, /noindex/i);
  assert.match(toolHtml, /<title>Page not found \| DefenseStack<\/title>/);
  assert.doesNotMatch(toolHtml, /rel=["']canonical["']/i);
  assert.doesNotMatch(toolHtml, /Tool not found/);

  const unknownCounty = await request("/counties/not-a-real-county/");
  assert.equal(unknownCounty.status, 404);
  const countyHtml = await unknownCounty.text();
  assert.match(countyHtml, /Page not found/);
  assert.match(countyHtml, /noindex/i);
  assert.doesNotMatch(countyHtml, /rel=["']canonical["']/i);

  const known = data.tools.find((tool) => tool.slug === "justicetext");
  assert.ok(known);
  const knownTool = await request(`/tools/${known.slug}/`);
  assert.equal(knownTool.status, 200);
  const knownHtml = await knownTool.text();
  assert.match(knownHtml, new RegExp(known.name));
  assert.match(knownHtml, /rel=["']canonical["']/i);
  assert.match(knownHtml, new RegExp(`https://defensestackhq\\.com/tools/${known.slug}/`));

  const knownCategory = await request("/categories/legal-research/");
  assert.equal(knownCategory.status, 200);
});

test("/api/health and /county-prices.csv return 200 without a trailing-slash redirect", async () => {
  const health = await request("/api/health");
  assert.equal(health.status, 200);
  assert.equal(health.headers.get("location"), null);
  assert.deepEqual(await health.json(), { ok: true, service: "defensestack" });

  const csv = await request("/county-prices.csv");
  assert.equal(csv.status, 200);
  assert.equal(csv.headers.get("location"), null);
  const body = await csv.text();
  assert.match(body, /source_url/);
  assert.match(body, /verification_status/);
});
