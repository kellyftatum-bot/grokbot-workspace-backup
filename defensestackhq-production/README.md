# DefenseStack

Price-transparency directory of AI and legal-tech tools for public defenders and criminal defense lawyers. Canonical host: https://defensestackhq.com

```bash
npm install
npm test
npm run lint
npm run build
npm start
```

Uptime: `GET /api/health` returns `200` and `{ "ok": true, "service": "defensestack" }`. County contract rows, with source URLs and verification status, are at `/county-prices.csv`.
