#!/usr/bin/env bash
# Starts mock GHL (:4010) and n8n (:5678) with config from .env
cd "$(dirname "$0")/.."; set -a; source .env; set +a
export N8N_USER_FOLDER="$PWD/.n8n-data" NODE_FUNCTION_ALLOW_BUILTIN=crypto N8N_BLOCK_ENV_ACCESS_IN_NODE=false \
  N8N_SECURE_COOKIE=false N8N_DIAGNOSTICS_ENABLED=false N8N_RUNNERS_ENABLED=false N8N_PERSONALIZATION_ENABLED=false
N8N=${N8N_BIN:-/workspace/n8n-runtime/node_modules/.bin/n8n}
node mock-ghl/server.js > mock-ghl.log 2>&1 &
$N8N import:workflow --input=workflow/stripe-to-ghl.workflow.json
$N8N update:workflow --id=StripeToGHL0001 --active=true
exec $N8N start
