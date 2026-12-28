W = '/workspace/tiktok/work_oct8_14'
SPEC = dict(
    name='oct13_chicken_molt',
    render=f'{W}/heygen/oct13_chicken_molt_raw.mp4',
    words=f'{W}/heygen/oct13_chicken_molt_words.json',
    face_y=420, tail=0.6, cap_y=1450,
    hook=(["The 4 stages of", "a chicken molt"], '🐔', (141, 85, 36, 255)),
    inserts={'Head, neck': 0.4, 'So here\'s your': 0.9, 'Keep them on': 0.4, 'And stage four': 0.5},
    segs=[
        dict(at=0, kind='B', src='stk_henchicks', ss=52.0, crop=(1.0, 0.5, 0.5), amb_ss=4.0),
        dict(at='feathers. Everywhere.', kind='A', zoom=1.55),   # B-roll now runs through 'Stage two:' -> covers the heavy-lidded eye moment after the blink (~0:02.4-0:02.6)
        dict(at='Stage three', kind='A', zoom=1.62),
        dict(at='All totally normal.', kind='B', src='stk_feathers', ss=4.2, crop=(1.0, 0.5, 0.5), amb_ss=9.0),   # starts early: covers host hand at 10.84
        dict(at='When the days', kind='B', src='stk_henchicks', ss=37.0, crop=(1.0, 0.5, 0.5), mirror=True, amb_ss=12.0),
        dict(at='hens drop their', kind='A', zoom=1.62, early=-0.32),   # host returns after the hand at 15.52-15.76; 1.68x hides 17.28
        dict(at='It usually goes', kind='A', zoom=1.55),
        dict(at='Head, neck', kind='B', src='ckphoto', kb=((0.44, 0.60, 0.62), (0.47, 0.50, 0.52)), amb_ss=14.0),
        dict(at='It takes a', kind='A', zoom=1.62),
        dict(at='Older or fancy', kind='A', zoom=1.55, early=-0.24),
        dict(at='The University of', kind='B', src='stk_farmyard', ss=8.0, crop=(1.0, 0.5, 0.5), mirror=True, amb_ss=20.0),
        dict(at='These girls are', kind='B', src='stk_henface', ss=10.0, crop=(1.0, 0.5, 0.5), amb_ss=26.0),
        dict(at="So here's your", kind='A', zoom=1.62),
        dict(at='Keep them on', kind='B', src='stk_rooster', ss=20.0, crop=(1.0, 0.44, 0.5), amb_ss=34.0),
        dict(at='Keep stress low', kind='B', src='ckphoto', kb=((0.70, 0.52, 0.66), (0.68, 0.50, 0.56)), mirror=True, amb_ss=40.0),
        dict(at='And stage four', kind='A', zoom=1.62),
        dict(at='they often lay', kind='B', src='stk_yardflock', ss=16.0, crop=(1.0, 0.5, 0.5), amb_ss=44.0),   # covers host hand 56.64-56.84
        dict(at='with better shells', kind='A', zoom=1.55),
        dict(at='Are your hens', kind='A', zoom=1.62),
    ],
    # Oct 8 PM: 'nature's way of' was a 0.76 s flash -> phrase-length captions
    cap_groups=["The University of Georgia calls it", "nature's way of giving laying hens", 'a rest before spring.'],
    pops=[
        dict(at='feathers. Everywhere.', lines=["STAGE 2:", "feathers everywhere"], color=(20, 20, 20, 230), dur=3.6),
        dict(at='Stage three', lines=["STAGE 3:", "sad rotisserie chicken"], color=(20, 20, 20, 230), dur=3.6),
        dict(at='Kansas State', lines=["Molt: 1–2 months", "older/fancy: 3–5"], emoji='🗓️', color=(141, 85, 36, 255), dur=3.8),
        dict(at='stage four', lines=["STAGE 4:", "more eggs, better shells"], emoji='🥚', color=(46, 125, 50, 255), dur=3.4),
    ],
)

# Oct 8 finish: padding spread over safe gaps (B-roll interiors / A-B boundaries) so no pause >~1 s (word-index keys)
SPEC['inserts'] = {2: 0.272, 5: 0.13, 28: 0.234, 31: 0.145, 54: 0.145, 56: 0.063, 58: 0.093, 62: 0.175, 84: 0.145, 100: 0.16, 105: 0.16, 118: 0.16, 123: 0.108, 125: 0.167, 132: 0.153, 135: 0.197, 140: 0.1}
