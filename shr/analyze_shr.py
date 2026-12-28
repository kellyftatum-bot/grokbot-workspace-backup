#!/usr/bin/env python3
"""Parse official FBI SHR DAT (1976-2018) and MAP victim-level CSV (1976-2025).

SHR records police-identified offenders at time of report. There is no charge
or conviction field. Justifiable homicides (circumstances 80/81) and negligent
manslaughter are excluded.
"""
from __future__ import annotations

from collections import Counter, defaultdict
from pathlib import Path
import csv
import json

DAT_DIR = Path("/workspace/shr/fbi_shr/SHR")
MAP_CSV = Path("/workspace/shr/SHR76_25a.csv")
OUT_DIR = Path("/workspace/shr")

KNOWN_RACES = {"W", "B", "I", "A", "P", "O"}  # exclude U, blank; O=Other (1970s)
BLACK = {"B"}
WHITE = {"W"}

# Pre-1980 UCR sometimes used N=Negro, C=Chinese, J=Japanese, O=Other
RACE_RECODE = {"N": "B", "C": "A", "J": "A"}

SITUATION = {
    "A": "single victim/single offender",
    "B": "single victim/unknown offender(s)",
    "C": "single victim/multiple offenders",
    "D": "multiple victims/single offender",
    "E": "multiple victims/multiple offenders",
    "F": "multiple victims/unknown offender(s)",
}


def recode_race(r: str) -> str:
    r = (r or "").strip().upper()
    return RACE_RECODE.get(r, r)


def safe_int(s, default=0):
    s = (s or "").strip()
    if not s:
        return default
    try:
        return int(s)
    except ValueError:
        return default


def year_of(yy: str, fname_year: int) -> int:
    yy = yy.strip()
    if len(yy) == 2 and yy.isdigit():
        n = int(yy)
        return 1900 + n if n >= 70 else 2000 + n
    if len(yy) == 4 and yy.isdigit():
        return int(yy)
    return fname_year


def lines_of(path: Path) -> list[str]:
    data = path.read_bytes()
    sep = b"\r\n" if b"\r\n" in data[:2000] else b"\n"
    out = []
    for raw in data.split(sep):
        if not raw:
            continue
        s = raw.decode("latin1")
        if s.strip():
            out.append(s)
    return out


def slice_(s: str, start: int, end: int) -> str:
    """1-based inclusive slice, space-padded if short."""
    if len(s) < end:
        s = s + " " * (end - len(s))
    return s[start - 1 : end]


def parse_268(s: str, fname_year: int) -> dict | None:
    """1980-2018 layout, record padded to 268."""
    if len(s) < 98:
        return None
    s = s + " " * (268 - len(s))
    rec = {
        "ori": slice_(s, 4, 10).strip(),
        "year": year_of(slice_(s, 14, 15), fname_year),
        "month": slice_(s, 62, 63).strip(),
        "action": slice_(s, 70, 70).strip(),
        "homicide": slice_(s, 71, 71).strip(),
        "incident": slice_(s, 72, 74).strip(),
        "situation": slice_(s, 75, 75).strip(),
        "vic1_age": slice_(s, 76, 77).strip(),
        "vic1_sex": slice_(s, 78, 78).strip(),
        "vic1_race": recode_race(slice_(s, 79, 79).strip().upper()),
        "vic1_ethnic": slice_(s, 80, 80).strip().upper(),
        "off1_age": slice_(s, 81, 82).strip(),
        "off1_sex": slice_(s, 83, 83).strip(),
        "off1_race": recode_race(slice_(s, 84, 84).strip().upper()),
        "off1_ethnic": slice_(s, 85, 85).strip().upper(),
        "weapon": slice_(s, 86, 87).strip(),
        "relation": slice_(s, 88, 89).strip(),
        "circumstance": slice_(s, 90, 91).strip(),
        "subcircum": slice_(s, 92, 92).strip(),
        "add_vic": safe_int(slice_(s, 93, 95)),
        "add_off": safe_int(slice_(s, 96, 98)),
        "layout": "268",
    }
    # additional victims 2-11: start 99, 5 chars each
    vic_races = [rec["vic1_race"]]
    for i in range(10):
        base = 99 + i * 5
        race = recode_race(slice_(s, base + 3, base + 3).strip().upper())  # sex at +2, race at +3 (1-based from base)
        # age 2, sex 1, race 1, ethnic 1: race is position base+2 (0-based age two chars)
        # 1-based: age base..base+1, sex base+2, race base+3, ethnic base+4
        vic_races.append(race)
    rec["all_vic_races_raw"] = vic_races
    # offenders 1 already, 2-11 start at 149, 12 chars each
    off_races = [rec["off1_race"]]
    off_ethnics = [rec["off1_ethnic"]]
    for i in range(10):
        base = 149 + i * 12
        # age 2, sex 1, race 1, ethnic 1, weap 2, rel 2, circ 2, sub 1
        race = recode_race(slice_(s, base + 3, base + 3).strip().upper())
        ethn = slice_(s, base + 4, base + 4).strip().upper()
        off_races.append(race)
        off_ethnics.append(ethn)
    rec["all_off_races_raw"] = off_races
    rec["all_off_ethnics_raw"] = off_ethnics
    return rec


def parse_1970s(s: str, fname_year: int) -> dict | None:
    """1976-1979: incident block shifted +5 vs 1980 layout; no ethnicity fields."""
    if len(s) < 101:
        return None
    s = s + " " * (251 - len(s))
    rec = {
        "ori": slice_(s, 4, 10).strip(),
        "year": year_of(slice_(s, 14, 15), fname_year),
        "month": slice_(s, 67, 68).strip(),  # will verify
        "action": slice_(s, 75, 75).strip(),
        "homicide": slice_(s, 76, 76).strip(),
        "incident": slice_(s, 77, 79).strip(),
        "situation": slice_(s, 80, 80).strip(),
        "vic1_age": slice_(s, 81, 82).strip(),
        "vic1_sex": slice_(s, 83, 83).strip(),
        "vic1_race": recode_race(slice_(s, 84, 84).strip().upper()),
        "vic1_ethnic": "",
        "off1_age": slice_(s, 85, 86).strip(),
        "off1_sex": slice_(s, 87, 87).strip(),
        "off1_race": recode_race(slice_(s, 88, 88).strip().upper()),
        "off1_ethnic": "",
        "weapon": slice_(s, 89, 90).strip(),
        "relation": slice_(s, 91, 92).strip(),
        "circumstance": slice_(s, 93, 94).strip(),
        "subcircum": slice_(s, 95, 95).strip(),
        "add_vic": safe_int(slice_(s, 96, 98)),
        "add_off": safe_int(slice_(s, 99, 101)),
        "layout": "1970s",
    }
    # additional victims: 4 chars each (age2, sex1, race1) starting 102
    vic_races = [rec["vic1_race"]]
    for i in range(10):
        base = 102 + i * 4
        if base + 3 > len(s):
            vic_races.append("")
            continue
        race = recode_race(slice_(s, base + 3, base + 3).strip().upper())
        vic_races.append(race)
    rec["all_vic_races_raw"] = vic_races
    # after 10*4=40, offender 2 starts at 102+40=142, 11 chars (age2,sex1,race1,weap2,rel2,circ2,sub1)
    off_races = [rec["off1_race"]]
    for i in range(10):
        base = 142 + i * 11
        if base + 3 > len(s):
            off_races.append("")
            continue
        race = recode_race(slice_(s, base + 3, base + 3).strip().upper())
        off_races.append(race)
    rec["all_off_races_raw"] = off_races
    rec["all_off_ethnics_raw"] = [""] * 11
    return rec


def active_off_races(rec: dict) -> list[str]:
    n = 1 + rec["add_off"]
    n = max(1, min(n, 11))
    races = rec["all_off_races_raw"][:n]
    # also, if situation is unknown offenders and races are blank/U, keep them
    return [r if r else "U" for r in races]


def classify_offenders(races: list[str]) -> dict:
    known = [r for r in races if r in KNOWN_RACES]
    n_unknown = sum(1 for r in races if r not in KNOWN_RACES)
    n_black = sum(1 for r in known if r in BLACK)
    n_white = sum(1 for r in known if r in WHITE)
    n_other = sum(1 for r in known if r not in BLACK and r not in WHITE)
    any_black = n_black > 0
    all_known_black = len(known) > 0 and n_black == len(known)
    all_recorded_black = all_known_black and n_unknown == 0 and len(races) >= 2
    mixed = n_black > 0 and (n_white + n_other) > 0
    all_known_white = len(known) > 0 and n_white == len(known)
    return {
        "n_slots": len(races),
        "n_known": len(known),
        "n_unknown": n_unknown,
        "n_black": n_black,
        "n_white": n_white,
        "n_other": n_other,
        "any_black": any_black,
        "all_known_black": all_known_black,
        "all_recorded_black": all_recorded_black,  # all slots Black, none unknown
        "all_known_black_some_unknown": all_known_black and n_unknown > 0,
        "mixed_black_and_other_known": mixed,
        "all_known_white": all_known_white,
        "all_unknown": len(known) == 0,
    }


def is_murder(rec: dict) -> bool:
    return rec["homicide"] == "A"


def is_justifiable(rec: dict) -> bool:
    return rec["circumstance"] in {"80", "81"}


def parse_all_dat() -> list[dict]:
    recs = []
    problems = Counter()
    for year in range(1976, 2019):
        path = DAT_DIR / f"SHR{year}.DAT"
        if not path.exists():
            problems[f"missing_{year}"] += 1
            continue
        lines = lines_of(path)
        parser = parse_1970s if year <= 1979 else parse_268
        n_ok = 0
        sit = Counter()
        for line in lines:
            rec = parser(line, year)
            if rec is None:
                problems[f"parse_fail_{year}"] += 1
                continue
            # sanity: situation should be A-F for almost all
            if rec["situation"] not in SITUATION:
                problems[f"bad_sit_{year}"] += 1
            sit[rec["situation"]] += 1
            recs.append(rec)
            n_ok += 1
        print(f"DAT {year}: {n_ok} recs sit={dict(sit)} bad_sit={problems[f'bad_sit_{year}']}")
    print("problems", dict(problems))
    return recs


def period_flag(year: int) -> dict:
    return {
        "y1976_2018": 1976 <= year <= 2018,
        "y1980_2018": 1980 <= year <= 2018,
        "y2010_2018": 2010 <= year <= 2018,
        "y1980_2008": 1980 <= year <= 2008,  # BJS comparable window
    }


def analyze_official(recs: list[dict]) -> dict:
    """Incident-level counts from official DAT files."""
    yearly = {}

    def bucket(year):
        if year not in yearly:
            yearly[year] = Counter()
        return yearly[year]

    for rec in recs:
        y = rec["year"]
        b = bucket(y)
        b["all_records"] += 1
        if rec["action"] == "1":
            b["adjustments"] += 1
        if not is_murder(rec):
            b["not_murder"] += 1
            continue
        if is_justifiable(rec):
            b["justifiable"] += 1
            continue
        b["murder_incidents"] += 1
        sit = rec["situation"]
        b[f"sit_{sit}"] += 1
        single_vic = sit in {"A", "B", "C"} or rec["add_vic"] == 0
        if rec["vic1_race"] == "W":
            b["white_vic_incidents"] += 1  # first/only victim white; for multi-vic this is first victim
            if single_vic and rec["add_vic"] == 0:
                b["single_vic_white"] += 1
        # single-victim multi-offender: use situation C primarily
        if sit == "C":
            b["svmo"] += 1
            if rec["vic1_race"] == "W":
                b["svmo_white"] += 1
                races = active_off_races(rec)
                cl = classify_offenders(races)
                b["svmo_white_any_black"] += int(cl["any_black"])
                b["svmo_white_all_recorded_black"] += int(cl["all_recorded_black"])
                b["svmo_white_all_known_black"] += int(cl["all_known_black"])
                b["svmo_white_all_known_black_some_unk"] += int(cl["all_known_black_some_unknown"])
                b["svmo_white_mixed"] += int(cl["mixed_black_and_other_known"])
                b["svmo_white_all_known_white"] += int(cl["all_known_white"])
                b["svmo_white_all_unknown"] += int(cl["all_unknown"])
                b["svmo_white_other_known_no_black"] += int(
                    cl["n_known"] > 0 and not cl["any_black"] and not cl["all_known_white"]
                )
                # first offender only (for comparison with MAP)
                if rec["off1_race"] == "B":
                    b["svmo_white_first_off_black"] += 1
                elif rec["off1_race"] == "W":
                    b["svmo_white_first_off_white"] += 1
                elif rec["off1_race"] not in KNOWN_RACES:
                    b["svmo_white_first_off_unknown"] += 1
                else:
                    b["svmo_white_first_off_other"] += 1
                if cl["n_unknown"] > 0:
                    b["svmo_white_any_unknown_off_race"] += 1
        elif sit in {"A", "B", "D", "E", "F"}:
            pass

    # period totals
    periods = {
        "1976-2018": range(1976, 2019),
        "1980-2018": range(1980, 2019),
        "2010-2018": range(2010, 2019),
        "1980-2008": range(1980, 2009),
        "1976-1979": range(1976, 1980),
    }
    period_tot = {}
    keys = set()
    for c in yearly.values():
        keys.update(c.keys())
    for name, years in periods.items():
        t = Counter()
        for y in years:
            if y in yearly:
                t.update(yearly[y])
        period_tot[name] = dict(t)

    # also per-year compact rows
    year_rows = []
    for y in sorted(yearly):
        c = yearly[y]
        row = {"year": y, **dict(c)}
        year_rows.append(row)
    return {"yearly": year_rows, "periods": period_tot}


def analyze_map() -> dict:
    """MAP CSV is one row per victim; only first offender is present. No charge/conviction field."""
    cols = [
        "ID", "Year", "Homicide", "Situation", "VicRace", "VicEthnic",
        "OffRace", "OffEthnic", "Circumstance", "VicCount", "OffCount",
        "ActionType", "Solved", "Source",
    ]
    yearly = defaultdict(Counter)
    n = 0
    with open(MAP_CSV, newline="", encoding="utf-8", errors="replace") as f:
        reader = csv.DictReader(f)
        for row in reader:
            n += 1
            try:
                y = int(row["Year"])
            except (ValueError, TypeError):
                continue
            b = yearly[y]
            b["all_rows"] += 1
            if row["Homicide"] != "Murder and non-negligent manslaughter":
                b["not_murder"] += 1
                continue
            circ = row["Circumstance"]
            if circ in {"Felon killed by police", "Felon killed by private citizen"}:
                b["justifiable"] += 1
                continue
            sit = row["Situation"]
            # one row per victim; single-victim incidents are one row
            b["murder_victim_rows"] += 1
            if row["VicRace"] == "White":
                b["white_vic_rows"] += 1
            if sit == "Single victim/single offender":
                b["svso"] += 1
            elif sit == "Single victim/unknown offender(s)":
                b["svunk"] += 1
            elif sit == "Single victim/multiple offenders":
                b["svmo"] += 1
                if row["VicRace"] == "White":
                    b["svmo_white"] += 1
                    off = row["OffRace"]
                    if off == "Black":
                        b["svmo_white_first_off_black"] += 1
                    elif off == "White":
                        b["svmo_white_first_off_white"] += 1
                    elif off in {"Unknown", ""}:
                        b["svmo_white_first_off_unknown"] += 1
                    else:
                        b["svmo_white_first_off_other"] += 1
                    ethn_v = row["VicEthnic"]
                    ethn_o = row["OffEthnic"]
                    if ethn_v == "Hispanic origin":
                        b["svmo_white_vic_hispanic"] += 1
                    elif ethn_v == "Not of Hispanic origin":
                        b["svmo_white_vic_nonhispanic"] += 1
                    else:
                        b["svmo_white_vic_ethn_unknown"] += 1
                    if ethn_o == "Hispanic origin":
                        b["svmo_white_off_hispanic"] += 1
                    elif ethn_o == "Not of Hispanic origin":
                        b["svmo_white_off_nonhispanic"] += 1
                    else:
                        b["svmo_white_off_ethn_unknown"] += 1
                    if row["Source"] == "MAP":
                        b["svmo_white_source_map_foia"] += 1
            if sit in {
                "Single victim/single offender",
                "Single victim/unknown offender(s)",
                "Single victim/multiple offenders",
            } and row["VicRace"] == "White":
                b["single_vic_white"] += 1
    print(f"MAP rows read: {n}")

    periods = {
        "1976-2025": range(1976, 2026),
        "1976-2018": range(1976, 2019),
        "1980-2018": range(1980, 2019),
        "2010-2025": range(2010, 2026),
        "2010-2018": range(2010, 2019),
        "2019-2025": range(2019, 2026),
        "2021-2025": range(2021, 2026),
    }
    period_tot = {}
    for name, years in periods.items():
        t = Counter()
        for y in years:
            t.update(yearly[y])
        period_tot[name] = dict(t)
    year_rows = [{"year": y, **dict(yearly[y])} for y in sorted(yearly)]
    return {"yearly": year_rows, "periods": period_tot, "rows_read": n}


def pct(n, d):
    return None if not d else round(100.0 * n / d, 1)


def add_rates(d: dict) -> dict:
    out = dict(d)
    svmo_w = d.get("svmo_white", 0)
    svmo = d.get("svmo", 0)
    white = d.get("single_vic_white", 0) or d.get("white_vic_incidents", 0)
    if "svmo_white_any_black" in d:
        out["pct_svmo_white_any_black"] = pct(d.get("svmo_white_any_black", 0), svmo_w)
        out["pct_svmo_white_all_recorded_black"] = pct(d.get("svmo_white_all_recorded_black", 0), svmo_w)
        out["pct_svmo_white_all_known_black"] = pct(d.get("svmo_white_all_known_black", 0), svmo_w)
        out["pct_svmo_white_mixed"] = pct(d.get("svmo_white_mixed", 0), svmo_w)
        out["pct_svmo_white_of_svmo"] = pct(svmo_w, svmo)
        out["pct_svmo_white_all_rec_black_of_svmo"] = pct(d.get("svmo_white_all_recorded_black", 0), svmo)
        out["pct_svmo_white_all_rec_black_of_single_white"] = pct(d.get("svmo_white_all_recorded_black", 0), white)
    if "svmo_white_first_off_black" in d:
        out["pct_svmo_white_first_off_black"] = pct(d.get("svmo_white_first_off_black", 0), svmo_w)
    return out


def main():
    print("=== Official FBI DAT ===")
    recs = parse_all_dat()
    official = analyze_official(recs)
    for name, d in official["periods"].items():
        official["periods"][name] = add_rates(d)
    # add rates to yearly
    official["yearly"] = [add_rates(r) for r in official["yearly"]]

    print("\n=== MAP CSV ===")
    mapped = analyze_map()
    for name, d in mapped["periods"].items():
        mapped["periods"][name] = add_rates(d)
    mapped["yearly"] = [add_rates(r) for r in mapped["yearly"]]

    out = {
        "notes": {
            "official_source": "FBI original SHR master files 1976-2018, downloaded from Murder Accountability Project Data & Docs page (Dropbox SHR.zip). Updated page date listed Aug 18, 2026, but this zip's DAT files end in 2018.",
            "map_source": "MAP SHR76_25a.csv (victim-level, first offender only), updated Aug 18, 2026, years 1976-2025.",
            "no_charge_or_conviction_field": True,
            "exclusions": "Negligent manslaughter and justifiable homicides (felon killed by police or private citizen) excluded. Counts are police-identified offenders at time of SHR reporting.",
            "white_includes_hispanic": "FBI race 'White' includes Hispanic and non-Hispanic White when ethnicity is not used. Ethnicity is often unknown.",
            "layouts": "1976-1979 parsed with no-ethnicity +5-shifted incident block. 1980-2018 used 268-character layout; 2004-2016 variable-length records were space-padded to 268 (trailing blanks had been stripped).",
            "2019_forward": "All-offender race not available in the official DAT zip (ends 2018). MAP 2019-2025 figures are first listed offender only.",
        },
        "official_dat": official,
        "map_csv": mapped,
    }
    out_path = OUT_DIR / "shr_analysis.json"
    out_path.write_text(json.dumps(out, indent=2))
    print("Wrote", out_path)

    # human-readable summary
    print("\n======= OFFICIAL DAT PERIODS =======")
    for name, d in official["periods"].items():
        print(f"\n## {name}")
        for k in [
            "murder_incidents", "white_vic_incidents", "single_vic_white", "svmo", "svmo_white",
            "svmo_white_all_recorded_black", "svmo_white_all_known_black",
            "svmo_white_all_known_black_some_unk", "svmo_white_any_black",
            "svmo_white_mixed", "svmo_white_all_known_white", "svmo_white_all_unknown",
            "svmo_white_first_off_black", "justifiable",
            "pct_svmo_white_all_recorded_black", "pct_svmo_white_all_known_black",
            "pct_svmo_white_any_black", "pct_svmo_white_mixed",
        ]:
            if k in d:
                print(f"  {k}: {d[k]}")

    print("\n======= MAP PERIODS =======")
    for name, d in mapped["periods"].items():
        print(f"\n## {name}")
        for k in [
            "murder_victim_rows", "white_vic_rows", "single_vic_white", "svmo", "svmo_white",
            "svmo_white_first_off_black", "svmo_white_first_off_white",
            "svmo_white_first_off_unknown", "svmo_white_first_off_other",
            "svmo_white_vic_hispanic", "svmo_white_vic_ethn_unknown",
            "pct_svmo_white_first_off_black",
        ]:
            if k in d:
                print(f"  {k}: {d[k]}")

    # sanity: official 1980 situation C count vs MAP
    def get(year_rows, y, key):
        for r in year_rows:
            if r["year"] == y:
                return r.get(key, 0)
        return None

    print("\n======= YEARLY SANITY (selected years) =======")
    for y in [1976, 1980, 1990, 2000, 2008, 2010, 2017, 2018, 2019, 2020, 2021, 2024, 2025]:
        o = get(official["yearly"], y, "svmo_white")
        oa = get(official["yearly"], y, "svmo_white_all_recorded_black")
        ob = get(official["yearly"], y, "svmo_white_any_black")
        of = get(official["yearly"], y, "svmo_white_first_off_black")
        m = get(mapped["yearly"], y, "svmo_white")
        mf = get(mapped["yearly"], y, "svmo_white_first_off_black")
        print(f"{y}: official svmo_white={o} all_rec_B={oa} any_B={ob} first_B={of} | MAP svmo_white={m} first_B={mf}")


if __name__ == "__main__":
    main()
