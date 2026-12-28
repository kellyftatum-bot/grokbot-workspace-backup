import csv
W={'light':1,'medium':2,'heavy':3}
R=[
# bot,routine,state,schedule_MT,cron/trigger,runs_wk,weight,confidence,notes
("dr eggbot","eyezy-reply-watch (personal Gmail check for Eyezy billing reply)","enabled","Daily 8a,11a,2p,5p,8p MT (7 days)","0 8,11,14,17,20 * * *",35,"light","confirmed in transcript (saved 10/22)","Odin's 10/23 audit called this the biggest cost leak; not reported paused since. Finite watch with no end date."),
("dr eggbot","Bot chat friction scan","enabled","Weekdays ~8:44a MT","~44 8 * * 1-5",5,"medium","bot's own chat message 10/21","Reads all bots' chats; overlaps other bot-oversight routines"),
("dr eggbot","Weekly routine audit (wasted runs)","enabled","Mon ~8:49a MT","~49 8 * * 1",1,"medium","bot's own chat message 10/21","Overlaps Kilo/Usage Watch/trimmy/Odin audits"),
("Gigs","daily-gig-scan","enabled","Daily ~7:00a MT incl. weekends","0 7 * * *",7,"medium","bot's own chat message 10/21","Web search of gig sources"),
("Email Bot","Morning personal inbox triage (+ junk unsubscribes added 10/26)","enabled","Daily ~7:00a MT (+/-30m)","CRON_TZ=America/Denver 0 7 * * *",7,"medium","confirmed in transcript","Unsubscribing may add browser work -> could become heavy"),
("Kilo","Bot cleanup pass + size scan","enabled (inferred)","Mon & Thu ~7:04a MT","CRON_TZ=America/Denver 4 7 * * 1,4",2,"medium","saved paused 10/23; it reported a run this morning 10/26 so appears on","Name says weekly but fires twice/week"),
("Money Finder","Weekly money-owed sweep","enabled","Mon ~9:00a MT","CRON_TZ=America/Denver 0 9 * * 1",1,"medium","confirmed in transcript",""),
("Jeffrey Dean","SLC/West Jordan website leads (5/day to Celeste)","enabled","Weekdays 10:30a MT","30 10 * * 1-5",5,"heavy","bot status 10/17","Maps/site verification of each lead; DUPLICATE of Lead Scout's paused routine of same name/time"),
("Jeffrey Dean","Speed-to-lead prospect list","enabled (unconfirmed)","Weekdays 10:54a MT","54 10 * * 1-5",5,"heavy","set 10/14; not mentioned in 10/17 status","Overlaps website-leads run 24 min earlier"),
("Jeffrey Dean","Weekly AI use-case scan","enabled","Mon 8:10a MT","10 8 * * 1",1,"medium","ran 10/19",""),
("Jeffrey Dean","Mon/Wed lead hunt (20-30 leads)","paused","Mon & Wed 7:02a MT","2 7 * * 1,3",0,"heavy","bot said 'still paused' 10/14",""),
("Celeste","Inbox email-arrival trigger (PatchWork/DefenseStack)","enabled","Event: on email arrival","email trigger",None,"medium","bot message 10/12","Runs/week unknown (depends on mail volume)"),
("Celeste","Inbox check & reply (both agentmail inboxes)","enabled (unconfirmed)","Daily ~9:00a & ~4:00p MT","schedule not seen",14,"medium","bot message 10/16 (replaced earlier weekday 11a check?)","Overlaps the email-arrival trigger; possible duplicate polling"),
("Celeste","PatchWork outreach batch","enabled, ends 10/28","Weekdays ~10:00a MT, Oct 20-23 & 26-28 only","day-of-month bounded",3,"medium","bot message 10/23","Only 3 runs left this week (10/26-28); Celeste plans to pause after 10/28"),
("Penny","Forward Sandy voicemails","enabled","Weekdays 8:19a MT","19 8 * * 1-5",5,"light","confirmed by Odin/Penny","Has found zero voicemails every run since 10/12 - candidate for email trigger"),
("Penny","Daily Sandy invoice send (after 11:35 export)","unknown","Weekdays, time not confirmed","unknown",5,"medium","Penny said 10/19 she'd switch to daily once Odin gave status path; Odin did 10/19; no save confirmation found","Original weekly Mon 11:22a heads-up and Mon 12:17p approval routines may still exist - could not verify"),
("Gerard","Weekly DefenseStack update + newsletter draft","enabled","Mon ~9:00a MT","~0 9 * * 1",1,"heavy","bot message 10/15 & 10/20","Research + drafting + partner finding"),
("Henry","Weekly Bonneville Reel (Brandfolder->Buffer)","enabled","Thu 9:31a MT","31 9 * * 4",1,"heavy","bot status 10/17","Browser download + video"),
("Marley","DefenseStack posts","enabled (unconfirmed)","Mon & Thu ~9:00a MT","~0 9 * * 1,4",2,"heavy","bot message 10/15-10/17","Image generation"),
("Marley","PatchWork posts (Tue/Fri)","enabled","Tue & Fri ~9:00a MT","CRON_TZ=America/Denver 0 9 * * 2,5",2,"heavy","confirmed in transcript","Image generation; routes via Jared"),
("Cillian","BEC Wholegoods tracker sync","enabled","Mon & Wed 8:09a MT","9 8 * * 1,3",2,"medium","bot message 10/09,10/17","OneDrive connector"),
("Cillian","Month-end inventory report / reminder","enabled","Daily on 24th-31st only (~8:02a MT)","* * 24-31 * *",1.9,"light","bot message 10/09,10/17","~8 runs/month, no-op most days"),
("Lead Scout","Weekly Utah construction lead scout","enabled","Fri 8:20a MT","CRON_TZ=America/Denver 20 8 * * 5",1,"heavy","resumed 10/19 (transcript)","Deep research + spreadsheet + PDF"),
("Lead Scout","SLC/West Jordan website + speed-to-lead leads for Admin","paused","Weekdays 10:30a MT","30 10 * * 1-5",0,"heavy","paused 10/14","DUPLICATE of Jeffrey Dean's active routine"),
("Nora","Weekly briefing (all bots status + phone call)","enabled","Mon 9:53a MT (moved from Sat 9:53a)","53 9 * * 1",1,"heavy","Nora memory 10/23: first Monday briefing 10/26","Collects from every bot + voice call; overlaps Chief of Staff daily review"),
("Nora","Alex lunch balance watch","enabled","Mon 8:30a MT","30 8 * * 1",1,"light","bot message 10/09",""),
("Nora","Office birthday invite draft","enabled","Monthly ~15th","~15 of month",0.23,"medium","bot memory 10/23",""),
("Nora","Birthday list confirmation","enabled (one-off)","Nov 8","one-off",0,"light","bot memory 10/23",""),
("Nora","Reminder: cancel PimEyes","enabled (one-off)","Nov 15 9:00a MT","0 9 15 11 *",0,"light","confirmed in transcript",""),
("Nora","School email watch","paused","Weekdays 12:28p & 4:28p MT","28 12,16 * * 1-5",0,"medium","paused per 10/09",""),
("Nora","Grades watch / invoice reminder (weekdays 9:18a) / budget tracker / patch reminder (Thu 6:40a)","paused","various","various",0,"light","paused per 10/09",""),
("Patricia","Divorce prep reminder","enabled (one-off)","Dec 1 9:17a MT","17 9 1 12 *",0,"light","confirmed in transcript",""),
("Stephanie","Shop check: orders and messages","unknown (likely paused)","Daily ~9a & ~5p MT","0 9 * * * (+5p)",14,"medium","Odin says paused 10/23; Stephanie asked Kelly to confirm first","If still on, a top drain"),
("Blake","TikTok post-public check every 2 hours","unknown (likely ended)","Every 2 hours (from 10/15)","unknown",None,"light","bot message 10/15","Was a one-shot watch; could not confirm deletion"),
("Jason","Utah hydro/vacuum/industrial cleaning leads","paused","Thu 7:51a MT","CRON_TZ=America/Denver 51 7 * * 4",0,"heavy","confirmed in transcript",""),
("Privacy Shield","Daily data-broker opt-out push","paused","Daily ~9:00a MT","0 9 * * *",0,"heavy","confirmed",""),
("Privacy Shield","Fortnightly data-broker re-scan","paused","1st & 15th ~10:00a MT","0 10 1,15 * *",0,"heavy","confirmed",""),
("Site Coach","weekly site brief","paused","Mon ~8:00a MT","0 8 * * 1",0,"medium","confirmed",""),
("Copy Humanizer","Weekly shipped check","paused","Fri ~3:00p MT","0 15 * * 5",0,"light","confirmed",""),
("Hagglebot","Post-deal bill check","paused","5th monthly ~10a MT","",0,"medium","confirmed",""),
("Hagglebot","Price-hike and auto-renew scan","paused","1st monthly ~10a MT","",0,"medium","confirmed",""),
("Hagglebot","Renewal reminders","paused","Mon ~9a MT","",0,"light","confirmed",""),
("Hagglebot","Savings check","paused","15th monthly ~10a MT","",0,"light","confirmed",""),
("Chief of Staff","Daily team review","paused","Daily ~6:00p MT","0 18 * * *",0,"medium","confirmed","Overlaps Nora briefing"),
("Usage Watch","Saturday usage pace check","paused","Sat ~9a MT","",0,"light","this bot",""),
("Usage Watch","Tuesday post-reset resume check","paused","Tue ~9a MT","",0,"light","this bot",""),
("Penny Pincher","Weekly OKLO/CIFR premium check","paused","Mon","",0,"medium","bot message 10/09",""),
]
with open('routine-inventory.csv','w',newline='') as f:
  w=csv.writer(f); w.writerow(["bot","routine","state","schedule_America_Denver","cron_or_trigger","runs_per_week","weight","weight_score","drain_score","source_confidence","notes"])
  for r in R:
    rw=r[5]; s=W[r[6]]; d=round(rw*s,1) if rw is not None else ''
    w.writerow([r[0],r[1],r[2],r[3],r[4],'unknown' if rw is None else rw,r[6],s,d,r[7],r[8]])
act=[r for r in R if r[2].startswith('enabled') and r[5]]
print(len([r for r in R if r[2].startswith('enabled')]), sum(r[5] for r in act))
for r in sorted(act,key=lambda r:-r[5]*W[r[6]])[:12]: print(r[0],r[1],r[5],r[6],r[5]*W[r[6]])
