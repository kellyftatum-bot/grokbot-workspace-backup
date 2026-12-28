W = '/workspace/tiktok/work_oct8_14'
SPEC = dict(
    name='oct14_drafty_windows',
    render=f'{W}/heygen/oct14_drafty_windows_raw.mp4',
    words=f'{W}/heygen/oct14_drafty_windows_words.json',
    face_y=640, tail=0.6, cap_y=1450,   # kitchen look: pivot keeps chin above the caption block at 1.60/1.68x
    hook=(["Your house has a window", "open RIGHT NOW"], '🪟', (21, 101, 192, 255)),
    inserts={'Every day. All': 0.6, 'The Department': 1.0, 'If the smoke': 0.5, "It's a cheap": 1.2, 'So go close': 0.9},
    segs=[   # Oct 8 PM rebuild: Pexels stock (STOCK keys), cleaned photos, punch-in 1.60/1.68x, B-roll over every host-hand moment (handscan)
        dict(at=0, kind='A', zoom=1.62),
        dict(at='Even if every', kind='A', zoom=1.55),
        dict(at='Energy Star says', kind='B', src='stk_yardflock', ss=5.5, crop=(1.0, 0.5, 0.5), amb_ss=4.0),
        dict(at='holes, and gaps', kind='B', src='stk_henchicks', ss=8.0, crop=(1.0, 0.5, 0.5), amb_ss=8.0),        # host hand 10.5 / 11.4
        dict(at='Every day. All', kind='A', zoom=1.62),                                                                 # hand-free host span
        dict(at='My dog would', kind='B', src='dogphoto', kb=((0.45, 0.50, 0.92), (0.50, 0.52, 0.76))),              # host hand 18.0
        dict(at='The Department', kind='A', zoom=1.62),
        dict(at='save you ten', kind='B', src='stk_henface', ss=12.0, crop=(1.0, 0.5, 0.5), amb_ss=14.0),           # host hand 23.6-25.2
        dict(at='And the usual', kind='A', zoom=1.55),
        dict(at='Windows and doors', kind='B', src='ckphoto', kb=((0.40, 0.55, 0.78), (0.44, 0.50, 0.64)), amb_ss=19.0),
        dict(at="So here's your", kind='A', zoom=1.62),
        dict(at='Find the draft.', kind='B', src='stk_rooster', ss=0.3, mirror=True, crop=(1.0, 0.44, 0.5), amb_ss=22.0),  # host hand 32.1, 34.0
        dict(at='carefully hold a', kind='B', src='stk_roosterhead', ss=3.6, mirror=True, crop=(1.0, 0.45, 0.5), amb_ss=33.0),  # host hand 35.1, 36.1
        dict(at='If the smoke', kind='A', zoom=1.55),
        dict(at="Gaps that don't", kind='A', zoom=1.62),
        dict(at='Parts that open', kind='B', src='stk_flock', ss=10.1, crop=(1.0, 0.5, 0.5), amb_ss=36.0),
        dict(at='like the window', kind='A', zoom=1.55),                                                                # hand-free host span
        dict(at="It's a cheap", kind='B', src='stk_henclose', ss=0.2, crop=(1.0, 0.5, 0.5), amb_ss=40.0),          # host hand 49.5-49.7, 50.9
        dict(at='And a lot less', kind='A', zoom=1.62),
        dict(at='Your dog stays', kind='B', src='dogphoto', kb=((0.55, 0.52, 0.98), (0.54, 0.56, 0.86)), mirror=True),
        dict(at='Your bill goes', kind='A', zoom=1.62),                                                                 # hand-free host span (keeps real share < 60%)
        dict(at='So go close', kind='A', zoom=1.55),
    ],
    pops=[
        dict(at="leaving a window", lines=["= 1 window open", "every day of the year"], color=(20, 20, 20, 230), dur=2.4),
        dict(at='ten to twenty', lines=["Seal the leaks:", "save 10–20%"], emoji='💸', color=(46, 125, 50, 255), dur=2.6),
        dict(at='Parts that open', lines=["Doesn’t move? Caulk.", "Moves? Weatherstrip."], color=(20, 20, 20, 230), dur=3.6),
    ],
)

# Oct 8 finish: padding spread over safe gaps (B-roll interiors / A-B boundaries) so no pause >~1 s (word-index keys)
SPEC['inserts'] = {15: 0.214, 25: 0.307, 32: 0.065, 43: 0.456, 45: 0.419, 47: 0.362, 50: 0.158, 58: 0.399, 83: 0.568, 86: 0.419, 94: 0.307, 98: 0.14, 108: 0.399, 122: 0.344, 127: 0.084, 131: 0.101, 132: 0.27, 150: 0.288, 154: 0.493, 158: 0.307}

# Oct 8 PM: 'Every day. All winter. Heating the backyard.' is now a host shot -> move its pauses (and the one before
# 'Weatherstrip.') into B-roll interiors so the host never freezes on an inserted silence.
_ins = SPEC['inserts']
_ins[74] = _ins.pop(45)            # pause before 'on heating' (stk_henface B-roll)
_ins[138] = _ins.pop(47)           # pause before 'and one afternoon' (stk_henclose B-roll)
_ins[127] = _ins[127] + _ins.pop(131)
_v = _ins.pop(158); _ins[98] = _ins[98] + _v   # pause before 'So go close' would freeze the host -> into the rooster B-roll interior
_ins[74] = _ins[74] + _ins.pop(150) - 0.10; _ins[138] = _ins[138] + 0.10   # gap before 'Your dog stays' stayed >1 s (blank caption) -> pause moved into B-roll interiors
