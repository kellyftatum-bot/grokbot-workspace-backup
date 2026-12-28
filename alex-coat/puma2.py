
h=open('pages/puma_685211.html').read().replace('\\"','"')
i=h.find('"variations":[')
print(i)
print(h[i:i+3000])
