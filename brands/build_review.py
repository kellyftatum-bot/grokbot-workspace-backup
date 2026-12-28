import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
K="Keep (on-lane)"; P2="Keep + pin candidate"; P3="Phase 3: your call (brand-risk)"; 
CHK="Check first (may be camper era)"
def ph4(b): return f"Phase 4{b}: gradual trim"
R=[]
def a(d,i,t,v,c,desc,ph,note=""): R.append((d,i,t,v,c,desc,ph,note))
a("Aug 6 6:42 AM","7670897991175228703","video",544,"","Indoor selfie by lamp/curtain, talking",ph4("e"),"Highest of recent selfies")
a("Jul 29 7:22 PM","7668125239930260766","video",131,"","Vehicle selfie with your son",K,"Mom-life lane")
a("Jul 29 6:39 PM","7668114072797203742","video",303,"","Vehicle selfie, plaid shirt",ph4("e"))
a("Jul 23 12:07 PM","7665786643256806687","video",111,"","Window-lit selfie, zip jacket",ph4("e"))
a("Jul 23 9:51 AM","7665751421957983519","video",320,"#CapCut","Meme: 'Me five minutes after promising I'd cut back on my shopping'",P2,"Spending-humor lane")
a("Jul 22 11:41 AM","7665408742262852894","video",91,"","Chickens, overlay 'Spending time with the ladies!'",K)
a("Jul 22 11:37 AM","7665407719989431583","video",90,"","Chickens, overlay 'Nothing is more of a compliment than chickens that love you!'",K)
a("Jul 22 11:34 AM","7665406950741626143","video",85,"Happy chickens make the best eggs!","Chickens, 'Teach your kids to love animals'",K)
a("Jul 21 11:05 AM","7665028548100361502","photo",461,"","Text card 'What's wrong with being a hiplet???'",P3,"Off-lane")
a("Jul 21 10:48 AM","7665024017513958686","video",309,"#CapCut","'stop spending your money on stupid sh*t' clip","DONE: set to Only me","Approved today")
a("Jul 12 7:22 PM","7661816800748834078","video",98,"","Chicks at feeder, 'little ladies!!'",K)
a("Jul 12 5:57 PM","7661794998467202334","video",241,"","'Look who moved out today!!!' chicken pen",P2)
a("Jul 12 10:05 AM","7661673226157722911","photo",649,"I'm just saying there are some resemblance...","Reality-show woman comparison",P3,"Off-lane")
a("Jul 10 12:28 PM","7660967864727276830","photo",230,"look at him! so handsome! ... to bad we can't keep him","Rooster",K)
a("Jun 27 9:57 AM","7656104886420966687","video",694,"","Selfie, text 'Just heard a gen z say how terrible their life is...'",P3,"Mildly edgy jab")
a("Jun 27 9:48 AM","7656102527984815391","video",98,"","Selfie by curtain, glasses",ph4("c"))
a("Jun 27 8:31 AM","7656082662959910175","video",59,"","Selfie (earlier pass saw chicks in brooder)","Check first","Possibly chickens")
for t,i,v,d in [("9:22 PM","7655910377468808479",102,"Lying in bed, talking"),("9:17 PM","7655908995919547679",76,"Lying in bed, talking")]:
    a("Jun 26 "+t,i,"video",v,"",d,ph4("c"))
a("Jun 26 8:37 PM","7655898715521043742","video",296,"#CapCut","'The gang I be outside with...' over chickens",P2)
for t,i,v,d,n in [("8:34 PM","7655897985296993566",255,"Couch selfie, maroon top",""),("8:30 PM","7655896965531618591",111,"Couch selfie close-up","Sound 'i dont want you here', check audio"),("8:25 PM","7655895642027412767",117,"Couch selfie close-up",""),("8:17 PM","7655893582087212318",123,"Couch selfie, maroon elephant shirt",""),("8:10 PM","7655891733699513630",47,"Couch selfie, maroon top",""),("8:02 PM","7655889667765701919",94,"Couch selfie, glasses",""),("7:45 PM","7655885364166479135",105,"Couch selfie",""),("7:43 PM","7655884841602288926",124,"Couch selfie",""),("7:38 PM","7655883415857761566",118,"Couch selfie",""),("7:35 PM","7655882850650131743",134,"Couch selfie",""),("7:34 PM","7655882451935382814",137,"Couch selfie",""),("3:22 PM","7655817487291796767",130,"Selfie","")]:
    a("Jun 26 "+t,i,"video",v,"",d,ph4("c"),n)
for t,i,v in [("8:29 PM","7655525611867360543",135),("8:26 PM","7655524791331376414",165),("8:22 PM","7655523836061814046",241),("8:19 PM","7655523126545026335",102),("8:14 PM","7655521817880284446",144)]:
    a("Jun 25 "+t,i,"video",v,"","Selfie",ph4("d"))
for t,i,v in [("6:57 PM","7654759806552526111",319),("6:48 PM","7654757326427049247",385),("6:45 PM","7654756644227796255",406),("6:42 PM","7654755889815031071",129)]:
    a("Jun 23 "+t,i,"video",v,"","Selfie",ph4("d"))
a("Jun 23 6:23 PM","7654751066944310559","video",97,"some fun in the sun for the fluffy butt girls!!","Chickens on grass",K)
a("Jun 22 2:07 PM","7654313915400146207","video",112,"such sweet baby chicks!!","Chicks in brooder",K)
a("Jun 22 2:06 PM","7654313749511163166","video",83,"guess who got chickens!!!","Chicks under heat lamp",K,"Start of your chicken story")
a("Jun 18 9:13 AM","7652753804747722014","video",496,"","Close-up face, hand over mouth",ph4("d"))
for t,i,v,n in [("7:28 PM","7652541189450730782",72,""),("7:25 PM","7652540454554144031",58,"Sound from a user with a vulgar name, check audio"),("7:20 PM","7652539056252833055",28,""),("7:13 PM","7652537390166330655",29,""),("7:04 PM","7652535025363094814",38,""),("6:59 PM","7652533850014240031",117,""),("6:54 PM","7652532385682066719",104,""),("6:51 PM","7652531648575147295",270,""),("6:45 PM","7652530034879532318",173,""),("6:39 PM","7652528509310504223",92,"Theo Von sound, check audio"),("6:34 PM","7652527333441670430",299,""),("6:29 PM","7652526020108553503",1803,"Your 3rd-best non-camping post, maybe keep"),("6:21 PM","7652524001960512799",102,""),("6:16 PM","7652522593072762143",173,"")]:
    a("Jun 17 "+t,i,"video",v,"","Car selfie, teal polo",ph4("a"),n)
a("Jun 13 12:05 PM","7650942573590138142","video",183,"","Car selfie",ph4("d"))
a("Jun 13 11:24 AM","7650932128212864286","photo",187,"Remember, a dog depends on you for everything...","'Lucy loves going for a ride!!' you with Lucy in car",P2,"Dog lane")
a("Jun 13 10:15 AM","7650914274793114911","video",292,"","Indoor selfie",ph4("d"))
a("Jun 13 8:35 AM","7650888593430334751","video",128,"","Indoor selfie",ph4("d"))
a("Jun 12 6:57 AM","7650492094607314207","video",562,"","Not reviewed yet","Check first")
J11=[("8:52 PM","7650336322598472990",69,""),("8:48 PM","7650335419049020702",70,""),("8:46 PM","7650334838062402847",98,""),("8:44 PM","7650334226839129374",43,""),("8:43 PM","7650333913449090334",28,""),("8:42 PM","7650333777364847903",89,""),("8:39 PM","7650333031059721503",44,""),("8:37 PM","7650332518545214751",86,"#Meme #MemeCut #CapCut"),("8:34 PM","7650331751914540318",15,""),("8:33 PM","7650331341766036766",64,""),("8:31 PM","7650330957916015902",54,""),("8:27 PM","7650329957175921951",105,""),("8:25 PM","7650329428043615518",57,""),("8:16 PM","7650326940892581150",130,""),("8:14 PM","7650326628471541022",48,""),("8:04 PM","7650324008008813854",38,""),("8:00 PM","7650322927283359006",77,""),("7:57 PM","7650322282329476383",83,""),("7:55 PM","7650321701191961887",71,""),("7:54 PM","7650321442147405086",106,""),("7:51 PM","7650320738905378079",115,""),("7:48 PM","7650319930545556766",94,""),("7:40 PM","7650317898682027295",112,""),("7:22 PM","7650313228605525278",3259,""),("7:20 PM","7650312596939083038",123,""),("7:16 PM","7650311708950514974",117,""),("6:50 PM","7650304875183508767",113,"#CapCut"),("6:37 PM","7650301588094995743",316,"Ready or not, here I come!! #Meme #MemeCut #CapCut")]
for t,i,v,c in J11:
    a("Jun 11 "+t,i,"video",v,c,"Meme/selfie clip (not individually reviewed)",ph4("b"),"Your best non-camping post (3,259 views), maybe keep" if v==3259 else "Check audio before trimming")
a("Jun 9 11:55 AM","7649455773189213471","video",95,"","Selfie",ph4("d"))
a("Jun 8 6:59 PM","7649193885163408670","video",187,"","Selfie",ph4("d"))
a("Jun 8 5:41 PM","7649173879474097439","video",104,"stay safe!","Pet heat safety",K,"Dog lane")
a("Jun 8 5:35 PM","7649172368782347550","video",102,"make sure they havr proper footwear! the ground is hot!","Dog paw safety",K,"Caption typo 'havr' (can't edit captions after posting)")
a("Jun 8 8:19 AM","7649028994775387422","photo",246,"West side PAWtrol!","Dog photo",K)
a("Jun 7 4:09 PM","7648779039007673631","video",183,"couldn't resist a good lip sink!","Lip-sync",ph4("d"))
a("Jun 7 11:46 AM","7648711309374033182","video",1984,"Lets get rid of the foxtails so we can lay clover!","Yard work",P2,"Home/homestead lane, 2nd-best non-camping")
a("Jun 7 9:34 AM","7648677286190828830","video",279,"#CapCut","Meme/text clip",ph4("b"))
a("Jun 5 1:59 PM","7648003412042239263","photo",148,"Getting started with brand collaboration!!...","Brand-collab announcement",K)
a("Jun 4 7:30 PM","7647717486212828447","video",170,"#stitch with @jessica... well I tried...","Stitch reply",P3,"Carries another creator's content")
a("Jun 4 6:04 PM","7647695446332263711","video",220,"Gotta make sure to protect their feet...","Dog paw safety",K)
a("Jun 4 4:34 PM","7647672244063194398","video",369,"#CapCut","Meme clip",ph4("b"))
a("Jun 3 5:03 PM","7647308681901640990","video",188,"so much to come!!!","Selfie",ph4("d"))
a("Jun 1 5:15 PM","7646569677241601310","video",110,"more to come!","Selfie",ph4("d"))
a("Jun 1 12:58 PM","7646503298882702622","video",508,"Time for better quality videos!!! I love this stabilizer!... @DJI","DJI stabilizer product post",K,"Shows product-review experience")
a("May 30 3:30 PM","7645800345821547806","photo",600,"You were such a sweet boy, you will be missed...","Pet memorial",K)
a("May 30 9:42 AM","7645710682943458591","video",130,"","Not reviewed yet","Check first")
a("May 29 10:32 PM","7645537903044578590","video",458,"we must stop animal cruelty and stop supporting companies that ... test on animals","Animal-testing rant",P3,"Could clash with some brands (cleaning, beauty, pet food)")
a("May 29 12:45 PM","7645386619851132191","video",159,"@Starbucks Lucy loves her pup cups!!!","Lucy with pup cup",K)
a("May 29 12:41 PM","7645385729614302494","video",139,"@Starbucks Thank you for another successful car ride!...","Lucy in car",K)
a("Apr 20 5:18 PM","7630984679214091534","video",126,"","Long video, no caption (camper era)",CHK,"Treated as protected until you say")
a("Apr 20 5:14 PM","7630983754571451662","video",136,"","Long video, no caption (camper era)",CHK,"Treated as protected until you say")
wb=openpyxl.Workbook(); ws=wb.active; ws.title="Review"
hdr=["Posted (2026, MT)","Link","Type","Views","Caption","What it is","Suggested phase","Note","YOUR DECISION"]
ws.append(hdr)
for d,i,t,v,c,desc,ph,n in R:
    url=f"https://www.tiktok.com/@chaos_in_a_camper/{t}/{i}"
    ws.append([d,url,t,v,c or "(none)",desc,ph,n,""])
    ws.cell(ws.max_row,2).hyperlink=url
for c in ws[1]: c.font=Font(bold=True,color="FFFFFF"); c.fill=PatternFill("solid",fgColor="C2185B")
for col,w in zip("ABCDEFGHI",[16,22,7,8,40,42,30,40,16]): ws.column_dimensions[col].width=w
dv=DataValidation(type="list",formula1='"Keep,Remove (Only me),Not sure"'); ws.add_data_validation(dv); dv.add(f"I2:I{ws.max_row}")
ws.freeze_panes="A2"
wb.save("tiktok-review-list.xlsx")
from collections import Counter
print(len(R)); print(Counter(r[6] for r in R))
