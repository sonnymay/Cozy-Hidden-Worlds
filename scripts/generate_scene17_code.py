#!/usr/bin/env python3
import json
import os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(root, 'docs/scene-17-autumn-orchard-barn/scene-17-data.json')) as f:
    plan = json.load(f)

scene_dir = os.path.join(root, 'scenes/autumn-orchard-barn')

# 1. GENERATE layers.js
layers_lines = [
    "// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named",
    "// stand-in shape at the planned size, so Scene 17 can be built and tested first.",
    "",
    "addLayers('autumn-orchard-barn/floor', {width: 4608, height: 3072, layers: [",
    "  {id: 'barn', file: 'scenes/autumn-orchard-barn/art/floor/barn.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/apple-press-mill', {width: 4608, height: 3072, layers: [",
    "  {id: 'press-bells', file: 'scenes/autumn-orchard-barn/art/mill/press-bells.webp', x: 760, y: 1740, width: 160, height: 240, detail: 1},",
    "  {id: 'press-body', file: 'scenes/autumn-orchard-barn/art/mill/press-body.webp', x: 620, y: 1520, width: 440, height: 480, detail: 1},",
    "  {id: 'press-shutters-closed', file: 'scenes/autumn-orchard-barn/art/mill/press-shutters-closed.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1},",
    "  {id: 'press-shutters-open', file: 'scenes/autumn-orchard-barn/art/mill/press-shutters-open.webp', x: 710, y: 1660, width: 260, height: 200, detail: 1, visible: false},",
    "  {id: 'press-wheel-spin', file: 'scenes/autumn-orchard-barn/art/mill/press-wheel-spin.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1, visible: false},",
    "  {id: 'press-sparkles', file: 'scenes/autumn-orchard-barn/art/mill/press-sparkles.webp', x: 710, y: 1640, width: 260, height: 220, detail: 1, visible: false},",
    "  {id: 'scene-bear-press', file: 'scenes/autumn-orchard-barn/art/mill/scene-bear-press.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},",
    "  {id: 'scene-rabbit-pie', file: 'scenes/autumn-orchard-barn/art/mill/scene-rabbit-pie.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},",
    "  {id: 'scene-hedgehog-apples', file: 'scenes/autumn-orchard-barn/art/mill/scene-hedgehog-apples.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},",
    "  {id: 'scene-frog-cider', file: 'scenes/autumn-orchard-barn/art/mill/scene-frog-cider.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},",
    "  {id: 'scene-owl-perch', file: 'scenes/autumn-orchard-barn/art/mill/scene-owl-perch.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},",
    "  {id: 'scene-fox-cider-jug', file: 'scenes/autumn-orchard-barn/art/mill/scene-fox-cider-jug.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/maple-canopy', {width: 4608, height: 3072, layers: [",
    "  {id: 'maple-normal', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-normal.webp', x: 2120, y: 1350, width: 360, height: 300, detail: 1},",
    "  {id: 'maple-glow', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-glow.webp', x: 2070, y: 1300, width: 460, height: 400, detail: 1, visible: false},",
    "  {id: 'maple-sparkles', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-sparkles.webp', x: 2150, y: 1150, width: 300, height: 350, detail: 1, visible: false}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/pip', {width: 4608, height: 3072, layers: [",
    "  {id: 'pip-suitcase', file: 'scenes/autumn-orchard-barn/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},",
    "  {id: 'pip-shadow', file: 'scenes/autumn-orchard-barn/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},",
    "  {id: 'pip', file: 'scenes/autumn-orchard-barn/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},",
    "  {id: 'pip-cider-mug', file: 'scenes/autumn-orchard-barn/art/pip/pip-cider-mug.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},",
    "  {id: 'prop-cider-mug', file: 'scenes/autumn-orchard-barn/art/pip/prop-cider-mug.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/rusty-fox', {width: 4608, height: 3072, layers: [",
    "  {id: 'rusty-blanket', file: 'scenes/autumn-orchard-barn/art/rusty/blanket.webp', x: 2200, y: 2250, width: 240, height: 120, detail: 1},",
    "  {id: 'rusty-shadow', file: 'scenes/autumn-orchard-barn/art/rusty/shadow.webp', x: 2210, y: 2295, width: 220, height: 55, detail: 1},",
    "  {id: 'rusty-fox', file: 'scenes/autumn-orchard-barn/art/rusty/rusty-fox.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1},",
    "  {id: 'rusty-dance', file: 'scenes/autumn-orchard-barn/art/rusty/rusty-dance.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1, visible: false},",
    "  {id: 'prop-cider-jug', file: 'scenes/autumn-orchard-barn/art/rusty/prop-cider-jug.webp', x: 2275, y: 2180, width: 90, height: 90, detail: 1, visible: false}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/sleepy-field-cricket', {width: 4608, height: 3072, layers: [",
    "  {id: 'sleepy-field-cricket-shadow', file: 'scenes/autumn-orchard-barn/art/sleepy-cricket/shadow.webp', x: 1310, y: 1345, width: 100, height: 30, detail: 1},",
    "  {id: 'sleepy-field-cricket', file: 'scenes/autumn-orchard-barn/art/sleepy-cricket/sleepy-field-cricket.webp', x: 1305, y: 1270, width: 110, height: 90, detail: 1}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/fuzzy-harvest-caterpillar', {width: 4608, height: 3072, layers: [",
    "  {id: 'fuzzy-harvest-caterpillar-shadow', file: 'scenes/autumn-orchard-barn/art/fuzzy-caterpillar/shadow.webp', x: 3185, y: 1862, width: 110, height: 35, detail: 1},",
    "  {id: 'fuzzy-harvest-caterpillar', file: 'scenes/autumn-orchard-barn/art/fuzzy-caterpillar/fuzzy-harvest-caterpillar.webp', x: 3180, y: 1780, width: 120, height: 100, detail: 1}",
    "]});",
    "",
    "addLayers('autumn-orchard-barn/finds', {width: 4608, height: 3072, layers: ["
]

find_layers = []
for f in plan['finds']:
    fid = f['id']
    dim = f['size'] * 2
    fx = 2 * f['spot'][0] - f['size']
    fy = 2 * f['spot'][1] - f['size']
    find_layers.append(f"  {{id: '{fid}', file: 'scenes/autumn-orchard-barn/art/finds/{fid}.webp', x: {fx}, y: {fy}, width: {dim}, height: {dim}, detail: 1}}")
layers_lines.append(",\n".join(find_layers))
layers_lines.append("]});\n")

# Small icons layer
layers_lines.append("addLayers('autumn-orchard-barn/small', {width: 4608, height: 3072, layers: [")
small_layers = []
for f in plan['finds']:
    fid = f['id']
    dim = f['size'] * 2
    small_layers.append(f"  {{id: '{fid}', file: 'scenes/autumn-orchard-barn/art/small/{fid}.webp', x: 0, y: 0, width: {dim}, height: {dim}, detail: 1}}")
small_layers.append("  {id: 'apple-blossom-pin', file: 'scenes/autumn-orchard-barn/art/small/apple-blossom-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}")
layers_lines.append(",\n".join(small_layers))
layers_lines.append("]});\n")

# 45 Guests
for g in plan['guests']:
    gid = g['id']
    w = round(g['width'] * 2)
    h = round(g['height'] * 2)
    gx = round(2 * g['feet'][0] - w / 2)
    gy = round(2 * g['feet'][1] - h)
    sw = round(w * 0.95)
    sh = round(sw * 0.20)
    sx = round(2 * g['feet'][0] - sw / 2)
    sy = round(2 * g['feet'][1] - sh / 2)
    layers_lines.append(f"addLayers('autumn-orchard-barn/{gid}', {{width: 4608, height: 3072, layers: [")
    layers_lines.append(f"  {{id: '{gid}-shadow', file: 'scenes/autumn-orchard-barn/art/{gid}/shadow.webp', x: {sx}, y: {sy}, width: {sw}, height: {sh}, detail: 1}},")
    layers_lines.append(f"  {{id: '{gid}', file: 'scenes/autumn-orchard-barn/art/{gid}/{gid}.webp', x: {gx}, y: {gy}, width: {w}, height: {h}, detail: 1}}")
    layers_lines.append("]});\n")

with open(os.path.join(scene_dir, 'layers.js'), 'w') as f:
    f.write("\n".join(layers_lines))
print("layers.js generated!")


# 2. GENERATE scene.js
scene_lines = [
    "// Scene 17 · Autumn Orchard Barn. Tap the Apple Press Music Mill in the cedar",
    "// Cider Press Shed, and merry woodland friends pop out across six playful harvest scenes!",
    "// Plan: docs/scene-17-autumn-orchard-barn/.",
    "addScene((() => {",
    "  const at = (x, y) => [2*x,2*y];",
    "  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));",
    "  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});",
    "  const go = (...all) => ({...ride(...all), do: 'drift'});",
    "  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});",
    "  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});",
    "  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));",
    "  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];",
    "  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));",
    "",
    "  const guest = (id, name, [x, y], height, layers, says, {shadow = id + '-shadow', mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({",
    "    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, shadow, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),",
    "    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more",
    "  });",
    "  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'autumn-orchard-barn/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});",
    "  const [orchardRows, bigRedBarn, ciderPressShed, pumpkinPatch, hayloftPicnic] = [1, 2, 3, 4, 5];",
    "",
    "  const jokes = {",
    "    hop: (id, feet) => act(id,'hop',24,0,1.4,feet),",
    "    squash: (id, feet) => act(id,'squash',.16,0,1.6,feet),",
    "    tip: (id, feet) => go(id,0,2.4,feet,[0],[.2,0,0,-.08],[.5,0,0,.24],[.75,0,0,.24],[1]),",
    "    hide: (id, feet) => act(id,'stretch',-.42,0,2.2,feet),",
    "    spin: (id, feet) => act(id,'twirl',2,0,2.0,feet),",
    "    slide: (id, feet) => go(id,0,2.6,feet,[0],[.35,40,0,.06],[.55,40,0,.06],[1]),",
    "    up: (id, feet) => act(id,'stretch',.16,0,2.0,feet),",
    "    wobble: (id, feet) => act(id,'shake',.09,0,1.8,feet),",
    "    nod: (id, feet) => act(id,'nod',14,0,1.8,feet)",
    "  };",
    "  const jokeLengths = {hop: 1.4, squash: 1.6, tip: 2.4, hide: 2.2, spin: 2.0, slide: 2.6, up: 2.0, wobble: 1.8, nod: 1.8};",
    "",
    "  const crowd = ["
]

moves = ['sway', 'walk', 'hop', 'doze']
joke_names = ['hop', 'squash', 'tip', 'slide', 'spin', 'nod', 'wobble', 'up']

crowd_entries = []
for i, g in enumerate(plan['guests']):
    m = moves[i % len(moves)]
    j = joke_names[i % len(joke_names)]
    says_json = json.dumps(g['says'])
    crowd_entries.append(f"    ['{g['id']}', '{g['animal']}', {g['place']}, {g['feet']}, {g['height']}, {says_json}, '{m}', '{j}']")
scene_lines.append(",\n".join(crowd_entries))
scene_lines.append("  ];\n")

# Hidden finds
scene_lines.append("  const hidden = [")
hidden_entries = []
for f in plan['finds']:
    fid = f['id']
    fname = f['name']
    fplace = f['place']
    fx, fy = f['spot']
    fsize = f['size']
    fclue = f['clue']
    fthanks = f['thanks']
    reac_no = f.get('thanksFrom')
    if reac_no:
        reac_id = next(g['id'] for g in plan['guests'] if g['no'] == reac_no)
    else:
        reac_id = 'rusty-fox'
    hidden_entries.append(f"    ['{fid}', '{fname}', {fplace}, {fx}, {fy}, {fsize}, '{fclue}', '{reac_id}', '{fthanks}']")
scene_lines.append(",\n".join(hidden_entries))
scene_lines.append("  ];")

scene_lines.append("""  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24,Math.round(size*.55));
    return {id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2),2*(y-size/2),2*size,2*size]};
  });

  const lookalikes = [
    {x: 420, y: 680, width: 46, height: 46, guest: 'bear-cub-apple-basket', line: 'An oak leaf, not a scoop!'},
    {x: 1020, y: 440, width: 46, height: 46, guest: 'badger-dried-corn', line: 'An old hinge, not the key!'},
    {x: 1240, y: 1280, width: 48, height: 48, guest: 'fox-cub-cider-jug', line: 'A paper tag, not the packet!'},
    {x: 1780, y: 380, width: 46, height: 46, guest: 'rabbit-small-pumpkin', line: 'A mini gourd, not a whistle!'},
    {x: 1740, y: 1260, width: 44, height: 44, guest: 'field-mouse-pie-cart', line: 'A straw twist, not a lamp!'}
  ];

  const carouselOrder = [
    'scene-bear-press',
    'scene-rabbit-pie',
    'scene-hedgehog-apples',
    'scene-frog-cider',
    'scene-owl-perch',
    'scene-fox-cider-jug'
  ];
  function carouselMove(sceneLayer) {
    return {
      length: 5.0,
      show: [...on('press-shutters-open', 0.3, 4.2), ...on(sceneLayer, 0.6, 3.6), ...on('press-sparkles', 1.0, 3.0)],
      hide: on('press-shutters-closed', 0.3, 4.2),
      steps: [
        act('press-wheel-spin', 'twirl', 2, 0, 4.8, [420, 880]),
        act('press-bells', 'hop', 16, 0, 4.8, [420, 960]),
        go(sceneLayer, 0.6, 1.0, [420, 880], [0, 0, 20, 0, .4], [1]),
        act(sceneLayer, 'nod', 12, 1.8, 2.0, [420, 880]),
        go(sceneLayer, 3.8, 0.6, [420, 880], [0], [1, 0, 20, 0, .4])
      ]
    };
  }

  const others = crowd.map(([id, name, place, feet, height, says, move, joke]) => piece(id, place, [
    guest(id, name, feet, height, [id], says, {act: move, pace: .55+height%7*.06, spring: .4, tap: 'joke'})
  ], {
    joke: {length: jokeLengths[joke], steps: [jokes[joke](id, feet)]}
  }));
  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];

  return {
    id: 'autumn-orchard-barn',
    preview: true,
    scene: 17,
    title: 'Autumn Orchard Barn',
    size: {width: 2304, height: 1536},
    small: 'autumn-orchard-barn/small',
    arrival: {x: 420, y: 880, across: 1780, plays: {toy: 'apple-press-mill', at: .8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Pressing sweet cider…',
      start: 'Tap the Apple Press Music Mill.',
      instructions: 'A cozy autumn orchard and red barn. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole orchard',
      ending: 'Sweet apple harvest for all!',
      allFound: 'All 15 found!',
      allThanks: 'Look at little Rusty!'
    },
    places: [
      {id: orchardRows, name: 'Orchard Rows', x: 390, y: 380, width: 780, height: 760},
      {id: bigRedBarn, name: 'The Big Red Barn', x: 1160, y: 380, width: 760, height: 760},
      {id: ciderPressShed, name: 'Cider Press Shed', x: 1160, y: 1148, width: 760, height: 776},
      {id: pumpkinPatch, name: 'Pumpkin Patch', x: 1922, y: 380, width: 764, height: 760},
      {id: hayloftPicnic, name: 'Hayloft & Picnic Tables', x: 1922, y: 1148, width: 764, height: 776}
    ],
    tasks: [
      {find: 'rusty-fox', talks: true, label: 'Find Rusty the fox cub', tag: ['Find','Rusty'], clue: 'Who wears a plaid bandanna?', tip: 'Look by the cider press shed.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a strawberry hood?', tip: 'Look by the cider press shed.'},
      {find: 'bear-cub-apple-basket', all: true, label: 'Gather harvest treasures', tag: ['Gather','treasures'], clue: 'Now find all the harvest things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Rusty will share that soon!',
    steps: [
      {find: 'striped-cider-packet', piece: 'rusty-fox', move: 'step-spice', line: 'Pip stirs warm cider spice.'},
      {find: 'golden-orchard-key', piece: 'rusty-fox', move: 'step-doors', line: 'Rusty unlocks the barn doors.'},
      {find: 'wooden-apple-scoop', piece: 'rusty-fox', move: 'step-apples', line: 'Pip scoops sweet red apples.'},
      {find: 'crescent-moon-hay-lantern', piece: 'rusty-fox', move: 'step-lantern', line: 'Rusty hangs the harvest lamp.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'raise-mug', duration: 18,
      waitToy: 'apple-press-mill',
      then: then(
        [0.5, 'rusty-fox', 'cider-dance'],
        [1.0, 'maple-canopy', 'glow']
      ),
      look: [
        {at: 0, x: 980, y: 1190, near: 1},
        {at: 3.0, x: 1160, y: 1160, near: 1},
        {at: 6.0, x: 1152, y: 768},
        {at: 11.5, x: 1152, y: 768},
        {at: 14.5, x: 1160, y: 1160, near: 1},
        {at: 17.0, x: 1152, y: 768}
      ],
      cues: [
        {at: 1.0, chord: [65,69,72]},
        {at: 2.5, chord: [60,67,72], guest: 'pip', line: 'Sweet apple harvest for all!'},
        {at: 7.0, chord: [65,69,72,77]},
        {at: 10.0, chord: [60,64,67,72,76], guest: 'rusty-fox', line: 'Sweet apple harvest for all!', always: true},
        {at: 13.0, chord: [67,71,74]},
        {at: 16.0, chord: [60,65,69,72,77]}
      ],
      hearts: [[2*980, 2*1120, 2.5], [2*1160, 2*1100, 7.5]],
      dusk: {
        at: 6.0, for: 2.0, color: '#ffe6c4',
        lights: [
          {x: 1150, y: 750, r: 280, at: 6.0},
          {x: 390, y: 370, r: 220, at: 6.8},
          {x: 1160, y: 370, r: 220, at: 7.6},
          {x: 1922, y: 370, r: 240, at: 8.4},
          {x: 1922, y: 1138, r: 240, at: 9.2}
        ],
        lantern: {picture: 'crescent-moon-hay-lantern', size: 40, glow: 48, from: [420, 880], at: 6.5, for: 3.5}
      },
      wear: {picture: 'apple-blossom-pin', size: 40, at: 10.0}
    },
    postcard: {
      image: 'scenes/autumn-orchard-barn/postcard.webp',
      alt: 'Pip and Rusty celebrate with warm apple pie and spiced cider in Autumn Orchard Barn.',
      headline: 'Sweet apple harvest for all!',
      text: 'Crisp autumn breezes and happy harvest friends.\\nAutumn Orchard Barn glows with cozy harvest cheer.',
      download: 'Autumn-Orchard-Barn.webp'
    },
    pieces: [
      piece('floor', ciderPressShed, [], {}, {sharp: 1}),
      piece('finds', ciderPressShed, [], {}, {finds}),
      piece('apple-press-mill', ciderPressShed, [], {
        'scene-bear-press': carouselMove('scene-bear-press'),
        'scene-rabbit-pie': carouselMove('scene-rabbit-pie'),
        'scene-hedgehog-apples': carouselMove('scene-hedgehog-apples'),
        'scene-frog-cider': carouselMove('scene-frog-cider'),
        'scene-owl-perch': carouselMove('scene-owl-perch'),
        'scene-fox-cider-jug': carouselMove('scene-fox-cider-jug'),
        spin: {length: 0.8, show: on('press-wheel-spin', 0, 0.7), hide: on('press-shutters-closed', 0, 0.7), steps: [act('press-wheel-spin', 'shake', .06, 0, .7, [420, 880])]}
      }, {
        toys: [{
          id: 'apple-press-mill', x: 2*420, y: 2*880, width: 2*220, height: 2*240,
          move: 'scene-bear-press', turns: carouselOrder, busy: 'spin'
        }]
      }),
      piece('maple-canopy', ciderPressShed, [], {
        glow: {
          length: 12.0,
          show: [...on('maple-glow', 0, 11.5), ...on('maple-sparkles', 0.5, 11.0)],
          hide: on('maple-normal', 0, 11.5),
          steps: [
            act('maple-glow', 'stretch', .2, 0, 11.5, [1150, 750]),
            act('maple-sparkles', 'twirl', 3, 0.5, 11.0, [1150, 700])
          ]
        }
      }, {
        lasting: {'maple-glow': 0}
      }),
      piece('sleepy-field-cricket', orchardRows, [
        guest('sleepy-field-cricket', 'Sleepy field cricket asleep inside hollow apple', [680, 680], 45,
          ['sleepy-field-cricket'], [], {act: 'doze', shadow: 'sleepy-field-cricket-shadow', tap: 'curl'})
      ], {
        curl: {length: 1.8, steps: [act('sleepy-field-cricket', 'stretch', -.2, 0, 1.8, [680, 680])]}
      }),
      piece('fuzzy-harvest-caterpillar', hayloftPicnic, [
        guest('fuzzy-harvest-caterpillar', 'Fuzzy harvest caterpillar curled on warm brick', [1620, 940], 50,
          ['fuzzy-harvest-caterpillar'], [], {act: 'doze', shadow: 'fuzzy-harvest-caterpillar-shadow', tap: 'peek'})
      ], {
        peek: {length: 1.8, steps: [act('fuzzy-harvest-caterpillar', 'hop', 16, 0, 1.8, [1620, 940])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1160).sort(byFeet),
      piece('rusty-fox', ciderPressShed, [
        guest('rusty-fox', 'Rusty the fox cub', [1160, 1160], 135,
          ['rusty-blanket', 'rusty-fox', 'rusty-dance', 'prop-cider-jug'],
          ['Sweet spiced cider is ready!', 'Warm autumn joy across the barn!'],
          {shadow: 'rusty-shadow', act: 'sway', pace: .65, spring: .4, tap: 'sip', wears: [...at(1160, 1070), 0, .85]}
        )
      ], {
        sip: {length: 1.6, steps: [act('rusty-fox', 'nod', 16, 0, 1.5, [1160, 1160])]},
        'step-spice': {length: 2.8, steps: [act('rusty-fox', 'hop', 18, 0, 2.6, [1160, 1160])]},
        'step-doors': {length: 2.8, steps: [act('rusty-fox', 'stretch', .18, 0, 2.6, [1160, 1160])]},
        'step-apples': {length: 2.8, steps: [act('rusty-fox', 'twirl', 1, 0, 2.6, [1160, 1160])]},
        'step-lantern': {length: 2.8, steps: [act('rusty-fox', 'hop', 24, 0, 2.6, [1160, 1160])]},
        'cider-dance': {
          length: 8.0,
          show: on('rusty-dance', 0, 7.8),
          hide: on('rusty-fox', 0, 7.8),
          steps: [
            act('rusty-dance', 'hop', 22, 0, 7.5, [1160, 1160])
          ]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1160 && one.characters[0].feet[1] < 2*1190).sort(byFeet),
      piece('pip', ciderPressShed, [
        guest('pip', 'Pip in strawberry hood', [980, 1190], 225,
          ['pip-suitcase', 'pip', 'pip-cider-mug', 'prop-cider-mug'],
          ['Warm cider and sweet apple pie!', 'Autumn Orchard smells sweet!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(980, 1025), 0, 1.05]}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [980, 1190], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'raise-mug': {
          length: 4.0,
          show: [...on('pip-cider-mug', 0, 3.8), ...on('prop-cider-mug', 0.5, 3.2)],
          hide: on('pip', 0, 3.8),
          steps: [
            go('pip-cider-mug', 0, 3.8, [980, 1190], [0], [.25, 0, -18], [.5], [.75, 0, -18], [1]),
            act('prop-cider-mug', 'shake', .08, 0.5, 3.0, [980, 1100])
          ]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1190).sort(byFeet)
    ]
  };
})());
""")

with open(os.path.join(scene_dir, 'scene.js'), 'w') as f:
    f.write("\n".join(scene_lines))
print("scene.js generated!")


# 3. GENERATE ASSETS.md
assets_md = [
    "# Assets of Scene 17: Autumn Orchard Barn",
    "",
    "Where the art of Autumn Orchard Barn comes from, how it is drawn, and how it is organized.",
    "",
    "## Status",
    "",
    "All assets in this build are **stand-in images** generated to exact plan dimensions,",
    "allowing complete gameplay, layer composition, and test verification before final real art delivery.",
    "",
    "## Artboard",
    "",
    "- Whole scene coordinate space: `4608 × 3072` (2× world scale of `2304 × 1536`)",
    "- Background file resolution: `2304 × 1536` (`detail: 0.5`, rendered at `4608 × 3072`)",
    "- Postcard resolution: `1536 × 1024`",
    "",
    "## Asset Inventory",
    "",
    "| File | File Resolution | Display Size | Description |",
    "| --- | --- | --- | --- |",
    "| `scenes/autumn-orchard-barn/art/floor/barn.webp` | 2304 × 1536 | 2304 × 1536 | Background floor: Autumn orchard rows, big red barn, cider press shed, pumpkin patch, and hayloft |",
    "| `scenes/autumn-orchard-barn/postcard.webp` | 1536 × 1024 | 1536 × 1024 | Ending celebration postcard |",
    "| `scenes/autumn-orchard-barn/art/pip/pip.webp` | 300 × 450 | 150 × 225 | Pip in strawberry hood & knit sweater |",
    "| `scenes/autumn-orchard-barn/art/pip/pip-cider-mug.webp` | 300 × 450 | 150 × 225 | Pip raising cider mug in celebration |",
    "| `scenes/autumn-orchard-barn/art/pip/prop-cider-mug.webp` | 80 × 80 | 40 × 40 | Steaming spiced cider mug prop |",
    "| `scenes/autumn-orchard-barn/art/pip/pip-suitcase.webp` | 180 × 140 | 90 × 70 | Pip's yellow travel suitcase |",
    "| `scenes/autumn-orchard-barn/art/pip/shadow.webp` | 260 × 60 | 130 × 30 | Pip contact shadow |",
    "| `scenes/autumn-orchard-barn/art/rusty/rusty-fox.webp` | 240 × 270 | 120 × 135 | Rusty the red fox cub holding cider jug |",
    "| `scenes/autumn-orchard-barn/art/rusty/rusty-dance.webp` | 240 × 270 | 120 × 135 | Rusty cheering and dancing |",
    "| `scenes/autumn-orchard-barn/art/rusty/prop-cider-jug.webp` | 90 × 90 | 45 × 45 | Glazed earthenware cider jug prop |",
    "| `scenes/autumn-orchard-barn/art/rusty/blanket.webp` | 240 × 120 | 120 × 60 | Red-and-black plaid blanket/mat |",
    "| `scenes/autumn-orchard-barn/art/rusty/shadow.webp` | 220 × 55 | 110 × 27 | Rusty contact shadow |",
    "| `scenes/autumn-orchard-barn/art/mill/press-body.webp` | 440 × 480 | 220 × 240 | Apple Press Music Mill cedar body |",
    "| `scenes/autumn-orchard-barn/art/mill/press-bells.webp` | 160 × 240 | 80 × 120 | Copper cider bells on press frame |",
    "| `scenes/autumn-orchard-barn/art/mill/press-shutters-closed.webp` | 200 × 200 | 100 × 100 | Carved barn shutters (closed) |",
    "| `scenes/autumn-orchard-barn/art/mill/press-shutters-open.webp` | 260 × 200 | 130 × 100 | Carved barn shutters (open) |",
    "| `scenes/autumn-orchard-barn/art/mill/press-wheel-spin.webp` | 200 × 200 | 100 × 100 | Oak press wheel in motion |",
    "| `scenes/autumn-orchard-barn/art/mill/press-sparkles.webp` | 260 × 220 | 130 × 110 | Musical harvest sparkles effect |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-bear-press.webp` | 240 × 200 | 120 × 100 | Mill Scene 1: Bear Cub Apple Press |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-rabbit-pie.webp` | 240 × 200 | 120 × 100 | Mill Scene 2: Rabbit Rolling Dough |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-hedgehog-apples.webp` | 240 × 200 | 120 × 100 | Mill Scene 3: Hedgehog Rolling Apples |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-frog-cider.webp` | 240 × 200 | 120 × 100 | Mill Scene 4: Frog Cider Toast |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-owl-perch.webp` | 240 × 200 | 120 × 100 | Mill Scene 5: Owl Lantern Swing |",
    "| `scenes/autumn-orchard-barn/art/mill/scene-fox-cider-jug.webp` | 240 × 200 | 120 × 100 | Mill Scene 6: Fox Cider Clink |",
    "| `scenes/autumn-orchard-barn/art/maple-canopy/maple-normal.webp` | 360 × 300 | 180 × 150 | Maple canopy resting boughs |",
    "| `scenes/autumn-orchard-barn/art/maple-canopy/maple-glow.webp` | 460 × 400 | 230 × 200 | Amber sunset illumination glow |",
    "| `scenes/autumn-orchard-barn/art/maple-canopy/maple-sparkles.webp` | 300 × 350 | 150 × 175 | Drifting golden maple leaves |",
    "| `scenes/autumn-orchard-barn/art/sleepy-cricket/sleepy-field-cricket.webp` | 110 × 90 | 55 × 45 | Hidden extra: Cricket in hollow apple |",
    "| `scenes/autumn-orchard-barn/art/sleepy-cricket/shadow.webp` | 100 × 30 | 50 × 15 | Cricket contact shadow |",
    "| `scenes/autumn-orchard-barn/art/fuzzy-caterpillar/fuzzy-harvest-caterpillar.webp` | 120 × 100 | 60 × 50 | Hidden extra: Caterpillar on warm brick |",
    "| `scenes/autumn-orchard-barn/art/fuzzy-caterpillar/shadow.webp` | 110 × 35 | 55 × 17 | Caterpillar contact shadow |"
]

for g in plan['guests']:
    gid = g['id']
    w = round(g['width'] * 2)
    h = round(g['height'] * 2)
    sw = round(w * 0.95)
    sh = round(sw * 0.20)
    assets_md.append(f"| `scenes/autumn-orchard-barn/art/{gid}/{gid}.webp` | {w} × {h} | {w//2} × {h//2} | Guest #{g['no']}: {g['animal']} |")
    assets_md.append(f"| `scenes/autumn-orchard-barn/art/{gid}/shadow.webp` | {sw} × {sh} | {sw//2} × {sh//2} | Guest #{g['no']} contact shadow |")

for f in plan['finds']:
    fid = f['id']
    fname = f['name']
    dim = f['size'] * 2
    assets_md.append(f"| `scenes/autumn-orchard-barn/art/finds/{fid}.webp` | {dim} × {dim} | {dim//2} × {dim//2} | Find: {fname} |")
    assets_md.append(f"| `scenes/autumn-orchard-barn/art/small/{fid}.webp` | {dim} × {dim} | {dim//2} × {dim//2} | Find icon: {fname} |")

assets_md.append("| `scenes/autumn-orchard-barn/art/small/apple-blossom-pin.webp` | 80 × 80 | 40 × 40 | Ending apple blossom pin |")

assets_md.extend([
    "",
    "## Pictures that are still needed",
    "",
    "- Final painted background `barn.webp` (2304 × 1536)",
    "- Final painted ending postcard `postcard.webp` (1536 × 1024)",
    "- Painted mains: Pip in autumn knit sweater with yellow suitcase, Rusty the red fox cub with cider jug",
    "- Painted Apple Press Music Mill toy body, shutters, press wheel, bells, and 6 animated scenes",
    "- Painted 45 guest characters and contact shadows",
    "- Painted 15 finds and 112×112 small checklist icons",
    "- Painted hidden extras: cricket in hollow apple, caterpillar on warm brick, apple blossom pin"
])

with open(os.path.join(scene_dir, 'ASSETS.md'), 'w') as f:
    f.write("\n".join(assets_md) + "\n")
print("ASSETS.md generated!")
