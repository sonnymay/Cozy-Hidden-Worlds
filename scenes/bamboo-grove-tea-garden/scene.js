// Scene 18 · Bamboo Grove Tea Garden. Tap the Bamboo Water Flute Fountain,
// and merry animal friends pop out across six playful tea garden scenes.
// Plan: docs/scene-18-bamboo-grove-tea-garden/.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));

  const guest = (id, name, [x, y], height, layers, says, {mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'bamboo-grove-tea-garden/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [teaHouse, bambooPath, koiPond, lanternWalk, cakeGarden] = [1, 2, 3, 4, 5];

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
    ["panda-cub-teapot", "Panda cub with a small teapot", 1, [310, 470], 145, ["Fresh green tea smells calm!", "Steeping the first sweet cup."], "sway", "hop"],
    ["badger-tea-tray", "Badger with a bamboo tea tray", 1, [210, 390], 160, ["Steady paws, tidy tray!", "Four cups ready for guests."], "hop", "squash"],
    ["owl-tea-bowl", "Owl holding a warm tea bowl", 1, [460, 430], 155, ["Warm tea warms the heart.", "A quiet sip in the shade."], "doze", "tip"],
    ["grey-squirrel-matcha-whisk", "Grey squirrel with matcha whisk", 1, [180, 560], 125, ["Whisk fast for emerald froth!", "Tiny bubbles make it sweet."], "walk", "hide"],
    ["dormouse-tea-napkin", "Dormouse folding linen tea cloth", 1, [580, 520], 105, ["Neat folds on every table!", "Clean linen for tea time."], "sway", "spin"],
    ["tree-frog-kettle-tender", "Tree frog stoking tea brazier", 1, [390, 610], 115, ["Ribbit! Water boils just right.", "Gentle heat brews the best."], "hop", "slide"],
    ["chipmunk-sweet-beans", "Chipmunk with sweet red beans", 1, [480, 670], 120, ["Sweet azuki beans for cakes!", "Simmered slow with honey."], "doze", "up"],
    ["cat-tatami-sleeper", "Calico cat napping on tatami", 1, [620, 420], 135, ["Sunbeams on tatami mats.", "Purr... perfect nap spot."], "walk", "wobble"],
    ["wood-mouse-teacup-stacker", "Wood mouse stacking teacups", 1, [260, 680], 110, ["Stack high, gentle touch!", "Cups for forty-five friends."], "sway", "nod"],
    ["rabbit-paper-umbrella", "Rabbit with a paper umbrella", 2, [890, 340], 140, ["Bamboo shade is so cool!", "Green stalks whisper today."], "hop", "hop"],
    ["bat-paper-lantern", "Bat hanging with paper lantern", 2, [1120, 260], 115, ["Lantern glows among bamboo.", "Cozy roost up high."], "doze", "squash"],
    ["fox-cub-small-lantern", "Fox cub with a small lantern", 2, [980, 460], 135, ["Follow the warm amber light!", "The bamboo path is peaceful."], "walk", "tip"],
    ["woodpecker-bamboo-flute", "Woodpecker tuning bamboo flute", 2, [1340, 310], 125, ["Pure notes echo in the grove.", "Music floats on the wind."], "sway", "hide"],
    ["shrew-walking-staff", "Shrew with bamboo staff", 2, [1210, 440], 105, ["Step by step along the path.", "Soft moss under tiny feet."], "hop", "spin"],
    ["swallow-bamboo-bough", "Swallow on curved bamboo", 2, [840, 580], 115, ["Gliding through tall stalks!", "Bamboo breezes smell sweet."], "doze", "slide"],
    ["mole-bamboo-sprout", "Mole patting bamboo sprout", 2, [1080, 620], 125, ["Tender bamboo grows quick!", "Good soil makes strong stems."], "walk", "up"],
    ["flying-squirrel-canopy", "Flying squirrel on bamboo top", 2, [1440, 520], 125, ["Green leaves rustle up high!", "The whole garden looks cozy."], "sway", "wobble"],
    ["hedgehog-leaf-parasol", "Hedgehog under palm leaf", 2, [1280, 660], 125, ["Shady shelter under leaves.", "No sun on my nose today."], "hop", "nod"],
    ["otter-wooden-dipper", "River otter with water dipper", 3, [890, 860], 140, ["Clear cool water for the tea!", "The koi swim right to me."], "doze", "hop"],
    ["frog-leaf-fan", "Frog with a leaf fan", 3, [1120, 840], 125, ["Cool water ripples so calm.", "The big gold koi says hello."], "walk", "squash"],
    ["kingfisher-bridge-rail", "Kingfisher on bridge rail", 3, [1340, 890], 115, ["Bright blue feathers shine!", "Watching koi drift under bridge."], "sway", "tip"],
    ["beaver-stone-bridge-mason", "Beaver polishing bridge arch", 3, [840, 1020], 150, ["Smooth red cedar bridge arch!", "Built strong for all friends."], "hop", "hide"],
    ["field-mouse-lotus-boat", "Field mouse by lotus blossom", 3, [1030, 1060], 110, ["Pink lotus petals float soft.", "Water sparkles in the sun."], "doze", "spin"],
    ["raccoon-koi-food-bowl", "Raccoon with koi pellets", 3, [1280, 1040], 145, ["Here, gentle koi friends!", "Red and white fish circle round."], "walk", "slide"],
    ["woodchuck-stepping-stone", "Woodchuck on stepping stone", 3, [910, 1260], 145, ["One step, two steps, splash!", "Dry paws on mossy stones."], "sway", "up"],
    ["chipmunk-water-dropper", "Chipmunk with bamboo dropper", 3, [1120, 1310], 120, ["Plink! One clean clear drop.", "Spring water is so sweet."], "hop", "wobble"],
    ["robin-pond-willow", "Robin on weeping willow", 3, [1320, 1280], 110, ["Willow leaves dip in the pond.", "Gentle ripples make music."], "doze", "nod"],
    ["hedgehog-bamboo-cup", "Hedgehog with tiny bamboo cup", 4, [1640, 290], 125, ["Warm tea warms my prickles.", "Green bamboo smells fresh."], "walk", "hop"],
    ["badger-lantern-lighter", "Badger with lantern taper", 4, [1840, 240], 160, ["Warm flame inside gray stone.", "The evening walk glows bright."], "sway", "squash"],
    ["hare-spiced-plum", "Hare with pickled sweet plum", 4, [2060, 260], 150, ["Sweet tart plum pairs with tea.", "A harvest treat from the hill."], "hop", "tip"],
    ["mole-moss-gardener", "Mole raking gravel spirals", 4, [1680, 460], 125, ["Smooth waves in white gravel.", "Raking keeps the mind calm."], "doze", "hide"],
    ["possum-rafter-dozer", "Possum under pavilion eave", 4, [1880, 420], 130, ["Breeze tickles my ears.", "A quiet nap above the path."], "walk", "spin"],
    ["dormouse-lantern-sleeper", "Dormouse in stone lantern", 4, [2120, 450], 105, ["Stone walls keep out the wind.", "Warm lantern, cozy bed."], "sway", "slide"],
    ["goldfinch-stone-pagoda", "Goldfinch on stone pagoda", 4, [1660, 660], 110, ["Singing to the quiet grove.", "Stone towers stand forever."], "hop", "up"],
    ["shrew-incense-burner", "Shrew with brass censer", 4, [1860, 680], 105, ["Sweet cedar incense curls.", "The air smells like spring."], "doze", "wobble"],
    ["canary-moss-rock", "Canary on velvet moss rock", 4, [2080, 640], 110, ["Soft green velvet stones.", "Cheep! The path is calm."], "walk", "nod"],
    ["field-mouse-tea-cake-cart", "Field mouse with cake cart", 5, [1640, 890], 110, ["Warm tea cakes fresh today!", "Sweet rice and azuki honey."], "sway", "hop"],
    ["skunk-bamboo-steamer", "Skunk with dumpling steamer", 5, [1840, 840], 135, ["Steaming sweet buns inside!", "Smells sweet like honey buns."], "hop", "squash"],
    ["river-otter-dango-plate", "River otter offering dango", 5, [2060, 860], 140, ["Three colors on every stick!", "Chewy sweet rice dumplings."], "doze", "tip"],
    ["woodchuck-mochi-mallet", "Woodchuck with mochi mallet", 5, [1680, 1060], 145, ["Thump! Pounding fresh mochi.", "Sweet rice dough turns smooth."], "walk", "hide"],
    ["chipmunk-sugar-box", "Chipmunk with sugar box", 5, [1880, 1020], 120, ["Sparkling sugar for the buns!", "Everything tastes sweeter."], "sway", "spin"],
    ["hare-sesame-brittle", "Hare slicing sesame brittle", 5, [2120, 1050], 150, ["Crisp honey sesame bars!", "Snap! Crunchy and nutty."], "hop", "slide"],
    ["dormouse-dango-nibbler", "Dormouse nibbling rice ball", 5, [1660, 1260], 105, ["Chewy and sweet, yum!", "Sugar on my tiny nose."], "doze", "up"],
    ["possum-tea-table-bench", "Possum on cedar bench", 5, [1860, 1280], 130, ["Room for two on this bench.", "Sip slow, enjoy the garden."], "walk", "wobble"],
    ["robin-tea-bunting", "Robin by bamboo parasol", 5, [2080, 1240], 110, ["Chirp! Sweet tea cake feast.", "Happy friends in the garden."], "sway", "nod"]
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) =>
    piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {shadow: id+'-shadow', act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    })
  );

  const hidden = [
    ["golden-tea-garden-key", "Golden tea-garden key", 1, 380, 520, 48, "Which key opens the tea house?", "panda-cub-teapot", "Unlocks the cozy tea house!"],
    ["carved-bamboo-whisk", "Carved bamboo whisk", 1, 560, 480, 46, "Where is the green tea whisk?", "grey-squirrel-matcha-whisk", "Whisks frothy emerald tea!"],
    ["painted-ceramic-tea-caddy", "Painted ceramic tea caddy", 1, 220, 620, 46, "Who holds the floral tea jar?", "badger-tea-tray", "Keeps fragrant tea fresh!"],
    ["round-bamboo-glasses", "Round bamboo glasses", 2, 890, 400, 46, "Who lost round bamboo glasses?", "rabbit-paper-umbrella", "Sees tall green bamboo sway!"],
    ["carved-bamboo-flute", "Carved bamboo flute", 2, 1120, 460, 46, "Where is the bamboo flute?", "woodpecker-bamboo-flute", "Plays a peaceful garden tune!"],
    ["woven-bamboo-hat", "Woven bamboo hat", 2, 1340, 560, 48, "Who wears the woven sun hat?", "fox-cub-small-lantern", "Shades sunny bamboo paths!"],
    ["wooden-tea-scoop", "Wooden tea scoop", 3, 890, 1180, 48, "Who holds the wooden scoop?", "otter-wooden-dipper", "Scoops loose green tea leaves!"],
    ["carved-koi-stepping-stone", "Carved koi stepping stone", 3, 1120, 1220, 46, "Where is the carved koi stone?", "beaver-stone-bridge-mason", "Steps across the calm pond!"],
    ["porcelain-floating-lotus", "Porcelain floating lotus", 3, 1320, 1140, 46, "Who placed the floating lotus?", "field-mouse-lotus-boat", "Drifts gently beside the koi!"],
    ["crescent-moon-stone-lantern", "Crescent-moon stone lantern", 4, 1640, 280, 50, "Who holds the stone lantern?", "badger-lantern-lighter", "Lights mossy evening paths!"],
    ["mossy-tea-garden-bell", "Mossy tea-garden bell", 4, 1860, 320, 46, "Where is the garden bell?", "hedgehog-bamboo-cup", "Chimes a quiet garden tone!"],
    ["brass-bamboo-incense-burner", "Brass incense burner", 4, 2080, 260, 48, "Who lights sweet incense?", "shrew-incense-burner", "Fills the path with perfume!"],
    ["striped-tea-packet", "Striped tea packet", 5, 1640, 1160, 48, "Where is the striped tea pack?", "field-mouse-tea-cake-cart", "Steeps sweet blossom tea!"],
    ["glazed-ceramic-tea-plate", "Glazed ceramic tea plate", 5, 1880, 1220, 46, "Who needs the round tea plate?", "river-otter-dango-plate", "Holds warm sweet rice cakes!"],
    ["embroidered-silk-napkin", "Embroidered silk napkin", 5, 2100, 1180, 48, "Who dropped the floral napkin?", "chipmunk-sugar-box", "Smooths the bamboo table!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(26, Math.round(size*.58));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 420, y: 680, width: 46, height: 46, guest: "panda-cub-teapot", line: "A green tea leaf, not a whisk!"},
    {x: 1020, y: 440, width: 46, height: 46, guest: "rabbit-paper-umbrella", line: "A bamboo tip, not a flute!"},
    {x: 1240, y: 1280, width: 48, height: 48, guest: "otter-wooden-dipper", line: "A round pebble, not a scoop!"},
    {x: 1780, y: 380, width: 46, height: 46, guest: "badger-lantern-lighter", line: "A stone tile, not a lantern!"},
    {x: 1740, y: 1260, width: 44, height: 44, guest: "field-mouse-tea-cake-cart", line: "A paper crane, not tea leaves!"}
  ];

  const fountainOrder = [
    'scene-panda-whisk',
    'scene-badger-tray',
    'scene-frog-flute',
    'scene-rabbit-dango',
    'scene-owl-lantern',
    'scene-fox-tea-toast'
  ];

  function fountainMove(sceneId) {
    return {
      length: 5.5,
      show: [...on('fountain-shutters-open', 0, 5.0), ...on(sceneId, 0.3, 4.5), ...on('fountain-sparkles', 0.2, 4.8)],
      hide: on('fountain-shutters-closed', 0, 5.0),
      steps: [
        act('fountain-bells', 'shake', .12, 0, 1.2, [420, 960]),
        act(sceneId, 'hop', 18, 0.4, 4.2, [420, 880]),
        act('fountain-sparkles', 'twirl', 2, 0.2, 4.6, [420, 880])
      ]
    };
  }

  return {
    id: 'bamboo-grove-tea-garden',
    preview: true,
    scene: 18,
    title: 'Bamboo Grove Tea Garden',
    size: {width: 2304, height: 1536},
    small: 'bamboo-grove-tea-garden/small',
    arrival: {x: 420, y: 880, across: 1780, plays: {toy: 'bamboo-water-fountain', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Bamboo Grove Tea Garden…',
      start: 'Tap the Bamboo Water Flute!',
      instructions: 'A calm green bamboo grove tea garden. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole tea garden',
      ending: 'Calm bamboo tea for all!',
      allFound: 'All 15 found!',
      allThanks: 'Look at little Mei!'
    },
    places: [
      {id: teaHouse, name: 'Tea House', x: 390, y: 768, width: 780, height: 1536},
      {id: bambooPath, name: 'Bamboo Path', x: 1160, y: 380, width: 760, height: 760},
      {id: koiPond, name: 'Koi Pond', x: 1160, y: 1148, width: 760, height: 776},
      {id: lanternWalk, name: 'Stone Lantern Walk', x: 1922, y: 380, width: 764, height: 760},
      {id: cakeGarden, name: 'Tea Cake Garden', x: 1922, y: 1148, width: 764, height: 776}
    ],
    tasks: [
      {find: 'mei-red-panda', talks: true, label: 'Find Mei the red panda cub', tag: ['Find','Mei'], clue: 'Who holds a stoneware kettle?', tip: 'Look beside the koi pond bridge.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a strawberry hood?', tip: 'Look beside the koi pond bridge.'},
      {find: 'panda-cub-teapot', all: true, label: 'Gather tea garden treasures', tag: ['Gather','treasures'], clue: 'Now find all the tea treasures!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Mei will brew that soon!',
    steps: [
      {find: 'striped-tea-packet', piece: 'mei-red-panda', move: 'step-blossom', line: 'Pip brews fragrant blossom tea.'},
      {find: 'golden-tea-garden-key', piece: 'mei-red-panda', move: 'step-doors', line: 'Mei opens the tea pavilion.'},
      {find: 'wooden-tea-scoop', piece: 'mei-red-panda', move: 'step-matcha', line: 'Pip scoops fresh matcha tea.'},
      {find: 'crescent-moon-stone-lantern', piece: 'mei-red-panda', move: 'step-lantern', line: 'Mei lights the garden lamp.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'raise-bowl', duration: 18,
      waitToy: 'bamboo-water-fountain',
      then: then(
        [0.5, 'mei-red-panda', 'tea-dance'],
        [1.0, 'bamboo-canopy', 'glow']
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
        {at: 1.0, chord: [64,67,71]},
        {at: 2.5, chord: [60,67,72], guest: 'pip', line: 'Calm bamboo tea for all!'},
        {at: 7.0, chord: [65,69,72,76]},
        {at: 10.0, chord: [60,64,67,72,76], guest: 'mei-red-panda', line: 'Calm bamboo tea for all!', always: true},
        {at: 13.0, chord: [67,71,74]},
        {at: 16.0, chord: [60,64,69,72,76]}
      ],
      hearts: [[2*980, 2*1120, 2.5], [2*1160, 2*1100, 7.5]],
      dusk: {
        at: 6.0, for: 2.0, color: '#d8f0dc',
        lights: [
          {x: 420, y: 880, r: 240, at: 6.0},
          {x: 1160, y: 380, r: 220, at: 6.8},
          {x: 1160, y: 1148, r: 260, at: 7.6},
          {x: 1922, y: 380, r: 240, at: 8.4},
          {x: 1922, y: 1148, r: 240, at: 9.2}
        ],
        lantern: {picture: 'crescent-moon-stone-lantern', size: 40, glow: 48, from: [420, 880], at: 6.5, for: 3.5}
      },
      wear: {picture: 'bamboo-sprout-pin', size: 40, at: 10.0}
    },
    postcard: {
      image: 'scenes/bamboo-grove-tea-garden/postcard.webp',
      alt: 'Pip and Mei share warm matcha and sweet rice cakes by the koi pond in Bamboo Grove Tea Garden.',
      headline: 'Calm bamboo tea for all!',
      text: 'Gentle breezes rustle through tall bamboo.\nBamboo Grove Tea Garden glows with peaceful tea cheer.',
      download: 'Bamboo-Grove-Tea-Garden.webp'
    },
    pieces: [
      piece('floor', teaHouse, [], {}, {sharp: 1}),
      piece('finds', teaHouse, [], {}, {finds}),
      piece('bamboo-water-fountain', teaHouse, [], {
        'scene-panda-whisk': fountainMove('scene-panda-whisk'),
        'scene-badger-tray': fountainMove('scene-badger-tray'),
        'scene-frog-flute': fountainMove('scene-frog-flute'),
        'scene-rabbit-dango': fountainMove('scene-rabbit-dango'),
        'scene-owl-lantern': fountainMove('scene-owl-lantern'),
        'scene-fox-tea-toast': fountainMove('scene-fox-tea-toast'),
        rock: {length: 0.8, show: on('fountain-rocker-tilt', 0, 0.7), hide: on('fountain-shutters-closed', 0, 0.7), steps: [act('fountain-rocker-tilt', 'shake', .06, 0, .7, [420, 880])]}
      }, {
        toys: [{
          id: 'bamboo-water-fountain', x: 2*420, y: 2*880, width: 2*220, height: 2*240,
          move: 'scene-panda-whisk', turns: fountainOrder, busy: 'rock'
        }]
      }),
      piece('bamboo-canopy', koiPond, [], {
        glow: {
          length: 12.0,
          show: [...on('bamboo-glow', 0, 11.5), ...on('bamboo-sparkles', 0.5, 11.0)],
          hide: on('bamboo-normal', 0, 11.5),
          steps: [
            act('bamboo-glow', 'stretch', .2, 0, 11.5, [1150, 750]),
            act('bamboo-sparkles', 'twirl', 3, 0.5, 11.0, [1150, 700])
          ]
        }
      }, {
        lasting: {'bamboo-glow': 0}
      }),
      piece('sleepy-garden-snail', teaHouse, [
        guest('sleepy-garden-snail', 'Sleepy garden snail resting on mossy bamboo stalk', [680, 680], 40,
          ['sleepy-garden-snail'], [], {act: 'doze', shadow: 'sleepy-garden-snail-shadow', tap: 'curl'})
      ], {
        curl: {length: 1.8, steps: [act('sleepy-garden-snail', 'stretch', -.2, 0, 1.8, [680, 680])]}
      }),
      piece('golden-spotted-koi', cakeGarden, [
        guest('golden-spotted-koi', 'Golden-spotted koi drifting lazily near lotus pad', [1620, 940], 45,
          ['golden-spotted-koi'], [], {act: 'doze', shadow: 'golden-spotted-koi-shadow', tap: 'splash'})
      ], {
        splash: {length: 1.8, steps: [act('golden-spotted-koi', 'hop', 16, 0, 1.8, [1620, 940])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1160).sort(byFeet),
      piece('mei-red-panda', koiPond, [
        guest('mei-red-panda', 'Mei the red panda cub', [1160, 1160], 135,
          ['mei-mat', 'mei-red-panda', 'mei-dance', 'prop-tea-kettle'],
          ['Warm green tea is ready!', 'Calm bamboo joy for all!'],
          {shadow: 'mei-shadow', act: 'sway', pace: .65, spring: .4, tap: 'sip', wears: [...at(1160, 1070), 0, .85]}
        )
      ], {
        sip: {length: 1.6, steps: [act('mei-red-panda', 'nod', 16, 0, 1.5, [1160, 1160])]},
        'step-blossom': {length: 2.8, steps: [act('mei-red-panda', 'hop', 18, 0, 2.6, [1160, 1160])]},
        'step-doors': {length: 2.8, steps: [act('mei-red-panda', 'stretch', .18, 0, 2.6, [1160, 1160])]},
        'step-matcha': {length: 2.8, steps: [act('mei-red-panda', 'twirl', 1, 0, 2.6, [1160, 1160])]},
        'step-lantern': {length: 2.8, steps: [act('mei-red-panda', 'hop', 24, 0, 2.6, [1160, 1160])]},
        'tea-dance': {
          length: 8.0,
          show: on('mei-dance', 0, 7.8),
          hide: on('mei-red-panda', 0, 7.8),
          steps: [
            act('mei-dance', 'hop', 22, 0, 7.5, [1160, 1160])
          ]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1160 && one.characters[0].feet[1] < 2*1190).sort(byFeet),
      piece('pip', koiPond, [
        guest('pip', 'Pip in strawberry hood', [980, 1190], 225,
          ['pip-suitcase', 'pip', 'pip-tea-bowl', 'prop-tea-bowl'],
          ['Warm matcha and sweet cakes!', 'Bamboo Grove feels so calm!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(980, 1025), 0, 1.05]}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [980, 1190], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'raise-bowl': {
          length: 4.0,
          show: [...on('pip-tea-bowl', 0, 3.8), ...on('prop-tea-bowl', 0.5, 3.2)],
          hide: on('pip', 0, 3.8),
          steps: [
            go('pip-tea-bowl', 0, 3.8, [980, 1190], [0], [.25, 0, -18], [.5], [.75, 0, -18], [1]),
            act('prop-tea-bowl', 'shake', .08, 0.5, 3.0, [980, 1100])
          ]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1190).sort(byFeet)
    ]
  };
})());
