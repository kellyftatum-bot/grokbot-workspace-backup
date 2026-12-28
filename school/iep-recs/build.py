import weasyprint
F="/workspace/school/guide-assets/fonts/"
css = """
@font-face{font-family:Lexend;src:url(FONTDIRLexend.ttf);font-weight:400}
@font-face{font-family:Lexend;src:url(FONTDIRLexend-Med.ttf);font-weight:500}
@font-face{font-family:Lexend;src:url(FONTDIRLexend-Semibold.ttf);font-weight:600}
@font-face{font-family:Lexend;src:url(FONTDIRLexend-Bold.ttf);font-weight:700}
@page{size:letter;margin:0.6in 0.6in 0.65in 0.6in;
 @top-left{content:"Alex's High School IEP Ideas";font-family:Lexend;font-size:8pt;color:#5A6570}
 @top-right{content:"Private: contains student information";font-family:Lexend;font-size:8pt;color:#5A6570}
 @bottom-center{content:"Page " counter(page) " of " counter(pages);font-family:Lexend;font-size:8pt;color:#5A6570}}
@page:first{@top-left{content:""}@top-right{content:""}}
body{font-family:Lexend,sans-serif;font-size:9.6pt;line-height:1.45;color:#1f2933}
h1{font-size:24pt;line-height:1.15;margin:0 0 4pt;color:#12456b}
h2{font-size:14.5pt;color:#12456b;border-bottom:2px solid #12456b;padding-bottom:3pt;margin:0 0 8pt;break-after:avoid}
h3{font-size:11pt;color:#12456b;margin:12pt 0 3pt;break-after:avoid}
h4{font-size:9.8pt;margin:8pt 0 2pt;break-after:avoid}
p{margin:0 0 6pt}
ul{margin:0 0 6pt 0;padding-left:14pt} li{margin-bottom:2.5pt}
.sec{break-before:page}
.sub{color:#5A6570;font-size:10.5pt;margin-bottom:10pt}
.box{border:1.5px solid #12456b;background:#eef5fb;border-radius:6pt;padding:7pt 10pt;margin:8pt 0;break-inside:avoid}
.good{border-color:#2f7d4f;background:#edf8f1}
.warn{border-color:#b7791f;background:#fff8e6}
.why{color:#3b4a57;font-size:8.8pt}
table{border-collapse:collapse;width:100%;margin:4pt 0 8pt;font-size:8.8pt}
th{background:#12456b;color:#fff;text-align:left;padding:4pt 5pt;font-weight:600}
td{border:1px solid #c9d3dc;padding:4pt 5pt;vertical-align:top}
tr{break-inside:avoid}
.cols{display:flex;gap:10pt}.cols>div{flex:1}
.tag{font-weight:600;color:#12456b}
.cb{display:inline-block;width:8pt;height:8pt;border:1.3px solid #12456b;margin-right:5pt;vertical-align:-1pt}
.q li{list-style:none;margin-left:-14pt;padding-left:0}
.small{font-size:8.3pt;color:#3b4a57}
.s1 {font-size:8.4pt;line-height:1.35}
.s1 li,.s1 p{margin-bottom:1.5pt}
.s1 .box{padding:5pt 8pt;margin:5pt 0}
.s1 table{font-size:8.2pt;margin:2pt 0 4pt}
.s1 td,.s1 th{padding:2.5pt 4pt}
.s1 h4{margin:5pt 0 2pt}
.pb{break-before:page}
.goal{border-left:4px solid #12456b;background:#f6f8fa;padding:5pt 9pt;margin:4pt 0 8pt;break-inside:avoid}
.goal .l{font-weight:600;color:#12456b}
.date{font-weight:700;color:#12456b;white-space:nowrap}
a{color:#12456b}
""".replace("FONTDIR",F)

html = """<html><head><meta charset=utf-8><title>Alex's High School IEP Ideas</title></head><body>

<h1>Alex's High School IEP:<br>Ideas for His Transition Meeting</h1>
<div class=sub>Prepared for Kelly Ferguson &nbsp;·&nbsp; December 1, 2026 &nbsp;·&nbsp; For the IEP meeting before May 12, 2027</div>

<div class="box good">
<b>The big picture.</b> Alex is friendly, outgoing and gets along well with peers and staff. His speech and writing teachers describe real progress. He asks for breaks on his own and then gets back to work. Alex is also showing he can do well when work is broken into steps: he turned in his last four math assignments on time, and scored 100% on a science assessment. The goal for high school is to carry those strengths across <b>five or six teachers</b> instead of one or two, and to make sure the supports in his IEP match what high school is really like.
</div>

<h3>The 8 things I would ask for</h3>
<table>
<tr><th style="width:4%">#</th><th style="width:36%">Ask</th><th>Why</th></tr>
<tr><td>1</td><td><b>A Functional Behavior Assessment (FBA), then a Behavior Intervention Plan (BIP)</b></td><td>The IEP says behavior affects learning, but it has no BIP. It relies on a 10-minute daily skills lesson and lunch detentions. A BIP teaches and rewards what to do instead.</td></tr>
<tr><td>2</td><td><b>A daily study-skills / resource period written into the IEP</b> (with minutes)</td><td>The IEP itself says Alex does better in a structured Study Skills setting, but Study Skills is not listed as a service.</td></tr>
<tr><td>3</td><td><b>One case manager and a "teacher notification" step each term</b></td><td>With many teachers, each one must know his supports. The IEP form itself says every teacher must be told their duties.</td></tr>
<tr><td>4</td><td><b>Planner and assignment-tracking goal, plus check-in / check-out</b></td><td>Task start-up, organization and follow-through are the biggest need across classes.</td></tr>
<tr><td>5</td><td><b>Writing supports that fit long essays</b></td><td>Essay writing is his lowest test area (6th percentile). Sentence writing is at the 18th percentile. Spelling is a strength (77th percentile).</td></tr>
<tr><td>6</td><td><b>A written safety / communication plan</b></td><td>Peer name-calling and a day sent home this fall. A clear plan helps at a new school.</td></tr>
<tr><td>7</td><td><b>A full transition plan with Alex invited</b></td><td>He turns 14 on Feb 9, 2027. The May 2027 IEP must include one in Utah.</td></tr>
<tr><td>8</td><td><b>A plan for college-credit classes</b> (if he goes to Itineris)</td><td>An IEP does not automatically follow him into a college class. Setting this up early avoids a gap.</td></tr>
</table>

<div class="box warn small"><b>How to use this.</b> These are ideas and starting wording for you and the team to discuss. Nothing here has been sent to anyone. The IEP team decides together, and you are a full member of it. Items marked <b>(Unknown)</b> are things I could not find in his records. This is planning help, not legal advice. Law and rule citations are on the last page.</div>

<!-- SECTION 1 -->
<div class=sec></div>
<div class=s1><h2>1. Alex's current IEP on one page</h2>
<p class=small>Source: IEP meeting May 13, 2026 (runs to May 12, 2027), Monticello Academy; progress report dated Oct 29, 2026 (first reporting period). He was in 7th grade when it was written. Placement: regular class with supports.</p>

<div class=cols>
<div>
<h4>Goals (8)</h4>
<ul class=small>
<li><b>Self-regulation:</b> use a replacement behavior (ask for a break or help, use a calming strategy) in 85%+ of chances, up from 70-75%. <i>Progressing.</i></li>
<li><b>Executive functioning:</b> raise assignment completion to 80% in core classes (goal says "from 50%"). <i>Progressing.</i></li>
<li><b>Writing (3):</b> complete sentences at 85% accuracy; multi-paragraph writing at 80%; using evidence to support a claim at 80%. <i>Progressing.</i> The evidence goal "has not been addressed" yet this term.</li>
<li><b>Speech (3):</b> perspective-taking; fewer filler words; naming social expectations and when it is fine to step away from them. <i>Progressing.</i> The third has not been addressed yet.</li>
</ul>
<h4>Services and minutes</h4>
<table>
<tr><th>Service</th><th>Time</th><th>Where</th></tr>
<tr><td>Self-regulation skills</td><td>10 min/day</td><td>Special ed class</td></tr>
<tr><td>Executive functioning</td><td>10 min/day</td><td>General ed class</td></tr>
<tr><td>Written language</td><td>15 min/day</td><td>General ed class</td></tr>
<tr><td>Speech/language</td><td>80 min/month</td><td>Special ed class</td></tr>
<tr><td colspan=3>Transportation is listed as a related service.</td></tr>
</table>
<p class=small>Minutes are pro-rated for absences, late arrivals, early check-outs and partial months.</p>
</div>

<div>
<h4>Accommodations (all marked "daily")</h4>
<p class=small>Explain social expectations before new events · preferential seating / staff nearby · movement breaks (2 per hour, 3-5 min, as requested) · chunked assignments with expectations explained · writing rubric · bi-weekly academic and behavior updates · speech-to-text on written work · quiet work space · visual aids for multi-step work · written and spoken directions · alternate testing area (special ed room if needed) · frequent check-ins (special ed and regular ed) · extended deadlines in all classes · typed or spoken responses · alternate teaching formats.</p>
<h4>Other items on the form</h4>
<ul class=small>
<li><b>Transition planning:</b> "Not applicable" (he was 13).</li>
<li><b>Special factor marked:</b> behavior affects his learning or others'.</li>
<li><b>State tests:</b> standard administration, no changes marked.</li>
<li><b>Graduation requirements:</b> no changes needed now.</li>
<li><b>Extended school year:</b> decision to be documented before the end of the year.</li>
<li><b>Eligibility date and re-evaluation due date:</b> blank on the form <b>(Unknown)</b>.</li>
</ul>
</div>
</div>

<div class=cols>
<div class="box good" style="flex:1">
<b>What is working</b>
<ul class=small>
<li>Friendly and outgoing with peers and staff. The IEP calls this a strength in several places.</li>
<li>Asks for breaks and returns to the task. The core teachers noted this.</li>
<li>Writing: 4/4 on "The Lottery" TEEL, 3/4 on "Animal Farm" TEEL. Spelling is above average.</li>
<li>Math: last 4 assignments on time and "did well." Science test: 100%.</li>
<li>Speech: he can name at least two solutions to a social problem with little prompting. He is proud of his work on filler words.</li>
<li>Structured settings (Study Skills) help him.</li>
</ul></div>
<div class="box warn" style="flex:1">
<b>Gaps to raise (kindly and with data)</b>
<ul class=small>
<li><b>No FBA or BIP</b>, even though behavior is a marked special factor. Lunch detentions are described as helpful.</li>
<li><b>Direct service time is small</b> (35 min/day total, plus speech) and gen-ed minutes may be hard to deliver across a block schedule.</li>
<li><b>Study Skills isn't a listed service.</b></li>
<li><b>Numbers don't match:</b> the goal says assignment completion starts at 50%. The present levels say 70-75%. Portal grades last seen were 50.7% to 60% in four classes (PE 87.4%). How completion connects to grades is <b>Unknown</b>.</li>
<li>Behavior data are collected only about <b>twice a quarter</b>.</li>
<li>Progress reports use "Other" for how often. Whether the bi-weekly updates are happening is <b>Unknown</b>.</li>
<li>No transition plan yet. Two goals not yet taught.</li>
</ul></div>
</div>

</div>
<!-- SECTION 2 -->
<div class=sec></div>
<h2>2. Suggested changes for high school</h2>

<h3>A. Updated goals (starting wording)</h3>
<p class=small>Fall 2027 baselines are unknown, so ask the team to take baseline data in the first weeks and fill in the blanks. Each goal says how it will be measured, who measures it, and how often, so progress can be checked.</p>

<div class=goal><span class=l>Executive functioning: planner and assignment tracking.</span> By May 2028, using a planner or phone calendar, Alex will write down 90% of assignments and due dates in every class that day, and will turn in 85% of assignments on time, in 4 of 5 consecutive weeks. <i>Measured</i> by the case manager's weekly planner check and the online grade portal. <i>Baseline:</i> from fall 2027 data. <span class=why>(Today's goal says 50%, the present levels say 70-75%. Ask for one agreed starting number.)</span></div>

<div class=goal><span class=l>Executive functioning: long-term projects.</span> Given a project or essay due in more than a week, Alex will break it into dated steps with a teacher or case manager and finish 80% of the steps on time, on 3 of 4 projects each semester. <i>Measured</i> by a project step checklist.</div>

<div class=goal><span class=l>Writing: build on TEEL (Topic, Evidence, Explanation, Link).</span> Given a prompt and a paragraph organizer, Alex will write a multi-paragraph response with a clear claim, at least two pieces of evidence with explanations, and a closing, scoring 3 of 4 or better on the class rubric on 4 of 5 assignments each semester. A second goal: Alex will reread and fix his own draft using a checklist and correct 85% of sentence errors. <i>Measured</i> by class rubrics and work samples. <span class=why>(His 8th-grade rubric scores are 3/4 to 4/4. Essay and sentence testing are lower, so this keeps what works and grows it.)</span></div>

<div class=goal><span class=l>Self-advocacy.</span> Alex will ask a teacher for the support he needs (a break, a clearer direction, more time, notes) before or at the time he needs it, in 4 of 5 chances, and will present his own strengths and two requests at his IEP meeting. <i>Measured</i> by teacher tally and case manager notes.</div>

<div class=goal><span class=l>Self-regulation (to be rewritten after the FBA).</span> When work is hard or frustrating, Alex will use his plan's replacement behavior (break card, ask for help, calming step) in 85% of chances, as recorded <b>daily by each period's teacher</b> on a short checklist, across 4 of 5 weeks. <span class=why>(Today's data come from observation about twice a quarter. A quick daily check gives a much clearer picture.)</span></div>

<div class=goal><span class=l>Social: "when to talk and when not to talk" (Alex's own words).</span> With an agreed private cue from the teacher, Alex will wait to be called on or jot his thought down for later in 80% of observed class discussions. A speech goal can continue perspective-taking in real high school settings (group work, lunch, hallway). The filler-word goal can stay if Alex still wants it. <i>Measured</i> by teacher checklist and the speech-language pathologist.</div>

<div class=goal><span class=l>Transition goal (Utah requires an annual goal tied to transition needs at age 14+).</span> After completing an interest and strengths survey, Alex will explore at least two careers or training paths and write a short summary of what fits him and why, by [date]. Ask Alex what he wants to try. His interests are <b>Unknown</b> to me, so leave this to him.</div>

<h3 class=pb>B. Accommodations that work with many teachers and block or period schedules</h3>
<table>
<tr><th style="width:27%">Support</th><th style="width:15%">Keep / change / add</th><th>How to write it so it works</th></tr>
<tr><td><b>Teachers told about the IEP</b></td><td>Add</td><td>Case manager gives every teacher a one-page "supports at a glance" within the first 10 school days of each term and checks in with them mid-term. The IEP form itself says every teacher must be told what they have to do.</td></tr>
<tr><td><b>Extra time</b></td><td>Change</td><td>"Extended deadlines" becomes specific: for example, up to a set number of school days, plus extra time on tests and in-class work. Say who approves.</td></tr>
<tr><td><b>Chunked assignments</b></td><td>Keep, expand</td><td>Teachers post long tasks in steps with mini-due dates. Alex gets a short written checklist for any task over 15 minutes.</td></tr>
<tr><td><b>Class notes</b></td><td>Add</td><td>Slides or guided notes provided ahead of class, or a peer or teacher copy. Alex's own writing load is high, so note-taking should not cost him the lesson.</td></tr>
<tr><td><b>Check-in / check-out</b></td><td>Keep, expand</td><td>Two short check-ins a day with the case manager: plan the day, then confirm what is due. Replaces "frequent check-ins" that can fall through the cracks.</td></tr>
<tr><td><b>Movement and break pass</b></td><td>Keep, clarify</td><td>Break pass he can use quietly without asking in front of the class. Breaks should never be counted as skipped work or a behavior problem.</td></tr>
<tr><td><b>Testing setting</b></td><td>Keep</td><td>Small group or quiet room, with movement breaks and extra time. Write down who arranges the room each time.</td></tr>
<tr><td><b>Speech-to-text and typing</b></td><td>Keep</td><td>Confirm that he can use it on his school device in every class, and during tests where allowed. Ask whether a short assistive-technology check is available.</td></tr>
<tr><td><b>Grade portal monitoring</b></td><td>Add</td><td>Case manager reviews the portal weekly and sends you a missing-work list. Missing work should show as "missing" and have a make-up plan, not just become a zero.</td></tr>
<tr><td><b>Communication plan</b></td><td>Change</td><td>One named contact. Weekly short email (what's due, what is missing, one win). Reply within a set number of school days. Replace "bi-weekly" updates with weekly.</td></tr>
<tr><td><b>Private redirection</b></td><td>Add</td><td>Teachers use quiet cues or a quick private word, not public correction. This protects a student who cares about his friends and standing.</td></tr>
<tr><td><b>New-event and schedule changes</b></td><td>Keep, expand</td><td>Explain what to expect before assemblies, subs, schedule changes and new rooms. Includes the first week at a new school.</td></tr>
</table>

<h3>C. Behavior: ask for an FBA and BIP in place of relying on detentions</h3>
<p>Utah's special education rules say that when a student's behavior affects his learning or others', the team must <b>consider</b> positive behavior supports and other strategies, with an FBA and BIP given as examples. The IEP marks exactly that special factor. What it does not have is a written plan built on <i>why</i> the behavior happens.</p>
<ul>
<li><b>What an FBA does.</b> Someone watches Alex in several classes and records what happens before and after the behavior (talking out of turn, frustration when work is hard). They talk with you, his teachers and Alex. The result is a best guess about what the behavior is trying to get or avoid.</li>
<li><b>What a BIP does.</b> It lists his strengths and interests, the replacement behavior to teach, what teachers do beforehand to make it easier, how it will be rewarded, how progress will be tracked, and when the team meets again. It can also say what happens if the behavior still occurs, so consequences are planned, not guessed.</li>
<li><b>Why it matters here.</b> The IEP says Alex has had about eight lunch detentions and describes them as helpful. This fall there were more, per your records. A detention shows what <i>not</i> to do but not what to do instead. Lunch is also when he connects with friends, a place where he is strong. Ask whether lunch detentions take away that time.</li>
<li><b>Ask for it in writing</b>, and ask whether the school needs your written consent to start. If it does, give it right away so the clock starts.</li>
<li><b>Count of days out of class.</b> On Oct 9 Alex was sent home for the day, and it was not recorded as a suspension (per your records). One day does not by itself change his placement. Utah's rules count removals toward a 10-day limit, and informal removals that are repeated can count as discipline removals. Ask the school to put in writing how Oct 9 was recorded, so the count is accurate if it ever happens again.</li>
</ul>

<h3>D. Safety and anti-bullying considerations</h3>
<ul>
<li><b>Ask for a short written safety plan in the IEP:</b> a named adult he trusts; a quiet way for him to report (a card, a text or email to the case manager); what staff will do right away; and how you will be told.</li>
<li><b>He was called "Furry Fergie" by peers this fall</b> (per your records). Whether it meets Utah's legal definition of bullying is up to the school, and the definition leaves out "ordinary teasing." You can still ask that it be logged and handled.</li>
<li><b>Utah law</b> requires a school to make an action plan for each bullying incident, keep the family updated, and it <b>may not require the targeted student to change his schedule, placement or activities</b> (Utah Code 53G-9-605.5). Ask the high school for its bullying policy and who the district contact is.</li>
<li><b>Federal guidance</b> says when a student with a disability is bullied, the school should convene the IEP team to see if his needs changed, and parents can ask for an IEP meeting at any time (U.S. Dept. of Education, Dear Colleague Letter, Aug. 20, 2013).</li>
<li>Ask for his friends' schedules to be considered in class and lunch scheduling, if the school can.</li>
</ul>

<h3>E. Transition plan: Alex turns 14 on February 9, 2027</h3>
<p>The May 2027 IEP will be the first one written when he is 14. Utah requires it to include these items (the federal minimum starts at 16, but Utah starts at 14):</p>
<table>
<tr><th style="width:30%">Required piece</th><th>What to ask for</th></tr>
<tr><td><b>Alex invited to the meeting</b></td><td>The meeting notice must say transition is a purpose and that Alex will be invited. Help him prepare 3 strengths and 2 requests. Utah offers a free planning app called "Transition Elevated" for students and families.</td></tr>
<tr><td><b>Age-appropriate transition assessments</b></td><td>Ask which interest, strengths and skills surveys the school will use and when. Alex can do the Utah app at home first.</td></tr>
<tr><td><b>Postsecondary goals</b></td><td>Measurable goals for after high school in training or education, employment, and (if needed) independent living. Leave these in Alex's words: "After high school, I will ____."</td></tr>
<tr><td><b>Transition services and a multi-year course of study</b></td><td>A four-year plan of courses that fits his goals. Ask that it keep the electives he loves (for example band, if he wants it) and not replace them all with support classes.</td></tr>
<tr><td><b>An annual IEP goal tied to transition</b></td><td>See the career-exploration goal above.</td></tr>
<tr><td><b>Linked agencies, with your permission</b></td><td>Utah's Office of Rehabilitation (USOR) offers free <b>Pre-Employment Transition Services</b> to students 14 to 21 with an IEP or 504 plan: career exploration, workplace readiness, self-advocacy, work-based learning. He does not need to be a USOR client first.</td></tr>
<tr><td><b>Counselor access</b></td><td>Utah says students with disabilities must have access to the school's college and career readiness planning and be included in course planning, scholarship, ACT and concurrent enrollment activities. Ask who his counselor will be.</td></tr>
<tr><td><b>Graduation</b></td><td>The IEP now says no special graduation requirements are needed. Ask to keep it that way and to document the plan for a standard diploma.</td></tr>
</table>
<p class=small>Later: by Alex's 17th birthday (Feb 2030), Utah requires a signed statement that he and you were told which IDEA rights pass to him at 18.</p>

<h3>F. A study-skills / resource class period</h3>
<ul>
<li>Ask that a daily class period be added to the IEP as a service, with minutes, taught or overseen by a special education teacher. Right now, 10 to 15 minutes a day of "executive functioning" delivered inside general education classes is hard to count on in a block schedule.</li>
<li><b>Use it for:</b> planner set-up, starting homework, pre-teaching a writing task, project steps, the weekly portal check, and practicing self-advocacy.</li>
<li><b>Protect his electives.</b> If he wants band or another class he loves, ask the team to look for ways to fit both (for example, a period during an advisory or at a different time).</li>
<li>Different schools build this differently (a class, a built-in advisory, or after-school help). Ask for the minutes and who teaches it in writing, no matter what it is called.</li>
</ul>

<h3>G. If Alex goes to Itineris (college-credit classes)</h3>
<ul>
<li>Utah says IEP teams should discuss concurrent enrollment and other courses and that students may need services and accommodations to take part equally. Ask Itineris how this is done.</li>
<li><b>An IEP does not automatically follow him into a college class.</b> Salt Lake Community College (SLCC) says that for classes <i>on an SLCC campus</i>, its Accessibility &amp; Disability Services office decides accommodations. A student applies, meets an advisor, and brings documentation. An IEP can be used as supporting material, and approval is not guaranteed. For classes <i>on a high school campus</i>, the school or district is responsible for the plan.</li>
<li><b>So ask Itineris:</b> which of his college classes would be on its campus? Who would apply to SLCC and when? Who covers the support in between?</li>
<li>Start early: SLCC advises beginning as soon as possible. Their phone is 801-957-4659.</li>
<li><b>Write the high school IEP so that it works either way:</b> speech-to-text, extra time, chunked tasks, notes and check-ins are all things that college accommodations can also include.</li>
<li>Consider asking for a gradual start, for example one college class in the first term, with study-skills time, to see how the writing load feels.</li>
</ul>

<h3>H. Evaluations to request in writing</h3>
<ul>
<li><b>FBA</b> (see section C).</li>
<li><b>Transition assessments</b> (see section E).</li>
<li><b>Update on writing and language testing.</b> The scores in the IEP (written expression 23rd percentile, sentence composition 18th, essay composition 6th) have no test date <b>(Unknown)</b>. Parents may request a re-evaluation. Utah allows it once a year unless everyone agrees otherwise, and one is required at least every three years unless the parent and school agree it is not needed. His re-evaluation due date is blank on the IEP <b>(Unknown)</b>, so ask for it.</li>
<li><b>Assistive technology check</b> (speech-to-text, typing, organizing apps).</li>
<li>If you disagree with a school evaluation, you can ask for an independent evaluation at public expense (Utah Special Education Rules IV.B).</li>
</ul>

<!-- SECTION 3 -->
<div class=sec></div>
<h2>3. Questions and requests to bring</h2>
<p class=small>Tick them off during the meeting. Write the answers in the margin or ask the team to put them in the IEP's meeting notes.</p>
<div class=cols>
<div>
<h4>Records to ask for before the meeting</h4>
<ul class=q>
<li><span class=cb></span>All behavior, detention and office records for 2025-26 and this year, including Oct 9</li>
<li><span class=cb></span>The raw observation data behind "70-75%"</li>
<li><span class=cb></span>Assignment completion logs and the weekly data behind the 50% and 70-75% numbers</li>
<li><span class=cb></span>The bi-weekly update emails or logs (are they sent?)</li>
<li><span class=cb></span>A written answer to the Oct 27 email about peer name-calling</li>
<li><span class=cb></span>Dates of his last evaluation and his re-evaluation due date</li>
<li><span class=cb></span>Prior written notice for any change the school proposes or refuses</li>
</ul>
<h4>Behavior and safety</h4>
<ul class=q>
<li><span class=cb></span>Will you do an FBA and write a BIP? Who, when, and across which classes?</li>
<li><span class=cb></span>What will replace lunch detention as the first response?</li>
<li><span class=cb></span>How was Oct 9 recorded and does it count toward a removal total?</li>
<li><span class=cb></span>Who is the trusted adult and how does Alex report a problem quietly?</li>
<li><span class=cb></span>What is the action plan when name-calling happens? How will I be told?</li>
<li><span class=cb></span>Can the IEP include a safety plan that moves to the next school?</li>
</ul>
</div>
<div>
<h4>Supports and schedule</h4>
<ul class=q>
<li><span class=cb></span>Can daily study-skills / resource time be added with minutes and a named teacher?</li>
<li><span class=cb></span>Who is Alex's single case manager in 9th grade?</li>
<li><span class=cb></span>How and when will every teacher be told about his supports?</li>
<li><span class=cb></span>How do check-in / check-out and the weekly portal check work?</li>
<li><span class=cb></span>How will extra time and chunked work be written so every teacher applies them the same way?</li>
<li><span class=cb></span>Will his speech services continue, and in what setting?</li>
<li><span class=cb></span>How do we keep band (or his other favorite elective) in his schedule?</li>
</ul>
<h4>Transition</h4>
<ul class=q>
<li><span class=cb></span>Which transition assessments, and when?</li>
<li><span class=cb></span>Will the meeting notice list transition as a purpose and say Alex will be invited?</li>
<li><span class=cb></span>Who is his counselor, and will they help build a four-year course plan?</li>
<li><span class=cb></span>Can USOR Pre-ETS be invited (with my written permission)?</li>
</ul>
<h4>The next school</h4>
<ul class=q>
<li><span class=cb></span>Can a special education staff member from the receiving school join the May meeting?</li>
<li><span class=cb></span>How will his IEP be in place on the first day (Utah requires an IEP in effect at the start of each school year)?</li>
<li><span class=cb></span>(Itineris) Which classes are on the SLCC campus? Who handles SLCC accommodations?</li>
<li><span class=cb></span>(Any school) When will we meet again after the first 6 to 8 weeks to see how it's going?</li>
</ul>
</div>
</div>

<div class="box small"><b>Include Alex.</b> He is 13, almost 14, and has told his speech teacher his own two goals (fewer filler words and knowing when to talk). Ask him: What helps you most? What is hard? What would you like to try after high school? His own words make the best "present levels" and the best transition goals.</div>

<!-- SECTION 4 -->
<h2 class=pb>4. Timeline</h2>
<table>
<tr><th style="width:21%">When</th><th>What to do</th></tr>
<tr><td class=date>Dec 2026</td><td>Dec 3: High School Night. Ask for the records in section 3. Put your <b>written request</b> (email, with a date) for: an IEP meeting; an FBA; transition assessments; an update on writing testing; and a written answer to the Oct 27 email. Say you want to meet soon, not wait for May, because behavior supports should not wait. In the request, say what you want (the FBA, a meeting date range), and ask for a reply by a date.</td></tr>
<tr><td class=date>Jan 2027</td><td>Early review meeting to start the FBA and agree on behavior supports. Jan 13, 5 PM: Itineris tour (ask the SLCC questions in section G). Alex starts the Utah "Transition Elevated" app with you.</td></tr>
<tr><td class=date>Feb 1 to Feb 9</td><td>Feb 1: Itineris lottery; Paradigm draws begin around then. Feb 6: Canyons permit window closes. <b>Feb 9: Alex turns 14.</b> From now on, any IEP written must include the transition pieces.</td></tr>
<tr><td class=date>Feb to Mar 2027</td><td>Review the FBA results and BIP. Ask for the data on the new daily behavior checks. Request the annual IEP meeting date now and ask for the meeting notice early.</td></tr>
<tr><td class=date>By Mar 31</td><td>Canyons permit decisions are due (you then have 10 days to confirm). Itineris and Paradigm may reply earlier or later. <b>As soon as you learn the school, tell your current case manager</b> and ask for the receiving school's special education contact.</td></tr>
<tr><td class=date>Mid-April to early May</td><td><b>Annual transition IEP meeting.</b> It must happen before May 12, 2027. Aim for after the school is known, if you can, and ask the receiving school to attend. If the school is still unknown, write the IEP so it works anywhere and plan to update it once the school is chosen.</td></tr>
<tr><td class=date>May 12, 2027</td><td>Current IEP ends. Make sure the new one is signed and you have a copy. Ask for the meeting notes.</td></tr>
<tr><td class=date>Summer 2027</td><td>Send the IEP to the new school. Meet the case manager and counselor. Visit the building with Alex. Build the four-year course plan. Ask USOR about Pre-ETS. (Itineris) Start SLCC's Accessibility &amp; Disability Services application. Ask for a one-page "supports at a glance."</td></tr>
<tr><td class=date>First weeks of 9th grade</td><td>Confirm teachers have the one-pager (within 10 school days). Check the planner and portal weekly. Ask for a first review meeting after 6 to 8 weeks. Share wins with Alex, too.</td></tr>
</table>

<!-- SOURCES -->
<div class=sec></div>
<h2>Laws, rules and sources I checked</h2>
<p class=small>I read each of these on December 1, 2026. Nothing here is cited from memory.</p>
<table>
<tr><th style="width:36%">What it says</th><th>Source</th></tr>
<tr><td><b>Utah: transition plan at age 14 or older</b> (or younger if the team decides), updated every year: measurable postsecondary goals based on age-appropriate assessments, transition services including courses of study, plus an annual IEP goal related to transition for students 14 and older. Utah Special Education Rules III.J.2.j and VII.B.5.</td><td>Utah State Board of Education (USBE) Special Education Rules, June 2023 (incorporated by R277-750): <a href="https://www.schools.utah.gov/specialeducation/_specialeducation/_rulesandpolicies/_specialeducationrules/RulesSpecialEducationReport.pdf">schools.utah.gov Special Education Rules PDF</a>. Also USBE's "Secondary Transition and Graduation" page: <a href="https://schools.utah.gov/specialeducation/programs/secondarytransitiongraduation?mid=5149&amp;tid=9">schools.utah.gov/specialeducation/programs/secondarytransitiongraduation</a>, and USBE's April 2026 <a href="https://www.schools.utah.gov/specialeducation/_specialeducation/_secondarytransitionandgraduation/_iep/TransitionTipsIndicator13.pdf">Tips for Writing Compliant Postsecondary Transition Plans</a> (a student who is 14 when the IEP is written must have a plan).</td></tr>
<tr><td><b>Federal minimum: age 16</b>, or younger if the team decides. 34 CFR 300.320(b).</td><td><a href="https://www.law.cornell.edu/cfr/text/34/300.320">law.cornell.edu/cfr/text/34/300.320</a></td></tr>
<tr><td><b>Meeting notice must list transition as a purpose and say the student will be invited</b> (age 14+). Rules III.H.2 and VII.B.3 to 4.</td><td>USBE Special Education Rules (link above).</td></tr>
<tr><td><b>Behavior:</b> team must consider positive behavior supports, such as an FBA and BIP, when behavior affects learning (III.I.1.b.(5)). Definitions of BIP (I.E.6) and FBA (I.E.21).</td><td>USBE Special Education Rules (link above).</td></tr>
<tr><td><b>Disciplinary removals:</b> counting removal days, shortened days, and repeated informal removals (V.B, V.D).</td><td>USBE Special Education Rules (link above).</td></tr>
<tr><td><b>Re-evaluation</b> on parent request, at most once a year unless agreed, at least once every three years unless agreed unnecessary (II.G). <b>Independent evaluation</b> (IV.B). <b>IEP in effect at the start of each school year</b> (III.B).</td><td>USBE Special Education Rules (link above).</td></tr>
<tr><td><b>Concurrent enrollment and other courses</b> to be discussed by the IEP team (III.J.2.m). Students must be included in college and career readiness planning, including concurrent enrollment (VII.B.5.c). Rights transfer at 18, with the 17th-birthday notice (VII.B.6).</td><td>USBE Special Education Rules (link above).</td></tr>
<tr><td><b>Bullying:</b> definitions, action plan for each incident, parent updates, and no forced change in the targeted student's schedule or placement. Utah Code 53G-9-601, 53G-9-605 and 53G-9-605.5(3).</td><td><a href="https://le.utah.gov/xcode/Title53G/Chapter9/C53G-9-P6_2018012420180124.pdf">le.utah.gov Part 6, Bullying and Hazing</a> (PDF includes amendments through the 2024 session).</td></tr>
<tr><td><b>Federal guidance:</b> bullying that blocks meaningful benefit is a denial of a free appropriate public education. The school should convene the IEP team. Parents may request an IEP meeting at any time.</td><td>U.S. Dept. of Education, OSERS Dear Colleague Letter, Aug. 20, 2013: <a href="https://sites.ed.gov/idea/files/bullyingdcl-8-20-13.pdf">sites.ed.gov/idea/files/bullyingdcl-8-20-13.pdf</a> (guidance, not a law).</td></tr>
<tr><td><b>College-credit classes:</b> IEP does not carry over automatically; on-campus SLCC classes handled by Accessibility &amp; Disability Services; high school campus classes by the district; no guarantee at the college.</td><td><a href="https://www.slcc.edu/concurrentenrollment/Students/student-guide.html">SLCC Concurrent Enrollment Student Guide</a>; <a href="https://www.slcc.edu/policies/docs/8.1.098-student-ada.pdf">SLCC Student ADA policy 8.1.098</a>; <a href="https://ushe.edu/wp-content/uploads/pdf/k-12/ce/2025/CE_Handbook_2025.pdf">Utah Concurrent Enrollment Handbook 2025</a>.</td></tr>
<tr><td><b>Pre-ETS</b> for ages 14 to 21 with an IEP or 504 plan, free, no VR client status needed.</td><td><a href="https://jobs.utah.gov/usor/vr/services/student/preemploy.html">Utah Office of Rehabilitation (USOR) Pre-ETS page</a>.</td></tr>
</table>

<div class="box warn small"><b>Could not verify or still unknown</b>
<ul>
<li>How Oct 9 was coded, and exact detention counts this year: from your records only, not school documents I have seen.</li>
<li>Whether Itineris or Paradigm is its own "district" for special education, who its special education staff are, and exactly which college classes are on the SLCC campus. Ask each school.</li>
<li>Whether the school needs written consent to begin an FBA. Ask the team.</li>
<li>The dates of Alex's evaluations, his eligibility date and his re-evaluation due date. They are blank on the IEP.</li>
<li>Alex's interests and postsecondary goals. They have to come from him.</li>
<li>Utah Code Part 6 and the Special Education Rules can be amended. Confirm the current wording if you plan to quote them.</li>
<li>Private schools (Juan Diego, Waterford) are not covered by these IEP rules in the same way. This plan assumes a public school or public charter.</li>
</ul></div>

</body></html>"""
weasyprint.HTML(string=html).write_pdf("/workspace/school/Alex_High_School_IEP_Recommendations.pdf", stylesheets=[weasyprint.CSS(string=css)])
