import subprocess,re,html
from concurrent.futures import ThreadPoolExecutor
urls={'CrimsonBlaze':'https://crimsonblazelegaltech.com/pricing','CrimsonBlazeHome':'https://crimsonblazelegaltech.com/','FirstChair':'https://firstchairdefense.com/','Acquittify':'https://acquittify.io/','Saruman':'https://app.sarumanlegal.com/','Coherence':'https://coherence.legal/','Alarion':'https://alarion.ai/','DeliberatelyPricing':'https://www.deliberately.ai/pricing','JusticeText':'https://www.justicetext.com/','CaseSuitePricing':'https://casesuite.ai/pricing','BradyHome':'https://bradyai.app/','FrameCounselHome':'https://framecounsel.com/pricing'}
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
def get(k):
    u=urls[k]
    r=subprocess.run(['curl','-s','-L','-m','30','-A',UA,'-w','\n%{http_code}',u],capture_output=True,text=True,errors='ignore').stdout
    raw,_,code=r.rpartition('\n')
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',raw,flags=re.S);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'\s+',' ',t)
    open(f'xprice_{k}.txt','w').write(t)
    return k,code,len(t)
with ThreadPoolExecutor(6) as ex:
    for k,c,n in ex.map(get,urls): print(k,c,n)
