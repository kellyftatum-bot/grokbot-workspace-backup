import json, csv, re
P = 'data/site.json'
d = json.load(open(P))
rows = {x['name']: x for x in csv.DictReader(open('/workspace/ds-dec14/tools.csv.ro'))}

# 1. Link-check status for existing tools (Dec 7 method): urlStatus from Gerard's csv; lastChecked only where newer
bumped = 0
for t in d['tools']:
    x = rows[t['name']]
    t['urlStatus'] = x['url_status']
    if x['last_checked'] > t['lastChecked']:
        t['lastChecked'] = x['last_checked']; bumped += 1
print('lastChecked bumped', bumped)

def mk(name, cat, has_price):
    x = rows[name]
    slug = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')
    return {"slug": slug, "name": name, "url": x['url'], "category": cat, "rawCategory": x['category'],
            "publicPricing": x['public_pricing'], "cjisNote": x['cjis_confidentiality_note'],
            "pricingSource": x['pricing_source'], "urlStatus": x['url_status'],
            "cjisStated": x['cjis_stated'] == 'yes', "lastChecked": x['last_checked'],
            "hasPublicPrice": has_price, "featured": False}

# 2. New tools
d['tools'] += [mk('Crimson Blaze Texas Trial Strategist', 'ai-drafting', True),
               mk('Exculpata', 'ediscovery', False)]

# 3. Deliberately.ai pricing (csv text; source adds the pricing page, primary source for the price)
dl = next(t for t in d['tools'] if t['slug'] == 'deliberately-ai')
dl['publicPricing'] = rows['Deliberately.ai']['public_pricing']
dl['pricingSource'] = 'https://www.deliberately.ai/pricing ; https://www.deliberately.ai/practice-areas/criminal-law'
dl['hasPublicPrice'] = True

# 4. DiscoRev credit packs (change list section 3 text addition)
dr = next(t for t in d['tools'] if t['slug'] == 'discorev')
old = 'credit packs 1,000 for $50;'
assert old in dr['publicPricing']
dr['publicPricing'] = dr['publicPricing'].replace(old, 'credit packs 1,000 for $50, 2,500 for $125, 5,000 for $250 (pack credits expire after 12 months);')

# 5. Passim AI listing correction (approved Dec 17; source https://passimai.com/library.html)
pa = next(t for t in d['tools'] if t['slug'] == 'passim-ai')
a = 'includes 48 state criminal codes and 489,000+ state criminal-statute opinions'
assert a in pa['cjisNote']
pa['cjisNote'] = pa['cjisNote'].replace(a, 'includes full criminal code text for 46 states (Arkansas, Georgia, Mississippi and Tennessee are directory entries only) and 494,000+ state criminal-statute opinions')
if 'passimai.com/library.html' not in pa['pricingSource']:
    pa['pricingSource'] += ' ; https://passimai.com/library.html'

d['tools'].sort(key=lambda t: t['slug'])

# 6. Contracts
C = d['contracts']
C.append({
 "county": "Allegany County, NY",
 "tool": "LexisNexis Protégé",
 "amount": "Max $14,832 per year ($1,236/month)",
 "term": "From execution through Jun 30, 2027 (2-year access)",
 "src": "Resolution No. 306-25, adopted by roll call 14 ayes, 0 noes, 1 absent at the Jul 17, 2025 Board of Legislators regular session (2025 Legislative Board Minutes, PDF pp. 278-279); price and seats also in the Jul 17, 2025 board packet and the Jul 2, 2025 Public Safety memo",
 "url": "https://www.alleganyco.gov/wp-content/uploads/2025-Legislative-Board-Minutes.pdf ; https://www.alleganyco.gov/wp-content/uploads/July-17-2025-Board-Packet-1.pdf",
 "ver": True, "annual": 14832, "seats": 10,
 "note": "Conflict Defender contract. Adoption confirmed Dec 14, 2026 in the official 2025 Legislative Board Minutes. The minutes set a maximum of $14,832 per year, from execution through June 30, 2027. Seats (5 attorney + 5 support) are from the board packet and committee memo. Funded by the DCJS Aid to Defense Discovery Grant.",
 "caveat": "",
 "cat": "Legal research",
 "date": "Jul 17, 2025",
 "seatsText": "5 attorney + 5 support licenses"})
C.append({
 "county": "Bay County, MI",
 "tool": "JusticeText",
 "amount": "$7,600 per year (attorneys and support staff in both offices)",
 "term": "Agreement approved Oct 20, 2026; Chairman may execute renewals for up to 5 years if funded in each year's budget",
 "src": "Resolution No. 2026-196, Oct 20, 2026 Board of Commissioners agenda packet (agenda p. 28); adopted 7-0 by voice vote per the Oct 20, 2026 minutes (in the Nov 17, 2026 board packet, minutes p. 100)",
 "url": "https://www.baycountymi.gov/Documents/BOC/Agendas/10-20-26%20Board%20Agenda.pdf ; https://www.baycountymi.gov/11-17-26%20Board%20Agenda.pdf",
 "ver": True, "annual": 7600, "seats": None,
 "note": "Department of Criminal Defense and Public Defender's Office. Paid from the Michigan Indigent Defense Commission (MIDC) renewal grant; no General Fund money. Both PDFs are scanned images.",
 "caveat": "",
 "cat": "AI transcription / digital evidence",
 "date": "Oct 20, 2026",
 "seatsText": "Not stated (attorneys and support staff in both offices)"})
C.append({
 "county": "City of Jacksonville / Duval County, FL",
 "tool": "JusticeText",
 "amount": "$60,000 (annual site-license renewal)",
 "term": "Annual renewal (PO dated Nov 16, 2026); prior identical $60,000 renewals Nov 6, 2025 and Sep 10, 2024",
 "src": "City of Jacksonville single-source purchase order list: PO 717640-27 \"Renewal of Site License to JusticeText\" $60,000.00 (also PO 700882-26 and 681999-24 at $60,000)",
 "url": "https://jaxprocure.coj.net/",
 "ver": True, "annual": 60000, "seats": None,
 "note": "Price and date are from the city's own procurement record. The PO does not name the agency. Only the vendor says it is the 4th Judicial Circuit Public Defender (80 attorneys, per vendor): https://justicetext.substack.com/p/justicetext-update-112124-a-massive",
 "caveat": "",
 "cat": "AI transcription / digital evidence",
 "date": "Nov 16, 2026",
 "seatsText": "Not stated in PO (vendor reported 80 attorneys at kickoff)"})
C.append({
 "county": "Schoharie County, NY",
 "tool": "JusticeText",
 "amount": "Price not stated; minutes say \"No County cost\"",
 "term": "Renewal; term not stated",
 "src": "Board of Supervisors 11th Regular Meeting minutes, Nov 20, 2026, Motion #305 (Leavitt/Youmans), voice vote carried",
 "url": "https://schohariecounty-ny.gov/11202026%20%2011th%20Regular%20Board%20Meeting.pdf",
 "ver": False, "annual": None, "seats": None,
 "note": "Approval only. The minutes record the approval but state no price and name no agency. Left out of the yearly comparison and the verified-price count.",
 "caveat": "",
 "cat": "AI transcription / digital evidence",
 "date": "Nov 20, 2026",
 "seatsText": "Not stated"})

open(P, 'w').write(json.dumps(d, indent=2, ensure_ascii=True) + "\n")
print(len(d['tools']), len(C), sum(1 for c in C if c['ver']))
