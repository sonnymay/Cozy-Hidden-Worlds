// Scene 15 · Mushroom Village. Tap the Snail Shell Post Chime in the hollow
// root post office, and merry woodland couriers pop out across six playful scenes!
// Plan: docs/scene-15-mushroom-village/.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));

  const guest = (id, name, [x, y], height, layers, says, {shadow = id + '-shadow', mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, shadow, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'mushroom-village/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [bakery, postOffice, market, pond, rooftops] = [1, 2, 3, 4, 5];

  const jokes = {
    hop: (id, feet) => act(id,'hop',24,0,1.4,feet),
    squash: (id, feet) => act(id,'squash',.16,0,1.6,feet),
    tip: (id, feet) => go(id,0,2.4,feet,[0],[.2,0,0,-.08],[.5,0,0,.24],[.75,0,0,.24],[1]),
    hide: (id, feet) => act(id,'stretch',-.42,0,2.2,feet),
    spin: (id, feet) => act(id,'twirl',2,0,2.0,feet),
    slide: (id, feet) => go(id,0,2.6,feet,[0],[.35,40,0,.06],[.55,40,0,.06],[1]),
    up: (id, feet) => act(id,'stretch',.16,0,2.0,feet),
    wobble: (id, feet) => act(id,'shake',.09,0,1.8,feet),
    nod: (id, feet) => act(id,'nod',14,0,1.8,feet)
  };
  const jokeLengths = {hop: 1.4, squash: 1.6, tip: 2.4, hide: 2.2, spin: 2.0, slide: 2.6, up: 2.0, wobble: 1.8, nod: 1.8};

  const crowd = [
    ['hedgehog-baker', 'Hedgehog baker with wooden peel', 1, [310,470], 145, ["Fresh mushroom rolls are ready!", "Warm oven smells like hazelnut!"], 'sway', 'slide'],
    ['badger-acorns', 'Badger carrying acorn sack', 1, [210,390], 160, ["Ground acorn flour smells sweet!", "Three more sacks for the mill!"], 'sway', 'squash'],
    ['dormouse-pretzel-twister', 'Dormouse twisting pretzels', 1, [460,430], 105, ["Twisting tiny pretzel loops!", "Sweet cinnamon on every twist!"], 'sway', 'tip'],
    ['chipmunk-flour-sifter', 'Chipmunk sifting flour', 1, [180,560], 120, ["Sifting flour soft as snow!", "Achoo! Flour on my nose!"], 'sway', 'wobble'],
    ['woodmouse-honey-pot', 'Wood mouse with honey pot', 1, [580,520], 110, ["Sweet clover honey for buns!", "Golden honey drips so slow!"], 'sway', 'tip'],
    ['robin-pastry-pecker', 'Robin on rolling pin', 1, [390,610], 110, ["I watch for tasty crumbs!", "Chirp! Best bakery in the wood!"], 'sway', 'hop'],
    ['otter-dough-kneader', 'River otter kneading dough', 1, [480,670], 140, ["Punch and roll the warm dough!", "Good bread takes strong paws!"], 'sway', 'squash'],
    ['shrew-berry-tart-stacker', 'Shrew stacking tarts', 1, [620,420], 105, ["Five berry tarts high, steady!", "Blackberry glaze shines bright!"], 'sway', 'squash'],
    ['skunk-baker-apron', 'Skunk in gingham apron', 1, [260,680], 135, ["Smells like toasted hazelnuts!", "Fresh cookies cooling fast!"], 'sway', 'up'],
    ['frog-postman', 'Frog postman with mail satchel', 2, [340,890], 130, ["Special delivery for Pip!", "Mail pouch full of happy news!"], 'walk', 'hop'],
    ['snail-house-plant', 'Snail with a house plant', 2, [540,840], 100, ["My fern loves moving house!", "Slow and steady delivers best!"], 'walk', 'hop'],
    ['mole-stamp-canceler', 'Mole stamping letters', 2, [240,980], 125, ["Thump! One more letter sent!", "Red ink marks the morning mail!"], 'walk', 'hop'],
    ['chipmunk-letter-sorter', 'Chipmunk sorting letters', 2, [460,1040], 120, ["Parcel for the bakery lane!", "Letters organized by cap number!"], 'walk', 'hop'],
    ['woodchuck-parcel-tier', 'Woodchuck tying parcels', 2, [180,1120], 150, ["Double knots keep letters safe!", "Wrapped snug in brown parchment!"], 'walk', 'nod'],
    ['grey-squirrel-pouch', 'Grey squirrel filling envelopes', 2, [620,1080], 130, ["Sealed with blueberry wax!", "Best wishes from the treetops!"], 'walk', 'slide'],
    ['dormouse-mail-scale', 'Dormouse at brass scale', 2, [310,1220], 105, ["Exactly one acorn heavy!", "Balanced just right for mail!"], 'walk', 'hop'],
    ['fieldmouse-wax-melter', 'Field mouse melting wax', 2, [510,1280], 110, ["Warm red wax for royal mail!", "Stamp it before the wax cools!"], 'walk', 'hop'],
    ['pigeon-post-perch', 'Carrier pigeon on roost', 2, [680,940], 120, ["Coo! Ready for morning flight!", "Air mail flies above the caps!"], 'walk', 'hop'],
    ['mole-gardener', 'Mole gardener with trowel', 3, [890,860], 125, ["Rich moss soil feeds my bulbs!", "Every little sprout loves care!"], 'sway', 'hop'],
    ['rabbit-berries', 'Rabbit with berry basket', 3, [1120,840], 140, ["Wild dewberries fresh picked!", "Sweet and juicy morning treats!"], 'sway', 'hop'],
    ['fieldmouse-pumpkin-cart', 'Field mouse with pumpkin cart', 3, [1340,890], 110, ["Mini pumpkins rolling home!", "Ripe harvest from market lane!"], 'sway', 'hop'],
    ['raccoon-lantern-lighter', 'Raccoon trimming lanterns', 3, [840,1020], 145, ["Trimming the market wicks!", "A clean wick burns brightest!"], 'sway', 'hop'],
    ['hedgehog-spore-spice', 'Hedgehog grinding spices', 3, [1030,1060], 125, ["Spiced mushroom tea is brewing!", "A pinch of golden spore dust!"], 'sway', 'hop'],
    ['beaver-mushroom-carver', 'Beaver carving stools', 3, [1280,1040], 150, ["Birch stools smoothed with sand!", "Sturdy seats under the caps!"], 'sway', 'hop'],
    ['toad-market-inspector', 'Toad inspecting mushrooms', 3, [910,1260], 130, ["Prime chanterelle specimen!", "First-grade caps for the market!"], 'sway', 'hop'],
    ['ferret-ribbon-merchant', 'Ferret with ribbon spools', 3, [1120,1310], 145, ["Ribbons dyed in berry juice!", "Silk ribbons for woven wreaths!"], 'sway', 'hop'],
    ['harvestmouse-thimble-merchant', 'Harvest mouse selling cups', 3, [1320,1280], 105, ["Polished thimbles for tea!", "Tiny acorn cups hold dew!"], 'sway', 'up'],
    ['bullfrog-pad-sitter', 'Bullfrog on waterlily pad', 4, [1640,890], 140, ["Ribbit! The water is calm.", "Cool green pads make fine seats!"], 'hop', 'hop'],
    ['newt-reed-painter', 'Spotted newt painting reeds', 4, [1840,840], 115, ["Painting reeds in amber sun!", "Orange and green blend so well!"], 'hop', 'hop'],
    ['dragonfly-dew-sipper', 'Dragonfly sipping dew', 4, [2060,860], 110, ["Sweet morning dew on moss!", "Wings catch the emerald light!"], 'hop', 'nod'],
    ['turtle-sunbather', 'Box turtle on river rock', 4, [1680,1060], 120, ["Warm rock feels so relaxing!", "No hurry by the lily pond!"], 'hop', 'hop'],
    ['water-shrew-diver', 'Water shrew diving for pebbles', 4, [1880,1020], 110, ["Splash! Diving for river glass!", "Sparkly pebbles at the bottom!"], 'hop', 'wobble'],
    ['tree-frog-flute', 'Tree frog playing reed pipe', 4, [2120,1050], 115, ["A soft tune for lily flowers!", "Music ripples over the pond!"], 'hop', 'hop'],
    ['duckling-waterlily-ride', 'Duckling in lily blossom', 4, [1660,1260], 110, ["Floating like a little boat!", "Soft white petals keep me dry!"], 'hop', 'hop'],
    ['crayfish-pebble-collector', 'Crayfish stacking pebbles', 4, [1860,1280], 95, ["Stacking shiny green stones!", "Click-clack goes my stone tower!"], 'hop', 'hop'],
    ['kingfisher-reeds', 'Kingfisher on reed stem', 4, [2080,1240], 135, ["Watching ripple rings spread!", "Blue feathers glow by the water!"], 'hop', 'hop'],
    ['owl-lantern', 'Owl with a bronze lantern', 5, [890,240], 155, ["I watch over the starry caps!", "Golden lamps guide night flyers!"], 'doze', 'hop'],
    ['bat-tiny-lantern', 'Bat hanging with tiny lantern', 5, [1120,260], 115, ["Cozy view from up high!", "Stars are brighter upside down!"], 'doze', 'up'],
    ['flying-squirrel-glider', 'Flying squirrel on cap edge', 5, [1360,220], 125, ["Gliding cap to cap on breeze!", "Rooftop breezes carry me far!"], 'doze', 'up'],
    ['grey-squirrel-chimney-sweep', 'Grey squirrel sweeping flue', 5, [1620,210], 130, ["Sweeping sweet cedar smoke!", "Tidy chimneys draw warm air!"], 'doze', 'hop'],
    ['woodmouse-weather-vane', 'Wood mouse at pinecone vane', 5, [1820,250], 110, ["A gentle breeze from the west!", "Pinecone scales say sunny skies!"], 'doze', 'spin'],
    ['dormouse-hammock-sleeper', 'Dormouse in cap hammock', 5, [2040,230], 100, ["Swinging between two caps!", "Best nap spot in the village!"], 'doze', 'hop'],
    ['chipmunk-stargazer', 'Chipmunk with star spyglass', 5, [1540,410], 120, ["The North Star shines bright!", "Counting bright star clusters!"], 'doze', 'hop'],
    ['possum-cap-climber', 'Possum hanging by tail', 5, [1780,440], 130, ["Holding tight with my tail!", "Rooftop climbing is so easy!"], 'doze', 'up'],
    ['canary-dormer-singer', 'Yellow canary on dormer perch', 5, [2010,430], 110, ["Singing evening melodies!", "Sunset paints the mushroom caps!"], 'doze', 'up']
  ];

  const hidden = [
    ['golden-mushroom-key', 'Golden mushroom key', 1, 240, 520, 46, 'Which key unlocks the oven?', 'hedgehog-baker', 'Unlocks the warm bread oven!'],
    ['flour-dusted-whisk', 'Flour-dusted whisk', 1, 420, 560, 52, 'Who holds a floury whisk?', 'otter-dough-kneader', 'Whips the sweet cream!'],
    ['clover-honey-dipper', 'Clover honey dipper', 1, 640, 480, 48, 'Who seeks the honey dipper?', 'woodmouse-honey-pot', 'Drizzles clover sweetness!'],
    ['round-leaf-glasses', 'Round leaf glasses', 2, 380, 1020, 46, 'Who lost their leaf glasses?', 'chipmunk-letter-sorter', 'Now I can read every stamp!'],
    ['wax-seal-stamp', 'Wax seal stamp', 2, 210, 1060, 46, 'Where is the post seal stamp?', 'mole-stamp-canceler', 'Seals the royal letters!'],
    ['miniature-post-horn', 'Miniature post horn', 2, 610, 990, 48, 'Who sounds the post horn?', 'frog-postman', 'Plays a merry arrival call!'],
    ['striped-seed-packet', 'Striped seed packet', 3, 960, 920, 48, 'Who has the striped seeds?', 'mole-gardener', 'Magic seeds for glow-caps!'],
    ['terracotta-pot-sprout', 'Terracotta pot sprout', 3, 1210, 910, 52, 'Where is the tiny pot sprout?', 'rabbit-berries', 'Grows sweet moss mushrooms!'],
    ['woven-market-basket', 'Woven market basket', 3, 1080, 1140, 52, 'Who carries the reed basket?', 'ferret-ribbon-merchant', 'Holds sweet ripe berries!'],
    ['carved-driftwood-boat', 'Carved driftwood boat', 4, 1740, 960, 54, 'Where is the walnut boat?', 'duckling-waterlily-ride', 'Sails across the lily pads!'],
    ['polished-river-pebble', 'Polished river pebble', 4, 1940, 980, 46, 'Who holds the jade pebble?', 'water-shrew-diver', 'Skips across still water!'],
    ['mother-of-pearl-shell', 'Mother-of-pearl shell', 4, 1780, 1180, 48, 'Where is the shiny shell?', 'crayfish-pebble-collector', 'Catches the moonlight!'],
    ['crescent-moon-lantern', 'Crescent-moon lantern', 5, 1020, 190, 50, 'Who holds the moon lantern?', 'owl-lantern', 'Lights the village from above!'],
    ['brass-star-telescope', 'Brass star telescope', 5, 1680, 310, 48, 'Where is the starry spyglass?', 'chipmunk-stargazer', 'Spies the evening star!'],
    ['knitted-spore-cap', 'Knitted spore cap', 5, 1940, 330, 48, 'Who knitted a spore cap?', 'dormouse-hammock-sleeper', 'Warm cap for chilly nights!']
  ];
  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24,Math.round(size*.55));
    return {id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2),2*(y-size/2),2*size,2*size]};
  });

  const lookalikes = [
    {x: 340, y: 480, width: 44, height: 44, guest: 'hedgehog-baker', line: 'A flat paddle, not a whisk!'},
    {x: 510, y: 1120, width: 42, height: 42, guest: 'frog-postman', line: 'Just a curled paper ribbon!'},
    {x: 1240, y: 1120, width: 46, height: 46, guest: 'mole-gardener', line: 'A roof tile, not seeds!'},
    {x: 1860, y: 1180, width: 48, height: 48, guest: 'bullfrog-pad-sitter', line: 'A leaf, not a walnut boat!'},
    {x: 1460, y: 310, width: 46, height: 46, guest: 'owl-lantern', line: 'An acorn lamp, not the moon!'}
  ];

  const chimeOrder = ['scene-snail-parcel', 'scene-frog-boat', 'scene-beetle-scroll', 'scene-mouse-glider', 'scene-moth-horn', 'scene-hedgehog-buns'];
  function chimeMove(sceneLayer) {
    return {
      length: 5.0,
      show: [...on('chime-doors-open', 0.3, 4.2), ...on(sceneLayer, 0.6, 3.6), ...on('chime-sparkles', 1.0, 3.0)],
      hide: on('chime-doors-closed', 0.3, 4.2),
      steps: [
        act('chime-weights', 'hop', 20, 0, 4.8, [420, 960]),
        go(sceneLayer, 0.6, 1.0, [420, 920], [0, 0, 20, 0, .4], [1]),
        act(sceneLayer, 'nod', 12, 1.8, 2.0, [420, 920]),
        go(sceneLayer, 3.8, 0.6, [420, 920], [0], [1, 0, 20, 0, .4])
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
    id: 'mushroom-village',
    preview: true,
    scene: 15,
    title: 'Mushroom Village',
    size: {width: 2304, height: 1536},
    small: 'mushroom-village/small',
    arrival: {x: 420, y: 920, across: 1780, plays: {toy: 'post-chime', at: .8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Sprouting glow-caps…',
      start: 'Tap the Snail Post Chime.',
      instructions: 'An enchanted mushroom village under towering caps. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole village',
      ending: 'Glow-caps dance and shine!',
      allFound: 'All 15 found!',
      allThanks: 'Look at little Sprout!'
    },
    places: [
      {id: bakery, name: 'Cap Bakery Lane', x: 390, y: 380, width: 780, height: 760},
      {id: postOffice, name: 'Snail Post Office', x: 390, y: 1148, width: 780, height: 776},
      {id: market, name: 'Lantern Market', x: 1160, y: 1008, width: 760, height: 1056},
      {id: pond, name: 'Frog Pond', x: 1922, y: 1148, width: 764, height: 776},
      {id: rooftops, name: 'Mushroom Rooftops', x: 1542, y: 240, width: 1524, height: 480}
    ],
    tasks: [
      {find: 'sprout-mouse', talks: true, label: 'Find Sprout the harvest mouse', tag: ['Find','Sprout'], clue: 'Who holds a copper watering can?', tip: 'Look in the lantern market.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a strawberry hood?', tip: 'Look by the village square.'},
      {find: 'hedgehog-baker', all: true, label: 'Gather mushroom treasures', tag: ['Gather','treasures'], clue: 'Now find all the village things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Sprout will share that soon!',
    steps: [
      {find: 'striped-seed-packet', piece: 'sprout-mouse', move: 'step-seed', line: 'Pip plants magic glow-seeds.'},
      {find: 'terracotta-pot-sprout', piece: 'sprout-mouse', move: 'step-pot', line: 'A glowing mushroom sprouts!'},
      {find: 'golden-mushroom-key', piece: 'sprout-mouse', move: 'step-key', line: 'Pip unlocks the spore tower.'},
      {find: 'crescent-moon-lantern', piece: 'sprout-mouse', move: 'step-lantern', line: 'Sprout raises the moon lamp.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'raise-lamp', duration: 18,
      waitToy: 'post-chime',
      then: then(
        [0.5, 'sprout-mouse', 'cheer-dance'],
        [1.0, 'spore-tower', 'glow']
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
        {at: 2.5, chord: [60,67,72], guest: 'pip', line: 'Glow-seeds sparkle and shine!'},
        {at: 7.0, chord: [65,69,72,77]},
        {at: 10.0, chord: [60,64,67,72,76], guest: 'sprout-mouse', line: 'Glow-caps dance and shine!', always: true},
        {at: 13.0, chord: [67,71,74]},
        {at: 16.0, chord: [60,65,69,72,77]}
      ],
      hearts: [[2*980, 2*1120, 2.5], [2*1160, 2*1100, 7.5]],
      dusk: {
        at: 6.0, for: 2.0, color: '#e8ffea',
        lights: [
          {x: 1150, y: 750, r: 280, at: 6.0},
          {x: 390, y: 370, r: 220, at: 6.8},
          {x: 390, y: 1138, r: 220, at: 7.6},
          {x: 1542, y: 340, r: 240, at: 8.4},
          {x: 1922, y: 1108, r: 240, at: 9.2}
        ],
        lantern: {picture: 'crescent-moon-lantern', size: 40, glow: 48, from: [420, 920], at: 6.5, for: 3.5}
      },
      wear: {picture: 'spore-pin', size: 40, at: 10.0}
    },
    postcard: {
      image: 'scenes/mushroom-village/postcard.webp',
      alt: 'Pip and Sprout celebrate under glowing mushroom caps in Mushroom Village.',
      headline: 'Glow-caps dance and shine!',
      text: 'Tiny lights glow beneath giant caps.\nMushroom Village shines with warm evening magic.',
      download: 'Mushroom-Village.webp'
    },
    pieces: [
      piece('floor', market, [], {}, {sharp: 1}),
      piece('finds', market, [], {}, {finds}),
      piece('post-chime', postOffice, [], {
        'scene-snail-parcel': chimeMove('scene-snail-parcel'),
        'scene-frog-boat': chimeMove('scene-frog-boat'),
        'scene-beetle-scroll': chimeMove('scene-beetle-scroll'),
        'scene-mouse-glider': chimeMove('scene-mouse-glider'),
        'scene-moth-horn': chimeMove('scene-moth-horn'),
        'scene-hedgehog-buns': chimeMove('scene-hedgehog-buns'),
        tick: {length: 0.8, show: on('chime-tick', 0, 0.7), hide: on('chime-doors-closed', 0, 0.7), steps: [act('chime-tick', 'shake', .06, 0, .7, [420, 920])]}
      }, {
        toys: [{
          id: 'post-chime', x: 2*420, y: 2*920, width: 2*220, height: 2*240,
          move: 'scene-snail-parcel', turns: chimeOrder, busy: 'tick'
        }]
      }),
      piece('spore-tower', market, [], {
        glow: {
          length: 12.0,
          show: [...on('spore-glow', 0, 11.5), ...on('spore-sparkles', 0.5, 11.0)],
          hide: on('spore-normal', 0, 11.5),
          steps: [
            act('spore-glow', 'stretch', .2, 0, 11.5, [1150, 750]),
            act('spore-sparkles', 'twirl', 3, 0.5, 11.0, [1150, 700])
          ]
        }
      }, {
        lasting: {'spore-glow': 0}
      }),
      piece('sleepy-glow-worm', bakery, [
        guest('sleepy-glow-worm', 'Sleepy Glow-worm coiled in acorn cap', [680, 680], 50,
          ['sleepy-glow-worm'], [], {act: 'doze', shadow: 'sleepy-glow-worm-shadow', tap: 'curl'})
      ], {
        curl: {length: 1.8, steps: [act('sleepy-glow-worm', 'stretch', -.2, 0, 1.8, [680, 680])]}
      }),
      piece('velvet-caterpillar', pond, [
        guest('velvet-caterpillar', 'Velvet caterpillar asleep under bracket shelf', [1620, 940], 55,
          ['velvet-caterpillar'], [], {act: 'doze', shadow: 'velvet-caterpillar-shadow', tap: 'peek'})
      ], {
        peek: {length: 1.8, steps: [act('velvet-caterpillar', 'hop', 16, 0, 1.8, [1620, 940])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1000).sort(byFeet),
      piece('sprout-mouse', market, [
        guest('sprout-mouse', 'Sprout the little harvest mouse', [1160, 1160], 125,
          ['sprout-patch', 'sprout-mouse', 'sprout-dance', 'prop-can'],
          ['Glow-seeds need cool water!', 'Our village shines so bright!'],
          {shadow: 'sprout-shadow', act: 'sway', pace: .65, spring: .4, tap: 'sip', wears: [...at(1160, 1070), 0, .85]}
        )
      ], {
        sip: {length: 1.6, steps: [act('sprout-mouse', 'nod', 16, 0, 1.5, [1160, 1160])]},
        'step-seed': {length: 2.8, steps: [act('sprout-mouse', 'hop', 18, 0, 2.6, [1160, 1160])]},
        'step-pot': {length: 2.8, steps: [act('sprout-mouse', 'stretch', .18, 0, 2.6, [1160, 1160])]},
        'step-key': {length: 2.8, steps: [act('sprout-mouse', 'twirl', 1, 0, 2.6, [1160, 1160])]},
        'step-lantern': {length: 2.8, steps: [act('sprout-mouse', 'hop', 24, 0, 2.6, [1160, 1160])]},
        'cheer-dance': {
          length: 8.0,
          show: on('sprout-dance', 0, 7.8),
          hide: on('sprout-mouse', 0, 7.8),
          steps: [
            act('sprout-dance', 'hop', 22, 0, 7.5, [1160, 1160])
          ]
        }
      }),
      piece('pip', market, [
        guest('pip', 'Pip in strawberry hood', [980, 1190], 225,
          ['pip-suitcase', 'pip', 'pip-lamp', 'prop-lamp'],
          ['Magic mushroom village glows!', 'Such cozy glowing caps!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(980, 1025), 0, 1.05]}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [980, 1190], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'raise-lamp': {
          length: 6.0,
          show: [...on('pip-lamp', 0, 5.8), ...on('prop-lamp', 0.5, 4.5)],
          hide: on('pip', 0, 5.8),
          steps: [go('pip-lamp', 0, 6.0, [980, 1190], [0], [.2, 0, -15], [.8, 0, -15], [1])]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1000).sort(byFeet)
    ]
  };
})());
