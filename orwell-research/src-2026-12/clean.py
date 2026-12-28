import sys,re
from bs4 import BeautifulSoup
h=open(sys.argv[1]+'.html',errors='ignore').read()
s=BeautifulSoup(h,'html.parser')
for x in s(['script','style','nav','header','footer','noscript']): x.decompose()
for a in s.find_all('a'):
    if a.get('href'): a.append(' <'+a['href']+'>')
# only main content
m=s.find('main') or s
t=m.get_text('\n')
t=re.sub(r'[ \t]+',' ',t);t=re.sub(r'\n\s*\n+','\n',t)
open(sys.argv[1]+'.clean.txt','w').write(t);print(len(t))
