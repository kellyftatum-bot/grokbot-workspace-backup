import sys,re
from gm import text
import urllib.parse
q=sys.argv[1]
t,raw=text("https://www.google.com/maps/search/"+urllib.parse.quote_plus(q)+"?hl=en")
s=t[t.find("Google Maps"):].split("About this data")[0]
lines=s.split("\n")
name=None
m=re.search(r'\nSee photos\n(.+?)\n([\d.]+)\n\(([\d,]+)\)\n(.+?)\n',s)
addr=re.search(r'\n([^\n]*\b(?:UT|Utah) \d{5}[^\n]*)\n',s)
site=re.search(r'\n([a-z0-9.-]+\.(?:com|net|org|co|us|biz|info|land))\n',s)
# reviews: find date lines and responses
rv=s.split("Write a review")[-1] if "Write a review" in s else ""
dates=re.findall(r'\n((?:Edited )?(?:a|an|\d+) (?:day|week|month|year|hour)s? ago)\n',rv)
resp=rv.count("Response from the owner")
print(f"{q} || {m.groups() if m else 'NOLISTING'} || {addr.group(1) if addr else ''} || site={site.group(1) if site else ''} || review_dates={dates} || owner_responses={resp}")
# also print short review snippets
for blk in re.findall(r'ago\n(.{20,260}?)\n(?:More|Like)',rv,re.S)[:4]:
    print("   >",blk.replace("\n"," ")[:220])
