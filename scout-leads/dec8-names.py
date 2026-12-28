import csv, glob
blob=''
files=['/workspace/scout-leads/seen-businesses.csv']+glob.glob('/workspace/scout-leads/admin-handoff-*.csv')
for f in files:
    blob += open(f, errors='ignore').read().lower()
names=['groovy rootz','creative suite','chris kontgis','catering by brooke','jet stream','dolly masters','tau movers','greenguard','joses lawn','jose','always there electric','garbage can','therapeutic touch','therapuetic','rough stone','santis','3 girls','ch house','aspen roto','happy tails','prestons mobile','salt city landscape','pc junk','bees junk','whitehorse','designer nails','planted salon','jessica pearson','nanny','floored by newman','top ranked flooring','hole in the wall','ponii','amethyst','master plumbing','downhome appliance','master autotech','deb dredden','fusion cpa','paramount tax','specialty bookkeepers','nelson bookkeeping','all things notary','aaa sprinkler','green master','aaa garage','bonco','candor','ramirez tile','american welding','sme industries','excelerate','math tutor']
for n in names:
    print(('SEEN ' if n in blob else 'NEW  '), n)
