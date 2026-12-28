cd /workspace/comfrt/sherlock_compvalue/snap
# no rm
while read -r name ts url; do
  out="${name}_${ts}.html"
  curl -s --compressed -m 120 "https://web.archive.org/web/${ts}id_/${url}" -o "$out" -D "$out.h" -w "$name $ts %{http_code} %{size_download} %{redirect_url} "
  grep -i "^memento" "$out.h" | tr -d '\r'
  sleep 3
done <<'EOF'
home 20260722050254 https://comfrt.com/
home 20261024104617 https://comfrt.com/
home 20261110174927 https://comfrt.com/
EOF
