import subprocess,sys,re,json,concurrent.futures as cf,urllib.parse,os,hashlib
UA="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
def run(c,t=30):
  try: return subprocess.run(c,capture_output=True,text=True,timeout=t)
  except Exception as e: return None
def chk(url):
  if not url.startswith('http'): url='http://'+url
  host=urllib.parse.urlparse(url).hostname
  r={'url':url,'host':host}
  d=run(['curl','-s','-m','10','https://dns.google/resolve?name=%s&type=A'%host])
  try:
    j=json.loads(d.stdout); st=j.get('Status')
    r['dns']='NXDOMAIN' if st==3 else ('SERVFAIL' if st==2 else (','.join(a['data'] for a in j.get('Answer',[]) if a.get('type')==1) or 'noA'))
  except Exception: r['dns']='ERR'
  fn='pages/'+hashlib.md5(url.encode()).hexdigest()+'.html'
  https='https://'+host+urllib.parse.urlparse(url).path
  c=run(['curl','-sSL','-m','20','-A',UA,'-o',fn,'-w','%{http_code} %{url_effective}',https],40)
  r['https']=(c.stdout.strip() if c else 'timeout'); r['https_err']=(c.stderr.strip()[:160] if c else '')
  if c is None or c.returncode!=0:
    c2=run(['curl','-sSkL','-m','20','-A',UA,'-o',fn,'-w','%{http_code} %{url_effective}',https],40)
    r['https_insecure']=c2.stdout.strip() if c2 else 'timeout'
    c3=run(['curl','-sSL','-m','20','-A',UA,'-o',fn+'.http','-w','%{http_code} %{url_effective}','http://'+host+urllib.parse.urlparse(url).path],40)
    r['http']=(c3.stdout.strip() if c3 else 'timeout'); r['http_err']=(c3.stderr.strip()[:160] if c3 else '')
    if c3 and c3.returncode==0 and os.path.getsize(fn+'.http')>os.path.getsize(fn) if os.path.exists(fn) else True:
      if os.path.exists(fn+'.http'): os.replace(fn+'.http',fn)
  try: h=open(fn,errors='ignore').read()
  except: h=''
  r['bytes']=len(h); r['file']=fn
  r['viewport']=bool(re.search(r'<meta[^>]+name=["\']?viewport',h,re.I))
  r['flash']=bool(re.search(r'\.swf|shockwave',h,re.I))
  yrs=re.findall(r'(?:©|&copy;|&#169;|copyright)[^<]{0,40}?((?:19|20)\d\d)',h,re.I); r['copy']=sorted(set(yrs))
  r['title']=(re.search(r'<title[^>]*>([^<]*)',h,re.I) or [None,''])[1].strip()[:80]
  r['parked']=bool(re.search(r'domain (is )?for sale|buy this domain|parked|hugedomains|sedo|godaddy\.com/forsale|dan\.com|afternic|this domain (has expired|may be for sale)|expired',h[:20000],re.I))
  r['tables']=len(re.findall(r'<table',h,re.I))
  g=re.search(r'name="generator" content="([^"]*)"',h,re.I); r['gen']=g[1] if g else ''
  return r
if __name__=='__main__':
  urls=[l.strip() for l in open(sys.argv[1]) if l.strip()]
  with cf.ThreadPoolExecutor(16) as ex:
    for res in ex.map(chk,urls): print(json.dumps(res),flush=True)
