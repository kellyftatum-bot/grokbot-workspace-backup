import csv, re
OUT="/workspace/stephanies-shirts/"
DETAILS = """**The details**
- Bella+Canvas 3001 unisex tee: soft, lightweight, and a shirt you'll actually want to wear
- 100% Airlume combed and ring-spun cotton (heather colors are a cotton-poly blend)
- Unisex fit. Women usually size down one for a fitted look, and anyone can size up for a relaxed fit. Check the size chart in the photos.
- Sizes S-3XL in 12 colors
- Pricing: S-XL $24.99 · 2XL $27.49 · 3XL $29.99

**Care**
Machine wash cold, inside out, with similar colors. Tumble dry low or hang dry. Don't iron directly on the design, and skip bleach and dry cleaning.

**Made just for you**
Each shirt is made to order and printed in the US by our print partner, so there's no warehouse of leftovers and less waste. Processing takes 2-7 business days, plus shipping time. For your delivery estimate, check the estimated delivery date Etsy shows at checkout. Ordering a gift? Order early and check that estimate.

Because every shirt is printed just for you, we can't take returns for the wrong size or color. Please check the size chart. If anything arrives damaged or misprinted, message us and we'll make it right."""

L = [
dict(slug="festive-ish", name="Festive-ish",
 title="Festive-ish Shirt, Funny Christmas T-Shirt, Retro Holiday Tee, Sarcastic Christmas Gift, Introvert Holiday Party Shirt, Unisex",
 tags=["festive ish shirt","funny christmas tee","sarcastic christmas","retro christmas tee","holiday party shirt","introvert christmas","christmas tshirt","grinchy shirt","winter humor tee","funny holiday tee","christmas gift idea","minimalist christmas","womens christmas tee"],
 hook="Somewhere between \"Fa la la\" and \"Can we go home now?\" there's a sweet spot, and it's called Festive-ish.",
 who="For the friend who shows up to every holiday party (eventually), the coworker who wore a sweater and calls that enough, and anyone whose holiday spirit comes in measured doses. It makes a great gift for Secret Santa, white elephant exchanges, stocking stuffers, office parties, and holiday movie nights.",
 color="Natural", alt="Cream t-shirt with \"festive-ish\" in bold retro brown lettering with small red and green ornament accents"),
dict(slug="breast-or-thigh", name="Breast Or Thigh? I Don't Discriminate.",
 title="Funny Thanksgiving Shirt, Breast Or Thigh I Don't Discriminate Tee, Turkey Leg T-Shirt, Friendsgiving Gift, Thanksgiving Dinner Shirt",
 tags=["funny thanksgiving","thanksgiving shirt","turkey shirt","friendsgiving shirt","turkey leg tee","thanksgiving tshirt","food pun shirt","thanksgiving gift","turkey day shirt","dinner humor tee","family thanksgiving","drumstick shirt","fall foodie gift"],
 hook="White meat, dark meat, the crispy bit by the bone: at Thanksgiving dinner, everyone's welcome on your plate.",
 who="For the turkey-day MVP who goes back for thirds, the family member who carves (and sneaks bites), and every Friendsgiving host. It makes a great gift for Thanksgiving dinner, Friendsgiving, family matching shirts, a hostess gift, or a 5K turkey trot after-party.",
 color="Natural", alt="Cream t-shirt reading \"Breast or thigh? I don't discriminate.\" with a cartoon roast turkey drumstick in warm brown and red"),
dict(slug="social-battery", name="Social Battery: 2%",
 title="Social Battery Shirt, Funny Introvert T-Shirt, Low Battery Tee, Antisocial Humor Shirt, Gift for Introverts, Holiday Party Shirt",
 tags=["introvert shirt","low battery shirt","funny introvert tee","antisocial shirt","introvert gift","sarcastic tshirt","homebody shirt","funny shirt women","social anxiety humor","holiday party tee","gift for introverts","battery low tshirt","funny gift for her"],
 hook="You were at 100% this morning. Then someone said, \"Let's go around and introduce ourselves.\"",
 who="For introverts, homebodies, and anyone who needs a nap after small talk. It's a quiet way to tell people \"I love you, but I'm leaving at 8.\" A great gift for birthdays, holiday parties, family reunions, a coworker's going-away, or simply as a just-because gift for your favorite introvert.",
 color="Black", alt="Black t-shirt with \"Social battery:\" above a nearly empty battery icon reading 2 percent and the small line \"please return me to my couch\""),
dict(slug="wiener-walker", name="Professional Wiener Walker",
 title="Dachshund Shirt, Professional Wiener Walker Tee, Funny Wiener Dog T-Shirt, Doxie Mom Gift, Dachshund Dad Shirt, Dog Walker Gift",
 tags=["dachshund shirt","wiener dog shirt","doxie mom shirt","dachshund mom","dachshund dad","dog walker shirt","dachshund gift","wiener dog tee","doxie lover gift","funny dog shirt","dog mom tshirt","sausage dog shirt","dog lover gift"],
 hook="Long dog, short legs, zero sense of urgency. Walking a wiener is a full-time job, and you're a pro.",
 who="For dachshund moms and dads, doxie rescuers, dog walkers, and anyone who's been stopped on a walk because \"Oh my gosh, look at his little legs.\" It makes a great gift for birthdays, Christmas, Mother's or Father's Day, a dog walker or pet sitter thank-you, or a gotcha-day celebration.",
 color="Natural", alt="Cream t-shirt with an illustrated tan dachshund on a red leash between \"Professional\" arched in green and \"Wiener Walker\" in bold red lettering"),
dict(slug="friendsmas-committee", name="Official Friendsmas Planning Committee",
 title="Friendsmas Shirt, Official Friendsmas Planning Committee Tee, Matching Friend Christmas T-Shirts, Friends Christmas Party Shirt",
 tags=["friendsmas shirt","friendsmas","friends christmas","matching friend tees","xmas party shirt","best friend shirt","group christmas tee","friendsmas party","bestie christmas","holiday crew shirt","christmas tshirt","girls trip christmas","matching group shirt"],
 hook="Someone has to pick the date, the snacks, and the gift-exchange limit. Meet the committee.",
 who="For the friend group that does Christmas its own way, from potluck dinners and ugly sweater nights to gift swaps and cookie decorating. Order one for every member of the crew for matching group photos. It makes a great gift for Friendsmas parties, besties, roommates, girls' trips, and holiday book clubs.",
 color="Natural", alt="Cream t-shirt with \"Official Friendsmas Planning Committee\" in retro red and green lettering with a small checklist that reads \"we'll pick a date eventually\""),
dict(slug="too-many-ornaments", name="There's No Such Thing As Too Many Ornaments",
 title="Christmas Ornament Shirt, No Such Thing As Too Many Ornaments Tee, Christmas Tree Decorating T-Shirt, Christmas Lover Gift",
 tags=["ornament shirt","christmas tree shirt","christmas lover gift","ornament collector","tree decorating tee","christmas tshirt","funny christmas tee","holiday decor lover","womens christmas tee","xmas ornament tee","vintage ornament tee","christmas gift her","holiday tshirt"],
 hook="One more ornament won't hurt. Neither will the 47 before it.",
 who="For the ornament collector, the tree-decorating perfectionist, and the person who starts playing carols the day after Halloween. It makes a great gift for tree-trimming parties, Christmas shopping trips, holiday markets, grandma, mom, or your favorite Christmas fanatic.",
 color="Natural", alt="Cream t-shirt with a garland of hanging vintage-style red, green and gold ornaments above \"There's no such thing as too many ornaments\""),
dict(slug="dogs-christmas-list", name="My Dog's Christmas List",
 title="Dog Christmas Shirt, My Dog's Christmas List Tee, Funny Dog Mom Christmas T-Shirt, Dog Lover Holiday Gift, Dog Dad Christmas",
 tags=["dog christmas shirt","dog mom christmas","dog dad christmas","dog lover gift","christmas list shirt","funny dog shirt","dog christmas gift","dog mom tshirt","pet lover christmas","christmas tshirt","holiday dog tee","dog owner gift","paw print shirt"],
 hook="Dear Santa: 1. Your sandwich. 2. The good spot on the couch. 3. You. (Signed with a paw.)",
 who="For dog moms, dog dads, and anyone whose dog runs the house. It's sweet, a little funny, and true. It makes a great gift for Christmas, Secret Santa, a dog walker or groomer, new puppy parents, or anyone who buys their dog a stocking.",
 color="Natural", alt="Cream t-shirt showing a handwritten notepad titled \"My dog's Christmas list\" listing your sandwich, the good spot on the couch, and you, signed with a red paw print"),
dict(slug="sourdough-hands", name="I'm Great With My Hands. Just Ask My Sourdough.",
 title="Sourdough Shirt, I'm Great With My Hands Just Ask My Sourdough Tee, Funny Baker T-Shirt, Sourdough Starter Gift, Bread Baking Shirt",
 tags=["sourdough shirt","sourdough starter","funny baker shirt","bread baker gift","baking shirt","sourdough gift","bread lover shirt","baker tshirt","homestead shirt","sourdough baker","bread baking tee","foodie gift","kitchen humor tee"],
 hook="Strong hands, gentle touch, and a starter who's been alive longer than most houseplants.",
 who="For home bakers, sourdough obsessives, homesteaders, and the friend who named their starter. It makes a great gift for birthdays, Christmas, Mother's or Father's Day, a housewarming, or anyone who just pulled their first loaf from the oven.",
 color="Natural", alt="Cream t-shirt with \"I'm great with my hands.\" above an illustrated mason jar of bubbly sourdough starter with a wooden spoon, and \"just ask my sourdough.\" below"),
dict(slug="yule-log", name="Ask Me About My Yule Log",
 title="Yule Log Shirt, Ask Me About My Yule Log Tee, Funny Christmas T-Shirt, Fireplace Holiday Shirt, Gift for Dad, White Elephant Gift",
 tags=["yule log shirt","funny christmas tee","christmas pun shirt","white elephant gift","gift for dad","fireplace shirt","cozy christmas tee","christmas tshirt","holiday pun tee","funny dad shirt","winter cabin shirt","christmas gift him","yule log"],
 hook="Crackling, cozy, and the warmest thing in the room. Go ahead and ask about the Yule log.",
 who="For the dad who loves a good pun, the uncle who tends the fire, and the white elephant exchange that needs a crowd-pleaser. It makes a great gift for Christmas morning, office parties, ugly sweater nights, cabin weekends, and stocking stuffers for the guy who has everything.",
 color="Natural", alt="Cream t-shirt reading \"Ask me about my Yule log\" above a cozy illustrated log with small orange and gold flames"),
dict(slug="i-do-it-for-the-hos", name="I Do It For The Ho's (Santa)",
 title="I Do It For The Ho's Shirt, Funny Santa T-Shirt, Ho Ho Ho Tee, Christmas Pun Shirt, Santa Claus Gift, Holiday Party Shirt",
 tags=["funny santa shirt","ho ho ho shirt","santa claus shirt","christmas pun shirt","funny christmas tee","santa tshirt","white elephant gift","christmas party tee","holiday humor shirt","gift for dad","christmas tshirt","jolly santa tee","secret santa gift"],
 hook="Long hours, one sleigh, one very big night. Why does Santa do it? Ho, ho, ho.",
 who="For the jolliest person at the party, the dad who already does the Santa laugh, and the friend whose Christmas humor has a wink. It makes a great gift for white elephant swaps, Secret Santa, office or ugly sweater parties, and holiday bar crawls.",
 color="Black", alt="Black t-shirt with a smiling, waving cartoon Santa above \"I do it for the Ho's\" in bold red lettering and a small green \"ho ho ho\""),
]
TAGOK=re.compile(r"^[a-z0-9 \-]+$")
errs=[]
for d in L:
    if len(d["title"])>140: errs.append((d["slug"],"title",len(d["title"])))
    if len(d["tags"])!=13: errs.append((d["slug"],"ntags",len(d["tags"])))
    if len(set(d["tags"]))!=13: errs.append((d["slug"],"duptag"))
    for t in d["tags"]:
        if len(t)>20 or not TAGOK.match(t): errs.append((d["slug"],"tag",t,len(t)))
    d["desc"]=f"{d['hook']}\n\n{d['who']}\n\n{DETAILS}"
print("ERRORS:",errs)
md=["# Etsy listing copy: 10 launch designs","","Product: Bella+Canvas 3001 unisex tee · 12 colors · S-3XL · $24.99 S-XL / $27.49 2XL / $29.99 3XL · made to order and printed in the US by our print partner.","",
"Notes: brand name kept out of titles. No mature tags. No delivery dates promised. Tags are lowercase and 20 characters or fewer, with no apostrophes. The shared details block is the same in every description.",""]
for i,d in enumerate(L,1):
    md+=[f"## {i}. {d['name']}  (`{d['slug']}`)","",f"**Title** ({len(d['title'])}/140)  ",d["title"],"","**Tags (13)**  ",", ".join(f"`{t}`" for t in d["tags"]),"",
         f"**First-photo color:** {d['color']} ({'dark-ink' if d['color']=='Natural' else 'light-ink'} print file)","",f"**Photo alt text:** {d['alt']}","","**Description**","",d["desc"],"","---",""]
open(OUT+"listing-copy.md","w").write("\n".join(md))
with open(OUT+"listing-copy.csv","w",newline="") as f:
    w=csv.writer(f); w.writerow(["slug","design","title","title_chars","tags","primary_color","alt_text","description"]+[f"tag{i}" for i in range(1,14)])
    for d in L: w.writerow([d["slug"],d["name"],d["title"],len(d["title"]),",".join(d["tags"]),d["color"],d["alt"],d["desc"]]+d["tags"])
for d in L: print(len(d["title"]),d["slug"])
