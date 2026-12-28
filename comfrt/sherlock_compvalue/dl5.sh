cd /workspace/comfrt/sherlock_compvalue/snap
# no rm
while read -r name ts url; do
  out="${name}_${ts}.html"
  curl -s --compressed -m 120 "https://web.archive.org/web/${ts}id_/${url}" -o "$out" -D "$out.h" -w "$name $ts %{http_code} %{size_download} %{redirect_url} "
  grep -i "^memento" "$out.h" | tr -d '\r'
  sleep 3
done <<'EOF'
ca_coll_hoodies 20260906104030 https://comfrt.com/en-ca/collections/hoodies
ca_snak 20260906104039 https://comfrt.com/en-ca/products/snak-hoodie
ca_minimalist_sweatpants 20260903005304 https://comfrt.com/en-ca/products/minimalist-sweatpants?utm_source=shop_app
EOF
