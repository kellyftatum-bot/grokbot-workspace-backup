W = '/workspace/tiktok/work_oct8_14'
SPEC = dict(
    name='oct08_bird_lights',
    render=f'{W}/heygen/oct08_bird_lights_raw.mp4',
    words=f'{W}/heygen/oct08_bird_lights_words.json',
    face_y=520, tail=0.6,
    cap_y=1450,   # Oct 8 PM: captions centred at 75.5% (2-line block ~1335-1565): below her chin (max ~1310 in the punch-ins), above TikTok's bottom 18% (1574)
    hook=(["1 BILLION+ birds fly", "over the US in ONE night"], '🐦', (230, 119, 0, 255)),
    inserts={},
    segs=[
        dict(at=0, kind='A', zoom=1.55),
        dict(at='In one night', kind='A', zoom=1.62),
        dict(at='At least eighty', kind='B', src='stk_henchicks', ss=20.0, crop=(1.0, 0.5, 0.5), amb_ss=14.0),
        dict(at='And down here', kind='A', zoom=1.55),
        dict(at='Every light. All', kind='A', zoom=1.62),
        dict(at='My chickens go', kind='B', src='stk_flock', ss=1.0, crop=(1.0, 0.45, 0.5), amb_ss=19.0),
        # Oct 8 PM: host's left eye crosses on 'pulls them off course' -> B-roll over it, host returns on 'right toward'
        dict(at='Artificial light pulls', kind='B', src='stk_perched', ss=2.0, crop=(1.0, 0.50, 0.5), amb_ss=25.0),
        dict(at='right toward buildings', kind='A', zoom=1.62),
                dict(at='U.S. Fish and', kind='B', src='stk_rooster', ss=6.0, crop=(1.0, 0.44, 0.5), amb_ss=33.0),
        dict(at='billion birds hit', kind='B', src='dogphoto', kb=((0.52, 0.55, 0.98), (0.56, 0.56, 0.84))),
        dict(at='And most of', kind='A', zoom=1.62),
        dict(at="So this isn't", kind='B', src='ckphoto', kb=((0.36, 0.52, 0.80), (0.42, 0.50, 0.66)), amb_ss=37.0),
        dict(at="So here's your", kind='B', src='dogphoto', kb=((0.55, 0.52, 0.98), (0.54, 0.56, 0.84))),
        dict(at='Need a porch', kind='A', zoom=1.55, early=-0.34),   # host returns at 42.88, after her hand (42.60-42.84) drops
        dict(at="Here's the good", kind='B', src='stk_henclose', ss=1.0, crop=(1.0, 0.5, 0.5), amb_ss=41.0),
        dict(at='BirdCast posts alerts', kind='A', zoom=1.62),
        # Oct 8 PM: host raises AI hands at 53.20-53.48 and 54.60-54.88 -> real B-roll over 'for a lot of cities, so you know'
        dict(at='for a lot of', kind='B', src='stk_henchicks', ss=45.0, crop=(1.0, 0.5, 0.5), amb_ss=8.0),
        dict(at='which nights matter', kind='A', zoom=1.55),
        dict(at="It's free. It's", kind='B', src='ckphoto', kb=((0.70, 0.50, 0.70), (0.66, 0.52, 0.80)), mirror=True, amb_ss=45.0),
        dict(at='So, which light', kind='A', zoom=1.62),
    ],
    pops=[
        dict(at='eighty percent', lines=["80%+ of migrating", "species fly at NIGHT"], emoji='🌙', color=(20, 20, 20, 230), dur=2.8),
        dict(at='billion birds hit', lines=["1 BILLION+ birds", "hit glass every year"], color=(193, 18, 31, 255), dur=2.8),
        dict(at='Homes. Buildings', lines=["Not skyscrapers.", "HOMES."], emoji='🏠', color=(20, 20, 20, 230), dur=2.4),
        dict(at='Lights off, dusk', lines=["Lights OFF", "dusk to dawn"], emoji='💡', color=(230, 119, 0, 255), dur=2.8),
        dict(at='About ten percent', lines=["10% of nights =", "50% of migration"], color=(20, 20, 20, 230), dur=2.8),
    ],
)

# Face punch-ins zoom 1.55/1.62 (x1.035 = 1.60/1.68): hand-scan (skin mask vs crop window) finds no hand pixels in any host frame.
# Oct 8 finish: absorb end hold into safe pauses (no frozen end frame)
SPEC['inserts'] = {100: 0.3, 161: 0.292}
