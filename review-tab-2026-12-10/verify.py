import openpyxl,warnings,re
warnings.filterwarnings('ignore')
wb=openpyxl.load_workbook('sheet_before.xlsx',data_only=True)
log=wb['Review log']
tabs={t:wb[t] for t in ['Sandy Equipment','Springville Equipment','St. George Equipment','Sandy Loose Attachments','Springville Loose Attachments','St. George Loose Attachments']}
hdr={t:[str(c.value or '').strip() for c in ws[1]] for t,ws in tabs.items()}
def norm(x): return re.sub(r'[^A-Z0-9]','',str(x or '').upper())
def find(key):
    k=norm(key); hits=[]
    if not k: return hits
    for t,ws in tabs.items():
        for r in range(2,ws.max_row+1):
            for c in range(1,len(hdr[t])+1):
                v=ws.cell(r,c).value
                if v not in (None,'') and k in norm(v) and len(k)>=3:
                    hits.append((t,r,hdr[t][c-1]))
                    break
    return hits
for r in range(2,206):
    v=[log.cell(r,c).value for c in range(1,20)]
    if v[8] is not True: continue
    tab=str(v[2] or '').strip(); lr=v[10]
    ser=v[6]; model=v[5]
    live=''
    if tab in tabs and lr:
        ws=tabs[tab]; lr=int(lr)
        live=' || '.join(f"{hdr[tab][c-1]}={str(ws.cell(lr,c).value)[:22]}" for c in range(1,len(hdr[tab])+1) if ws.cell(lr,c).value not in (None,''))
    hits=find(ser) if ser else []
    print(f"LOG{r} #{int(v[0])} | {v[1]} | {tab} | src={v[3]} | model={model} | serial={ser} | liverow={v[10]}")
    print('   LIVE:',live[:400])
    print('   HITS:',hits[:6])
