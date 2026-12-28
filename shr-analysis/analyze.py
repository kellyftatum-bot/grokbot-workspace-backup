import pathlib,collections,csv,json,hashlib
BASE=pathlib.Path(__file__).parent
rows=[];diagnostics=[]
for year in range(2015,2024):
 path=next(p for p in (BASE/f'fbi/shr-{year}').iterdir() if p.suffix.lower()=='.txt')
 raw=[r.ljust(268) for r in path.read_text().splitlines()]
 # Geographic universe: 50 states + DC (FBI numeric state codes 01-51).
 us=[r for r in raw if 1<=int(r[1:3])<=51]
 # A=murder/nonnegligent; circumstances 80/81 are justifiable.
 murders=[r for r in us if r[70]=='A' and r[89:91] not in ('80','81')]
 selected=[r for r in murders if int(r[92:95])==0 and int(r[95:98])>=1]
 def races(r):
  n=1+int(r[95:98])
  return [r[83]]+[r[151+12*i] for i in range(min(n,11)-1)]+['U']*max(0,n-11)
 def features(r):
  rs=races(r);known=set(rs)-{'U',' ','0','9'}
  assert known<=set('WBIAP'),(year,rs)
  return dict(all_known_B=known=={'B'},all_B=all(x=='B' for x in rs),any_B='B' in known,all_known_W=known=={'W'},all_W=all(x=='W' for x in rs),mixed=len(known)>=2,mixed_B='B' in known and len(known)>=2,unknown=any(x in 'U 09' for x in rs),all_unknown=len(known)==0,at_least_two_B=rs.count('B')>=2)
 w=[r for r in selected if r[78]=='W'];b=[r for r in selected if r[78]=='B']
 row=dict(year=year,shr_agencies_with_any_records=len({r[3:10] for r in us}),murder_agencies=len({r[3:10] for r in murders}),murder_incidents=len(murders),murder_victims=sum(1+int(r[92:95]) for r in murders),svmo_count_based=len(selected),svmo_situation_C=sum(r[74]=='C' for r in murders),white_victim_svmo=len(w),black_victim_svmo=len(b))
 for k in features(selected[0]):row['white_'+k]=sum(features(r)[k] for r in w)
 for k in ['all_known_W','all_W','unknown']:row['black_'+k]=sum(features(r)[k] for r in b)
 for eth in ['N','H','U',' ']:
  row['white_eth_'+{' ':'blank'}.get(eth,eth)]=sum(r[79]==eth for r in w)
  row['main_white_eth_'+{' ':'blank'}.get(eth,eth)]=sum(r[79]==eth and features(r)['all_known_B'] for r in w)
 row['murder_first_offender_race_unknown']=sum(r[83] not in 'WBIAP' for r in murders)
 row['white_main_situation_C']=sum(r[74]=='C' and features(r)['all_known_B'] for r in w)
 row['white_B_solo_control']=sum(r[74]=='A' and r[78]=='W' and r[83]=='B' for r in murders)
 row['black_W_solo_control']=sum(r[74]=='A' and r[78]=='B' and r[83]=='W' for r in murders)
 rows.append(row)
 diagnostics.append(dict(year=year,file=str(path.relative_to(BASE)),sha256=hashlib.sha256(path.read_bytes()).hexdigest(),raw_records=len(raw),US_records=len(us),duplicate_full_records=len(us)-len(set(us)),duplicate_incident_keys=len(us)-len({(r[3:10],r[13:15],r[61:63],r[71:74]) for r in us}),situation_count_mismatch=collections.Counter(r[74] for r in selected if r[74]!='C')))
with (BASE/'results.csv').open('w') as f:
 writer=csv.DictWriter(f,fieldnames=list(rows[0]));writer.writeheader();writer.writerows(rows)
(BASE/'diagnostics.json').write_text(json.dumps(diagnostics,indent=2))
for row in rows:print(json.dumps(row))
print('DIAGNOSTICS',json.dumps(diagnostics,indent=2))
