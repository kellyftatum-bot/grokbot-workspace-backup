from docx import Document
from docx.shared import Pt
def mk(fn, re_lines, body):
    d=Document(); s=d.styles['Normal']; s.font.name='Calibri'; s.font.size=Pt(11)
    for l in ["Kelly Ferguson","3790 W 3200 S","West Valley City, UT 84120-2113","Phone: 385-242-9371  |  Email: kelly.f.tatum@gmail.com","","October 26, 2026","",
              "Select Health","Attn: Appeals Department","P.O. Box 30192","Salt Lake City, UT 84130-0192","Sent via: Email to appeals@imail.org",""]:
        d.add_paragraph(l).paragraph_format.space_after=Pt(0)
    p=d.add_paragraph(); p.add_run("RE: FIRST-LEVEL MEMBER APPEAL").bold=True
    for l in ["Plan: Select Health Value","Subscriber: Kelly Ferguson","Member ID: 803548872"]+re_lines:
        d.add_paragraph(l).paragraph_format.space_after=Pt(0)
    d.add_paragraph()
    for kind,t in body:
        if kind=='h': d.add_paragraph().add_run(t).bold=True
        elif kind=='b': d.add_paragraph(t,style='List Bullet')
        elif kind=='t':
            rows=t; tb=d.add_table(rows=len(rows),cols=len(rows[0])); tb.style='Table Grid'
            for i,r in enumerate(rows):
                for j,c in enumerate(r): tb.cell(i,j).text=c
        else: d.add_paragraph(t)
    d.save(fn)

S=[('p',"Sincerely,"),('p',""),('p',"/s/ Kelly Ferguson"),('p',"Kelly Ferguson, Subscriber"),('p',"Date: October 26, 2026")]

T=[["Claim #","Date of service","Code","Billed","Plan paid","Member resp.","Remark","Processed"],
   ["269K03843600","07/13/2026","99214-GT","$418.63","$0.00","$418.63","ZCB","09/02/2026"],
   ["269M12092300","10/06/2026","99214-GT","$418.63","$0.00","$418.63","ZCB","10/21/2026"],
   ["Total","","","$837.26","$0.00","$837.26","",""]]
mk("appeal_jacobs.docx",["Patient: Kelly Ferguson  |  Date of birth: 11/10/1986","Provider: Victoria E. Jacobs","Claims: 269K03843600 (DOS 07/13/2026) and 269M12092300 (DOS 10/06/2026)"],[
('p',"Dear Appeals Department:"),
('p',"I am requesting a first-level review of the denial of the two claims listed below. Both were denied in full with remark code ZCB (\"Mental Health services rendered by a nonpanel provider are not covered\"). I ask Select Health to grant a transition-of-care (continuity-of-care) exception and reprocess both claims at the in-network benefit level."),
('t',T),
('h',"Reasons for this appeal"),
('b',"Established course of treatment. I have been in ongoing mental-health treatment with Victoria E. Jacobs for approximately four to five years. Both denied visits (07/13/2026 and 10/06/2026) are part of that same established course of treatment."),
('b',"New enrollee. I became a Select Health member in February 2026. I was already in active treatment with this provider when my coverage began."),
('b',"No notice. Neither Select Health nor the provider ever told me, verbally or in writing, that Victoria E. Jacobs was out-of-network or not on Select Health's mental-health panel. I received no letter or other notice before these visits. I first learned of the issue from the denial EOBs, after the care was provided."),
('b',"Transition of care. A new enrollee in an established course of mental-health treatment should be given a transition period to continue care with the existing provider at in-network cost sharing, particularly when the member was never notified of the provider's network status. Interrupting long-term mental-health treatment without notice is not reasonable."),
('b',"Mental health parity. Federal parity law (the Mental Health Parity and Addiction Equity Act) requires that network and out-of-network limits applied to mental-health benefits be no more restrictive than those applied to comparable medical/surgical benefits. I ask Select Health to confirm that the \"nonpanel provider\" exclusion, and its transition-of-care rules, are applied comparably to medical/surgical services."),
('h',"What I am asking Select Health to do"),
('b',"Grant a transition-of-care / continuity-of-care exception for my established treatment with Victoria E. Jacobs."),
('b',"Retroactively reprocess claims 269K03843600 and 269M12092300 at the in-network benefit level, or approve a retroactive single-case agreement with Victoria E. Jacobs and reprocess both claims under it."),
('b',"Extend the exception or single-case agreement to my continuing treatment with Victoria E. Jacobs going forward, at the in-network benefit level, and confirm this in writing."),
('h',"Request for documents"),
('p',"Under my right to a full and fair review, please send me, free of charge, copies of all documents, records, and information relevant to these claims, including: the plan provision(s) relied on for remark ZCB; Select Health's transition-of-care / continuity-of-care policy for new enrollees; any internal rule, guideline, protocol, or criteria used; and the comparative analysis of the nonquantitative treatment limitations applied to mental-health network admission and out-of-network coverage versus medical/surgical benefits."),
('h',"Enclosures"),
('b',"Explanation of Benefits, claim 269K03843600 (processed 09/02/2026)"),
('b',"Explanation of Benefits, claim 269M12092300 (processed 10/21/2026)"),
('p',"Thank you for your review. Please contact me at 385-242-9371 or kelly.f.tatum@gmail.com, or by mail at the address above, with any questions or requests for more information."),
]+S)

mk("appeal_rocky_mtn_labs.docx",["Kelly Ferguson date of birth: 11/10/1986","Jason Ferguson date of birth: 03/16/1986","Provider: Rocky Mountain Laboratories LLC","Ordering provider: Morgan Rawlings, NP, TOGO Health","Claims: 269H56353501, 269I11385101 (Kelly Ferguson); 269I10443601 (Jason Ferguson)"],[
('p',"Dear Appeals Department:"),
('p',"I am requesting a first-level review of the denials of the three laboratory claims below from Rocky Mountain Laboratories LLC. The lines were denied with remark codes ZAY (\"When performed by a nonparticipating provider, this service is not covered by your plan\") and ZCH (\"Preventive care rendered by a nonparticipating provider is not covered\"). The EOBs also carry remark Y31 (\"This transaction is a correction of a previously processed claim\"). I ask Select Health to reprocess these claims at the in-network benefit level."),
('t',[["Patient","Claim #","Date of service","Billed","Member resp.","Remarks","Processed"],
      ["Kelly Ferguson","269H56353501","06/30/2026","$207.78","$196.12","ZAY, ZCH, Y31","08/26/2026"],
      ["Kelly Ferguson","269I11385101","07/13/2026","$29.07","$29.07","ZAY, Y31","09/02/2026"],
      ["Jason Ferguson","269I10443601","07/11/2026","$414.65","$370.36","ZAY, ZCH, Y31","09/04/2026"],
      ["Total","","","$651.50","$595.55","",""]]),
('h',"Reasons for this appeal"),
('b',"We did not choose this laboratory. The tests were ordered by Morgan Rawlings, NP, of TOGO Health. The blood was drawn at our home during TOGO Health mobile visits on or about 06/30/2026 and 07/13/2026 (Kelly Ferguson) and on or about 07/11/2026 (Jason Ferguson). TOGO Health, not us, selected Rocky Mountain Laboratories and sent the specimens there."),
('b',"No notice and no choice. We were not told that Rocky Mountain Laboratories was outside the Select Health network, and we were not given a choice of laboratory. We did not agree to out-of-network testing."),
('b',"The services themselves are covered benefits. The denials are based only on the laboratory's network status, not on medical necessity. Several lines (remark ZCH) are preventive services that would be covered with no cost sharing if performed in-network."),
('b',"Preventive services. If Select Health does not have an in-network provider able to perform these preventive tests, federal preventive-care rules require coverage of the service out-of-network without cost sharing. Please confirm whether an in-network laboratory was available for these tests."),
('b',"Y31 correction. Each claim is marked as a correction of a previously processed claim. Please explain what was corrected and how each claim was originally processed."),
('h',"Section regarding Jason Ferguson (claim 269I10443601)"),
('p',"Jason Ferguson (date of birth 03/16/1986) is an adult covered dependent on my Select Health Value plan (member ID 803548872). His signature below authorizes me, Kelly Ferguson, to file and pursue this appeal of claim 269I10443601 and to receive information about it on his behalf."),
('p',"Authorization of Jason Ferguson:"),
('p',"I authorize Kelly Ferguson to appeal claim 269I10443601 and to communicate with Select Health about it on my behalf."),
('p',"Signature: ______________________________   Date: ____________   [JASON FERGUSON TO SIGN AND DATE]"),
('p',"Jason Ferguson"),
('h',"What I am asking Select Health to do"),
('b',"Reprocess claims 269H56353501, 269I11385101, and 269I10443601 at the in-network benefit level, applying in-network cost sharing (and $0 cost sharing for preventive lines)."),
('b',"If in-network reprocessing is denied, grant an in-network exception because we had no notice that the laboratory was out-of-network and no opportunity to choose an in-network laboratory."),
('b',"If any part is denied, explain the specific plan provision relied on and whether an in-network laboratory was available."),
('h',"Request for documents"),
('p',"Please send me, free of charge, copies of all documents, records, and information relevant to these claims, including the plan provisions and any internal criteria used for remarks ZAY and ZCH, the original processing of each claim before the Y31 correction, and Select Health's policy on out-of-network laboratory services ordered by other providers."),
('h',"Enclosures"),
('b',"Explanation of Benefits for claims 269H56353501 (08/26/2026), 269I11385101 (09/02/2026), and 269I10443601 (09/04/2026)"),
('p',"Thank you for your review. Please contact me at 385-242-9371 or kelly.f.tatum@gmail.com with any questions."),
]+S)
