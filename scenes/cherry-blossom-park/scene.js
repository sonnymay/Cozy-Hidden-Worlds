// Cherry Blossom Park (Scene 13)

addScene((() => {
  const at = (x, y) => [2*x, 2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));

  const guest = (id, name, [x, y], height, layers, says, {mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'cherry-blossom-park/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [picnicLawns, pondBridge, teaStand, kiteHill, blossomArchPath] = [1, 2, 3, 4, 5];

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
  [
    "red-panda-picnicker",
    "Red panda with picnic basket",
    1,
    [
      310,
      470
    ],
    145,
    [
      "Unpacking sweet rice balls.",
      "Neat lotus leaf plates!"
    ],
    "sway",
    "hop"
  ],
  [
    "chipmunk-sandwich-nibbler",
    "Chipmunk with strawberry sandwich",
    1,
    [
      210,
      390
    ],
    120,
    [
      "Nibbling strawberry sandwich.",
      "Sweet berry crusts are best!"
    ],
    "hop",
    "squash"
  ],
  [
    "dormouse-thermos",
    "Dormouse with warm thermos",
    1,
    [
      460,
      430
    ],
    105,
    [
      "Steaming fragrant barley tea.",
      "Warm tea warms my paws!"
    ],
    "doze",
    "tip"
  ],
  [
    "badger-mat-spreader",
    "Badger with picnic blanket",
    1,
    [
      180,
      560
    ],
    170,
    [
      "Smoothing gingham blanket.",
      "Ready for the spring picnic!"
    ],
    "walk",
    "hide"
  ],
  [
    "hedgehog-fruit-skewers",
    "Hedgehog with fruit skewers",
    1,
    [
      580,
      520
    ],
    125,
    [
      "Balancing red cherry skewer.",
      "Sweet melon on my quills!"
    ],
    "sway",
    "spin"
  ],
  [
    "woodmouse-napkin-folder",
    "Wood mouse with cloth napkins",
    1,
    [
      390,
      610
    ],
    110,
    [
      "Folding paper origami crane.",
      "Pink paper blossom folds!"
    ],
    "hop",
    "slide"
  ],
  [
    "robin-crumb-picker",
    "Robin on picnic hamper",
    1,
    [
      660,
      340
    ],
    115,
    [
      "Hopping on woven hamper lid.",
      "Looking for butter crumbs!"
    ],
    "doze",
    "up"
  ],
  [
    "harvestmouse-lemonade",
    "Harvest mouse on a cup",
    1,
    [
      240,
      240
    ],
    110,
    [
      "Blowing tiny lemon bubbles.",
      "Lemonade through a straw!"
    ],
    "walk",
    "wobble"
  ],
  [
    "fieldmouse-camera",
    "Field mouse with a camera",
    1,
    [
      520,
      260
    ],
    115,
    [
      "Clicking wooden camera shutter.",
      "A fresh paper photo rolls out!"
    ],
    "sway",
    "nod"
  ],
  [
    "otter-bridge-painter",
    "Otter bridge caretaker",
    2,
    [
      320,
      860
    ],
    145,
    [
      "Painting bright red lacquer.",
      "Smooth bridge rails gleam!"
    ],
    "hop",
    "hop"
  ],
  [
    "carp-watcher-toad",
    "Toad watching koi fish",
    2,
    [
      190,
      980
    ],
    130,
    [
      "Peering into rippling water.",
      "Golden koi fish swimming!"
    ],
    "doze",
    "squash"
  ],
  [
    "turtle-sunbather-bridge",
    "Pond turtle on a timber post",
    2,
    [
      460,
      930
    ],
    120,
    [
      "Sunbathing on timber post.",
      "Warm sun on my shell!"
    ],
    "walk",
    "tip"
  ],
  [
    "kingfisher-post-perch",
    "Kingfisher on a bridge lantern",
    2,
    [
      580,
      820
    ],
    120,
    [
      "Perched on bridge lantern.",
      "Preening bright turquoise wings!"
    ],
    "sway",
    "hide"
  ],
  [
    "water-shrew-stick-sailor",
    "Water shrew with stick boats",
    2,
    [
      250,
      1140
    ],
    115,
    [
      "Launching little twig boats.",
      "Sailing under the bridge arch!"
    ],
    "hop",
    "spin"
  ],
  [
    "duckling-bread-beggar",
    "Duckling with a blossom leaf",
    2,
    [
      380,
      1260
    ],
    110,
    [
      "Waddling with blossom leaf.",
      "Quacking for sesame treats!"
    ],
    "doze",
    "slide"
  ],
  [
    "treefrog-rail-snoozer",
    "Tree frog on bridge railing",
    2,
    [
      120,
      1310
    ],
    100,
    [
      "Resting on bridge railing.",
      "Watching petals float by!"
    ],
    "walk",
    "up"
  ],
  [
    "dragonfly-bridge-guide",
    "Dragonfly hovering by bridge",
    2,
    [
      620,
      1210
    ],
    95,
    [
      "Hovering over the water.",
      "Sparkling wing trails gleam!"
    ],
    "sway",
    "wobble"
  ],
  [
    "snail-plank-crosser",
    "Garden snail on the handrail",
    2,
    [
      480,
      1420
    ],
    85,
    [
      "Sliding on smooth wood rail.",
      "Admiring pink reflections!"
    ],
    "hop",
    "nod"
  ],
  [
    "badger-tea-master",
    "Badger tea master",
    3,
    [
      940,
      860
    ],
    160,
    [
      "Whisking frothy green matcha.",
      "Mountain of jade tea foam!"
    ],
    "doze",
    "hop"
  ],
  [
    "chipmunk-mochi-pumper",
    "Chipmunk pounding mochi",
    3,
    [
      1070,
      780
    ],
    125,
    [
      "Pounding sweet rice mochi.",
      "Rhythmic wooden mallet beats!"
    ],
    "walk",
    "squash"
  ],
  [
    "red-panda-kettle-tender",
    "Red panda with iron kettle",
    3,
    [
      1250,
      840
    ],
    150,
    [
      "Pumping brass stove bellows.",
      "Boiling tea kettle steams!"
    ],
    "sway",
    "tip"
  ],
  [
    "hedgehog-teacup-stacker",
    "Hedgehog balancing teacups",
    3,
    [
      880,
      990
    ],
    130,
    [
      "Balancing four ceramic cups.",
      "Neat curtsy with full cups!"
    ],
    "hop",
    "hide"
  ],
  [
    "dormouse-sugar-cube",
    "Dormouse with sugar cubes",
    3,
    [
      1380,
      930
    ],
    105,
    [
      "Placing pink sugar crystals.",
      "Sweet sugar for the tea!"
    ],
    "doze",
    "spin"
  ],
  [
    "fieldmouse-menu-chalker",
    "Field mouse with tea slate",
    3,
    [
      1010,
      1080
    ],
    115,
    [
      "Chalking daily tea menu.",
      "Smiling blossom on the slate!"
    ],
    "walk",
    "slide"
  ],
  [
    "squirrel-dango-seller",
    "Squirrel serving dango",
    3,
    [
      1190,
      1040
    ],
    135,
    [
      "Serving warm dango skewers.",
      "Sweet treats for everyone!"
    ],
    "sway",
    "up"
  ],
  [
    "sparrow-tea-sipper",
    "Sparrow tasting sweet tea",
    3,
    [
      1320,
      1260
    ],
    105,
    [
      "Sipping sweet cooled matcha.",
      "Tasting spring in every drop!"
    ],
    "hop",
    "wobble"
  ],
  [
    "canary-stand-singer",
    "Canary in wooden eaves",
    3,
    [
      890,
      620
    ],
    110,
    [
      "Singing in cedar eaves.",
      "Melodic trills greet spring!"
    ],
    "doze",
    "nod"
  ],
  [
    "hare-kite-flyer",
    "Grey hare running with kite",
    4,
    [
      1710,
      840
    ],
    160,
    [
      "Running uphill with carp kite.",
      "Red streamer catches wind!"
    ],
    "walk",
    "hop"
  ],
  [
    "flying-squirrel-glider",
    "Flying squirrel on hill crest",
    4,
    [
      1840,
      760
    ],
    130,
    [
      "Gliding on warm spring wind.",
      "Petal kite soars high!"
    ],
    "sway",
    "squash"
  ],
  [
    "hedgehog-spool-winder",
    "Hedgehog with wooden spool",
    4,
    [
      1990,
      890
    ],
    135,
    [
      "Turning wooden string reel.",
      "Twine whirring into the sky!"
    ],
    "hop",
    "tip"
  ],
  [
    "shrew-ribbon-tailor",
    "Shrew tying kite ribbons",
    4,
    [
      1640,
      980
    ],
    110,
    [
      "Tying fluttering kite bows.",
      "Yellow ribbons dance in wind!"
    ],
    "doze",
    "hide"
  ],
  [
    "woodchuck-wind-watcher",
    "Woodchuck holding a pinwheel",
    4,
    [
      2140,
      940
    ],
    155,
    [
      "Blowing colorful pinwheel.",
      "Eight bright blades blur!"
    ],
    "walk",
    "spin"
  ],
  [
    "ferret-kite-rescuer",
    "Ferret untangling a kite",
    4,
    [
      1780,
      1120
    ],
    150,
    [
      "Untangling runaway kite line.",
      "Safe rescue from the pine!"
    ],
    "sway",
    "slide"
  ],
  [
    "mouse-paper-glider",
    "Wood mouse launching glider",
    4,
    [
      1920,
      1190
    ],
    110,
    [
      "Launching folded paper plane.",
      "Cherry glider loops the loop!"
    ],
    "hop",
    "up"
  ],
  [
    "mole-hilltop-peeker",
    "Mole feeling the hill wind",
    4,
    [
      2080,
      1260
    ],
    125,
    [
      "Sniffing fresh petal breeze.",
      "Wind goggles pushed high!"
    ],
    "doze",
    "wobble"
  ],
  [
    "kestrel-kite-coach",
    "Kestrel watching kites",
    4,
    [
      1660,
      1340
    ],
    120,
    [
      "Whistling for highest kite.",
      "Guiding kites over the hill!"
    ],
    "walk",
    "nod"
  ],
  [
    "deer-fawn-blossom-viewer",
    "Spotted fawn under blossoms",
    5,
    [
      1020,
      240
    ],
    160,
    [
      "Gazing up at pink blossoms.",
      "Catching petals on my nose!"
    ],
    "sway",
    "hop"
  ],
  [
    "racoon-lantern-lighter",
    "Raccoon hanging lanterns",
    5,
    [
      1210,
      180
    ],
    145,
    [
      "Hanging paper cherry lantern.",
      "Lighting glowing wick on bough!"
    ],
    "hop",
    "squash"
  ],
  [
    "possum-branch-hanger",
    "Baby possum hanging by tail",
    5,
    [
      1440,
      220
    ],
    125,
    [
      "Hanging upside down by tail.",
      "Swatting at drifting petals!"
    ],
    "doze",
    "tip"
  ],
  [
    "silkmoth-blossom-polisher",
    "White silk moth on petals",
    5,
    [
      1610,
      160
    ],
    115,
    [
      "Dusting pollen off petals.",
      "Leaving silver sparkle trails!"
    ],
    "walk",
    "hide"
  ],
  [
    "caterpillar-leaf-curler",
    "Striped caterpillar in leaf",
    5,
    [
      1790,
      240
    ],
    95,
    [
      "Cozy in cherry leaf hammock.",
      "Curled up under spring boughs!"
    ],
    "sway",
    "spin"
  ],
  [
    "bushbaby-night-lantern",
    "Bushbaby with paper parasol",
    5,
    [
      1960,
      190
    ],
    130,
    [
      "Twirling pink paper parasol.",
      "Shielding cheeks from petals!"
    ],
    "hop",
    "slide"
  ],
  [
    "owl-bough-botanist",
    "Owl recording blossoms",
    5,
    [
      2150,
      230
    ],
    155,
    [
      "Inspecting clusters of five.",
      "Recording the spring bloom!"
    ],
    "doze",
    "up"
  ],
  [
    "fieldmouse-parasol",
    "Field mouse in floral kimono",
    5,
    [
      1340,
      360
    ],
    115,
    [
      "Walking in floral kimono.",
      "Delicate steps along the path!"
    ],
    "walk",
    "wobble"
  ],
  [
    "tree-frog-blossom-hopper",
    "Tree frog on flowering branch",
    5,
    [
      1850,
      370
    ],
    110,
    [
      "Leaping between boughs.",
      "Soft landing on cherry bark!"
    ],
    "sway",
    "nod"
  ]
];

  const others = crowd.map(([id, name, place, feet, height, says, habit, joke]) => {
    return piece(id, place, [
      guest(id, name, feet, height, [id], says, {tap: joke, act: habit})
    ], {
      [joke]: {length: jokeLengths[joke], steps: [jokes[joke](id, feet)]}
    });
  });

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];

  const hidden = [
  [
    "checkered-picnic-mat",
    "Checkered picnic mat",
    1,
    240,
    620,
    52,
    "Red and white gingham mat.",
    "chipmunk-sandwich-nibbler",
    "Warm spot for our picnic lunch!"
  ],
  [
    "tricolor-hanami-dango",
    "Tricolor hanami dango",
    1,
    490,
    530,
    48,
    "Pink, white, and green sweets.",
    "hana-shiba",
    "Sweet rice dumplings to share!"
  ],
  [
    "woven-willow-lunchbox",
    "Woven willow lunchbox",
    1,
    620,
    410,
    50,
    "Wicker basket with ribbon.",
    "red-panda-picnicker",
    "Packed full of fresh berries!"
  ],
  [
    "red-lacquer-bridge-peg",
    "Red lacquer bridge peg",
    2,
    380,
    1100,
    46,
    "Carved wooden rail cap.",
    "otter-bridge-painter",
    "The bridge railing is secure!"
  ],
  [
    "floating-paper-boat",
    "Floating paper boat",
    2,
    610,
    1220,
    44,
    "Folded boat drifting on pond.",
    "water-shrew-stick-sailor",
    "Sailing smoothly past reeds!"
  ],
  [
    "bamboo-pond-scoop",
    "Bamboo pond scoop",
    2,
    250,
    1260,
    48,
    "Long pole with a small net.",
    "kingfisher-post-perch",
    "Now I can scoop fallen petals!"
  ],
  [
    "bamboo-tea-whisk",
    "Bamboo tea whisk",
    3,
    990,
    830,
    46,
    "Fine carved bamboo tines.",
    "hana-shiba",
    "Frothy green tea ready!"
  ],
  [
    "ceramic-cherry-teacup",
    "Ceramic cherry teacup",
    3,
    1210,
    910,
    44,
    "Clay cup with pink petals.",
    "badger-tea-master",
    "Warm tea warms my paws!"
  ],
  [
    "cast-iron-tea-kettle",
    "Cast-iron tea kettle",
    3,
    1320,
    1150,
    54,
    "Heavy kettle with brass lid.",
    "red-panda-kettle-tender",
    "Water boiling for the tea!"
  ],
  [
    "carp-streamer-koinobori",
    "Carp streamer koinobori",
    4,
    1790,
    1160,
    52,
    "Striped fabric fish banner.",
    "hare-kite-flyer",
    "Swimming high in the wind!"
  ],
  [
    "painted-cherry-folding-fan",
    "Painted cherry folding fan",
    4,
    2060,
    1010,
    48,
    "Paper fan with painted tree.",
    "hana-shiba",
    "A cooling breeze on the hill!"
  ],
  [
    "wooden-kite-string-spool",
    "Wooden kite string spool",
    4,
    1930,
    960,
    46,
    "Spool of strong white twine.",
    "hedgehog-spool-winder",
    "My kite can fly higher now!"
  ],
  [
    "paper-cherry-lantern",
    "Paper cherry lantern",
    5,
    1560,
    310,
    50,
    "Round lantern with pink wash.",
    "racoon-lantern-lighter",
    "Lighting the blossom path!"
  ],
  [
    "wooden-clog-geta",
    "Wooden clog geta",
    5,
    1720,
    390,
    44,
    "Wooden sandal with red strap.",
    "deer-fawn-blossom-viewer",
    "My lost festival sandal!"
  ],
  [
    "golden-blossom-wind-chime",
    "Golden blossom wind chime",
    5,
    1240,
    210,
    46,
    "Brass bell with paper tail.",
    "hana-shiba",
    "Ringing clear across the park!"
  ]
];

  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 310, y: 680, width: 48, height: 48, guest: 'badger-mat-spreader', line: "Just a paper napkin for lunch!"},
    {x: 520, y: 1340, width: 42, height: 42, guest: 'duckling-bread-beggar', line: "Only a floating blossom petal!"},
    {x: 1120, y: 860, width: 44, height: 44, guest: 'squirrel-dango-seller', line: "A soy dish, not a tea cup!"},
    {x: 2150, y: 1190, width: 46, height: 46, guest: 'mole-hilltop-peeker', line: "A dry leaf swirling in wind!"},
    {x: 1640, y: 240, width: 48, height: 48, guest: 'possum-branch-hanger', line: "Just a ripe peach on a twig!"}
  ];

  const pavilionScenes = {
    'shiba-dango': {layers: ['shiba-dango'], friends: 'shiba-dango-bloom'},
    'baby-kestrel': {layers: ['baby-kestrel'], friends: 'baby-kestrel-bloom'},
    'otter-matcha': {layers: ['otter-matcha'], friends: 'otter-matcha-bloom'},
    'hedgehog-taiko': {layers: ['hedgehog-taiko'], friends: 'hedgehog-taiko-bloom'},
    'tanuki-teapot': {layers: ['tanuki-teapot'], friends: 'tanuki-teapot-bloom'},
    'duckling-regatta': {layers: ['duckling-regatta'], friends: 'duckling-regatta-bloom'}
  };
  function pavilionMove(id, extraSteps = []) {
    const s = pavilionScenes[id];
    return {
      length: 6.0,
      show: [...on(s.layers, 0.5, 5.0)],
      hide: [...on('pavilion-roof', 0.5, 5.0)],
      steps: [
        act(s.layers[0], 'hop', 16, 0.5, 5.0, [820, 710]),
        ...extraSteps
      ]
    };
  }

  return {
    id: 'cherry-blossom-park',
    preview: true,
    scene: 13,
    title: 'Cherry Blossom Park',
    size: {width: 2304, height: 1536},
    small: 'cherry-blossom-park/small',
    arrival: {x: 820, y: 710, across: 1780, plays: {toy: 'tea-pavilion', at: 0.8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Cherry Blossom Park…', start: 'Tap the Sakura Tea Pavilion.',
      instructions: 'A cheerful spring park with swirling petals and picnic friends. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole park', ending: 'Spring blossoms dance and glow!', allFound: 'All 15 found!', allThanks: 'The spring festival begins!'
    },
    places: [
      {id: 1, name: 'Picnic Lawns', x: 400, y: 375, width: 800, height: 750, outline: [[0, 0], [800, 0], [800, 750], [0, 750]]},
      {id: 2, name: 'Pond Bridge', x: 400, y: 1143, width: 800, height: 786, outline: [[0, 750], [800, 750], [800, 1536], [0, 1536]]},
      {id: 3, name: 'Tea Stand', x: 1180, y: 1018, width: 760, height: 1036, outline: [[800, 500], [1560, 500], [1560, 1536], [800, 1536]]},
      {id: 4, name: 'Kite Hill', x: 1932, y: 1108, width: 744, height: 856, outline: [[1560, 680], [2304, 680], [2304, 1536], [1560, 1536]]},
      {id: 5, name: 'Blossom Arch Path', x: 1552, y: 340, width: 1504, height: 680, outline: [[800, 0], [2304, 0], [2304, 680], [800, 500]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a pink picnic sash?', tip: 'Look near the tea stand.'},
      {find: 'hana-shiba', all: true, label: 'Help little Hana', tag: ['Help','Hana'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'bamboo-tea-whisk', piece: 'pip', move: 'show-whisk', line: "Pip froths the sweet matcha."},
      {find: 'tricolor-hanami-dango', piece: 'pip', move: 'show-dango', line: "Pip brings warm spring dango."},
      {find: 'painted-cherry-folding-fan', piece: 'pip', move: 'show-fan', line: "Pip fans the cooling breeze."}
    ],
    waits: "Little Hana waits for dango.",
    ending: {
      piece: 'hana-shiba', move: 'celebrate', duration: 18,
      waitToy: 'tea-pavilion',
      calm: 'tea-pavilion',
      look: [
        {at: 0, x: 1120, y: 1160, near: 1},
        {at: 4, x: 820, y: 710, near: 1},
        {at: 8, x: 1932, y: 1108, near: 1},
        {at: 12, x: 1552, y: 340, near: 1},
        {at: 16, x: 1152, y: 768}
      ],
      cues: [
        {at: 10, guest: 'hana-shiba', line: "Spring blossoms dance and glow!"}
      ],
      then: then(
        [1.0, 'pip', 'wave-hana'],
        [3.0, 'petals', 'drift'],
        [5.0, 'tea-pavilion', 'shiba-dango']
      ),
      wear: {picture: 'blossom-pin', size: 36, at: 10},
      dusk: {
        lantern: {picture: 'cherry-lantern', width: 28, height: 48, from: [1152, 768], at: 0.5, for: 17.5}
      }
    },
    postcard: {
      image: 'scenes/cherry-blossom-park/postcard.webp',
      alt: 'Pip and little Hana celebrate under swirling cherry blossom petals.',
      headline: 'Spring Blossoms Bloom!',
      text: 'Beneath the blossoming cherry boughs, golden bells ring and pink petals dance.',
      download: 'Cherry-Blossom-Park.webp'
    },

    pieces: [
      piece('floor', picnicLawns, [], {}, {sharp: 1}),
      piece('finds', picnicLawns, [], {}, {finds}),
      piece('sleepy-koala', kiteHill, [
        guest('sleepy-koala', 'Sleepy Koala in cherry bough', [1620, 1310], 75, ['sleepy-koala'], ["Snug in the hollow bough.", "Dreaming of sweet blossoms!"], {tap: 'flutter'})
      ], {
        flutter: {length: 1.8, steps: [act('sleepy-koala', 'shake', .12, 0, 1.8, [1620, 1310])]}
      }),
      piece('teacup-mouse', teaStand, [
        guest('teacup-mouse', 'Teacup Mouse curled in cup', [880, 1420], 90, ['teacup-mouse'], ["Curled in warm blossom cup.", "Watching the petals dance!"], {tap: 'blink'})
      ], {
        blink: {length: 1.8, steps: [act('teacup-mouse', 'nod', 12, 0, 1.8, [880, 1420])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('tea-pavilion', teaStand, [], {
        'shiba-dango': pavilionMove('shiba-dango', [act('shiba-dango', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'baby-kestrel': pavilionMove('baby-kestrel', [act('baby-kestrel', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'otter-matcha': pavilionMove('otter-matcha', [act('otter-matcha', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'hedgehog-taiko': pavilionMove('hedgehog-taiko', [act('hedgehog-taiko', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'tanuki-teapot': pavilionMove('tanuki-teapot', [act('tanuki-teapot', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'duckling-regatta': pavilionMove('duckling-regatta', [act('duckling-regatta', 'nod', 14, 1.5, 3.0, [820, 710])])
      }, {
        popups: {
          book: 'tea-pavilion',
          first: 'shiba-dango',
          scenes: {
            'shiba-dango': ['shiba-dango'],
            'baby-kestrel': ['baby-kestrel'],
            'otter-matcha': ['otter-matcha'],
            'hedgehog-taiko': ['hedgehog-taiko'],
            'tanuki-teapot': ['tanuki-teapot'],
            'duckling-regatta': ['duckling-regatta']
          },
          friends: {
            'shiba-dango': 'shiba-dango-bloom',
            'baby-kestrel': 'baby-kestrel-bloom',
            'otter-matcha': 'otter-matcha-bloom',
            'hedgehog-taiko': 'hedgehog-taiko-bloom',
            'tanuki-teapot': 'tanuki-teapot-bloom',
            'duckling-regatta': 'duckling-regatta-bloom'
          }
        },
        toys: [{
          id: 'tea-pavilion',
          name: 'The Sakura Tea Pavilion',
          x: 2*820, y: 2*710,
          width: 2*200, height: 2*220,
          r: 2*105,
          move: 'shiba-dango',
          turns: ['shiba-dango', 'baby-kestrel', 'otter-matcha', 'hedgehog-taiko', 'tanuki-teapot', 'duckling-regatta']
        }]
      }),
      piece('pip', teaStand, [
        guest('pip', 'Pip', [980, 1190], 225, ['pip'], ["Spring blossoms dance and glow!", "The cheerful park shines!"], {lantern: [980+30, 1190-10]})
      ], {
        'show-whisk': {length: 2.2, show: on('prop-whisk', 0, 2.0), steps: [act('prop-whisk', 'nod', 14, 0, 2.0, [980, 1190])]},
        'show-dango': {length: 2.2, show: on('prop-dango', 0, 2.0), steps: [act('prop-dango', 'shake', .12, 0, 2.0, [980, 1190])]},
        'show-fan': {length: 2.2, show: on('prop-fan', 0, 2.0), steps: [act('prop-fan', 'twirl', 2, 0, 2.0, [980, 1190])]},
        'wave-hana': {length: 3.5, show: on('pip-wave', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-wave', 'nod', 12, 0, 3.2, [980, 1190])]}
      }),
      piece('hana-shiba', teaStand, [
        guest('hana-shiba', 'Hana the little shiba pup', [1120, 1160], 135, ['hana-shiba'], ["Sweet dango for our festival!", "Watching the gentle petals drift!"], {tap: 'hana-dance', lantern: [1120+20, 1160-10]})
      ], {
        'hana-dance': {length: 1.8, steps: [act('hana-shiba', 'hop', 20, 0, 1.8, [1120, 1160])]},
        celebrate: {
          length: 18.0,
          show: [...on('hana-celebrate', 0.5, 6.0), ...on('hana-hug', 6.0, 12.0)],
          hide: on('hana-shiba', 0.5, 17.5),
          steps: [
            act('hana-celebrate', 'hop', 24, 0.5, 5.5, [1120, 1160]),
            act('hana-hug', 'nod', 14, 6.0, 12.0, [1120, 1160])
          ]
        }
      }, {
        lasting: {'hana-hug': 6.0}
      }),
      piece('petals', teaStand, [], {
        drift: {length: 8.0, show: on('petals', 0, 7.5), steps: [go('petals', 0, 7.0, [1150, 750], [0], [1, 200, 150, 0, .1])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
