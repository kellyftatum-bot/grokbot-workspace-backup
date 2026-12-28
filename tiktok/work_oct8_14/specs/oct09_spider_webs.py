W = '/workspace/tiktok/work_oct8_14'
SPEC = dict(
    name='oct09_spider_webs',
    render=f'{W}/heygen/oct09_spider_webs_raw.mp4',
    words=f'{W}/heygen/oct09_spider_webs_words.json',
    face_y=420, tail=0.6, cap_y=1450,   # punch-in pivot raised (backyard look: face high in frame) -> less of the hands in frame
    hook=(["A real OWL got stuck in", "fake Halloween web"], '🦉', (106, 27, 154, 255)),
    inserts={},
    segs=[
        # Oct 8 PM rebuild: real Pexels stock instead of the AI chicken clip, cleaned photos, face punch-ins 1.55/1.62 (x1.035),
        # B-roll placed over every AI-hand moment the punch-in can't hide (handscan.py), real share kept <= 60%.
        dict(at=0, kind='A', zoom=1.55),
        dict(at='A real patient', kind='A', zoom=1.62),
        dict(at='WildCare has', kind='B', src='stk_yardflock', ss=2.0, crop=(1.0, 0.45, 0.5), amb_ss=4.0),
        dict(at='from tiny hummingbirds', kind='B', src='stk_gridpeck', ss=0.2, crop=(1.0, 0.42, 0.5), amb_ss=9.0),
        dict(at="Here's the problem", kind='A', zoom=1.55),
        dict(at='The fake stuff', kind='B', src='ckphoto', kb=((0.30, 0.55, 0.75), (0.36, 0.52, 0.62)), amb_ss=13.0),   # hand 15.92-16.04
        dict(at='just hangs there', kind='A', zoom=1.55),
        dict(at='Bat Conservation', kind='A', zoom=1.62),
        dict(at='or die from', kind='B', src='stk_roosterhead', ss=1.0, crop=(1.0, 0.55, 0.5), amb_ss=20.0, early=0.10),   # hand 24.52-24.68
        dict(at='Audubon says', kind='A', zoom=1.55),
        dict(at="We're talking toe", kind='B', src='stk_henface', ss=2.0, crop=(1.0, 0.5, 0.5), amb_ss=34.0),
        dict(at="So here's your", kind='A', zoom=1.62),
        dict(at='Stretch them on', kind='A', zoom=1.55),
        dict(at='Still spooky from', kind='B', src='dogphoto', kb=((0.52, 0.55, 0.98), (0.56, 0.56, 0.84))),
        dict(at='If you really', kind='B', src='stk_farmyard', ss=1.0, crop=(1.0, 0.5, 0.5), amb_ss=40.0),
        dict(at='Find an animal', kind='A', zoom=1.62, early=-0.22),          # host after her hand at 50.96-51.00
        dict(at='Cut the web', kind='B', src='dogphoto', kb=((0.55, 0.52, 0.98), (0.54, 0.56, 0.84)), mirror=True, early=0.92),   # hand 52.44-52.64
        dict(at='put it in', kind='A', zoom=1.62),
        dict(at='and call a', kind='B', src='stk_feathers', ss=0.5, crop=(1.0, 0.5, 0.5), amb_ss=46.0),   # hand 56.92-57.40
        dict(at='So, are your', kind='A', zoom=1.62, early=-1.12),           # host after her hand at 60.00-60.08
    ],
    pops=[
        dict(at='from tiny hummingbirds', lines=["Hummingbirds.", "Sparrows. OWLS."], color=(20, 20, 20, 230), dur=2.6),
        dict(at="doesn't. So", lines=["Real web: breaks.", "Fake web: doesn’t."], color=(20, 20, 20, 230), dur=2.2),
        dict(at='toe amputations', lines=["TOE AMPUTATIONS"], emoji='😬', color=(193, 18, 31, 255), dur=2.0),
        dict(at='Keep the fake', lines=["Fake webs go", "INSIDE"], emoji='🕸️', color=(106, 27, 154, 255), dur=2.6),
        dict(at='Cut the web', lines=["Cut it free. Box it.", "Call a rehab."], color=(20, 20, 20, 230), dur=3.2),
    ],
)

# Oct 8 finish: absorb end hold into safe pauses (no frozen end frame)
SPEC['inserts'] = {44: 0.3, 82: 0.3, 86: 0.176}
