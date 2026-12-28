# alexa-relay (NOT deployed)

Cloudflare Worker: Alexa custom skill -> Grok Bot routine webhook. Adapted (plain JS, no deps, WebCrypto) from github.com/debs-obrien/alexa-grok-bot-skill (MIT).

- `worker.js` — POST /alexa, GET /health. Verifies cert URL (https://s3.amazonaws.com/echo.api/…), cert validity, leaf SAN echo-api.amazon.com, chain signatures, Signature-256 over the raw body, then timestamp (≤150 s), then skill id. Fails closed (HTTP 400).
- `test.mjs` — `node test.mjs` (needs openssl; builds a throwaway self-signed chain, no verification bypass).
- `make-deploy.mjs` — `node make-deploy.mjs amzn1.ask.skill.XXX` regenerates `deploy.js` with the skill id. `deploy.js` is the body for the Cloudflare MCP `execute` tool (Worker `alexa-relay`, account a288af43…, workers.dev). Keeps existing secrets on redeploy.
- Env: `SKILL_APPLICATION_ID` (plain var, set by deploy.js), `WEBHOOK_URL`, `WEBHOOK_KEY` (secrets, added by Kelly in the dashboard).
- Webhook POST: JSON `{query, source:"alexa", requestId, timestamp}`, headers `Authorization: Bearer <key>` and `X-Automation-Key: <key>` (same as the reference repo), 6 s cap, success = any 2xx.
- `interaction-model.json`, `CONSOLE-STEPS.md`, `ROUTINE-PROMPT.md`.
