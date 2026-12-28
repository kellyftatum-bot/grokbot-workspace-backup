#!/usr/bin/env bash
# End-to-end demo: reset mock GHL, seed a lead already in "Checkout Started", fire Stripe events.
cd "$(dirname "$0")/.."; M=http://localhost:4010; A=(-H "Authorization: Bearer demo" -H "Version: 2021-07-28" -H "Content-Type: application/json")
curl -s -XPOST $M/api/reset >/dev/null
CID=$(curl -s "${A[@]}" -XPOST $M/contacts/upsert -d '{"locationId":"loc_demo_123","email":"jamie.rivera@example.com","firstName":"Jamie","lastName":"Rivera","tags":["website-lead"]}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).contact.id')
curl -s "${A[@]}" -XPOST $M/opportunities/ -d "{\"pipelineId\":\"pl_demo_sales\",\"locationId\":\"loc_demo_123\",\"pipelineStageId\":\"stg_checkout\",\"status\":\"open\",\"name\":\"Website Starter Package - jamie.rivera@example.com\",\"contactId\":\"$CID\",\"monetaryValue\":499}" >/dev/null
echo "Seeded Jamie Rivera in 'Checkout Started'"
node scripts/fire-stripe-event.js jamie.rivera@example.com "Jamie Rivera" 49900      # existing lead -> moved to Paid
node scripts/fire-stripe-event.js sam.lee@example.com "Sam Lee" 129900               # brand-new buyer -> contact + opp created in Paid
node scripts/fire-stripe-event.js attacker@example.com "Forged Event" 100 --bad-sig  # forged -> rejected 400
