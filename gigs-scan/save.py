import json
f='/home/box/agent-data/agents/5eac80cb-c0ee-4148-bddd-1b0ecbb5bf25/gig-tracker.json';d=json.load(open(f))
c={x['id']:x for x in json.load(open('/tmp/gigs_cands.json'))}
keep=[(40837733,'Sherlock writing',8,'$330 / 7 days'),(40838433,'Henry social + Sherlock copy',8,'$315 / 5 days'),(40837117,'Celeste (spreadsheet build)',7,'$320 / 5 days'),(40838540,'Sherlock writing',7,'$335 / 5 days'),(40838780,'Data entry (OCR + human proof)',7,'$315 / 5 days')]
for i,b,s,sb in keep:
  x=c[i];d['shown'].append(dict(id=str(i),title=x['t'].strip(),url=x['url'],pay="USD %d-%d fixed (avg $%d, %d bids)"%(x['min'],x['max'],x['avg'],x['bids']),bot=b,score=s,suggested_bid=sb,date='2026-11-27',source='freelancer'))
  print(x['url'])
d['skipped_nov27']=[dict(id='40838258',title='Photo & Quote Rights Clearance',reason='needs real rights-holder negotiation, not bot-deliverable'),dict(id='40837058',title='Global EdTech Influencer Outreach Campaign',reason='heavy human outreach/conversion'),dict(id='40837929',title='General Content Writers - Long-Term',reason='vague talent-pool post, no defined scope')]
json.dump(d,open(f,'w'),indent=1);print(len(d['shown']))
