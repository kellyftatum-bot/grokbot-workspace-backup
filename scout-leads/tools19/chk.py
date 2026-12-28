import subprocess,concurrent.futures as cf
rows=[l.rstrip('\n').split('\t') for l in open('allsites.tsv') if '\t' in l]
def c(r):
    n,u=r
    p=subprocess.run(["curl","-s","-o","/dev/null","-m","20","-L","-A","Mozilla/5.0 (Windows NT 10.0) Chrome/124","-w","%{http_code} %{url_effective}",u],capture_output=True,text=True)
    return f"{p.returncode}\t{p.stdout}\t{n}\t{u}"
with cf.ThreadPoolExecutor(20) as ex:
    out=list(ex.map(c,rows))
open('status.tsv','w').write('\n'.join(out))
for o in out:
    rc,code=o.split('\t')[0],o.split('\t')[1].split()[0]
    if rc!='0' or int(code)>=400: print(o)
