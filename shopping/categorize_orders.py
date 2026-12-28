#!/usr/bin/env python3
"""Reusable 2026 shopping-item categorizer.

Works on the Walmart (and later Amazon) order-history CSVs:
  required columns: item_name, item_price
  optional: order_date, order_number, order_type, order_total, item_qty, status_note

Adds: category, include_in_shopping, exclude_reason, item_flag,
      line_extended, allocated_dollars, is_refund

Categories:
  groceries, household/cleaning, personal care & health, clothes,
  kids/Alex, pets, chickens/farm, electronics,
  gifts/seasonal & holiday decor, impulse/fun, subscriptions/digital, other

Shopping totals exclude: fuel, canceled items, Ordered-price parse
duplicates, Walmart Cash added, Amazon cancelled-not-charged orders,
and refunded/returned items (refunds reported separately and netted out).

Amazon: item_price is per-unit (multiply by qty). Tax/shipping are not
itemized, so allocate order_total proportionally across items.
Walmart: item_price is already the line total.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

CATEGORIES = [
    "groceries",
    "household/cleaning",
    "personal care & health",
    "clothes",
    "kids/Alex",
    "pets",
    "chickens/farm",
    "electronics",
    "gifts/seasonal & holiday decor",
    "impulse/fun",
    "subscriptions/digital",
    "other",
]

MONEY_RE = re.compile(r"[^0-9.\-]")


def money(val) -> Decimal:
    if val is None or val == "":
        return Decimal("0")
    if isinstance(val, (int, float, Decimal)):
        return Decimal(str(val))
    s = str(val).strip()
    s = MONEY_RE.sub("", s)
    if s in ("", "-", ".", "-."):
        return Decimal("0")
    return Decimal(s)


def usd(val: Decimal) -> str:
    return f"${val.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)}"


def item_flag(status_note: str) -> str:
    """Item-level flag parsed from status_note (prefix before ' | ')."""
    note = (status_note or "").strip()
    if not note:
        return ""
    prefix = note.split("|", 1)[0].strip()
    low = prefix.lower()
    if low.startswith((
        "canceled",
        "cancelled",
        "substitute",
        "fuel:",
        "rx:",
        "sold by weight",
        "parse_artifact",
    )):
        return prefix
    # bare flags without trailing order status
    if low in {"canceled", "cancelled", "substitute"}:
        return prefix
    return ""


def is_fuel_row(row: dict, flag: str, name: str) -> bool:
    otype = (row.get("order_type") or "").lower()
    if "fuel" in otype:
        return True
    if flag.lower().startswith("fuel:"):
        return True
    n = name.lower()
    if re.search(r"\b(reg(ular)?|mid[-\s]?grade|premium)\s+gasoline\b", n):
        return True
    if re.search(r"\b(unleaded|diesel fuel|gasoline unleaded)\b", n):
        return True
    if re.search(r"^diesel\b", n) and "engine" not in n:
        return True
    return False


def is_canceled(flag: str, name: str) -> bool:
    if flag.lower().startswith(("canceled", "cancelled")):
        return True
    if re.match(r"^\s*(canceled|cancelled)\b", name, re.I):
        return True
    return False


def is_ordered_price_artifact(name: str) -> bool:
    return bool(re.match(r"^Ordered price\b", name.strip(), re.I))


def is_cash_load(name: str) -> bool:
    return bool(re.search(r"^walmart cash added\b", name.strip(), re.I))


def is_parse_garbage_name(name: str) -> bool:
    n = name.strip()
    if re.match(r"^(your preference|count:\s*\d+|flavor:|size:|color:|scent:|variety:|type:|model:|style:|finish:|wt\.?\s+\d)", n, re.I):
        return True
    if re.match(r"^\$[\d.,]+$", n):
        return True
    return False


# --- category rules (first match wins) ---------------------------------

def _rx(pat: str) -> re.Pattern:
    return re.compile(pat, re.I)


# Apply in this order. Each entry: (category, compiled regex)
# Keep patterns tight to avoid cross-category false positives.

RULES: list[tuple[str, re.Pattern]] = [
    # prescriptions / pharmacy
    ("personal care & health", _rx(r"^(rx#|prescription item\b)")),

    # chickens / farm (before pets and groceries)
    ("chickens/farm", _rx(
        r"meal worms?(?:\s+live)?|live fish bait|chicken feed|chick starter|"
        r"scratch grains?|oyster shell|poultry|laying mash|hen scratch|"
        r"\bcoop\b|brooder|chicken waterer|chicken feeder"
    )),

    # pets (before kids toys, before clothes, before groceries "chicken dinner")
    ("pets", _rx(
        r"\b(dog|cat|puppy|kitten|canine|feline)\b|"
        r"\bdog food\b|\bcat food\b|wet dog|dry dog|dog treat|cat treat|"
        r"pup peroni|brutus bone broth|pure balance(?! )|iams\b|pedigree\b|"
        r"purina\b|temptations\b|\bfriskies\b|meow mix|fancy feast|"
        r"nature.?s recipe|earth rated|vibrant life|"
        r"cat litter|clumping litter|litter box|poop bag|waste bag|"
        r"dog (toy|treat|bed|leash|collar|sweater|harness|shampoo)|"
        r"pet (food|treat|toy|bed|supplies)|for dogs\b|for cats\b|"
        r"bird (toy|cage|cage)|for bird cage"
    )),

    # kids / Alex — toys & school, not "kids snacks" grocery marketing
    ("kids/Alex", _rx(
        r"\blego\b|minifigures?|hot wheels|barbie\b|bratz\b|\bnerf\b|"
        r"play-?doh|crayola|action figure|doll\b|barbie|"
        r"hello hobby|unfinished wood crate|felt sheet|"
        r"soccer (ball|goal)|umbro americana|franklin sports|"
        r"exploding kittens(?!.*ages 1[7-9]|.*ages [2-9]\d)|"
        r"magical world of disney trivia|for children ages\s*[1-9]\b|"
        r"ages 6\+|ages 7\+|children ages|"
        r"training cones|speed ladder|agility training|"
        r"backpack(?!.*unisex adult)|"
        r"composition notebook|filler paper|loose leaf|"
        r"glue stick|school glue|pencil (box|pouch|case)|no\.?\s*2 pencil|"
        r"wide ruled|spiral notebook|"
        r"five star|pen\+gear|avery write|clipboard|"
        r"westcott|pentel|block eraser|paper folder|"
        r"teacher tote|poly zip document|"
        r"at-a-glance|desk pad calendar|pilot g2|sharpie permanent"
    )),

    # adult / party games (after kids rules)
    ("impulse/fun", _rx(
        r"exploding kittens horrible therapist|ages 17\+|ages 18\+|"
        r"drop trivia game|party card game"
    )),

    # clothes (not soap "sweater weather", not dog sweaters, not food shortcake,
    # not incontinence underwear, not hummus)
    ("clothes", _rx(
        r"\b(jeans?|denim|jeggings?|leggings?|joggers?)\b|"
        r"\b(hoodie|sweatshirt|cardigan|pullover)\b|"
        r"(?<!dog )(?<!pet )(?<!bar )(?<!weather )\bsweater\b(?! weather)|"
        r"\b(t-?shirt|tee shirt|polo shirt|blouse|tank top)\b|"
        r"\b(pajama|pj['’]?s|sleepwear|nightgown|robe)\b|"
        r"\b(bra\b|bralette|briefs?|boxers?|panties|boxer brief)\b|"
        r"no boundaries|time and tru|athletic works women|"
        r"athletic works boys|lee women.?s|"
        r"\bsandals?\b|\bslippers?\b|rugged shark|"
        r"\bsocks?\b|cozy socks|"
        r"denim shorts|gym shorts|performance shorts|performance gym|"
        r"wide leg jeans|midrise straight|high rise denim|"
        r"graphic tee|ski mitten|clothing size:"
    )),

    # electronics
    ("electronics", _rx(
        r"\b(usb-?c|usb-?a|usb\b|hdmi|ethernet)\b|"
        r"\b(charger|charging cable|wall charger|power bank|powertek|liquipel)\b|"
        r"\b(earbuds?|headphones?|earphones?|bluetooth speaker)\b|"
        r"\b(flash drive|thumb drive|memory card|micro.?sd|sd card)\b|"
        r"\b(phone case|screen protector|tablet|kindle|ipad|galaxy tab)\b|"
        r"\b(extension cord|power strip|outlet adapter|surge protector)\b|"
        r"\bdewenwils\b|\bhdx\b.*outlet|"
        r"lithium (coin|button) batter|"
        r"cr2032|energizer ultimate child shield|data storage:"
    )),

    # gifts / seasonal / holiday decor (before impulse candy with halloween flavor)
    ("gifts/seasonal & holiday decor", _rx(
        r"\bchristmas\b|\bholiday time\b|\bhanukkah\b|\bkwanzaa\b|"
        r"\beaster (?!candy|chocolate|egg and)|easter decor|easter wreath|"
        r"\bvalentine(?!'s day candy)\b|"
        r"\b(ornament|garland|tinsel|wreath|stocking|tree skirt|tree topper)\b|"
        r"string lights?|fairy lights?|mini christmas|"
        r"gift wrap|gift bag|wrapping paper|gift wrap tape|"
        r"holiday printed|party streamer|way to celebrate|"
        r"\bgift set\b|\be?-?gift card\b|"
        r"greeting card|birthday card|"
        r"mother'?s day|cupcake bouquet|"
        r"customizable (mink|photo|fleece|puzzle)|photo puzzle"
    )),

    # impulse / fun — candy, novelty chips, treat bakery, energy drinks, vape
    ("impulse/fun", _rx(
        r"\btakis\b|sour patch|haribo|goldbears|cry baby tears|"
        r"hershey'?s|reeses?|kit kat|snickers|twix|\bm&m'?s\b|"
        r"gummy candy|gummies\b|chewy gummy|"
        r"little debbie|star crunch|honey bun|cosmic snacks|"
        r"chocolate candy|candy bars?|share size|"
        r"\b(nerds|skittles|starburst|airheads|warheads|hot tamales)\b|"
        r"\b(monster energy|red bull|rockstar energy|bang energy|celsius |"
        r"c4 performance energy|starbucks iced energy)\b|"
        r"\bvape\b|\be-?cig|"
        r"needoh|squishy stress|fidget|"
        r"cheez-it duoz"  # novelty snack called out in emails as snack treat
    )),

    # personal care & health
    ("personal care & health", _rx(
        r"\b(tylenol|advil|ibuprofen|acetaminophen|aleve|aspirin|mucinex|"
        r"nyquil|dayquil|theraflu|pepto|tums|rolaids|gas relief|"
        r"zyrtec|claritin|allegra|benadryl|flonase|nasacort|"
        r"zzzquil|sleep-?aid|melatonin|cough|cold &|sinus|diphenhydramine)\b|"
        r"\b(shampoo|conditioner|body wash|body soap|bar soap|men'?s soap|"
        r"dr\.?\s*squatch|deodorant|antiperspirant|\baxe\b|"
        r"toothpaste|toothbrush|mouthwash|floss|oral-?b|crest |colgate|"
        r"razor|shave|shaving|cartridge|gillette|schick|"
        r"lotion|moisturizer|sunscreen|self.?tann|tanning applicator|"
        r"bali body|witch hazel|hemorrhoid|dr\.?\s*scholl|"
        r"first aid|band-?aid|bandage|neosporin|hydrogen peroxide|"
        r"vitamin|multivitamin|supplement|"
        r"incontinence|always discreet|"
        r"frida for kids|"
        r"makeup|mascara|foundation|lipstick|lip gloss|concealer|"
        r"equate beauty|cotton swab|q-tip|cosmetic|"
        r"hand sanitizer|hand wash|hand soap|face wash|facial|safeguard|"
        r"tampon|maxipad|maxi pad|panty liner|always pads|"
        r"burt'?s bees|lip treatment|lip balm|chapstick|"
        r"bloom nutrition|greens & superfoods|premier protein|"
        r"ihealth|covid-?19|antigen home test|claw clip|gimme beauty)\b"
    )),

    # household / cleaning / paper / storage / basic hardware for home
    ("household/cleaning", _rx(
        r"\b(lysol|clorox|bleach|tide\b|gain\b|downy|persil|arm & hammer pure|"
        r"laundry sanitizer|laundry detergent|fabric softener)\b|"
        r"\b(dawn\b|palmolive|dish soap|dish spray|dishwasher|cascade|finish dual|"
        r"finish dishwasher|finish quantum|finish powerball|scrub daddy|scour daddy|magic eraser|mr\.?\s*clean|"
        r"sponge|scrubber|dishwand)\b|"
        r"\b(windex|ajax|cometch|soft scrub|tub and tile|foaming tub|"
        r"all-purpose cleaner|disinfectant|degrazer|degreaser)\b|"
        r"\b(trash bags?|garbage bags?|tall kitchen|drawstring bag|"
        r"paper towel|toilet paper|toilet tissue|facial tissue|kleenex|"
        r"napkin|paper plate|plastic cup|solo cup|freezer bag|storage bag|"
        r"ziploc|glad .*bag|aluminum foil|plastic wrap|parchment|wax paper|"
        r"cling wrap|sandwich bag)\b|"
        r"\b(rubbermaid|sterilite|storage tote|storage bin|laundry basket)\b|"
        r"\b(broom|mop|swiffer|dustpan|duster|vacuum bag)\b|"
        r"\b(air freshener|febreze|glade|plugin|yankee candle)\b|"
        r"\b(light bulb|led bulb|soft white|lightbulb)\b|"
        r"\b(ice tray|grease keeper|cutting board|dish rack|dish towel|"
        r"kitchen towel|oven mitt|pot holder|can opener)\b|"
        r"\b(hyper tough|mounting strips|wall shelf|command hook|command .*hangers?|adhesive hook|picture hangers?)\b|"
        r"\b(packing tape|scotch |painter'?s tape|duct tape|masking tape)\b|"
        r"\b(keurig|coffee maker|coffee pot|toaster(?! pastries)|blender|"
        r"air fryer|crock.?pot|instant pot|microwave)\b|"
        r"\b(battery|batteries)\b(?!.*airtag)|"  # household batteries; device-specific already caught
        r"\b(chinet|paper dinner plates|disposable paper|command .*hook|"
        r"filtrete|furnace air filter|hvac|"
        r"toilet seat|tower fan|ceramic heater|space heater|"
        r"door seal|draft door|shower curtains?|slow cooker liners?|"
        r"meal prep set|glass carafe|thyme & table|"
        r"green gobbler|drain cleaner|"
        r"t-rex .*tape|repair tape|duck brand|"
        r"firewood box|glue gun)\b"
    )),

    # groceries — food & everyday beverages (after impulse candy / energy)
    ("groceries", _rx(
        r"\b(milk|whole vitamin d|cream cheese|sour cream|whipping cream|"
        r"heavy cream|half and half|creamer|coffee mate|international delight|"
        r"butter\b|margarine|yogurt|cottage cheese|ricotta|mozzarella|"
        r"cheddar|colby|parmesan|shredded cheese|cheese slices|string cheese)\b|"
        r"\b(egg|eggs|brown eggs|pasture)\b|"
        r"\b(bread|bagels?|buns?|roll|tortilla|pita|naan|brioche|sycamore|"
        r"thomas.?|lender'?s|grandma sycamore|nature'?s own|donuts?)\b|"
        r"\b(chicken(?! feed| stew wet dog| dinner in gravy)|beef|pork|turkey|"
        r"ham\b|bacon|sausage|steak|roast|thighs|breast|ground chuck|"
        r"hot dog(?! rolls? filled)|franks?\b|lunchmeat|lunch meat|"
        r"rotisserie|smithfield|hillshire|oscar mayer|hebrew national|"
        r"freshness guaranteed|marketside|fresh chicken paws)\b|"
        r"\b(lettuce|tomato|onion|potato|apple|banana|orange|fresh lime|key lime|lime juice|\blimes\b|lemons?|"
        r"avocado|carrot|celery|pepper|broccoli|spinach|cilantro|mint\b|"
        r"strawberry|strawberries|blueberry|blueberries|grape|melon|honeydew|"
        r"kiwi|apple|produce|fresh whole|fresh idaho|fresh yellow|fresh ice|"
        r"green onion|jalape[nñ]o|garlic bulb|diced garlic|bay leaves)\b|"
        r"\b(juice|lemonade|milo'?s|ocean spray|simply orange|dole 100|"
        r"sunnyd|minute maid|florida'?s natural|cran-)\b|"
        r"\b(soda pop|root beer|dr pepper|coca-?cola|pepsi|sprite|7up|"
        r"twist up|coke\b|diet coke|mountain dew)\b|"
        r"\b(iced tea|tea bags?|tea mix|gold peak|pure leaf|bottled tea|coffee(?! maker| pot)|espresso creamer|hot cocoa|swiss miss)\b|"
        r"\b(bottled water|drinking water|sparkling water|spring water|primo purified|dasani|aquafina|ice bag|bag of ice|small ice bag)\b|"
        r"\b(beer|miller high life|bud light|budweiser|coors|modelo|corona|"
        r"michelob|heineken|white claw|seltzer)\b|"
        r"\b(powerade|gatorade|vitaminwater|smartwater)\b|"
        r"\b(pasta|ramen|maruchan|nissin|chow mein|lasagna|mac and cheese|"
        r"rice\b|bean|broth|stock|soup|condensed soup|knorr|"
        r"cereal|oatmeal|frosted mini-wheats|malt-o-meal|kellogg|"
        r"pop-tarts|toaster pastries)\b|"
        r"\b(frozen|steamable| Banquet|banquet |stouffer|innovasian|"
        r"p\.?f\.?\s*chang|birds eye|devour|just bare|kinder'?s restaurant|"
        r"hot pockets|stir fry|french fried|taters|ice cream|popsicle)\b|"
        r"\b(sauce|salsa|ketchup|mustard|mayo|mayonnaise|ranch|salad dressing|ranch dressing|(?<!wound )dressing|"
        r"hot sauce|frank'?s redhot|chick-fil-a sauce|teriyaki|marinade|"
        r"hummus|guacamole(?! rolled)|olive|pickle|dip for apples|caramel snack dip|"
        r"bettergoods|crofters|sweet baby ray)\b|"
        r"\b(flour|sugar|table salt|sea salt|kosher salt|iodized salt|pepper grinder|olive oil|vegetable oil|canola oil|cooking oil|coconut oil|avocado oil|sesame oil|vinegar|baking soda(?! for pool)|"
        r"yeast|spice|seasoning|cajun two step|el guapo|mccormick)\b|"
        r"\b(cracker|ritz |saltine|chips?\b|doritos|lays|lay's|fritos|frito-?lay|pistachios?|wonder(ful)? pistachios|"
        r"cheez-it(?! duoz)|pretzel|goldfish|chex mix|popcorn|"
        r"granola bar|quaker chewy|nutri-grain|fruit snacks|welch'?s fruit)\b|"
        r"\b(peanut butter|jelly|jam\b|honey\b|syrup|maple)\b|"
        r"\b(kool-aid|capri sun|pouch)|"
        r"\b(reddi-wip|cool whip|whipped topping)\b|"
        r"\b(biscuit dough|pillsbury|cookie dough|pie crust|cake mix|frosting)\b|"
        r"\b(primov|primo purified)|refill water|"
        r"\b(sabra|mezzetta|herdez|hidden valley|litehouse|bolthouse|"
        r"spice world|kraft mac|hebrew national|vlasic|nalley|"
        r"country crock|krusteaz|argo 100|jet-puffed|franz premium|"
        r"nature valley|garbanzo|chick peas|black beans|kidney beans|"
        r"northern dried|rigatoni|fettuccine|elbows|"
        r"cap'?n crunch|premier protein shake|"
        r"pabst|rainier|blue ribbon|"
        r"honeycrisp|navel orange|seedless watermelon|green cabbage|"
        r"zucchini|green beans|bell peppers|baby-cut carrots|mini cucumbers|"
        r"dill,|dill relish|english muffins|marshmallows|"
        r"pancake and waffle|corn starch|gravy mix|graham crackers|"
        r"cinnamon graham|texas toast|corn tortillas|"
        r"jell-o|croutons|potato salad|bacon pieces|"
        r"ore-ida|starbucks frappuccino|meadow gold ice cream|"
        r"green giant|cache valley|snack cups|"
        r"hamburger helper|truvia|gourmet garden|formaggio|"
        r"wonka|stir-?in paste)\b"
    )),
]

# Explicit overrides for names that regex would get wrong or leave as other.
NAME_OVERRIDES: dict[str, str] = {
    # already handled mostly; add exact normalized names as needed after review
}


def normalize_name(name: str) -> str:
    n = (name or "").strip()
    n = re.sub(r"\s+", " ", n)
    return n


def looks_like_food(name: str) -> bool:
    """Fallback grocery detector for food rows the main regex missed."""
    n = name.lower()
    if re.search(r"cleaner|detergent|soap|shampoo|lotion|trash|garbage|"
                 r"battery|batteries|tape|filter|wiper|antifreeze|fuel|"
                 r"gasoline|charger|cable|hook|heater|fan\b|toilet seat|"
                 r"tumbler|humidifier|hose|chair|perfume|deterrent|"
                 r"eliminator|regulator|spreader|wound|aerosol|"
                 r"lock|camera|insect|toilet|water bottle|sewer|stain eraser", n):
        return False
    if re.match(r"^(fresh|freshness guaranteed|marketside|great value|"
                r"hillshire|smithfield|oscar mayer|kraft |kellogg|"
                r"quaker|dole |ocean spray|milo'?s)\b", n):
        if re.search(r"\b(dog|cat|pet |laundry|cleaner)\b", n):
            return False
        return True
    if re.search(r"\b(\d+(\.\d+)?\s*oz\b|fl oz|refrigerated|frozen|frozen meal|"
                 r"oz carton|oz box|oz pouch|oz jar|oz tub|lb bag|"
                 r"lb tray|lb container|pack cans|gallon)\b", n):
        if re.search(r"\b(cleaner|detergent|soap|shampoo|lotion|wipes|"
                     r"spray|bleach|sanitizer|sealant|antifreeze|"
                     r"wound wash|hair dye|tumbler|humidifier|hose|"
                     r"eliminator|perfume|deterrent)\b", n):
            return False
        return True
    return False


def is_attr_artifact_name(name: str) -> bool:
    n = name.strip()
    return bool(re.match(
        r"^(your preference|count:\s*\d+|total count:\s*\d+|piece count:\s*\d+|"
        r"flavor:|size:|color:|actual color:|scent:|variety:|type:|model:|style:|"
        r"finish:|shape:|clothing size:|data storage:|multipack quantity:|"
        r"wt\.?\s+[\d.]+\s*lb|final weight\b|final cost by weight|"
        r"[\d.]+\s*(oz|lb|lbs)\s*$)",
        n, re.I))


# Higher-priority additions. First match still wins; these sit after
# the prescription rule so farm/pets/digital beat groceries.
_EXTRA_FRONT: list[tuple[str, re.Pattern]] = [
    ("subscriptions/digital", _rx(
        r"amazon music unlimited|\baudible\b|\bamc\+|kindle\+|"
        r"\(kindle edition\)|\(subscription\)|\(audiobook\)|\(prime video\)|"
        r"grocery subscription|\bepix\b"
    )),
    ("chickens/farm", _rx(
        r"poultry|chick feed|chick starter|nesting herbs|oyster shell|"
        r"chicken (coop|grit|feeder|waterer|drinker|care)|"
        r"start and grow|leg-?rings|chicken identification|"
        r"solar chicken|egg (skelter|cartons?)|for laying hen|"
        r"vetericyn plus poultry|prozap.*poultry|poultry (dust|drinker|waterer)"
    )),
    ("pets", _rx(
        r"dog (ramp|fence|gate)|heated water bowl for (cats|dogs)|"
        r"purina one|styptic powder for dogs|for dogs, cats|"
        r"betta fish|aquarium|fish bowl|vet wrap|for pets\b|pet ramp|"
        r"dog food|cat food"
    )),
    ("kids/Alex", _rx(
        r"pen\s*\+\s*gear|boys' school uniform|nautica boys|reebok boys|"
        r"\bboys\b.*\b(shorts|polo)|portable basketball hoop|"
        r"trading card pages|safety 1st|baby on board|"
        r"scientific calculator|ti-30|"
        r"sharpie (pocket )?highlighters?|paper mate|mechanical pencil|"
        r"avery (dividers|multi-use labels)|filler paper|"
        r"picture book about|why a daughter needs a dad|"
        r"i've loved you since forever"
    )),
    ("impulse/fun", _rx(
        r"shoe charms?|\bjibbitz\b|hard hat stickers|slap some sass|"
        r"figurine|collectible handmade|\bwonka\b|barnetts mega|"
        r"boxing gloves|onesie for adults|gaming chair|\bbartesian\b|"
        r"nfl pittsburgh|steelers|\bmini fridge\b|"
        r"day-to-day calendar|box calendar|fact or crap|"
        r"animals being derps|assorted candy"
    )),
    ("gifts/seasonal & holiday decor", _rx(
        r"autographed|authentic signed|framed jersey|"
        r"gift bag set|there are dads way worse|"
        r"personalized welcome to our camper|"
        r"seed calendar|plantable seed"
    )),
    ("clothes", _rx(
        r"\b(shirts?|undershirts?|blouses?|tunics?|cardigans?)\b|"
        r"\b(sweatshirts?|track\s?suits?|hoodies?|pullover)\b|"
        r"\b(coats?|jackets?|windbreaker|parka|flannel)\b|"
        r"\bshorts\b|\bpajamas?\b|"
        r"(?<!box )(?<!car )(?<!glove box )\bgloves?\b(?! box)|"
        r"\b(sneakers?|trainers|loafers|oxfords)\b|"
        r"(running|walking|slip[ -]?on|basketball)\s+shoes?|"
        r"\b(men's|mens|women's|womens|boys'|girls')\b.*\bshoes?\b|"
        r"\bshoes? for (men|women)\b|"
        r"adidas\b|under armour|reebok(?! boys)|carhartt|"
        r"canada weather gear|cargo hiking pants|joggers"
    )),
    ("electronics", _rx(
        r"amd ryzen|\b(cpu|processor)\b|desktop processor|"
        r"samsung galaxy|\botterbox\b|screen protector|"
        r"led strip|smart plug|\bring (bridge|outdoor)\b|"
        r"security camera|hidden camera|clock camera|"
        r"starlink|\binstax\b|deskjet|inkjet printer|"
        r"sleep earbuds|\banker\b|wifi\b.*camera|"
        r"data storage:|\btablet\b|galaxy tab|"
        r"phone (case|holder|mount)|magsafe"
    )),
    ("personal care & health", _rx(
        r"sanitizing wipes|vapopatch|\bclairol\b|hair dye|"
        r"wound wash|shower foam|probiotic|digestive enzyme|"
        r"omeprazole|\bgas-x\b|theratears|eye drops|"
        r"flushable adult wet wipes|olaplex|"
        r"autobrush|electric toothbrush|toothpaste|"
        r"teeth whitening|pimple patches|acne|"
        r"pepto-?bismol|physician'?s choice"
    )),
    ("household/cleaning", _rx(
        r"oxiclean|fabuloso|towel warmer|blackout curtains?|"
        r"storage cabinet|door\s?mats?|compostable|"
        r"pre-?poo toilet|toilet sheets|drain snake|"
        r"handheld vacuum|dustbuster|picture hanging strips|"
        r"window insulation|fire pit|indoor planter|"
        r"polyethylene sheeting|expanding foam|sealant spray|"
        r"curtain clip rings|air deflector|desk lamp|"
        r"dish (drying )?rack|paper towel holder|"
        r"cabinet organizer|utensil organizer|"
        r"comforter|mattress pad|\bsheets?\b|bed pillows?|"
        r"area rug|baking dish|folding stool|camping stool|"
        r"shower caddy|sponge holder|drawerstore|"
        r"bathroom (rug|storage)|kitchen towel|"
        r"adhesive towel|hand towel holder|"
        r"furnace|hvac|filtrete|"
        r"bamboo grilling|griddle spray|"
        r"scent theory|diffuser plug|"
        r"cottonelle|scott paper towels|"
        r"disposable (paper )?plates|cutlery set|dessert plates"
    )),
    ("groceries", _rx(
        r"powerade|franz raspberry|wonderful pistachios|"
        r"hamburger helper|truvia calorie|"
        r"crushed red pepper|produce bags"
    )),
]


_EXTRA_FRONT_2: list[tuple[str, re.Pattern]] = [
    ("gifts/seasonal & holiday decor", _rx(
        r"autograph promo|e-?gift card|egift card|"
        r"preserved flowers|birthday flowers|"
        r"paint by numbers|custom paint"
    )),
    ("kids/Alex", _rx(
        r"wimpp?y kid|pikler|toddler climbing|montessori|"
        r"baby (monitor|jungle)|french toast|"
        r"\bboys'\b|\bgirls'\b"
    )),
    ("clothes", _rx(
        r"cloudsurfer|\bon womens\b|\bon mens\b|"
        r"swimsuits?|bathing suit|twill pant|"
        r"sunglasses?|smock apron|\baprons?\b|"
        r"straw beach tote|handbag|crossbody|"
        r"fishing golfing hat|baseball cap|spf 50"
    )),
    ("electronics", _rx(
        r"action camera|\bbody cam\b|xbox controller|"
        r"\bgimbal\b|\bdji\b|privacy screen|privacy filter|"
        r"gaming keyboard|tv (stand|monitor|mount|media)|"
        r"led (tube|garage|shop) light|mouse mat|"
        r"computer (privacy|monitor)"
    )),
    ("personal care & health", _rx(
        r"eau de parfum|eau de toilette|neck cream|"
        r"steam eye mask|hand wipes|mouth guard|"
        r"anti grinding|hair towels|turbans for"
    )),
    ("household/cleaning", _rx(
        r"blackout.{0,30}curtains?|"
        r"smart door lock|keyless entry|"
        r"pots and pans|cookware set|"
        r"trash cans?|step trash|"
        r"floor register|vent covers|"
        r"zero gravity|lounge chair|"
        r"collapsible stool|folding seat|"
        r"ice packs?|file folders|"
        r"serving bowl|shade cloth|"
        r"microfiber hair towels"  # if not already personal
    )),
    ("impulse/fun", _rx(
        r"shin guards|bike helmets?|martial arts|muay thai|"
        r"\bbinoculars\b|music lollipop|"
        r"red vines|\bharibo\b"
    )),
    ("chickens/farm", _rx(
        r"tiller cultivator|garden tiller|potting mix|"
        r"miracle-?gro"
    )),
    ("pets", _rx(
        r"wild bird (feed|seed)|bird seed|bird feed"
    )),
]


_EXTRA_FRONT_3: list[tuple[str, re.Pattern]] = [
    ("household/cleaning", _rx(
        r"bathroom runner|bath mats?|bath rugs?|"
        r"bar mat|desk organizers?|"
        r"toilet (poop )?stool|squatting potty|"
        r"brownie pan|bakeware"
    )),
    ("electronics", _rx(
        r"face tracking tripod|cell phone photo"
    )),
    ("personal care & health", _rx(
        r"night guard|teeth grinding|sova aero"
    )),
    ("clothes", _rx(
        r"wallets for women|rfid blocking wallet|clutch wallet"
    )),
    ("chickens/farm", _rx(
        r"coconut coir|garden soil|amprolium for cattle|\bequine prime\b"
    )),
    ("impulse/fun", _rx(
        r"sour drops|ultra sours|fruit sours"
    )),
    ("gifts/seasonal & holiday decor", _rx(
        r"personalized bar mat|custom \+ personalized|yard sign"
    )),
]

_EXTRA_FRONT_4: list[tuple[str, re.Pattern]] = [
    ("household/cleaning", _rx(
        r"camping chair|rocking chair|folding chair|"
        r"garden hose|water hose|humidifier|"
        r"spice tins|herb jars|tumbler"
    )),
    ("personal care & health", _rx(
        r"perfume oil|mini perfume|\bperfume\b"
    )),
    ("pets", _rx(
        r"odor eliminator|for cages|for kennel"
    )),
    ("chickens/farm", _rx(
        r"insect deterrent|turf builder|broadcast spreader|"
        r"blu-kote|antiseptic wound dressing"
    )),
    ("other", _rx(
        r"rv water (pressure|filter|regulator)|water pressure regulator"
    )),
]

# mealworms as one word (Amazon "Dried Mealworms")
for i,(cat,pat) in enumerate(RULES):
    if cat=="chickens/farm" and "meal worms" in pat.pattern:
        RULES[i] = ("chickens/farm", _rx(pat.pattern.replace(
            r"meal worms?(?:\\s+live)?",
            r"meal[- ]?worms?(?:\\s+live)?"
        )))
        break

_EXTRA_FRONT_5: list[tuple[str, re.Pattern]] = [
    ("chickens/farm", _rx(
        r"meal[- ]?worms?|chicken scratch|egg basket|egg date stamp|"
        r"peck ['’]?n roll|boredom buster for chickens|"
        r"clover seed|lawn seed"
    )),
    ("pets", _rx(
        r"righthide|fish food|goldfish food|pond fish|dog (water bottle|leash|travel water)"
    )),
    ("household/cleaning", _rx(
        r"toilet bowl|stain eraser|(?<!dog )water bottle|"
        r"ice cube trays?|coffee scooper|"
        r"heatnbond|fabric fuse|30% vinegar|"
        r"cable management|cable sleeve|cable clips|"
        r"water jug cap|grocery bags?|produce bags"
    )),
    ("personal care & health", _rx(
        r"hibiclens|petroleum jelly|medicube|"
        r"breast therapy|pepper spray|"
        r"eucalyptus oil|odor blocker"
    )),
    ("kids/Alex", _rx(
        r"pacifier|bottle feeder"
    )),
    ("impulse/fun", _rx(
        r"beer belt|puzzle roll|wooden (fake )?eggs|"
        r"chicken coasters|fishing rod"
    )),
    ("other", _rx(
        r"sewer hose|rv sewer|bucket seat|"
        r"fishing bucket|bank deposit bag"
    )),
    ("gifts/seasonal & holiday decor", _rx(
        r"weekly planner"
    )),
]
RULES = [RULES[0]] + _EXTRA_FRONT + _EXTRA_FRONT_2 + _EXTRA_FRONT_3 + _EXTRA_FRONT_4 + _EXTRA_FRONT_5 + RULES[1:]




def parse_qty(val) -> Decimal:
    s = str(val or "").strip()
    if not s:
        return Decimal("1")
    try:
        return Decimal(s.split()[0] or "1")
    except Exception:
        return Decimal("1")


def parse_order_total(val) -> Decimal:
    """Order total in dollars. Non-cash totals like '1 Audible credit' are $0."""
    s = str(val or "").strip()
    if not s:
        return Decimal("0")
    if re.search(r"credit", s, re.I) and "$" not in s:
        return Decimal("0")
    return money(s)


def row_dollars(r: dict) -> Decimal:
    if r.get("allocated_dollars") not in (None, ""):
        return money(r["allocated_dollars"])
    return money(r.get("item_price"))


def amazon_item_flag(status_note: str) -> str:
    note = status_note or ""
    parts = []
    if "Cancelled - not charged" in note:
        parts.append("cancelled_not_charged")
    if re.search(r"return complete|refunded|return received", note, re.I):
        parts.append("refund")
    if "DIGITAL ORDER" in note:
        parts.append("digital")
    if "Attempting to Cancel" in note:
        parts.append("attempting_to_cancel")
    if re.search(r"whole foods", note, re.I):
        parts.append("whole_foods")
    if re.search(r"amazon haul", note, re.I):
        parts.append("amazon_haul")
    return ";".join(parts)


def is_amazon_refund(note: str) -> bool:
    return bool(re.search(r"return complete|refunded|return received", note or "", re.I))


def is_cancelled_not_charged(note: str) -> bool:
    return "Cancelled - not charged" in (note or "")


def line_extended(row: dict, store: str) -> Decimal:
    """Merchandise dollars on the line before tax/shipping allocation."""
    name = row.get("item_name") or ""
    note = row.get("status_note") or ""
    price = money(row.get("item_price"))
    qty = parse_qty(row.get("item_qty"))
    if store == "amazon":
        # Whole Foods captured lines are already line totals (and incomplete).
        if re.search(r"line total", name, re.I) or re.search(r"whole foods", note, re.I):
            return price
        return price * qty
    return price  # Walmart item_price is already the line total


def classify_name(name: str) -> str:
    n = normalize_name(name)
    if not n:
        return "other"
    key = n.lower()
    if key in NAME_OVERRIDES:
        return NAME_OVERRIDES[key]
    # Attribute-as-name rows like "Clothing Size: L" still have category
    # keywords; run rules first so they are not stuck in other.
    if is_ordered_price_artifact(n) or is_cash_load(n):
        return "other"
    for cat, pat in RULES:
        if pat.search(n):
            return cat
    if is_parse_garbage_name(n) or is_attr_artifact_name(n):
        return "other"
    if looks_like_food(n):
        return "groceries"
    return "other"


def classify_row(row: dict, store: str = "walmart") -> dict:
    name = normalize_name(
        row.get("item_name") or row.get("title") or row.get("product") or ""
    )
    note = row.get("status_note") or row.get("status") or ""
    flag = item_flag(note)
    if store == "amazon":
        aflag = amazon_item_flag(note)
        if aflag:
            flag = aflag
    category = classify_name(name)
    include = True
    reason = ""
    is_refund = False

    if store == "amazon" and is_cancelled_not_charged(note):
        include, reason = False, "cancelled_not_charged"
    elif store == "amazon" and is_amazon_refund(note):
        include, reason, is_refund = False, "refund", True
    elif is_ordered_price_artifact(name):
        include, reason, category = False, "parse_artifact_ordered_price", "other"
    elif re.match(r"^final weight\b", name, re.I):
        include, reason, category = False, "parse_artifact_weight_duplicate", "other"
    elif is_canceled(flag, name):
        include, reason = False, "canceled"
        if category == "other":
            category = classify_name(
                re.sub(r"^\s*(canceled|cancelled)\s*[:\-]?\s*", "", name, flags=re.I)
            )
    elif is_fuel_row(row, flag, name):
        include, reason, category = False, "fuel", "other"
    elif is_cash_load(name):
        include, reason, category = False, "walmart_cash_load", "other"
    else:
        include, reason = True, ""

    # Status-driven category overrides
    if store == "amazon" and "DIGITAL ORDER" in note:
        category = "subscriptions/digital"
    if store == "amazon" and (
        re.search(r"whole foods", note, re.I)
        or (row.get("order_number") or "") == "113-6879132-9524211"
    ):
        category = "groceries"

    out = dict(row)
    out["item_name"] = row.get("item_name") or name
    out["category"] = category
    out["include_in_shopping"] = "yes" if include else "no"
    out["exclude_reason"] = reason
    out["item_flag"] = flag
    out["is_refund"] = "yes" if is_refund else "no"
    return out


def allocate_amounts(rows: list[dict], store: str) -> list[dict]:
    """Fill line_extended and allocated_dollars.

    Amazon: spread each order_total across its items in proportion to
    qty * unit price (or captured line totals for Whole Foods).
    Walmart: allocated_dollars equals the line total (item_price).
    """
    if store != "amazon":
        for r in rows:
            ext = line_extended(r, store)
            r["line_extended"] = f"{ext:.2f}"
            r["allocated_dollars"] = f"{ext:.2f}"
        return rows

    groups: dict[str, list[dict]] = {}
    for r in rows:
        groups.setdefault(r.get("order_number") or "", []).append(r)

    for _on, items in groups.items():
        exts = [line_extended(r, store) for r in items]
        ot = parse_order_total(items[0].get("order_total"))
        # Cancelled-not-charged orders have no charge; leave allocated at 0.
        if any(is_cancelled_not_charged(r.get("status_note") or "") for r in items):
            for r, ext in zip(items, exts):
                r["line_extended"] = f"{ext:.2f}"
                r["allocated_dollars"] = "0.00"
            continue
        total_ext = sum(exts, Decimal("0"))
        if ot > 0 and total_ext > 0:
            leftover = ot
            last = len(items) - 1
            for i, (r, ext) in enumerate(zip(items, exts)):
                if i == last:
                    alloc = leftover
                else:
                    alloc = (ot * ext / total_ext).quantize(
                        Decimal("0.01"), rounding=ROUND_HALF_UP
                    )
                    leftover -= alloc
                r["line_extended"] = f"{ext:.2f}"
                r["allocated_dollars"] = f"{alloc:.2f}"
        elif ot > 0 and total_ext == 0:
            share = (ot / Decimal(len(items))).quantize(
                Decimal("0.01"), rounding=ROUND_HALF_UP
            )
            leftover = ot
            for i, (r, ext) in enumerate(zip(items, exts)):
                alloc = leftover if i == len(items) - 1 else share
                leftover -= alloc
                r["line_extended"] = f"{ext:.2f}"
                r["allocated_dollars"] = f"{alloc:.2f}"
        else:
            # $0 / missing / credit-only order total: do not invent spend
            for r, ext in zip(items, exts):
                r["line_extended"] = f"{ext:.2f}"
                r["allocated_dollars"] = "0.00"
    return rows


def enrich_rows(rows: list[dict], store: str) -> list[dict]:
    classified = [classify_row(r, store=store) for r in rows]
    return allocate_amounts(classified, store)


def load_rows(path: Path) -> list[dict]:
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def write_rows(path: Path, rows: list[dict], fieldnames: list[str]) -> None:
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)


def summarize(rows: list[dict], store: str = "walmart") -> dict:
    shop = [r for r in rows if r["include_in_shopping"] == "yes"]
    excluded = [r for r in rows if r["include_in_shopping"] == "no"]
    refunds = [r for r in rows if r.get("is_refund") == "yes"]

    def bucket(rs):
        d = defaultdict(lambda: {"dollars": Decimal("0"), "lines": 0, "qty": Decimal("0")})
        for r in rs:
            k = r["category"]
            d[k]["dollars"] += row_dollars(r)
            d[k]["lines"] += 1
            d[k]["qty"] += parse_qty(r.get("item_qty"))
        return d

    by_cat = bucket(shop)
    total = sum((v["dollars"] for v in by_cat.values()), Decimal("0"))

    def cat_table(src, tot):
        rows_out = []
        for c in CATEGORIES:
            v = src.get(c, {"dollars": Decimal("0"), "lines": 0})
            pct = (v["dollars"] / tot * 100) if tot else Decimal("0")
            rows_out.append({
                "category": c,
                "dollars": v["dollars"],
                "pct": pct,
                "lines": v["lines"],
            })
        return rows_out

    monthly = defaultdict(lambda: defaultdict(lambda: Decimal("0")))
    month_tot = defaultdict(lambda: Decimal("0"))
    for r in shop:
        m = (r.get("order_date") or "")[:7]
        monthly[m][r["category"]] += row_dollars(r)
        month_tot[m] += row_dollars(r)

    item_agg = defaultdict(
        lambda: {"count": 0, "dollars": Decimal("0"), "qty": Decimal("0"), "name": ""}
    )
    for r in shop:
        name = normalize_name(r.get("item_name") or "")
        if is_parse_garbage_name(name) or is_attr_artifact_name(name):
            continue
        key = name.lower()
        item_agg[key]["count"] += 1
        item_agg[key]["dollars"] += row_dollars(r)
        item_agg[key]["name"] = name
        item_agg[key]["qty"] += parse_qty(r.get("item_qty"))
    top = sorted(
        item_agg.values(), key=lambda v: (-v["count"], -v["dollars"], v["name"])
    )[:15]

    excl = defaultdict(lambda: {"dollars": Decimal("0"), "lines": 0})
    for r in excluded:
        k = r["exclude_reason"] or "other"
        excl[k]["dollars"] += row_dollars(r)
        excl[k]["lines"] += 1

    refund_by_cat = bucket(refunds)
    refund_total = sum((v["dollars"] for v in refund_by_cat.values()), Decimal("0"))

    orders = {}
    for r in rows:
        on = r.get("order_number") or ""
        if on not in orders:
            orders[on] = {
                "date": r.get("order_date"),
                "type": r.get("order_type") or "",
                "order_total": parse_order_total(r.get("order_total")),
                "item_sum_all": Decimal("0"),
                "item_sum_shopping": Decimal("0"),
                "allocated_shopping": Decimal("0"),
                "allocated_refund": Decimal("0"),
                "cancelled": False,
                "refunded": False,
                "digital": False,
            }
        orders[on]["item_sum_all"] += money(r.get("item_price"))
        if r["include_in_shopping"] == "yes":
            orders[on]["item_sum_shopping"] += row_dollars(r)
            orders[on]["allocated_shopping"] += row_dollars(r)
        if r.get("is_refund") == "yes":
            orders[on]["allocated_refund"] += row_dollars(r)
            orders[on]["refunded"] = True
        note = r.get("status_note") or ""
        if is_cancelled_not_charged(note):
            orders[on]["cancelled"] = True
        if "DIGITAL ORDER" in note:
            orders[on]["digital"] = True

    fuel_orders = [o for o in orders.values() if "fuel" in (o["type"] or "").lower()]
    nonfuel_orders = [o for o in orders.values() if "fuel" not in (o["type"] or "").lower()]
    charged_orders = [o for o in orders.values() if not o["cancelled"]]

    # monthly charged order totals (for finance reconciliation)
    month_order_tot = defaultdict(lambda: Decimal("0"))
    month_refund_ot = defaultdict(lambda: Decimal("0"))
    for o in charged_orders:
        m = (o["date"] or "")[:7]
        month_order_tot[m] += o["order_total"]
        if o["refunded"]:
            month_refund_ot[m] += o["order_total"]

    return {
        "store": store,
        "n_rows": len(rows),
        "n_shopping_lines": len(shop),
        "n_excluded_lines": len(excluded),
        "n_orders": len(orders),
        "n_charged_orders": len(charged_orders),
        "by_category": cat_table(by_cat, total),
        "shopping_total": total,  # net of refunds
        "refund_total": refund_total,
        "refund_by_category": cat_table(refund_by_cat, refund_total) if refund_total else [],
        "gross_shopping": total + refund_total,  # included + later-refunded
        "monthly": {m: dict(monthly[m]) for m in sorted(monthly)},
        "month_tot": dict(month_tot),
        "month_order_tot": dict(month_order_tot),
        "month_refund_ot": dict(month_refund_ot),
        "top_items": top,
        "exclusions": dict(excl),
        "fuel_order_total": sum((o["order_total"] for o in fuel_orders), Decimal("0")),
        "fuel_item_total": excl.get("fuel", {}).get("dollars", Decimal("0")),
        "n_fuel_orders": len(fuel_orders),
        "all_order_totals": sum((o["order_total"] for o in orders.values()), Decimal("0")),
        "charged_order_totals": sum((o["order_total"] for o in charged_orders), Decimal("0")),
        "nonfuel_order_totals": sum((o["order_total"] for o in nonfuel_orders), Decimal("0")),
        "cancelled_order_count": sum(1 for o in orders.values() if o["cancelled"]),
        "refunded_order_count": sum(1 for o in orders.values() if o["refunded"]),
        "digital_order_count": sum(1 for o in charged_orders if o["digital"]),
        "orders": orders,
        "shop_rows": shop,
        "refund_rows": refunds,
        "all_rows": rows,
    }


def format_summary(s: dict, finance_gross: Decimal | None = None) -> str:
    store = s.get("store") or "store"
    lines = []
    a = lines.append
    a(f"{store.title()} 2026 YTD item categorization")
    a("=" * 64)
    a(f"  Rows: {s['n_rows']}   shopping lines: {s['n_shopping_lines']}   excluded: {s['n_excluded_lines']}")
    a(f"  Orders: {s['n_orders']}   charged (excl. cancelled-not-charged): {s['n_charged_orders']}")
    a(f"  Shopping total (net of refunds): {usd(s['shopping_total'])}")
    if s["refund_total"]:
        a(f"  Refunds / returns (netted out): {usd(s['refund_total'])}  across {s['refunded_order_count']} orders")
        a(f"  Gross merchandise (shopping + later refunded): {usd(s['gross_shopping'])}")
    a("")
    a("YTD by category (net of refunds)")
    a("-" * 64)
    for row in s["by_category"]:
        a(f"  {row['category']:<32} {usd(row['dollars']):>10}  {float(row['pct']):5.1f}%  ({row['lines']} lines)")
    a("")
    if s["refund_total"] and s["refund_by_category"]:
        a("Refunds by category")
        a("-" * 64)
        for row in s["refund_by_category"]:
            if row["dollars"]:
                a(f"  {row['category']:<32} {usd(row['dollars']):>10}  ({row['lines']} lines)")
        a("")
    a("Excluded from shopping (not in category totals)")
    a("-" * 64)
    for k, v in sorted(s["exclusions"].items(), key=lambda kv: -kv[1]["dollars"]):
        a(f"  {k:<32} {usd(v['dollars']):>10}  ({v['lines']} lines)")
    if s["n_fuel_orders"]:
        a(f"  fuel orders (order totals):         {usd(s['fuel_order_total'])}  ({s['n_fuel_orders']} orders)")
    a("")
    a("Monthly shopping totals (net)")
    a("-" * 64)
    for m in sorted(s["month_tot"]):
        a(f"  {m}  {usd(s['month_tot'][m])}")
    a("")
    a("Top 15 most-repeated shopping items (by number of line purchases)")
    a("-" * 64)
    for i, it in enumerate(s["top_items"], 1):
        a(f"  {i:2d}. {it['count']:3d}x  {usd(it['dollars']):>9}  {it['name']}")
    a("")
    if finance_gross is not None:
        a(f"Reconciliation vs Finance-posted {store.title()} gross")
        a("-" * 64)
        a(f"  Finance-posted {store.title()} gross: {usd(finance_gross)}")
        a(f"  Scraped charged order totals (all charged orders, incl. tax & later-refunded): {usd(s['charged_order_totals'])}")
        if store == "walmart":
            a(f"  Scraped order totals excluding fuel: {usd(s['nonfuel_order_totals'])}")
            a(f"  Scraped shopping item lines (no tax, no fuel/canceled/cash/artifacts): {usd(s['shopping_total'])}")
        else:
            a(f"  Scraped shopping allocated (net of refunds, incl. tax/shipping allocation): {usd(s['shopping_total'])}")
            a(f"  Scraped refunds allocated: {usd(s['refund_total'])}")
        a(f"  Gap (scraped charged order totals − Finance gross): {usd(s['charged_order_totals'] - finance_gross)}")
    return "\n".join(lines) + "\n"


def review_others(rows: list[dict]) -> str:
    names = defaultdict(lambda: {"count": 0, "dollars": Decimal("0")})
    for r in rows:
        if r["include_in_shopping"] != "yes":
            continue
        if r["category"] != "other":
            continue
        n = normalize_name(r["item_name"])
        names[n]["count"] += 1
        names[n]["dollars"] += row_dollars(r)
    lines = ["OTHER (included in shopping) unique names:", ""]
    for n, v in sorted(names.items(), key=lambda kv: -kv[1]["dollars"]):
        lines.append(f"  {v['count']:3d}  {usd(v['dollars']):>9}  {n}")
    return "\n".join(lines) + "\n"


FINANCE_AMAZON_GROSS = Decimal("17141.28")
FINANCE_AMAZON_NET = Decimal("16602.42")
FINANCE_AMAZON_REFUNDS = Decimal("538.86")
FINANCE_WALMART_GROSS = Decimal("12562.64")
FINANCE_AMAZON_MONTHLY = {
    "2026-01": Decimal("304.80"),
    "2026-02": Decimal("1603.08"),
    "2026-03": Decimal("3342.45"),
    "2026-04": Decimal("1665.83"),
    "2026-05": Decimal("1415.58"),
    "2026-06": Decimal("546.41"),
    "2026-07": Decimal("2210.73"),
    "2026-08": Decimal("1151.57"),
    "2026-09": Decimal("1117.03"),
    "2026-10": Decimal("1453.24"),
    "2026-11": Decimal("2330.56"),
}
FINANCE_WALMART_MONTHLY = {
    "2026-01": Decimal("1153.66"),
    "2026-02": Decimal("1249.51"),
    "2026-03": Decimal("834.26"),
    "2026-04": Decimal("1206.06"),
    "2026-05": Decimal("817.37"),
    "2026-06": Decimal("491.89"),
    "2026-07": Decimal("1406.77"),
    "2026-08": Decimal("1499.22"),
    "2026-09": Decimal("1117.44"),
    "2026-10": Decimal("1435.28"),
    "2026-11": Decimal("1351.18"),
}


def _cat_map(summary):
    return {r["category"]: r for r in summary["by_category"]}


def format_combined(wm: dict, am: dict) -> str:
    lines = []
    a = lines.append
    a("Walmart + Amazon 2026 YTD shopping summary")
    a("Date range: January 1, 2026 – November 24, 2026 (America/Denver)")
    a("=" * 72)
    a("")
    a("YTD per store per category (net of refunds / returns)")
    a("-" * 72)
    hdr = f"  {'category':<32} {'Walmart $':>12} {'WM %':>7} {'Amazon $':>12} {'Am %':>7} {'Combined $':>12} {'Comb %':>7}"
    a(hdr)
    wm_map, am_map = _cat_map(wm), _cat_map(am)
    comb_tot = wm["shopping_total"] + am["shopping_total"]
    for c in CATEGORIES:
        wd = wm_map[c]["dollars"]
        ad = am_map[c]["dollars"]
        cd = wd + ad
        wp = (wd / wm["shopping_total"] * 100) if wm["shopping_total"] else Decimal("0")
        ap = (ad / am["shopping_total"] * 100) if am["shopping_total"] else Decimal("0")
        cp = (cd / comb_tot * 100) if comb_tot else Decimal("0")
        a(f"  {c:<32} {float(wd):12.2f} {float(wp):6.1f}% {float(ad):12.2f} {float(ap):6.1f}% {float(cd):12.2f} {float(cp):6.1f}%")
    a(f"  {'TOTAL':<32} {float(wm['shopping_total']):12.2f}  100.0% {float(am['shopping_total']):12.2f}  100.0% {float(comb_tot):12.2f}  100.0%")
    a("")
    a("Monthly shopping totals per store (net of refunds)")
    a("-" * 72)
    months = sorted(set(wm["month_tot"]) | set(am["month_tot"]))
    a(f"  {'month':<10} {'Walmart':>12} {'Amazon':>12} {'Combined':>12}")
    tw = ta = Decimal("0")
    for m in months:
        w = wm["month_tot"].get(m, Decimal("0"))
        z = am["month_tot"].get(m, Decimal("0"))
        tw += w
        ta += z
        a(f"  {m:<10} {float(w):12.2f} {float(z):12.2f} {float(w+z):12.2f}")
    a(f"  {'YTD':<10} {float(tw):12.2f} {float(ta):12.2f} {float(tw+ta):12.2f}")
    a("")
    a("Top repeat shopping items by store (net, by line-purchase count)")
    a("-" * 72)
    a("  Walmart:")
    for i, it in enumerate(wm["top_items"], 1):
        a(f"    {i:2d}. {it['count']:3d}x  {usd(it['dollars']):>9}  {it['name']}")
    a("  Amazon:")
    for i, it in enumerate(am["top_items"], 1):
        a(f"    {i:2d}. {it['count']:3d}x  {usd(it['dollars']):>9}  {it['name']}")
    a("")
    # Combined top by dollars among high-repeat
    a("Refunds / returns (netted out of category totals above)")
    a("-" * 72)
    a(f"  Walmart item-level canceled (not charged): see exclusions; bank refunds are in Finance only.")
    a(f"  Amazon refunds/returns allocated: {usd(am['refund_total'])} across {am['refunded_order_count']} orders")
    if am["refund_by_category"]:
        for row in am["refund_by_category"]:
            if row["dollars"]:
                a(f"    {row['category']:<32} {usd(row['dollars']):>10}")
    a("")
    a("Walmart exclusions (not in shopping totals)")
    a("-" * 72)
    for k, v in sorted(wm["exclusions"].items(), key=lambda kv: -kv[1]["dollars"]):
        a(f"  {k:<32} {usd(v['dollars']):>10}  ({v['lines']} lines)")
    a(f"  fuel order totals (17 fuel trips):  {usd(wm['fuel_order_total'])}")
    a("")
    a("Amazon exclusions (not in shopping totals)")
    a("-" * 72)
    for k, v in sorted(am["exclusions"].items(), key=lambda kv: -kv[1]["dollars"]):
        a(f"  {k:<32} {usd(v['dollars']):>10}  ({v['lines']} lines)")
    a("")
    return "\n".join(lines) + "\n"


def process_file(src: Path, dest: Path, store: str) -> tuple[list[dict], dict]:
    rows_in = load_rows(src)
    classified = enrich_rows(rows_in, store=store)
    orig = list(rows_in[0].keys()) if rows_in else []
    added = [
        "category",
        "include_in_shopping",
        "exclude_reason",
        "item_flag",
        "line_extended",
        "allocated_dollars",
        "is_refund",
    ]
    fieldnames = orig + [c for c in added if c not in orig]
    write_rows(dest, classified, fieldnames)
    return classified, summarize(classified, store=store)


def main(argv=None) -> int:
    p = argparse.ArgumentParser(
        description="Categorize Walmart/Amazon order-history item rows."
    )
    p.add_argument("--input", default="", help="Source orders CSV")
    p.add_argument("--output", default="", help="Categorized CSV to write")
    p.add_argument("--summary", default="", help="Optional summary text path")
    p.add_argument("--review", action="store_true", help="Print other-category names")
    p.add_argument("--finance-gross", default="", help="Finance posted gross, e.g. 12562.64")
    p.add_argument("--store", default="walmart", help="Store label (walmart, amazon)")
    p.add_argument(
        "--run-all",
        action="store_true",
        help="Categorize both stores and write the combined summary",
    )
    p.add_argument("--combined-summary", default="", help="Path for combined summary text")
    args = p.parse_args(argv)

    if args.run_all:
        wm_src = Path("/workspace/shopping/walmart_orders_2026.csv")
        am_src = Path("/workspace/shopping/amazon_orders_2026.csv")
        wm_out = Path("/workspace/shopping/walmart_categorized_2026.csv")
        am_out = Path("/workspace/shopping/amazon_categorized_2026.csv")
        wm_rows, wm_sum = process_file(wm_src, wm_out, "walmart")
        am_rows, am_sum = process_file(am_src, am_out, "amazon")
        text = (
            format_summary(wm_sum, FINANCE_WALMART_GROSS)
            + "\n"
            + format_summary(am_sum, FINANCE_AMAZON_GROSS)
            + "\n"
            + format_combined(wm_sum, am_sum)
        )
        dest = Path(args.combined_summary) if args.combined_summary else Path(
            "/workspace/shopping/combined_summary_2026.txt"
        )
        dest.write_text(text)
        Path("/workspace/shopping/walmart_summary_2026.txt").write_text(
            format_summary(wm_sum, FINANCE_WALMART_GROSS) + "\n" + review_others(wm_rows)
        )
        Path("/workspace/shopping/amazon_summary_2026.txt").write_text(
            format_summary(am_sum, FINANCE_AMAZON_GROSS) + "\n" + review_others(am_rows)
        )
        sys.stdout.write(text)
        if args.review:
            sys.stdout.write("\n===== WALMART OTHER =====\n")
            sys.stdout.write(review_others(wm_rows))
            sys.stdout.write("\n===== AMAZON OTHER =====\n")
            sys.stdout.write(review_others(am_rows))
        return 0

    src = Path(args.input)
    rows_in = load_rows(src)
    classified = enrich_rows(rows_in, store=args.store)
    orig = list(rows_in[0].keys()) if rows_in else []
    added = [
        "category",
        "include_in_shopping",
        "exclude_reason",
        "item_flag",
        "line_extended",
        "allocated_dollars",
        "is_refund",
    ]
    fieldnames = orig + [c for c in added if c not in orig]
    out = Path(args.output)
    write_rows(out, classified, fieldnames)
    finance = money(args.finance_gross) if args.finance_gross else None
    s = summarize(classified, store=args.store)
    text = format_summary(s, finance)
    if args.summary:
        Path(args.summary).write_text(text)
    sys.stdout.write(text)
    if args.review:
        sys.stdout.write("\n")
        sys.stdout.write(review_others(classified))
        sys.stdout.write("\nUnique names by category:\n")
        seen = defaultdict(set)
        for r in classified:
            if r["include_in_shopping"] == "yes":
                seen[r["category"]].add(normalize_name(r["item_name"]))
        for c in CATEGORIES:
            sys.stdout.write(f"  {c}: {len(seen.get(c, []))} unique\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
