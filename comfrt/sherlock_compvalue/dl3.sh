cd /workspace/comfrt/sherlock_compvalue/snap
# no rm
while read -r name ts url; do
  out="${name}_${ts}.html"
  curl -s --compressed -m 120 "https://web.archive.org/web/${ts}id_/${url}" -o "$out" -D "$out.h" -w "$name $ts %{http_code} %{size_download} %{redirect_url} "
  grep -i "^memento" "$out.h" | tr -d '\r'
  sleep 3
done <<'EOF'
ca_hoodie 20260816093831 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie?variant=45188115431468
ca_hoodie 20260817071719 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie?variant=45188115660844
ca_home 20260809043302 https://comfrt.com/en-ca/
EOF
