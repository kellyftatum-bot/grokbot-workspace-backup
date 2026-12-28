
items = [
("Meat & Seafood","Smithfield bone-in pork shoulder butt roast, 5.5-11.5 lb (sold by weight; est. avg price shown)",1,15.64,"33284326"),
("Meat & Seafood","Great Value boneless skinless chicken thighs, 3 lb frozen",2,9.43,"51259017"),
("Meat & Seafood","80/20 ground beef, 4 lb tray",1,18.93,"51259088"),
("Meat & Seafood","Jennie-O 85/15 ground turkey, 1 lb",2,4.44,"10292758"),
("Meat & Seafood","Marketside mild Italian sausage links, 1 lb 3 oz",2,3.47,"198361163"),
("Meat & Seafood","Great Value smoked ham steaks, 2-pack 14 oz",1,3.97,"136547788"),
("Produce","Russet potatoes, 10 lb bag",1,5.24,"10449951"),
("Produce","Yellow onions, 3 lb bag",1,2.64,"10447842"),
("Produce","Whole carrots, 2 lb bag",1,1.95,"10535757"),
("Produce","Celery, 1 bunch",1,1.46,"51259411"),
("Produce","Garlic bulb",2,0.72,"44391100"),
("Produce","Green bell pepper",2,0.86,"44390945"),
("Produce","Red bell pepper",1,1.38,"44391581"),
("Produce","Lime",2,0.25,"44391008"),
("Produce","Cilantro, bunch",1,0.93,"160597260"),
("Dairy & Eggs","Great Value Fiesta blend shredded cheese, 32 oz",1,7.32,"10452468"),
("Dairy & Eggs","Great Value shredded mozzarella, 16 oz",1,3.82,"10452421"),
("Dairy & Eggs","Great Value whole milk ricotta, 15 oz",1,2.82,"10315688"),
("Dairy & Eggs","Great Value grated parmesan, 8 oz",1,3.18,"10315402"),
("Dairy & Eggs","Great Value sour cream, 16 oz",1,1.84,"12335111"),
("Dairy & Eggs","Great Value whole milk, gallon",1,3.24,"10450114"),
("Dairy & Eggs","Great Value salted butter, 1 lb (4 sticks)",1,2.48,"132893363"),
("Frozen","Great Value mixed vegetables, 12 oz",2,0.98,"817042496"),
("Frozen","Great Value cut green beans, 12 oz",2,0.98,"576704015"),
("Pantry & Canned","Great Value white corn tortillas, 30 ct",1,1.98,"361076448"),
("Pantry & Canned","Great Value fajita flour tortillas, 20 ct",1,2.12,"478147915"),
("Pantry & Canned","Great Value red enchilada sauce, 10 oz",2,1.18,"1840673347"),
("Pantry & Canned","Great Value black beans, 15 oz",2,0.92,"10534038"),
("Pantry & Canned","Great Value pinto beans, 15.5 oz",2,0.92,"10534043"),
("Pantry & Canned","Great Value dry great northern beans, 32 oz",1,2.27,"10314938"),
("Pantry & Canned","Great Value diced tomatoes, 14.5 oz",2,0.96,"10450990"),
("Pantry & Canned","Great Value marinara pasta sauce, 23 oz",1,2.14,"952045923"),
("Pantry & Canned","Great Value chicken broth, 32 oz",4,1.50,"10899013"),
("Pantry & Canned","Great Value beef broth, 32 oz",1,1.50,"10899014"),
("Pantry & Canned","Great Value cream of chicken soup, 10.5 oz",1,0.86,"10314959"),
("Pantry & Canned","Great Value cream of mushroom soup, 10.5 oz",1,0.86,"10314960"),
("Pantry & Canned","Great Value lasagna pasta, 16 oz",1,1.88,"10534110"),
("Pantry & Canned","Great Value long grain rice, 5 lb",1,3.52,"10315395"),
("Pantry & Canned","Great Value thick & chunky mild salsa, 16 oz",1,1.97,"1959652540"),
("Pantry & Canned","Great Value mild taco seasoning, 1 oz",1,0.50,"913906651"),
("Pantry & Canned","Pillsbury Grands biscuits, 16.3 oz",1,2.97,"10319320"),
]
from decimal import Decimal as D
tot=D(0); cats={}
for c,n,q,p,i in items:
    lt=(D(str(p))*q).quantize(D("0.01")); tot+=lt; cats[c]=cats.get(c,D(0))+lt
    print(c,"|",n,"| qty",q,"| $%.2f"%p,"| $",lt,"| https://www.walmart.com/ip/"+i, sep="")
for c,v in cats.items(): print(c, v)
print("TOTAL", tot, "lines", len(items))
print("without butter", tot-D("2.48"))
