#!/bin/bash
cd /workspace/comfrt
mkdir -p snap
python3 - <<'PY' > snap/plan.tsv
prods = {
 'signature-fit-unisex-hoodie': ['signature-fit-unisex-hoodie','signature-fit-unisex-hoodiejs'],
 'signature-fit-sweatpants': ['signature-fit-sweatpants','signature-fit-sweatpantsjs'],
 'pastel-collection': ['pastel-collection','pastel-collectionjs'],
 'pastel-sweatpants': ['pastel-sweatpants','pastel-sweatpantsjs'],
 'pet-sofa-bed': ['pet-sofa-bed'],
 'pastel-paw-hoodie': ['pastel-paw-hoodie'],
 'snak-hoodie': ['snak-hoodie','snak-hoodiejs'],
 'weighted-hoodie': ['weighted-hoodie','weighted-hoodiejs'],
 'home': ['home'],
}
for p, files in prods.items():
    months = {}
    for f in files:
        kind = 'js' if f.endswith('js') else 'html'
        for l in open(f'cdx/{f}.txt'):
            t = l.split()
            if len(t) < 5 or t[2] != '200': continue
            ts = t[0]
            months.setdefault(ts[:6], []).append((ts, kind, t[1]))
    for m in sorted(months):
        c = months[m]
        html = sorted(x for x in c if x[1]=='html')
        js = sorted(x for x in c if x[1]=='js')
        picks = []
        if html: picks.append(html[len(html)//2])
        if js: picks.append(js[len(js)//2])
        if p == 'snak-hoodie' and html:
            picks += [html[0], html[-1]]
        for ts, kind, orig in dict.fromkeys(picks):
            print(p, ts, kind, orig, sep='\t')
PY
wc -l snap/plan.tsv
while IFS=$'\t' read -r p ts kind orig; do
  out="snap/${p}_${ts}.${kind}"
  [ -s "$out" ] && continue
  curl -sL --compressed -m 120 "https://web.archive.org/web/${ts}id_/${orig}" -o "$out" -w "$p $ts $kind %{http_code} %{size_download}\n"
  sleep 3
done < snap/plan.tsv
echo DONE
