import re
OB='Alder, DefenseStack, PatchWork'
NEWB='''p("B. Umbrella platform. Kelly owns and operates \\"The Yard,\\" her umbrella software platform (currently at theyardnow.com). The Yard hosts and runs Kelly's own businesses and the \\"desks\\" she manages, including Alder (alderchart.com; alderdesk.grok.me), DefenseStack (defensestackhq.com), and PatchWork (patchworkhelp.com), as well as BEC's desk as one customer setup. Each desk is a configuration of the same platform. [Kelly to confirm the launch date of each: Alder [___]; DefenseStack [___]; PatchWork [___].]", indent=1)'''
NEWA=NEWB.replace('p("B. Umbrella','p("A. Umbrella').replace(' (currently at theyardnow.com)',' at theyardnow.com')
for fn in ('doc1.py','doc2.py'):
    s=open(fn).read(); L=s.split('\n')
    tag='p("B. Pre-existing platform.' if fn=='doc1.py' else 'p("A. Kelly owns and operates'
    idx=[i for i,l in enumerate(L) if l.startswith(tag)]; assert len(idx)==1, fn
    L[idx[0]] = NEWB if fn=='doc1.py' else NEWA
    s='\n'.join(L)
    n1=s.count('Alder, or any other desk'); s=s.replace('Alder, or any other desk', OB+', or any other desk')
    n2=s.count('(including Alder and'); s=s.replace('(including Alder and','(including '+OB+', and')
    n3=s.count('including the Platform, Alder, every other desk'); s=s.replace('including the Platform, Alder, every other desk','including the Platform, '+OB+', every other desk')
    print(fn,n1,n2,n3)
    if fn=='doc1.py':
        a='(and no other part of The Yard)'; assert a in s
        s=s.replace(a,'(and no other part of The Yard, including '+OB+', or any other desk)')
        a='that it runs other desks (including Alder),'; assert a in s
        s=s.replace(a,'that it runs Kelly\'s other businesses and desks (including '+OB+'),')
        a='p("\\"BEC Desk\\" and \\"Alder\\" have the meanings given in the Background.", lead="1.2A")'; assert a in s
        s=s.replace(a,'p("\\"BEC Desk,\\" \\"Alder,\\" \\"DefenseStack,\\" and \\"PatchWork\\" have the meanings given in the Background, and each of Alder, DefenseStack, and PatchWork is part of The Yard and owned by Kelly.", lead="1.2A")')
        a='p("Disclosure. This Waiver is Kelly'; i=s.index(a)
        s=s[:i]+'''p("Prior knowledge. BEC's General Manager, Scott Pruyt, has known since approximately [____], before the date of this Waiver, that Kelly operates outside businesses through The Yard, including Alder, DefenseStack, and PatchWork. BEC acknowledges and consents to these businesses as outside work that does not conflict with Kelly's job at BEC.", lead="7.0")
n("Kelly should gather anything in writing that shows Scott Pruyt knew of her outside businesses before this Waiver, such as texts, emails, chat messages, calendar entries, or notes of conversations (with dates). Fill in the \\"known since\\" date only from those records. If nothing is in writing, the attorney should decide whether to keep the date or rely on BEC's acknowledgment in this Section alone.")
'''+s[i:]
        a='under Handbook § 3.5 (Conflicts of Interest) and § 5.10 (Outside Employment).", lead="7.1")'; assert a in s
        s=s.replace(a,'and of Kelly\'s related outside businesses (including '+OB+') under Handbook § 3.5 (Conflicts of Interest) and § 5.10 (Outside Employment).", lead="7.1")')
    else:
        a='\\"Alder\\" means Kelly\'s clinic chart-desk product at alderdesk.grok.me.'; assert a in s
        s=s.replace(a,'\\"Alder\\" means Kelly\'s clinic chart-desk product (alderchart.com; alderdesk.grok.me), \\"DefenseStack\\" means Kelly\'s business at defensestackhq.com, and \\"PatchWork\\" means Kelly\'s business at patchworkhelp.com. Each is part of the Platform and owned by Kelly.')
        a='(and no other part of the Platform)'; assert a in s
        s=s.replace(a,'(and no other part of the Platform, including '+OB+', or any other desk)')
    open(fn,'w').write(s)
