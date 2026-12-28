import subprocess,re,html,sys
urls={'Reduct':'https://reduct.video/pricing','Rev':'https://www.rev.com/pricing','CaseMark':'https://casemark.com/pricing','CaseSearch':'https://casesearch.ai/pricing','Paxton':'https://www.paxton.ai/pricing','Briefpoint':'https://briefpoint.ai/pricing','FrameCounsel':'https://framecounsel.com/pricing','MyCase':'https://www.mycase.com/pricing/','PracticePanther':'https://www.practicepanther.com/pricing/','RocketMatter':'https://www.rocketmatter.com/pricing/','Sonix':'https://sonix.ai/pricing','Otter':'https://otter.ai/pricing','Descript':'https://www.descript.com/pricing','SentencingStats':'https://www.sentencingstats.com/','EvidenceCopilot':'https://evidencecopilot.com/pricing','Caseflow':'https://www.caseflow.me/pricing','Conseal':'https://conseal.ai/pricing','Brady':'https://bradyai.app/','Advocate':'https://theadvocate.ai/pricing','Passim':'https://passimai.com/pricing.html','Legati':'https://www.legatiai.com/criminal-defense','REGULA':'https://www.regulalegal.com/pricing','RuleX':'https://rulex.org/united-states','CaseDesk':'https://casedesk.law/pricing','Clio':'https://www.clio.com/pricing/','Longeye':'https://www.longeye.com/public-defense-grant','Spellbook':'https://spellbook.com/pricing'}
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
for k,u in urls.items():
    raw=subprocess.run(['curl','-s','-L','-m','25','-A',UA,u],capture_output=True,text=True,errors='ignore').stdout
    t=re.sub(r'<script.*?</script>|<style.*?</style>','',raw,flags=re.S);t=html.unescape(re.sub(r'<[^>]+>',' ',t));t=re.sub(r'\s+',' ',t)
    open(f'price_{k}.txt','w').write(t)
    amts=re.findall(r'\$\s?\d[\d,]*(?:\.\d+)?',t)
    seen=[];[seen.append(a.replace(' ','')) for a in amts if a.replace(' ','') not in seen]
    print(k,len(t),seen[:30],flush=True)
