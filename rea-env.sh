#!/usr/bin/env bash
# Analysis-only reverse-engineering environment for this box.
# Usage: source /workspace/rea-env.sh
# Never signs, sends, or spends. RPC endpoints are public and read-only.

if [[ "${BASH_SOURCE[0]:-}" == "$0" ]]; then
  echo "Please source this file:  source /workspace/rea-env.sh" >&2
  exit 1
fi

export REA_ROOT="${REA_ROOT:-/workspace}"
export REA_TOOLS="${REA_TOOLS:-/workspace/rea-tools}"

export JAVA_HOME="${REA_TOOLS}/jdk"
export GHIDRA_HOME="${REA_TOOLS}/ghidra"
export GHIDRA_INSTALL_DIR="${GHIDRA_HOME}"
export GHIDRA_HEADLESS_MAXMEM="${GHIDRA_HEADLESS_MAXMEM:-1536m}"
export FOUNDRY_DIR="${REA_TOOLS}/foundry"

# Public, read-only RPC defaults (override if you already set them)
export ETH_RPC_URL="${ETH_RPC_URL:-https://ethereum-rpc.publicnode.com}"
export SOLANA_RPC_URL="${SOLANA_RPC_URL:-https://api.mainnet-beta.solana.com}"
export BTC_API="${BTC_API:-https://mempool.space/api}"

export NODE_PATH="${REA_TOOLS}/npm/lib/node_modules${NODE_PATH:+:$NODE_PATH}"
export npm_config_prefix="${REA_TOOLS}/npm"
export SOLANA_CONFIG_FILE="${REA_TOOLS}/solana-config/cli.yml"

# radare2 shared libraries from the extracted .deb
_r2lib="${REA_TOOLS}/radare2/usr/lib"
case ":${LD_LIBRARY_PATH:-}:" in
  *":${_r2lib}:"*) ;;
  *) export LD_LIBRARY_PATH="${_r2lib}${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}" ;;
esac

_rea_prepend_path() {
  local d
  for d in "$@"; do
    [ -d "$d" ] || continue
    case ":$PATH:" in
      *":$d:"*) ;;
      *) PATH="$d:$PATH" ;;
    esac
  done
  export PATH
}

# Ordered PATH: wrappers first, then language runtimes, then vendor bins.
# (Do not prepend GHIDRA support ahead of ${REA_TOOLS}/bin.)
_rea_path_dirs=(
  "${GHIDRA_HOME}/support"
  "${REA_TOOLS}/npm/bin"
  "${REA_TOOLS}/solana/bin"
  "${FOUNDRY_DIR}/bin"
  "${REA_TOOLS}/wabt/bin"
  "${REA_TOOLS}/jadx/bin"
  "${REA_TOOLS}/radare2/usr/bin"
  "${REA_TOOLS}/venv/bin"
  "${JAVA_HOME}/bin"
  "${REA_TOOLS}/bin"
)
_rea_prepend_path "${_rea_path_dirs[@]}"

# Activate the analysis venv when possible (idempotent)
if [ -f "${REA_TOOLS}/venv/bin/activate" ]; then
  # shellcheck disable=SC1091
  . "${REA_TOOLS}/venv/bin/activate"
fi

# Solana CLI: RPC-only config, no default signing key
if [ ! -f "${SOLANA_CONFIG_FILE}" ]; then
  mkdir -p "$(dirname "${SOLANA_CONFIG_FILE}")"
  cat > "${SOLANA_CONFIG_FILE}" <<EOF
---
json_rpc_url: ${SOLANA_RPC_URL}
websocket_url: ''
commitment: confirmed
EOF
fi

export REA_ENV_LOADED=1
echo "REA env loaded (analysis-only). Tools: ${REA_TOOLS}"
echo "  ETH_RPC_URL=${ETH_RPC_URL}"
echo "  SOLANA_RPC_URL=${SOLANA_RPC_URL}"
echo "  Run: rea doctor"
