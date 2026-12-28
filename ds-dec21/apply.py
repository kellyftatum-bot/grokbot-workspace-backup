import json, csv, re
P = 'repo/data/site.json'
d = json.load(open(P))
rows = {x['name']: x for x in csv.DictReader(open('tools.csv.ro'))}
T = {t['slug']: t for t in d['tools']}

# 0. Weekly link check (Dec 14 method): urlStatus from Gerard's csv (keep site wording for Clio's 403); lastChecked -> 2026-12-21
for t in d['tools']:
    x = rows[t['name']]
    if x['url_status'].startswith('403'):
        t['urlStatus'] = re.sub(r'\d{4}-\d{2}-\d{2}$', '2026-12-21', t['urlStatus'])
    else:
        t['urlStatus'] = x['url_status']
    t['lastChecked'] = '2026-12-21'

def mk(name, cat, has_price):
    x = rows[name]
    slug = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')
    return {"slug": slug, "name": name, "url": x['url'], "category": cat, "rawCategory": x['category'],
            "publicPricing": x['public_pricing'], "cjisNote": x['cjis_confidentiality_note'],
            "pricingSource": x['pricing_source'], "urlStatus": x['url_status'],
            "cjisStated": x['cjis_stated'] == 'yes', "lastChecked": x['last_checked'],
            "hasPublicPrice": has_price, "featured": False}

# 1. New tools (categories follow existing mapping: 'Criminal eDiscovery' -> ediscovery,
#    'Criminal defense research assistant' -> ai-legal-assistants)
for n in ('Saruman Legal AI', 'First Chair', 'Acquittify'):
    assert n not in {t['name'] for t in d['tools']}
d['tools'] += [mk('Saruman Legal AI', 'ediscovery', False),
               mk('First Chair', 'ai-legal-assistants', True),
               mk('Acquittify', 'ai-legal-assistants', True)]
d['tools'].sort(key=lambda t: t['slug'])
T = {t['slug']: t for t in d['tools']}

def rep(slug, field, old, new):
    assert old in T[slug][field], (slug, old)
    T[slug][field] = T[slug][field].replace(old, new)

# 2. Pricing updates (text from Gerard's tools.csv, which matches the change list)
T['sonix']['publicPricing'] = rows['Sonix']['public_pricing']
rep('evidence-copilot', 'publicPricing', 'Solo $39/user/mo (15 media hrs); Firm $99/user/mo, 2-seat min (60 hrs)', 'Solo $39/user/mo (60 media hrs); Firm $99/user/mo, 2-seat min (200 hrs)')
T['brady']['publicPricing'] = rows['Brady']['public_pricing']
T['casemark']['publicPricing'] = rows['CaseMark']['public_pricing']
rep('casemark', 'pricingSource', ' ; https://casemark.com/pricing?product=para', '')  # Para plans no longer listed
rep('conseal', 'publicPricing', 'after 7-day free trial', 'after 14-day free trial')
rep('casesuite-ai-casecam', 'publicPricing', ' (Pricing-page FAQ uses older plan names and credit counts; confirm with vendor)', '')
T['deliberately-ai']['cjisNote'] = 'Pricing page and security page both list SOC 2 (report via Vanta Trust Center). CJIS not stated'

# 3. Contracts
C = d['contracts']
C.append({
 "county": "Allegany County, NY",
 "tool": "NYSDA PDCMS Pro (upgrade)",
 "amount": "$33,360 total ($13,680 annual + $19,680 one-time upgrade)",
 "term": "Term not stated",
 "src": "Resolution No. 425-26 (numbered 432-26 in packet), adopted 14-0 (1 absent) by roll call on Oct 28, 2026; Oct 28 Board Meeting Minutes and Board Packet",
 "url": "https://www.alleganyco.gov/wp-content/uploads/102826-Board-Meeting-Minutes-final.pdf ; https://www.alleganyco.gov/wp-content/uploads/October-28-2026-Board-Packet.pdf",
 "ver": True, "annual": None, "seats": None,
 "note": "Public Defender. Funded by ILS Hurrell-Harring grant at no cost to the county. Separate from Allegany County's LexisNexis Prot\u00e9g\u00e9 contract (Res. 306-25). Term not stated, so no yearly figure.",
 "caveat": "",
 "cat": "Case management",
 "date": "Oct 28, 2026",
 "seatsText": "Not stated"})
C.append({
 "county": "Humboldt County, CA",
 "tool": "Journal Technologies eDefender (license, maintenance, hosting, storage)",
 "amount": "$83,811 in FY26/27 rising to $101,873 in FY30/31 ($463,110 sum over 5 fiscal years: $83,811 / $88,002 / $92,402 / $97,022 / $101,873)",
 "term": "5 fiscal years (FY2026/27 through FY2030/31); current contract includes 1.05% annual CPI increase",
 "src": "Humboldt County Community Corrections Partnership Executive Committee minutes (Apr 15, 2026, unanimous approval) and Public Defender funding memo/invoice",
 "url": "https://humboldtgov.org/AgendaCenter/ViewFile/Minutes/_04152026-2815 ; https://humboldtgov.org/AgendaCenter/ViewFile/Item/9197?fileID=170910",
 "ver": True, "annual": None, "seats": 38,
 "note": "Public Defender. 38 users ($1,551.34/user license & maintenance + $498.67/user hosting + $5,911.01 for 1 TB storage). Five-fiscal-year total with yearly amounts that rise; left out of the yearly comparison.",
 "caveat": "AB109 realignment funding approval by the Community Corrections Partnership Executive Committee, not a Board of Supervisors contract award.",
 "cat": "Case management",
 "date": "Apr 15, 2026",
 "seatsText": "38 users"})

open(P, 'w').write(json.dumps(d, indent=2, ensure_ascii=True) + "\n")
print(len(d['tools']), len(C), sum(1 for c in C if c['ver']))
for s in ['saruman-legal-ai','first-chair','acquittify','sonix','evidence-copilot','brady','casemark','conseal','casesuite-ai-casecam','deliberately-ai']:
    print(json.dumps(T[s]))
