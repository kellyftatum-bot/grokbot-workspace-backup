import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt, subprocess, shutil
t,u,f=shutil.disk_usage("/"); G=1024**3
d={"/workspace":16,"/home":9.7,"/var":8.0,"/usr":3.5,"/lib":1.5,"/opt":1.4}
fig,a=plt.subplots(1,2,figsize=(12,5))
a[0].pie([u/G,f/G],labels=[f"Used {u/G:.0f}G",f"Free {f/G:.0f}G"],autopct="%1.0f%%");a[0].set_title("/ (128G)")
a[1].barh(list(d)[::-1],list(d.values())[::-1]);a[1].set_xlabel("GB");a[1].set_title("Largest top-level dirs")
plt.tight_layout();plt.savefig("disk.png")
fig,a=plt.subplots(1,2,figsize=(12,5))
a[0].pie([9316,2616,4654],labels=["Used 9316M","Buff/cache 2616M","Free 4654M"],autopct="%1.0f%%");a[0].set_title("RAM 16002M (avail 6685M)")
o=subprocess.check_output("ps -eo rss,comm --sort=-rss --no-headers|head -10",shell=True,text=True).split("\n")
r=[(int(l.split()[0])/1024,f"{l.split()[1]}#{i}") for i,l in enumerate(o) if l.strip()]
a[1].barh([x[1] for x in r][::-1],[x[0] for x in r][::-1]);a[1].set_xlabel("MB RSS");a[1].set_title("Top memory processes")
plt.tight_layout();plt.savefig("memory.png")
