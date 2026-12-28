W = '/workspace/tiktok/work_oct8_14'
SPEC = dict(
    name='oct12_flower_stems',
    render=f'{W}/heygen/oct12_flower_stems_raw.mp4',
    words=f'{W}/heygen/oct12_flower_stems_words.json',
    face_y=420, tail=0.6, cap_y=1450,   # punch-in pivot raised (backyard look) -> less of the hands in frame
    hook=(["Don't cut down your", "dead flowers this fall"], '🌼', (46, 125, 50, 255)),
    inserts={'Those dead, ugly': 0.28, 'Dead wood, hollow': 0.28, 'Small carpenter bees': 0.28, 'and the babies': 0.28, 'So if you': 0.28, 'My chickens would': 0.28, "So here's your": 0.28, 'And the old': 0.28},
    segs=[
        dict(at=0, kind='A', zoom=1.55),
        dict(at='Cut it all', kind='A', zoom=1.62),
        dict(at='Please don\'t.', kind='A', zoom=1.55),
        dict(at='Those dead, ugly', kind='B', src='ckphoto', kb=((0.46, 0.50, 0.72), (0.48, 0.48, 0.62)), amb_ss=4.0),
        dict(at='The Xerces Society', kind='B', src='stk_henchicks', ss=30.0, crop=(1.0, 0.5, 0.5), amb_ss=10.0),
        dict(at='bees nest in', kind='A', zoom=1.55),   # host shot (hand-free span) keeps real share < 60%
        dict(at='Dead wood, hollow', kind='A', zoom=1.62),
        dict(at='Small carpenter bees', kind='B', src='stk_perched', ss=7.0, crop=(1.0, 0.5, 0.5), mirror=True, amb_ss=17.0),
        dict(at='lay an egg', kind='A', zoom=1.55),
        dict(at='and the babies', kind='B', src='dogphoto', kb=((0.52, 0.55, 0.98), (0.56, 0.56, 0.84))),
        dict(at='So if you', kind='A', zoom=1.62),
        dict(at='My chickens would', kind='B', src='stk_flock', ss=7.0, crop=(1.0, 0.55, 0.5), mirror=True, amb_ss=23.0),
        dict(at='They are not', kind='B', src='stk_rooster', ss=15.0, crop=(1.0, 0.44, 0.5), amb_ss=34.0),
        dict(at="So here's your", kind='A', zoom=1.62),   # 1.68x hides the hand at 38.96
        dict(at='The seed heads', kind='B', src='stk_yardflock', ss=12.0, crop=(1.0, 0.55, 0.5), mirror=True, amb_ss=38.0),
        dict(at='In spring, cut', kind='A', zoom=1.55),
        dict(at='somewhere between eight', kind='B', src='stk_gridpeck', ss=2.6, crop=(1.0, 0.45, 0.5), mirror=True, amb_ss=30.0),   # covers host hand 47.9-48.1
        dict(at='Those cut tops', kind='B', src='ckphoto', kb=((0.75, 0.52, 0.66), (0.72, 0.50, 0.56)), amb_ss=43.0),
        dict(at='And the old', kind='A', zoom=1.62),
        dict(at='It breaks down', kind='B', src='stk_henclose', ss=3.5, crop=(1.0, 0.5, 0.5), amb_ss=48.0),
        dict(at='Messy garden. More', kind='A', zoom=1.55),
        dict(at='More bees.', kind='B', src='stk_farmyard', ss=12.9, crop=(1.0, 0.5, 0.5), amb_ss=50.0),   # covers host hand 59.7-59.84
        dict(at='which flowers are', kind='A', zoom=1.62, early=-0.08),
    ],
    # Oct 8 PM: readable phrase captions around 'bees move into' (was a 0.8 s mid-phrase flash)
    cap_groups=['Dead wood, hollow stems,', 'brush piles.', 'Small carpenter bees', 'and yellow-faced bees', 'move into old stems,', 'lay an egg on a ball of pollen,'],
    pops=[
        dict(at='bee nursery', lines=["Dead stems =", "a BEE NURSERY"], emoji='🐝', color=(20, 20, 20, 230), dur=2.6),
        dict(at='thirty percent', lines=["~30% of native bees", "nest in cavities"], color=(46, 125, 50, 255), dur=3.0),
        dict(at='bagging next', lines=["Cutting now =", "bagging next year's bees"], color=(193, 18, 31, 255), dur=2.8),
        dict(at='eight and twenty-four', lines=["Spring: cut back to", "8–24 inches"], color=(20, 20, 20, 230), dur=3.0),
        dict(at='Messy garden', lines=["Messy garden.", "MORE BEES."], emoji='🌼', color=(46, 125, 50, 255), dur=2.4),
    ],
)
