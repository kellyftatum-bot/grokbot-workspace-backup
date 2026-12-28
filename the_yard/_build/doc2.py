from lib import Doc
D = Doc(); p, h, n = D.p, D.h, D.note
D.title("The Yard Software License and Services Agreement")
p("This Software License and Services Agreement (this \"Agreement\") is made effective as of [___] (the \"Effective Date\") between Kelly Ferguson, an individual residing in [___], Utah (\"Kelly\"), and Bonneville Equipment Company, a [Utah ___ corporation/LLC] (\"BEC\"). Kelly and BEC are each a \"Party.\"")
h("Background / Pre-Existing Platform")
p("A. Umbrella platform. Kelly owns and operates \"The Yard,\" her umbrella software platform at theyardnow.com. The Yard hosts and runs Kelly's own businesses and the \"desks\" she manages, including Alder (alderchart.com; alderdesk.grok.me), DefenseStack (defensestackhq.com), and PatchWork (patchworkhelp.com), as well as BEC's desk as one customer setup. Each desk is a configuration of the same platform. [Kelly to confirm the launch date of each: Alder [___]; DefenseStack [___]; PatchWork [___].]", indent=1)
p("B. Kelly's first desk was Alder, a clinic chart-desk product (alderchart.com; alderdesk.grok.me) and one of Kelly's own businesses. Kelly first developed the platform, including its code, design, architecture, and desk framework, for Alder, beginning on or about [___ (date Alder was first developed)] and launching Alder on or about [___ (Alder launch date)], before doing any work for BEC. The platform is Kelly's pre-existing intellectual property.", indent=1)
p("C. Kelly began work on BEC's desk on or about [___ (date BEC desk work began)] by referencing and reusing Alder's existing platform. BEC's desk is one customer configuration on Kelly's platform. It retrieves BEC's FastField machine-movement slips so BEC users can search equipment by stock or serial number, view photos, save PDFs, and run reports.", indent=1)
p("D. The only BEC-owned material in BEC's desk is BEC Data: BEC's FastField slips and the data, photos, and records in them, plus BEC's names and trademarks shown on its desk.", indent=1)
n("Evidence of pre-existence. Kelly should collect and preserve evidence that the platform existed before any BEC work: (1) dated source-control commits and repository history for the platform and Alder; (2) hosting, deployment, and account-creation records for Alder; (3) domain and DNS registration records for alderdesk.grok.me and theyardnow.com; (4) Alder launch dates and first-user, customer, or invoice records; and (5) the date of the first commit or configuration specific to BEC's desk. Fill in the recital dates only from these records. These dates must match Waiver § 6.")
h("How This Agreement Works")
p("This Agreement has Core Terms (Part 1) that apply in all cases, and three options (Part 2). BEC chooses its option by initialing the Election of Option page at the end. Only the option(s) BEC elects apply. Option B may be elected alone or as a rider to Option A. Option C applies if BEC elects it, or automatically as described in Option C.")
n("A single agreement with options keeps the shared terms (ownership, confidentiality, data, liability) consistent and puts the choice in front of BEC in one place. The attorney may instead split the options into separate agreements if BEC prefers.")

p("PART 1 – CORE TERMS", center=True, bold=True)
h("1. Definitions")
p("\"Software,\" \"The Yard,\" or the \"Platform\" means Kelly's umbrella software platform known as \"The Yard,\" including its source code, object code, design, architecture, desk framework, database schema, report and PDF templates, FastField integration code, documentation, the name \"The Yard,\" the domain theyardnow.com, every desk running on it (including Alder, DefenseStack, PatchWork, and the configuration, code, and design of the BEC Desk), and all versions, updates, improvements, and derivative works, as further defined in the Waiver. The Software does not include BEC Data.", lead="1.1")
p("\"BEC Desk\" means the single customer configuration of the Platform that Kelly operates for BEC. \"Alder\" means Kelly's clinic chart-desk product (alderchart.com; alderdesk.grok.me), \"DefenseStack\" means Kelly's business at defensestackhq.com, and \"PatchWork\" means Kelly's business at patchworkhelp.com. Each is part of the Platform and owned by Kelly.", lead="1.1A")
p("\"Waiver\" means the Employee Invention Waiver and Intellectual Property Acknowledgment (Handbook § 9.1) between the Parties dated [___].", lead="1.2")
p("\"BEC Data\" means only (a) BEC's FastField machine-movement slips and the data, photos, and records contained in them, including that data when displayed in or exported from the BEC Desk; and (b) BEC's names, logos, and trademarks as shown on the BEC Desk (\"BEC Marks\"). BEC Data does not include the design, layout, features, report formats, or code of the BEC Desk or the Platform.", lead="1.3")
p("\"Platform Domain\" means theyardnow.com. \"BEC Domain\" means theyardbec.com, the separate domain used for the BEC Desk described in Section 2.3.", lead="1.4")
p("\"Services\" means the hosting, maintenance, updates, and support described in the elected option.", lead="1.5")
p("\"Confidential Information\" means non-public information one Party (the \"Discloser\") gives the other (the \"Recipient\") that is marked confidential or that a reasonable person would understand to be confidential. Kelly's Confidential Information includes the Software's source code, architecture, and documentation. BEC's Confidential Information includes BEC Data. Confidential Information does not include information that is or becomes public through no fault of the Recipient, was already lawfully known to the Recipient, is independently developed without use of the Discloser's information, or is lawfully received from a third party without a duty of confidentiality.", lead="1.6")
p("\"Separation Date\" means the last day of Kelly's employment with BEC, for any reason.", lead="1.7")

h("2. Ownership")
p("Software. Kelly owns all right, title, and interest, including all copyrights and other intellectual property rights, in the Software, including the Platform, Alder, DefenseStack, PatchWork, every other desk, the configuration, code, and design of the BEC Desk, and the FastField integration code, as acknowledged in the Waiver. Nothing in this Agreement sells or assigns any copyright or other ownership interest in the Software to BEC. BEC is licensed only to use its own BEC Desk instance, and only as granted in the option it elects. BEC has no rights in the Platform, Alder, DefenseStack, PatchWork, or any other desk.", lead="2.1")
p("BEC Data. BEC owns only BEC Data. BEC grants Kelly a limited, non-exclusive license to use BEC Data only to provide the BEC Desk and Services to BEC under this Agreement.", lead="2.2")
p("Domains.", lead="2.3")
p("(a) Kelly keeps the Platform Domain and the name. Kelly owns and keeps the Platform Domain (theyardnow.com) and the name \"The Yard.\" BEC receives no rights in either.", indent=1)
p("(b) BEC gets its own domain. The BEC Desk will be available at a separate domain owned by BEC: theyardbec.com (the \"BEC Domain\"). Registration and fees (check one):", indent=1)
p("☐ BEC registers the BEC Domain in its own registrar account, pays all registration and renewal fees, and gives Kelly the DNS and hosting access she reasonably needs to host, maintain, and secure the BEC Desk at that domain; or", indent=2)
p("☐ Kelly registers the BEC Domain [and BEC reimburses the fees of $___], and transfers the registration to a registrar account BEC controls within [__] days after [the Effective Date / BEC's payment of the License Fee], after which BEC pays all renewal fees and gives Kelly the DNS and hosting access she reasonably needs.", indent=2)
p("(c) BEC owns the BEC Domain. The BEC Domain is BEC's property. While Kelly provides Services, BEC will not change DNS settings for the BEC Domain in a way that interrupts the Services without [__] days' notice to Kelly.", indent=1)
p("(d) At termination or wind-down. The BEC Domain stays with BEC. After Kelly has returned the BEC Data and BEC has confirmed receipt in writing, Kelly will point the BEC Domain away from her Platform and remove any of her access credentials or return them to BEC.", indent=1)
n("The BEC Domain (theyardbec.com) contains Kelly's \"The Yard\" name and mark. If BEC owns it, the attorney should consider the bracketed clause below, which confirms that BEC's ownership of theyardbec.com gives BEC no rights in \"The Yard\" name or mark, and should decide whether BEC must stop using, or transfer, the domain if the relationship ends.")
p("[(e) No rights in The Yard mark. BEC's ownership of the BEC Domain gives BEC no rights in the name or mark \"The Yard,\" which remain Kelly's. BEC may use the BEC Domain only to access the BEC Desk while this Agreement is in effect. When this Agreement ends and the wind-down in Section 2.3(d) is complete, BEC will [☐ stop using the BEC Domain for any website or service and let it lapse / ☐ transfer the BEC Domain to Kelly [for $___ / at no charge] / ☐ continue to own the BEC Domain but not use it with any content that uses \"The Yard\" name]. [Attorney to choose.]]", indent=1)
p("Feedback. If BEC suggests improvements to the Software, Kelly may use them freely, and they become part of the Software owned by Kelly. Suggestions do not include BEC Data.", lead="2.4")

h("3. Restrictions on BEC")
p("Except as expressly allowed in this Agreement, BEC will not, and will not allow anyone else to: (a) copy, modify, translate, or create derivative works of the Software; (b) access or use the Platform, Alder, DefenseStack, PatchWork, or any other desk, except the BEC Desk; (c) reverse engineer, decompile, or disassemble the Software or try to obtain its source code (except any source code delivered to BEC under Section A.6, used only as allowed there); (d) sell, sublicense, rent, lend, or host the Software for third parties; (e) remove proprietary notices; or (f) use the Software to provide services to anyone other than BEC.", lead="3.1")
p("No recreation. During the term of this Agreement and for [__] years after it ends, BEC will not create, or engage or commission anyone else to create, a version of the Software that is substantially similar to or competes with The Yard using any of Kelly's source code, designs, screens, workflows, documentation, or Confidential Information.", lead="3.2")
n("Kelly asked that BEC be barred from recreating the software. An absolute ban on BEC ever independently building or buying any similar equipment-search tool would likely be unenforceable as an unreasonable restraint of trade and could be challenged by BEC. Section 3.2 is therefore limited to (1) a set number of years and (2) use of Kelly's materials or Confidential Information. Attorney to confirm the term and scope. Copyright and trade-secret law protect Kelly's code and designs independently of this clause.")

h("4. Confidentiality")
p("Each Recipient will (a) use the Discloser's Confidential Information only to perform or receive the benefits of this Agreement; (b) protect it with at least reasonable care; and (c) disclose it only to its employees and advisors who need to know it and are bound by similar duties. A Recipient may disclose Confidential Information if required by law, after giving the Discloser prompt notice when allowed. These duties last for [__] years after this Agreement ends, and for trade secrets (including source code) for as long as they remain trade secrets.", lead="4.1")

h("5. BEC Data")
p("BEC Data remains BEC's property. Kelly will use BEC Data only to operate and support the BEC Desk for BEC, and will never use BEC Data for, or disclose it to, any other customer or third party.", lead="5.1")
p("Security. Kelly will use reasonable administrative, technical, and physical safeguards to protect BEC Data, and will notify BEC within [___] hours after learning of any unauthorized access to BEC Data.", lead="5.2")
p("Return and deletion. When this Agreement or the applicable Services end, Kelly will export and deliver all BEC Data to BEC in [format: e.g., CSV for records; original-format images and PDFs], and after BEC confirms receipt in writing, Kelly will delete her copies and certify the deletion in writing. No BEC Data will be deleted before BEC confirms receipt.", lead="5.3")
p("FastField access. The BEC Desk retrieves BEC's FastField records through [choose one: ☐ BEC-owned FastField account and API credentials that BEC provides or authorizes for Kelly's use / ☐ Kelly's own FastField account: ___]. The FastField integration code is part of the Software and owned by Kelly. BEC is responsible for its FastField subscription and for authorizing Kelly's access, and may revoke that access as part of any termination or wind-down after its BEC Data has been returned.", lead="5.4")
n("Confirm how The Yard currently connects to FastField and whose account and credentials are used. If Kelly's own account holds BEC slips, the data-return steps must include that account. Confirm FastField's terms allow this access.")

h("6. Relationship to the Waiver and to Employment")
p("Waiver. This Agreement is consistent with and in addition to the Waiver. In particular, Sections 3 (Ownership Acknowledgment, which survives separation and is irrevocable), 8 (BEC's Right to Use The Yard; End on Separation), and 9 (Non-Retaliation) of the Waiver remain in effect. If BEC has not signed the Waiver, Option C applies.", lead="6.1")
p("Post-employment use. Under Section 8.2 of the Waiver, BEC's right to use the Software ends on the Separation Date unless BEC has elected and is current on Option B or another paid license that continues after separation. [The Option A license ☐ is / ☐ is not] such a paid license.", lead="6.2")
n("DECISION POINT. If the Option A perpetual license continues after the Separation Date, BEC could keep using The Yard after Kelly leaves even without Option B (though without support or, if Kelly hosts it, possibly without a running copy; see Section A.6). If it does not continue, the \"perpetual\" license is really an employment-term license unless Option B is elected, and should be priced and described that way. Choose one and conform Section A.2 and Waiver Section 8.2.")
p("Separate from employment. This Agreement is a separate business arrangement and not part of Kelly's employment. Fees paid under this Agreement are not wages, are separate from Kelly's BEC compensation, and will be paid [by separate check/ACH and reported on Form 1099 / ___]. This Agreement does not change Kelly's at-will employment status, job duties, or compensation, and does not create employment for any term.", lead="6.3")
p("Outside hours. While Kelly is a BEC employee, she will perform the Services outside her BEC work hours [unless BEC and Kelly agree otherwise in writing], using her own equipment.", lead="6.4")
n("If Kelly performs maintenance while employed by BEC, the attorney should check (1) wage-and-hour issues under the Fair Labor Standards Act and Utah law, especially if Kelly is non-exempt and any work occurs during or adjacent to work hours, (2) whether paying her as an independent contractor while she is also an employee creates a misclassification risk, and (3) payroll-tax treatment. Consider whether payments should go through a Kelly-owned business entity.")

h("7. Warranty Disclaimer")
p("Kelly warrants that she has the right to grant the licenses in this Agreement and that the Services will be performed in a professional manner. EXCEPT AS STATED IN THE PRECEDING SENTENCE, THE SOFTWARE AND SERVICES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE,\" AND KELLY DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, UNINTERRUPTED OPERATION, AND NON-INFRINGEMENT. BEC is responsible for keeping its original FastField records and verifying reports it relies on.", lead="7.1")

h("8. Limitation of Liability")
p("NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR LOST PROFITS, LOST DATA, OR BUSINESS INTERRUPTION. KELLY'S TOTAL LIABILITY UNDER THIS AGREEMENT WILL NOT EXCEED THE GREATER OF $[cap ___] OR THE FEES BEC PAID KELLY IN THE [12] MONTHS BEFORE THE CLAIM.", lead="8.1")
p("The limits in Section 8.1 do not apply to (a) a Party's fraud or willful misconduct, (b) BEC's breach of Section 3 (Restrictions) or either Party's breach of Section 4 (Confidentiality), (c) indemnity obligations under Section 9 [subject to a separate cap of $___], or (d) BEC's payment obligations.", lead="8.2")

h("9. Mutual Indemnities")
p("By Kelly. Kelly will defend and indemnify BEC against third-party claims that the Software, as delivered by Kelly and used as permitted, infringes a U.S. copyright or misappropriates a trade secret. This does not apply to claims caused by BEC Data, BEC modifications, or combination with items not provided by Kelly. If such a claim arises, Kelly may modify the Software to avoid infringement, obtain a right for BEC to continue using it, or end the license and refund [the unused, prorated portion of the fees ___].", lead="9.1")
p("By BEC. BEC will defend and indemnify Kelly against third-party claims arising from (a) BEC Data (including BEC Marks), including claims that Kelly's authorized use of it violates a third party's rights or the FastField terms; or (b) BEC's use of the Software in violation of this Agreement or law.", lead="9.2")
p("Process. The indemnified Party will give prompt written notice, reasonable cooperation, and control of the defense to the indemnifying Party, which may not settle a claim that imposes obligations on the indemnified Party without its consent.", lead="9.3")

h("10. Term and Termination")
p("This Agreement starts on the Effective Date and continues as set out in the elected option(s). Either Party may terminate this Agreement or the Services for the other Party's material breach not cured within [30] days after written notice. Sections 2, 3, 4, 5, 6, 7, 8, 9, and 11, and any provision that by its nature should survive, survive termination.", lead="10.1")

h("11. General Terms")
p("Governing law and venue. Utah law governs this Agreement, without regard to conflict-of-law rules. Any lawsuit will be brought in the state or federal courts in [___ County], Utah.", lead="11.1")
p("Notices. Notices must be in writing and delivered by hand, by nationally recognized courier, or by email with confirmation of receipt, to: Kelly at [address/email ___]; BEC at [address ___], Attention: General Manager, email [___]. Either Party may change its notice address by notice.", lead="11.2")
p("Assignment. BEC may not assign this Agreement without Kelly's written consent, except to a successor to all or substantially all of BEC's business that agrees in writing to be bound. Kelly may assign this Agreement to a business entity she controls, with notice to BEC.", lead="11.3")
p("Entire agreement. This Agreement (with the elected option(s)) and the Waiver are the entire agreement about the Software and Services and supersede prior discussions. Changes must be in writing signed by Kelly and BEC's President or General Manager.", lead="11.4")
p("Severability. If any provision is unenforceable, it will be enforced to the maximum extent allowed and the rest will remain in effect.", lead="11.5")
p("Independent parties; counterparts. For this Agreement, the Parties are independent contracting parties. This Agreement may be signed in counterparts and electronically.", lead="11.6")

D.pagebreak()
p("PART 2 – OPTIONS", center=True, bold=True)
h("Option A – Perpetual License plus Managed Services")
p("This Option A is a license, not a sale. BEC does not acquire the copyright or any other ownership of the Software. Kelly continues to own the Software.", lead="A.1", bold=False)
p("License. Upon payment of the License Fee, Kelly grants BEC a perpetual, non-exclusive, non-transferable (except under Section 11.3), enterprise-wide license for BEC's employees at all BEC locations to access and use the BEC Desk instance of the Software for BEC's internal business purposes. The license does not extend to the Platform as a whole, Alder, DefenseStack, PatchWork, or any other desk, subject to Section 6.2 and the restrictions in Section 3.", lead="A.2")
p("License Fee. BEC will pay Kelly a one-time fee of $[6,000] (the \"License Fee\"), due [within ___ days after the Effective Date / ___].", lead="A.3")
p("Domain and data. BEC owns the BEC Domain (Section 2.3) and BEC Data. Kelly owns the Software, the Platform Domain, and the name \"The Yard.\"", lead="A.4")
p("Managed Services. Kelly will provide all hosting, maintenance, updates, and support for a monthly fee of $[___] (anticipated range $250–$400), billed monthly in advance (the \"Services Fee\"). Services include:", lead="A.5")
p("(a) Hosting of the BEC Desk and its database [on ___ hosting provider], including routine backups [every ___];", indent=1)
p("(b) Security patches, dependency updates, and bug fixes;", indent=1)
p("(c) Keeping the FastField integration working, as reasonably possible given changes FastField makes;", indent=1)
p("(d) Minor enhancements up to [___] hours per month; additional work at $[___]/hour, only with BEC's written approval;", indent=1)
p("(e) Support by [email/phone/ticket ___] during [___ hours/days], with response times of [___] for critical issues (Software unavailable for all users), [___] for major issues, and [___] for minor issues.", indent=1)
p("Exclusions. Services do not include: problems caused by BEC Data, BEC systems, networks, or devices; FastField outages or changes FastField makes to its service or API; new major features or custom development beyond Section A.5(d); training beyond [___]; work for third parties; or restoring data lost because of BEC's actions [beyond the latest backup].", indent=1)
p("If Services stop. If BEC stops paying the Services Fee or ends the Services on [__] days' notice, the license in Section A.2 continues (subject to Section 6.2), but Kelly has no further obligation to host, maintain, update, or support the Software.", lead="A.6")
n("DECISION POINT. Because Kelly hosts the Software, a \"perpetual\" license has little value if she stops hosting it. Choose one: (1) Source-code escrow: Kelly deposits the source code and build instructions with an escrow agent [___], released to BEC only if Kelly stops providing paid Services she is obligated to provide, solely for BEC's internal use and subject to Section 3; (2) Delivered build: on termination of Services, Kelly delivers a runnable copy [in object code / container image] that BEC may host itself for internal use, without source code; or (3) No continued operation: the license is effective only while Kelly hosts. Each choice affects price and Kelly's control over her code.")
p("Late fees. Invoices are due [___] days after receipt. Late amounts bear a late fee of [___]% per month (or the maximum lawful rate, if less). Kelly may suspend Services after [___] days' written notice of non-payment.", lead="A.7")

h("Option B – Post-Employment Maintenance")
p("Use. Option B may be elected alone or as a rider to Option A. If elected with Option A, Option B replaces the Option A Services terms starting on the Separation Date.", lead="B.1")
p("Effective date. Option B takes effect on the Separation Date, whenever and for whatever reason Kelly's employment ends.", lead="B.2")
p("License. If Option B is elected alone, Kelly grants BEC a non-exclusive, non-transferable license to access and use the BEC Desk instance of the Software (and no other part of the Platform, including Alder, DefenseStack, PatchWork, or any other desk) for BEC's internal business purposes during the Option B term, subject to Section 3. If Option B is elected with Option A, the Option A license continues.", lead="B.3")
p("Fees. BEC will pay Kelly $[___] per month for hosting, maintenance, and support (the \"Post-Employment Fee\"). Kelly will invoice monthly in advance; invoices are due within [___] days; late amounts bear a late fee of [___]% per month (or the maximum lawful rate, if less); and Kelly may suspend Services after [___] days' written notice of non-payment. [Fees may increase by up to [___]% per renewal term on [60] days' notice.]", lead="B.4")
n("DECISION POINT. Decide whether the monthly rate before separation (Option A Services) differs from the rate after separation (Option B). After separation, Kelly is no longer on site and may need to price in more support time, remote access, and her own business overhead.")
p("Term. The initial term is [12] months from the Separation Date, and renews automatically for successive [12]-month terms unless either Party gives written notice of non-renewal at least [60] days before the end of the current term.", lead="B.5")
p("Scope of services. Option B Services are the same as described in Section A.5 (including response times and exclusions), [except: ___].", lead="B.6")
p("End of Option B. When Option B ends, the license in Section B.3 ends (unless Option A was also elected, subject to Section 6.2), and the data return and wind-down steps in Section C.2 apply.", lead="B.7")

h("Option C – Decline and Orderly Wind-Down")
p("When Option C applies. Option C applies if (a) BEC elects it; (b) BEC does not sign the Waiver; or (c) BEC does not elect Option A or Option B by [date ___].", lead="C.1")
p("Wind-down steps. Within [30] days after Option C applies (the \"Wind-Down Period\"), the Parties will complete these steps, in this order:", lead="C.2")
p("(a) Kelly will export and deliver to BEC all BEC Data, including slips, photos, PDFs, and reports, in [format ___].", indent=1)
p("(b) BEC will review the export and confirm receipt in writing within [5] business days.", indent=1)
p("(c) The BEC Domain stays with BEC (Section 2.3(d)). Kelly keeps the Platform Domain and the name \"The Yard.\"", indent=1)
p("(d) After BEC confirms receipt, Kelly will disable BEC's access to the BEC Desk, point the BEC Domain away from her Platform, and may withdraw and decommission the BEC Desk.", indent=1)
p("(e) Kelly will then delete her copies of BEC Data and certify the deletion to BEC in writing.", indent=1)
p("No destruction before return. BEC Data will NOT be destroyed before it is returned to BEC. Nothing will be deleted without BEC's written acknowledgment of receipt.", lead="C.3", bold=True)
p("No license. BEC acknowledges that Kelly may withdraw and decommission the Software and that, after the Wind-Down Period, BEC has no license to continue using, hosting, or copying the BEC Desk or any other part of the Software. BEC will not access or use the Software after the Wind-Down Period except as Kelly allows in writing.", lead="C.4")
p("Mutual release. When the wind-down steps are complete, each Party releases the other from claims arising from BEC's use of the Software and its wind-down, except (a) obligations that survive under Sections 2–5 and 6.1 (including the Waiver, if signed); (b) fraud or willful misconduct; and (c) claims that cannot be released by law.", lead="C.5")
n("Option C is written as an orderly exit, not a \"deconstruction\" threat. BEC owns its data and systems under Handbook §§ 6.7 and 9.2, so anything that looks like holding BEC Data hostage or destroying it to force payment could expose Kelly to employment discipline, data-related claims, or a finding that the agreement was coercive. Putting data return first, with written acknowledgment, protects Kelly. If BEC has not signed the Waiver, ownership of the Software may be disputed, and the attorney should advise before Kelly disables access.")

D.pagebreak()
p("ELECTION OF OPTION", center=True, bold=True)
p("BEC elects the following by checking ONE box and initialing next to it. Each Party also initials at the bottom of this page.")
t = D.d.add_table(rows=5, cols=3); t.style = 'Table Grid'
rows = [("Elect", "Option", "BEC Initials"),
 ("☐", "Option A only – Perpetual License (BEC Desk only) plus Managed Services (License Fee $[6,000]; Services Fee $[___]/month)", "______"),
 ("☐", "Option A + Option B – Perpetual License and Managed Services, plus Post-Employment Maintenance rider (Post-Employment Fee $[___]/month)", "______"),
 ("☐", "Option B only – Post-Employment Maintenance (Post-Employment Fee $[___]/month)", "______"),
 ("☐", "Option C – Decline and Orderly Wind-Down", "______")]
from docx.shared import Inches, Pt
for i, r in enumerate(rows):
    for j, v in enumerate(r):
        c = t.rows[i].cells[j]; c.text = v
        for par in c.paragraphs:
            for run in par.runs:
                run.bold = (i == 0); run.font.size = Pt(14 if (j == 0 and i) else 11)
t.autofit = False
from docx.oxml.ns import qn
for gc,w in zip(t._tbl.tblGrid.findall(qn('w:gridCol')),[1000,6600,1700]): gc.set(qn('w:w'),str(w))
for row in t.rows:
    row.cells[0].width = Inches(0.7); row.cells[1].width = Inches(4.6); row.cells[2].width = Inches(1.2)
for row in t.rows[1:]:
    for c in row.cells: c.paragraphs[0].paragraph_format.space_before = Pt(4); c.paragraphs[0].paragraph_format.space_after = Pt(4)
p("")
p("Election date: _______________     BEC initials: ______     Kelly initials: ______")
p("By signing below, each Party agrees to Part 1 (Core Terms) and the option(s) elected above.")
D.sig()
D.save("the_yard_software_agreement_DRAFT.docx")
