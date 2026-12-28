cd /workspace/comfrt/sherlock_compvalue/snap
# no rm
while read -r name ts url; do
  out="${name}_${ts}.html"
  curl -s --compressed -m 120 "https://web.archive.org/web/${ts}id_/${url}" -o "$out" -D "$out.h" -w "$name $ts %{http_code} %{size_download} %{redirect_url} "
  grep -i "^memento" "$out.h" | tr -d '\r'
  sleep 3
done <<'EOF'
hoodie 20260602120658 https://comfrt.com/products/signature-fit-unisex-hoodie
hoodie 20260731012446 https://comfrt.com/products/signature-fit-unisex-hoodie
hoodie 20261101074014 https://comfrt.com/products/signature-fit-unisex-hoodie
ca_hoodie 20260731012453 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20260906104036 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20260914170041 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20260928131020 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20261019152814 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20261101074050 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
ca_hoodie 20261108193417 https://comfrt.com/en-ca/products/signature-fit-unisex-hoodie
home 20260617173317 https://comfrt.com/
home 20260721041508 https://comfrt.com/
home 20260829061025 https://comfrt.com/
ca_home 20260805181001 https://comfrt.com/en-ca/
ca_home 20260912061157 https://comfrt.com/en-ca/
ca_home 20261019174330 https://comfrt.com/en-ca/
ca_home 20261113075038 https://comfrt.com/en-ca/
EOF
