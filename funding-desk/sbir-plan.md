# Alder — NIH SBIR Phase I Plan (target receipt date: Tue Jan 5, 2027, 5:00 PM local time of applicant org)
Drafted Oct 28, 2026. Nothing has been registered, submitted or sent.

## Opportunity
- **Notice:** PA-27-100, "NIH, CDC and FDA Small Business Innovation Research Grant (Parent SBIR [R43/R44] Clinical Trial Optional)". Due dates Sept 5, 2026 / **Jan 5, 2027** / Apr 5, 2027 (expires Apr 6, 2027).
  - Official notice (Grants.gov attachment): https://files.simpler.grants.gov/opportunities/d1ba49e5-3684-4420-849a-ab2330ec493e/attachments/743ad4bd-fc28-450e-9249-1008f37490af/PA-27-100-Revised-Full-Announcement.html
  - NIH SBIR funding list: https://seed.nih.gov/small-business-funding/find-funding/sbir-sttr-funding-opportunities
- **Budget cap (confirmed in the notice's component table):** National Library of Medicine (NLM) = **"SBA Guideline"**. The current SBA guideline is **$314,363 total costs** (direct + F&A + fee) for Phase I. NIDDK's official page confirms the $314,363 figure. NIBIB is also at the SBA Guideline. Phase I usually lasts 6–12 months. F&A is capped at 40% if there's no negotiated rate, the fee is up to 7%, third-party costs can be up to 33%, and the company must do at least 67% of the work.
- **Best-fit institute: NLM (Extramural Programs).** NLM funds SBIR work in clinical, personal-health and translational informatics. Its listed interests include "novel platforms… for integration of patient data", data-quality AI, and tools that keep health data secure and confidential. That matches a clinic practice platform. https://www.nlm.nih.gov/ep/grantsbir.html | https://www.nlm.nih.gov/ep/smallbiz_rd_funding_opp.html
  - Alternatives: NIBIB (digital health tech; SBA Guideline cap), NINR (care-delivery workflow; $400k cap), NIA (if the platform targets clinics serving older adults; $700k cap). AHRQ doesn't take part in PA-27-100 and I found no current AHRQ SBIR health IT notice.
- **Program officer (from NLM's official SBIR page):** Allison Dennis, PhD, Chief Program Officer (SBIR/STTR, translational and personal health informatics). allison.dennis@nih.gov, 301-827-9721. General: epinfo@mail.nlm.nih.gov. (One NLM page spells it "Alison.Dennis@nih.gov"; the SBIR page says allison.dennis@nih.gov.)

## Eligibility blockers
- For-profit US small business (≤500 employees), **>50% owned by US citizens or permanent residents**.
- **The PI must be primarily employed (≥51%) by Alder** at award time.
- Needs a research question. NIH funds feasibility R&D, not general product build-out or marketing. Frame Phase I as testing a hypothesis (see Aims).
- Human-subjects work with clinic users needs IRB review plus Human Subjects/PHI plans. Avoid real PHI in Phase I where possible (use synthetic data or de-identified data).

## Registrations, in order (all free; anyone charging a fee is a scam)
| # | Step | What it needs | Typical time | Official URL | **Start by** |
|---|---|---|---|---|---|
| 1 | **Utah entity** (LLC or corp; a C-corp is common if equity is planned) | Name, registered agent, $ filing fee to the state | 1–3 days online | https://corporations.utah.gov/ (OneStop: https://businessregistration.utah.gov/) | **Fri Oct 30, 2026** (skip if it already exists) |
| 2 | **EIN** | Entity docs, responsible party SSN | Immediate online | https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online | **Fri Oct 30** |
| 3 | **SAM.gov registration (UEI + CAGE)** | Legal name and address exactly as on IRS records, EIN, bank (EFT) info, Login.gov account, notarized letter only if asked | UEI in days; full **active** registration often takes 2–6+ weeks (IRS/CAGE validation) | https://sam.gov/ | **Mon Nov 2, 2026 (critical path)** |
| 4 | **SBA Company Registry** (gives the SBC Control ID; the PDF goes in the application) | UEI, ownership info | ~1 day | https://www.sbir.gov/registration | By **Nov 20** |
| 5 | **Grants.gov** org registration; assign the AOR role (Kelly) | UEI and **active** SAM | 1–3 days after SAM is active | https://www.grants.gov/applicants/organization-registration | Right after SAM activates; target **≤ Dec 4** |
| 6 | **eRA Commons**: organization registration (Signing Official = Kelly), then create a **PD/PI** account (also Kelly, if she's the PI) | UEI, active SAM, Grants.gov; SO email | 2–10 business days | https://public.era.nih.gov/commons/ (registration: https://www.era.nih.gov/register-accounts/understanding-era-commons-accounts.htm) | Start **≤ Dec 4**; finish by **Dec 18** |
| 7 | Login.gov for eRA, SAM and Grants.gov (MFA) | Phone or ID verification | Same day | https://login.gov/ | With step 3 |

NIH says to begin registrations **at least 6 weeks** before the due date. Mid-December is too late.

## Backward timeline
- **Oct 30–Nov 2:** entity, EIN, start SAM.gov. Decide who the PI is. Choose NLM.
- **Nov 2–6:** send the intro email to the NLM program officer with a 1-page Specific Aims draft (Kelly sends it, after approving).
- **Nov 6–20:** SBA registry. Line up a clinical advisor and a pilot clinic (letters of support). Plan IRB (an independent IRB for human-subjects usability work).
- **By Dec 4:** SAM active, Grants.gov and eRA started. Full draft of Aims and Research Strategy.
- **Dec 4–18:** budget and justification, biosketches, letters, Commercialization-related pieces; eRA accounts done.
- **Dec 21–23:** internal final. **Submit by Tue Dec 29, 2026** so there's time to fix errors before the Jan 5 deadline (NIH accepts corrections only up to the due date).
- **Jan 5, 2027:** hard deadline. Backup: Apr 5, 2027.

## Application components (SF424 R&R via ASSIST or Grants.gov Workspace)
SF424 cover; Project/Performance Site; Senior/Key Person Profiles + **Biosketches** (NIH format); **Project Summary/Abstract** (30 lines); **Project Narrative** (3 sentences); **Specific Aims** (1 page); **Research Strategy** (6 pages for Phase I: Significance, Innovation, Approach with milestones and go/no-go criteria); Facilities & Resources; Equipment; Bibliography; **Budget** (R&R Budget) + Budget Justification; **SBIR/STTR Information form** (including the SBA registry PDF); Human Subjects & Clinical Trials info (+ inclusion, protection plan, likely not a clinical trial); Letters of Support (pilot clinics, advisors); Resource Sharing / **Data Management & Sharing Plan**; Authentication of Key Resources (if relevant). Note: the Phase II Commercialization Plan isn't required for Phase I.

## Draft Specific Aims (first draft)
**Title:** Alder: An integrated, interoperable practice platform to reduce documentation burden and charting error in small outpatient clinics

Small and independent outpatient clinics ([N] in Utah; ~[X]% of US ambulatory visits) run on fragmented tools: separate charting, scheduling, billing and messaging systems that don't share data. Clinicians spend [~2 hours on EHR/desk work for each hour of patient care — cite source] and fragmented medication and problem lists contribute to [reconciliation errors — cite]. Enterprise EHRs are too costly and complex for practices with fewer than [10] providers. **Alder** is an in-house, full practice platform for clinics. Its first module, the **chart desk**, consolidates problem lists, medications and visit notes into a single working view. Our **long-term goal** is a unified clinic platform that measurably lowers documentation burden and data-integrity errors. The **objective of this Phase I** is to establish technical feasibility and early usability of the chart desk's core: a unified, standards-based (HL7 FHIR R4) patient data model with automated reconciliation. Our **central hypothesis** is that a unified chart desk with automated problem and medication reconciliation will cut chart-review time by ≥[30]% and reconciliation discrepancies by ≥[40]% compared with clinics' current workflow, while meeting HIPAA security requirements.

**Aim 1. Build and validate a FHIR-native unified chart data model with automated reconciliation.** Implement import, normalization (RxNorm, SNOMED CT/ICD-10) and de-duplication of problem and medication lists from [source systems/C-CDA/FHIR exports]. *Milestone:* ≥[95]% precision and ≥[90]% recall for duplicate and conflict detection on a [synthetic (Synthea) + de-identified] dataset of [N] patient records.

**Aim 2. Verify security and performance for small-clinic deployment.** Implement role-based access, audit logging and encryption that meet the HIPAA Security Rule. Load-test with [N] concurrent users. *Milestone:* p95 chart-load time < [1.5] s; zero high or critical findings in a third-party penetration test.

**Aim 3. Assess usability and workflow efficiency with clinicians.** Run a simulated-use study with [N=12–15] clinicians and staff from [N] Utah clinics ([Pilot clinic names — letters of support]) using standardized case vignettes. *Milestone:* SUS ≥ [75]; ≥[30]% reduction in time-to-complete chart review compared with baseline tools; NASA-TLX workload reduction.

**Expected outcome:** a validated chart desk core and usability evidence that support a Phase II multi-site deployment and an evaluation of real-world documentation time and medication-safety outcomes, as well as expansion into [scheduling/billing/patient messaging] modules.

[PI name/credentials] · [Clinical advisor] · [Budget ~$314,363 total over [9–12] months]

## Draft program officer intro email (DRAFT ONLY, not sent; Kelly sends it from her own account after approving)
**To:** allison.dennis@nih.gov · **Subject:** SBIR Phase I pre-submission inquiry: clinic practice platform (Alder), PA-27-100, Jan 5 cycle

Dr. Dennis, I'm Kelly Ferguson, founder of Alder, a Utah small business building an integrated, FHIR-based practice platform for small outpatient clinics. Its first module is a "chart desk" that unifies problem lists, medications and notes, with automated reconciliation. We're planning a Phase I application to PA-27-100 for the January 5, 2027 receipt date. The proposed aims are a validated unified data model with reconciliation accuracy targets, HIPAA-grade security and performance, and a simulated-use usability study with Utah clinicians. I've attached a one-page draft of the Specific Aims. Could you tell me whether this fits NLM's SBIR interests in clinical and personal health informatics, or whether another institute would be a better home? I'd also welcome a brief call if you're available. Thank you, Kelly Ferguson, Founder, Alder | [phone] | [email] | https://alderdesk.grok.me
