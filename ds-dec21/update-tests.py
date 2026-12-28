import re
p='tests/site.test.ts'
s=open(p).read()
lines=s.split('\n')
for i,l in enumerate(lines):
    l2=l.replace('"Dec 14, 2026"','"Dec 21, 2026"').replace('"2026-12-14"','"2026-12-21"')
    l2=l2.replace('assert.equal(data.tools.length, 57);','assert.equal(data.tools.length, 60);')
    l2=l2.replace('assert.equal(data.contracts.length, 53);','assert.equal(data.contracts.length, 55);')
    l2=l2.replace('assert.equal(data.contracts.filter((row) => row.ver).length, 48);','assert.equal(data.contracts.filter((row) => row.ver).length, 50);')
    l2=l2.replace('assert.match(page, /Newest rows checked Dec 14, 2026/);','assert.match(page, /Newest rows checked Dec 21, 2026/);')
    lines[i]=l2
s='\n'.join(lines)
old=r'''  assert.match(casemark.publicPricing, /transcript outputs \$5 each/);
  assert.doesNotMatch(casemark.publicPricing, /\$5\/hr/);'''
assert old in s, 'casemark block'
s=s.replace(old,r'''  assert.match(casemark.publicPricing, /transcription \$5 \+ \$5\/hr/);
  assert.match(casemark.publicPricing, /deposition bundle \$69 \(up to 3 hrs\) or \$99 \(up to 7 hrs\)/);
  assert.doesNotMatch(casemark.publicPricing, /Para plans|transcript outputs \$5 each/);''')
old='''    "Pricing page lists SOC 2. Security page links a Vanta trust center. CJIS not stated",'''
assert old in s
s=s.replace(old,'''    "Pricing page and security page both list SOC 2 (report via Vanta Trust Center). CJIS not stated",''')
s=s.rstrip('\n')+'\n'
s+=open('/workspace/ds-dec21/dec21-test-block.ts').read()
open(p,'w').write(s)
print('ok')
