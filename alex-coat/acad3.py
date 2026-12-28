
import re,html
h=open('pages/academy_adidas.html').read()
print(re.findall(r'<title[^>]*>(.*?)</title>',h)[:1])
for kw in ['"Small"','Small','SMALL']:
    ms=[m.start() for m in re.finditer(kw,h)]
    print(kw,len(ms))
    for i in ms[:4]: print('   ',h[max(0,i-200):i+250].replace('\n',' '))
t=re.sub(r'<script.*?<\/script>|<style.*?</style>','',h,flags=re.S)
t=html.unescape(re.sub('<[^>]+>',' ',t)); t=' '.join(t.split())
i=t.find('Synthetic Down'); print(t[i-100:i+900])
