
import re
h=open('pages/academy_adidas.html').read()
print(re.findall(r'<title>(.*?)</title>',h)[:1])
for m in re.finditer(r'"inventoryStatus"\s*:\s*"([^"]+)"',h):
    seg=h[max(0,m.start()-600):m.start()+300]
    sz=re.findall(r'"(?:size|attributeValue|value)"\s*:\s*"([^"]{1,12})"',seg)
    print(m.group(1), sz[-4:])
for m in list(re.finditer(r'"(?:listPrice|salePrice|price)"\s*:\s*"?([\d.]+)',h))[:6]: print(m.group(0))
