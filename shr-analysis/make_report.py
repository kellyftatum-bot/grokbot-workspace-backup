import csv,pathlib
base=pathlib.Path(__file__).parent
rr=list(csv.DictReader((base/'results.csv').open()))
def table(cols):
 s='| '+' | '.join(label for key,label in cols)+' |\n|'+ '|'.join('---' for c in cols)+'|\n'
 for r in rr:s+='| '+' | '.join(str(r[key]) if not callable(key) else str(key(r)) for key,label in cols)+' |\n'
 return s
s='''# Observed SHR counts: one White victim, multiple offenders, 2015–2023

Computed directly from the FBI current publicly downloadable SHR master files, retrieved November 9, 2026, approximately 7:38–7:40 PM MST. These are unweighted counts of reported records, NOT estimates of the true national total. Byte-level independent verification reproduced the main, strict-all-Black, and any-Black counts.

## Main results

All rows have exactly one victim and at least two police-reported offenders. Main = at least one known Black offender, with every known-race offender Black; other offenders can have unknown race. Strict = all reported offenders have known Black race. Mixed-B = Black plus at least one known non-Black race. Thus Any-B = Main + Mixed-B. Reverse comparison uses a Black victim and all known-race offenders White (with strict all-White in parentheses).

'''
s+=table([('year','Year'),('white_all_known_B','Main'),('white_all_B','Strict all Black'),('white_any_B','Any Black'),('white_mixed_B','Mixed including Black'),(lambda r:r['black_all_known_W']+' ('+r['black_all_W']+')','Black victim / White group (strict)')])
s+='\n## Other requested group counts\n\nThese columns all use a White victim. All-known-White allows unknown offender races; strict-White does not. Mixed means at least two distinct known offender races, regardless of Black participation. Any-unknown overlaps the other columns. All-SVMO includes every victim race. C-total uses the situation=C variable rather than the count fields.\n\n'
s+=table([('year','Year'),('white_victim_svmo','White SVMO'),('white_all_known_W','All-known-White'),('white_all_W','Strict White'),('white_mixed','Any mixed'),('white_unknown','Any unknown'),('svmo_count_based','All SVMO'),('svmo_situation_C','C-total')])
s+='\n## Victim ethnicity in main group\n\nWhite is race, not non-Hispanic ethnicity. Unknown combines U and blank. These are incomplete ethnic subgroup counts, not estimates.\n\n'
s+=table([('year','Year'),('main_white_eth_N','Non-Hispanic White'),('main_white_eth_H','Hispanic White'),(lambda r:int(r['main_white_eth_U'])+int(r['main_white_eth_blank']),'Unknown ethnicity'),(lambda r:f"{100*(int(r['main_white_eth_U'])+int(r['main_white_eth_blank']))/int(r['white_all_known_B']):.1f}%",'Unknown share')])
s+='\n## Coverage and missingness\n\nAgency count means agencies with at least one record in the file, NOT all agencies submitting a zero-homicide report; SHR does not identify the latter. Murder-victim total is summed from retained incident victim counts. Unknown-race share uses the first offender in all retained murder records, not all offender-person records.\n\n'
s+=table([('year','Year'),('shr_agencies_with_any_records','Any SHR-record agencies'),('murder_agencies','Murder-record agencies'),('murder_victims','Murder victims'),(lambda r:f"{int(r['murder_first_offender_race_unknown'])}/{int(r['murder_incidents'])} ({100*int(r['murder_first_offender_race_unknown'])/int(r['murder_incidents']):.1f}%)",'First offender race unknown')])
s+='''
## Exact source and computation

Source: FBI Crime Data Explorer, Documents & Downloads > Master File Downloads > Supplementary Homicide Report (SHR): https://cde.ucr.cjis.gov/LATEST/webapp/#/pages/downloads

Public catalog: https://cde.ucr.cjis.gov/LATEST/webapp/assets/JSON/downloads/masters.json

For year YYYY, the website's public download resolver is:
https://cde.ucr.cjis.gov/LATEST/s3/signedurl?key=master_files%2Fshr%2Fshr-YYYY.zip
It returns a temporary URL to the public file. Keys used: master_files/shr/shr-2015.zip through master_files/shr/shr-2023.zip; help key master_files/shr/shr-help.zip. No login or credentials used.

Files:
- 2015: SHR2015-COMB.txt
- 2016: SHR2016.TXT
- 2017: 2017_SHR_NATIONAL_MASTER_FILE.txt
- 2018: 2018_SHR_NATIONAL_MASTER_FILE.txt
- 2019: 2019_SHR_NATIONAL_MASTER_FILE.txt
- 2020: 2020_SHR_NATIONAL_MASTER_FILE.txt
- 2021–2023: shr-2021.txt, shr-2022.txt, shr-2023.txt

Layout: SHR Record Layout 1980 to current.pdf in the FBI help archive. One-indexed positions: state code 2–3, ORI 4–10, type 71, situation 75, first victim race 79, ethnicity 80, first offender race 84, first circumstance 90–91, additional victim count 93–95, additional offender count 96–98. Additional offender 2 race is 152, followed by 12-character increments through offender 11.

Retain numeric state codes 01–51 (50 states plus DC); exclude territories and separately classified federal records (state 98). Type=A, first circumstance not 80/81 (justifiable); type B negligent homicides excluded. No type-A records with negligent circumstance codes 50–53/59 were found. Select additional victim count=0 and additional offender count>=1. Read only the number of reported offender slots, up to 11; any offenders beyond that cap are treated as race unknown. All-known-Black requires at least one known race, so all-unknown groups are NOT counted as Black. Mixed does not mean a multiracial person: it means group members have different recorded races.

Saved artifacts: analyze.py, results.csv, diagnostics.json (file SHA256s and checks), full-results.txt. No target White-victim/multiple-offender records had duplicate ORI/year/month/incident-number keys. No weighting, imputation, extrapolation, or adjustment for missing agencies was performed.

## Original publication check: do not mix vintages

The current master files DO NOT reproduce the old published controls quoted on the call. The current 2019 file yields 2,007 situation-C records (2,012 by victim/offender count fields), NOT the previously suggested approximately 1,782. Its White-victim/Black-single-offender control is 598, not the original-publication 566. Do not force agreement or describe 1,782 as verified from this work. Updated submissions are present in the master files, including record update dates years after the offense year; the precise decomposition of vintage differences was not established.

I also downloaded the ORIGINAL 2020 expanded-homicide publication, key cius/2020/expanded-homicide-2020.zip, via the same public resolver. Verified directly from its XLSX files:
- Table 4: 2,465 single-victim/multiple-offender murders; 17,754 total murder victims.
- Table 6: expressly [Single victim/single offender]; White victim / Black offender = 664, Black victim / White offender = 354. The call's claimed 518 for 2020 is incorrect for this official 2020 publication.
- Current 2020 master: situation-C 2,843, count-based 2,848; White-victim/Black-single-offender control 736; murder victims 19,143 in state/DC records. These are different vintages/universes from the original publication.

## Verified related published work

1. Cooper, Alexia, and Erica L. Smith. Homicide Trends in the United States, 1980–2008 (BJS, November 2011, NCJ 236018), Table 12, p.24: 82,013 single-victim/multiple-offender incidents over 1980–2008; Figure 36 covers multiple-offender trends and Figure 38 breaks them down by offender age, not the requested race combination. The report uses weighting/imputation in its analyses; do not treat its estimates as raw counts equivalent to this tabulation. https://bjs.ojp.gov/content/pub/pdf/htus8008.pdf

2. Morgan, Rachel E. Race and Hispanic Origin of Victims and Offenders, 2012–15 (BJS, October 2017, NCJ 250747), Table 2, p.3: average annual estimated NONFATAL violent victimizations with multiple offenders = 1,150,090; all-Black offender groups 284,340; all-White groups 349,060; mixed-race groups 164,190. These cover all victim races, not just White victims, and are survey estimates, NOT homicide counts. White/Black exclude Hispanic offenders. Table 1 combines single offenders and same-race groups, so cannot supply the requested White-victim/all-Black-group count. https://bjs.ojp.gov/content/pub/pdf/rhovo1215.pdf

3. OJJDP EZASHR covers 1980–2020. Its methods explicitly say victim records use the OLDEST offender's demographics (or first if age missing), and its estimates are weighted. Thus a victim-race/offender-race crosstab there is not a group-race-composition crosstab and is unsuitable for this question. https://ojjdp.ojp.gov/statistical-briefing-book/data-analysis-tools/ezashr/methods

No peer-reviewed paper publishing this exact cross-tab was verified. A broad literature search could not be completed: the required parallel-cli search utility was absent (command not found); under its instructions I did not substitute another search provider. Kaplan's public page verifies an SHR collection through 2024, DOI https://doi.org/10.3886/E100699V16, but openICPSR returned a 403 JavaScript/cookie challenge. These did not prevent direct FBI data downloads. No assertion that no such published study exists is warranted.

## Interpretation limits and corrections to prior call answer

- These are observed police-reported records, NOT complete national annual counts or crime rates; reporting is voluntary and coverage changes. Do not apply a fixed '10% missing' correction.
- The 2021 NIBRS transition changes the reporting universe. Fewer agencies and fewer recorded victims in 2021 cannot be interpreted as a real nationwide decline. National population coverage was not calculated here.
- Unsolved cases do NOT all disappear from SHR. Unknown-offender cases are in the raw files; cases with insufficient offender-count/race information cannot enter the group-specific numerator. SHR has no arrest/clearance flag, so 'only cleared cases' is false. Known suspected-offender demographics can exist without clearance.
- Main counts allow unknown-race co-offenders: use the strict column for the narrower claim 'every recorded offender known Black.' At least one Black offender is not equivalent to an all-Black group.
- Counts describe police records, not adjudicated guilt, racial motive, or an inherent group tendency.
- Source documentation for SHR limitations: https://ucrbook.com/shr.html
'''
(base/'REPORT.md').write_text(s)
print('Wrote',base/'REPORT.md')
