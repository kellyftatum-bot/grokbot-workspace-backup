import sys,re,subprocess,urllib.parse
base=sys.argv[1]
h=subprocess.run(['curl','-sL','--compressed','-m','20','-A','Mozilla/5.0',base],capture_output=True,text=True,errors='ignore').stdout
host=urllib.parse.urlparse(base).hostname.replace('www.','')
links=set()
for l in re.findall(r'href=["\']([^"\'#]+)',h):
  u=urllib.parse.urljoin(base,l)
  p=urllib.parse.urlparse(u)
  if p.scheme in('http','https') and p.hostname and p.hostname.replace('www.','')==host and not re.search(r'\.(css|js|png|jpg|svg|ico|webp|woff2?)(\?|$)',u): links.add(u.split('#')[0])
bad=[]
for u in sorted(links)[:60]:
  c=subprocess.run(['curl','-s','-o','/dev/null','-L','-m','15','-A','Mozilla/5.0','-w','%{http_code}',u.replace('http://','https://',1)],capture_output=True,text=True).stdout
  if not c.startswith('2'): bad.append((c,u))
print(base,'links',len(links),'bad',len(bad)); [print('  ',c,u) for c,u in bad]
