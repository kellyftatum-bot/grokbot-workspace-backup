cd /workspace/comfrt/sherlock_compvalue/snap
# no rm
while read -r name ts url; do
  out="${name}_${ts}.html"
  curl -s --compressed -m 120 "https://web.archive.org/web/${ts}id_/${url}" -o "$out" -D "$out.h" -w "$name $ts %{http_code} %{size_download} %{redirect_url} "
  grep -i "^memento" "$out.h" | tr -d '\r'
  sleep 3
done <<'EOF'
ca_travel 20260822182050 https://comfrt.com/en-ca/products/travel-hoodie?variant=44347028504620&cjevent=2c3a14179e5611f182e9006e0a1ebadf&utm_source=CJ&utm_medium=9260995&utm_campaign=5391662&utm_term=17187243&cjdata=MXxOfDB8WXww
ca_travel 20260825130747 https://comfrt.com/en-ca/products/travel-hoodie?variant=44347028504620
ca_blanket 20260828234435 https://comfrt.com/en-ca/products/the-dreamer-blanket?variant=46012094578732
ca_blanket 20260830220125 https://comfrt.com/en-ca/products/the-dreamer-blanket?variant=46012094578732
ca_kidzip 20260831011324 https://comfrt.com/en-ca/products/cloud-kids-zip-hoodie
ca_kidsweat 20260901040205 https://comfrt.com/en-ca/products/cloud-kids-sweatpants
ca_cloudzip 20260903005304 https://comfrt.com/en-ca/products/cloud-zip-hoodie?utm_source=shop_app
ca_minhoodie 20260903005304 https://comfrt.com/en-ca/products/minimalist-hoodie?utm_source=shop_app
ca_home 20260818155656 https://comfrt.com/en-ca/?snowball=ELLIE77649
ca_home 20260824093627 https://comfrt.com/en-ca/?growi=amandaperez
ca_home 20260830194002 https://comfrt.com/en-ca/?growi=sue171
EOF
