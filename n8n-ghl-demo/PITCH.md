# Pitch summary (paste-ready)

- I built a working prototype of the core flow: a Stripe `checkout.session.completed` webhook goes into n8n, which upserts the buyer as a GoHighLevel contact and moves (or creates) their opportunity in a "Paid" pipeline stage, then tags the contact and logs a payment note.
- It's production-minded. n8n checks the Stripe signature (HMAC-SHA256 with a 5-minute replay window) and rejects forged events with a 400. Repeat buyers are deduplicated by email, and an existing lead already in the pipeline gets moved instead of duplicated.
- It's built against the real GoHighLevel API v2 (LeadConnector: `/contacts/upsert`, `/opportunities/search`, `/opportunities`, tags and notes, `Version: 2021-07-28`). Going live means changing one config file: the GHL token, location, pipeline and stage IDs, and the Stripe webhook secret.
- Everything is delivered as an importable n8n workflow JSON plus a README. Because it's modular, it's easy to add the rest of the backend: refunds and failed payments, subscriptions, onboarding emails or SMS from GHL, and form-to-checkout flows.
- Screenshots of the n8n workflow, a successful execution, and the live dashboard showing the contact and pipeline update are attached.
