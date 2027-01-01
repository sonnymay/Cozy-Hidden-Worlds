// Starwatch Hill (Scene 10)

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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'starwatch-hill/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [observatory, ridge, dial, hollow, comet] = [1, 2, 3, 4, 5];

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
    ['astrolabe-owl', 'Professor owl with an astrolabe', 1, [220,670], 170, ["Reading the celestial astrolabe.", "The North Star shines bright!"], 'sway', 'hop'],
    ['binoculars-hare', 'Grey hare with binoculars', 1, [380,670], 150, ["Adjusting my night binoculars.", "A shooting star on the ridge!"], 'hop', 'squash'],
    ['atlas-marmot', 'Marmot astronomer', 1, [480,690], 125, ["Drawing the constellation atlas.", "Star charts inked with care."], 'doze', 'tip'],
    ['finder-robin', 'Robin on the telescope finder', 1, [475,470], 90, ["Perched right on the finder lens.", "I see a tiny golden nebula!"], 'walk', 'hide'],
    ['loupe-dormouse', 'Dormouse with a magnifying lens', 1, [300,660], 85, ["Magnifying lens shows starlight.", "Counting sparkles on the scope."], 'sway', 'spin'],
    ['professor-fox', 'Fox professor', 1, [720,690], 165, ["Lecturing on comet orbits tonight.", "The great comet returns!"], 'hop', 'slide'],
    ['ledger-chipmunk', 'Chipmunk with a notebook', 1, [150,690], 110, ["Recording star tallies in my book.", "Five meteors in one minute!"], 'doze', 'up'],
    ['sundial-toad', 'Toad observer', 1, [560,710], 95, ["Midnight dial marks the hours.", "Shadows cast by moonlight!"], 'walk', 'wobble'],
    ['timekeeper-woodpecker', 'Woodpecker timekeeper', 1, [640,660], 120, ["Tapping out time like a clock.", "Woodpecker rhythm for stars."], 'sway', 'nod'],
    ['quilt-deer', 'Mother deer and fawn', 2, [190,890], 180, ["Snuggling fawn in a warm quilt.", "Counting stars until we sleep."], 'hop', 'hop'],
    ['sleeping-bag-hedgehog', 'Hedgehog in a sleeping bag', 2, [360,880], 110, ["Cozy inside my starry sleeping bag.", "Only my little nose peeks out!"], 'doze', 'squash'],
    ['hammock-possums', 'Possum family in a hammock', 2, [560,870], 150, ["Three possums swaying in hammock.", "Watching falling stars upside down."], 'walk', 'tip'],
    ['hot-water-badger', 'Badger with a hot-water bottle', 2, [710,920], 155, ["Hot water bottle keeps paws warm.", "Cozy badger on chilly ridge."], 'sway', 'hide'],
    ['thermos-mouse', 'Field mouse with a thermos', 2, [160,1140], 95, ["Steaming chamomile tea in thermos.", "Sipping tea under the moon."], 'hop', 'spin'],
    ['plaid-tortoise', 'Tortoise wrapped in blankets', 2, [340,1160], 105, ["Plaid blankets warm my shell.", "Slow and steady stargazing."], 'doze', 'slide'],
    ['pillow-bunny', 'Cream bunny with a pillow', 2, [510,1180], 135, ["Fluffy velvet pillow on grass.", "Watching the Milky Way glow."], 'walk', 'up'],
    ['mittens-skunk', 'Striped skunk stargazer', 2, [680,1170], 140, ["Knitted mittens pointing high.", "There goes another streak!"], 'sway', 'wobble'],
    ['pyjamas-mole', 'Mole in flannel pyjamas', 2, [420,1420], 115, ["Flannel pyjamas warm and soft.", "Night-time burrow stroll."], 'hop', 'nod'],
    ['crier-raven-dial', 'Town crier raven', 3, [980,890], 150, ["Midnight hour on Starwatch Hill!", "Tipping my silk top hat."], 'doze', 'hop'],
    ['chart-squirrel', 'Red squirrel with a star chart', 3, [1140,910], 130, ["Unrolling my ancient star map.", "Tracing the golden comet tail."], 'walk', 'squash'],
    ['duck-pram', 'Mother duck and ducklings', 3, [1320,880], 160, ["Ducklings waddling in the pram.", "Soft quacks for the bright moon."], 'sway', 'tip'],
    ['candle-mouse', 'Harvest mouse with a candle', 3, [960,1000], 105, ["Candle lantern flickers gently.", "Shielding flame from breeze."], 'hop', 'hide'],
    ['sextant-raccoon', 'Raccoon navigator', 3, [1330,1010], 145, ["Aligning the brass sextant.", "Measuring star angles true."], 'doze', 'spin'],
    ['mirror-otter', 'Otter with a sky mirror', 3, [920,1120], 140, ["Polished mirror catches stars.", "A tiny galaxy in my paws!"], 'walk', 'slide'],
    ['chime-finches', 'Finches trio', 3, [1360,1110], 95, ["Singing sweet lullabies to stars.", "Three-part midnight harmony."], 'sway', 'up'],
    ['dial-pigeon', 'Wood pigeon on the dial marker', 3, [990,1380], 125, ["Perched upon the stone dial marker.", "Cooing softly at the night."], 'hop', 'wobble'],
    ['storyteller-badger', 'Elder badger storyteller', 3, [1320,1370], 160, ["Telling legends of the starry bear.", "Tales from ancient forest days."], 'doze', 'nod'],
    ['marshmallow-bear', 'Bear cub with a marshmallow', 4, [1490,840], 145, ["Toasting sweet marshmallow golden!", "Warm gooey treat on my stick."], 'walk', 'hop'],
    ['guitar-fox', 'Fox with an acoustic guitar', 4, [1770,830], 150, ["Strumming campfire tunes on guitar.", "Sparks dancing to the music."], 'sway', 'squash'],
    ['cider-hedgehog', 'Hedgehog campfire cook', 4, [1560,870], 120, ["Stirring cinnamon cider kettle.", "Hot spiced drink for everyone!"], 'hop', 'tip'],
    ['smore-chipmunk', 'Chipmunk with graham crackers', 4, [1480,940], 110, ["Sandwiching graham cracker smore.", "Chocolate melting just right."], 'doze', 'hide'],
    ['chestnut-squirrel', 'Red squirrel with roasting tongs', 4, [1715,870], 130, ["Turning sweet chestnuts on coals.", "Warm roasted snacks ready!"], 'walk', 'spin'],
    ['soup-mouse', 'Field mouse under a fleece blanket', 4, [1600,910], 95, ["Wrapped cozy in fleece blanket.", "Sipping hot berry soup."], 'sway', 'slide'],
    ['wood-woodchuck', 'Woodchuck wood-gatherer', 4, [1620,1060], 140, ["Stacked dry pine logs for fire.", "Campfire crackling merrily."], 'hop', 'up'],
    ['harmonica-weasel', 'Weasel with a harmonica', 4, [1750,940], 135, ["Campfire harmonica tune rings out.", "Tapping foot to the rhythm."], 'doze', 'wobble'],
    ['roast-bat', 'Brown bat toasted-nut vendor', 4, [1430,740], 95, ["Roasted hazelnuts fresh and hot.", "Hanging upside down by embers."], 'walk', 'nod'],
    ['canary-host', 'Canary lookout host', 5, [2050,720], 95, ["Welcome to Comet Lookout platform!", "Look through the brass scope."], 'sway', 'hop'],
    ['globe-goldfinch', 'Goldfinch with a star globe', 5, [1970,725], 90, ["Spinning the golden star globe.", "All the constellations glow!"], 'hop', 'squash'],
    ['pinwheel-bluebird', 'Bluebird with a paper windmill', 5, [2140,720], 105, ["Paper pinwheel spins in breeze.", "Silver ribbon fluttering fast!"], 'doze', 'tip'],
    ['viewfinder-robin', 'Robin on the coin viewfinder', 5, [2220,730], 115, ["Dropping acorn into viewfinder.", "Clear view of the distant comet!"], 'walk', 'hide'],
    ['tripod-thrush', 'Thrush with a telescope tripod', 5, [2140,810], 110, ["Setting up the telescope tripod.", "Level on the rocky terrace."], 'sway', 'spin'],
    ['glow-worm-frog', 'Tree frog on the rail post', 5, [1910,690], 85, ["Glow-worm lantern on the railing.", "Gentle green night-light."], 'hop', 'slide'],
    ['harness-moth', 'Moth navigator', 5, [2210,620], 90, ["Fluttering silk wings near lamp.", "Graceful loops in night air."], 'doze', 'up'],
    ['guide-chickadee', 'Chickadee welcoming guide', 5, [1990,820], 95, ["Guiding visitors to best sights.", "The meteor peak begins soon!"], 'walk', 'wobble'],
    ['goggles-caterpillar', 'Caterpillar with night goggles', 5, [2080,650], 65, ["Night goggles show secret stars.", "Wiggling on the balcony rail."], 'sway', 'nod']
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) => {
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['brass-astrolabe', 'Brass pocket astrolabe', 1, 450, 480, 54, "One brass ring maps the sky.", 'astrolabe-owl', "My sky rings are whole again!"],
    ['star-scroll', 'Star chart scroll', 1, 320, 640, 58, "Parchment of the comet path.", 'professor-fox', "Look! The comet path is here."],
    ['moonstone-bear', 'Carved moonstone figurine', 1, 480, 680, 50, "A glowing stone little bear.", 'atlas-marmot', "A shiny mascot for my desk!"],
    ['crystal-prism', 'Crystal prism', 2, 340, 940, 52, "Glass that splits starlight.", 'quilt-deer', "Rainbow stars dance on paws."],
    ['star-beanie', 'Knitted star beanie', 2, 560, 1020, 50, "One cap wears five stars.", 'sleeping-bag-hedgehog', "Now my quills will stay warm!"],
    ['constellation-pin', 'Enamel constellation pin', 2, 180, 1260, 46, "Tiny gold dots on dark blue.", 'thermos-mouse', "A badge for my cozy coat!"],
    ['starry-musicbox', 'Starry music box', 3, 1040, 960, 52, "Wind it to play starlight.", 'storyteller-badger', "Tinkle! Sweet music calls up."],
    ['telescope-clamp', 'Brass telescope clamp', 3, 1260, 960, 48, "A sturdy brass clamp for eyes.", 'sextant-raccoon', "Now the scope holds fast!"],
    ['comet-pendant', 'Carved comet pendant', 3, 1090, 1340, 48, "One stone has a fiery tail.", 'candle-mouse', "A sparkling keepsake for me!"],
    ['toasting-fork', 'Marshmallow toasting fork', 4, 1530, 920, 56, "One twig has two steel tips.", 'marshmallow-bear', "Sweet marshmallows for all!"],
    ['cider-mug', 'Copper cider mug', 4, 1560, 840, 52, "A shiny cup for spiced brew.", 'cider-hedgehog', "Warm spiced cider is served!"],
    ['wooden-harmonica', 'Carved wooden harmonica', 4, 1770, 920, 50, "Little box of campfire tunes.", 'guitar-fox', "Now our duet can ring out!"],
    ['star-catcher', 'Glowing star catcher', 5, 1960, 780, 58, "A net to catch falling stars.", 'guide-chickadee', "Reach high! Catch a star!"],
    ['star-globe', 'Miniature star globe', 5, 2170, 670, 52, "A tiny world of golden dots.", 'globe-goldfinch', "The stars in the palm of paws!"],
    ['comet-ribbon', 'Silver comet ribbon', 5, 2030, 660, 54, "One streamer shines silver.", 'pinwheel-bluebird', "Silver tail for my pinwheel!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 510, y: 690, width: 50, height: 50, guest: 'binoculars-hare', line: "That one needs the sun to work!"},
    {x: 480, y: 940, width: 48, height: 48, guest: 'mittens-skunk', line: "Sweet to lick, but no rainbow!"},
    {x: 1180, y: 940, width: 50, height: 50, guest: 'mirror-otter', line: "It points north, but sings not!"},
    {x: 1480, y: 860, width: 50, height: 50, guest: 'smore-chipmunk', line: "Just a stick! The tines burn!"},
    {x: 1920, y: 800, width: 52, height: 52, guest: 'canary-host', line: "That net is for daytime moths!"}
  ];

  const constScenes = {
    'const-teapot': {layers: ['const-teapot'], friends: 'const-teapot-pendant'},
    'const-bunny': {layers: ['const-bunny'], friends: 'const-bunny-pendant'},
    'const-whale': {layers: ['const-whale'], friends: 'const-whale-pendant'},
    'const-moon': {layers: ['const-moon'], friends: 'const-moon-pendant'},
    'const-bear': {layers: ['const-bear'], friends: 'const-bear-pendant'},
    'const-train': {layers: ['const-train'], friends: 'const-train-pendant'}
  };
  function scopeMove(id, extraSteps = []) {
    const s = constScenes[id];
    return {
      length: 6.0,
      show: [...on(s.layers, 0.5, 5.0)],
      steps: [
        act('telescope-barrel', 'shake', .08, 0, 5.5, [480, 520]),
        fade(s.layers, 0, 1, 0.5, 1.2),
        ...extraSteps,
        fade(s.layers, 1, 0, 4.8, 1.0)
      ]
    };
  }

  return {
    id: 'starwatch-hill',
    preview: true,
    scene: 10,
    title: 'Starwatch Hill',
    size: {width: 2304, height: 1536},
    small: 'starwatch-hill/small',
    arrival: {x: 480, y: 520, across: 1780, plays: {toy: 'grand-telescope', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Starwatch Hill…', start: 'Tap the grand brass telescope.',
      instructions: 'A starlit autumn hill under falling meteors. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole hill', ending: 'Every wish came true tonight.', allFound: 'All 15 found!', allThanks: 'The comet shower has arrived!'
    },
    places: [
      {id: 1, name: 'Observatory Terrace', x: 420, y: 370, width: 840, height: 740, outline: [[0, 0], [840, 0], [840, 740], [0, 740]]},
      {id: 2, name: 'Blanket Ridge', x: 420, y: 1138, width: 840, height: 796, outline: [[0, 740], [840, 740], [840, 1536], [0, 1536]]},
      {id: 3, name: 'Meteor Dial', x: 1150, y: 768, width: 620, height: 1536, outline: [[840, 0], [1460, 0], [1460, 1536], [840, 1536]]},
      {id: 4, name: 'Campfire Hollow', x: 1650, y: 880, width: 600, height: 600, outline: [[1350, 580], [1950, 580], [1950, 1180], [1350, 1180]]},
      {id: 5, name: 'Comet Lookout', x: 2080, y: 800, width: 550, height: 600, outline: [[1830, 520], [2304, 520], [2304, 1120], [1830, 1120]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who has a night sky scarf?', tip: 'Look beside the meteor dial.'},
      {find: 'star-cub', all: true, label: 'Help the star cub', tag: ['Help the','star cub'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'star-scroll', piece: 'pip', move: 'show-scroll', line: "Look! The comet path is here."},
      {find: 'crystal-prism', piece: 'pip', move: 'show-prism', line: "Rainbow stars dance on paws."},
      {find: 'starry-musicbox', piece: 'pip', move: 'play-musicbox', line: "Tinkle! Sweet music calls up."}
    ],
    waits: "The little cub watches the sky.",
    ending: {
      piece: 'star-cub', move: 'wish', duration: 18,
      waitToy: 'grand-telescope',
      calm: 'grand-telescope',
      look: [
        {at: 0, x: 1180, y: 1180, near: 1},
        {at: 4, x: 480, y: 520, near: 1},
        {at: 8, x: 1650, y: 880, near: 1},
        {at: 12, x: 2080, y: 800, near: 1},
        {at: 16, x: 1152, y: 768}
      ],
      cues: [
        {at: 10, guest: 'star-cub', line: "Every wish came true tonight."}
      ],
      then: then(
        [1.0, 'pip', 'hug-cub'],
        [3.0, 'meteors', 'burst'],
        [5.0, 'grand-telescope', 'const-teapot']
      ),
      dusk: {
        color: 'rgba(25, 20, 55, 0.5)',
        at: 4, for: 6,
        lantern: {picture: 'star-lantern', size: 36, from: [1180, 1180], at: 4, for: 6},
        lights: [
          {x: 420, y: 370, r: 130, at: 4},
          {x: 420, y: 1138, r: 130, at: 5},
          {x: 1150, y: 768, r: 150, at: 4},
          {x: 1650, y: 880, r: 130, at: 6},
          {x: 2080, y: 800, r: 130, at: 5}
        ]
      },
      wear: {
        picture: 'stardust-mote',
        size: 36,
        at: 12
      }
    },
    postcard: {
      image: 'scenes/starwatch-hill/postcard.webp',
      alt: 'Pip and the little star cub celebrate falling stars over Starwatch Hill.',
      headline: 'Every wish came true tonight.',
      text: 'The comet shower has arrived!\nThe starry hill sparkles with light.',
      download: 'Starwatch-Hill.webp'
    },

    pieces: [
      piece('floor', observatory, [], {}, {sharp: 1}),
      piece('finds', observatory, [], {}, {finds}),
      piece('star-sprite', observatory, [
        guest('star-sprite', 'Sleepy Star Sprite', [620, 480], 75, ['star-sprite'], ["Winking softly in walnut bed.", "Catching stardust as I doze."], {tap: 'wink'})
      ], {
        wink: {length: 1.8, steps: [act('star-sprite', 'nod', 12, 0, 1.8, [620, 480])]}
      }),
      piece('astro-badger', comet, [
        guest('astro-badger', 'Astronaut badger', [1780, 1420], 130, ['astro-badger'], ["Floating in my goldfish helmet!", "Cosmic badger ready for stars!"], {tap: 'float'})
      ], {
        float: {length: 1.8, steps: [act('astro-badger', 'hop', 20, 0, 1.8, [1780, 1420])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('grand-telescope', observatory, [], {
        'const-teapot': scopeMove('const-teapot', [act('const-teapot', 'nod', 14, 1.5, 3.0, [1150, 290])]),
        'const-bunny': scopeMove('const-bunny', [act('const-bunny', 'nod', 14, 1.5, 3.0, [1150, 290])]),
        'const-whale': scopeMove('const-whale', [act('const-whale', 'nod', 14, 1.5, 3.0, [1150, 290])]),
        'const-moon': scopeMove('const-moon', [act('const-moon', 'nod', 14, 1.5, 3.0, [1150, 290])]),
        'const-bear': scopeMove('const-bear', [act('const-bear', 'nod', 14, 1.5, 3.0, [1150, 290])]),
        'const-train': scopeMove('const-train', [act('const-train', 'nod', 14, 1.5, 3.0, [1150, 290])])
      }, {
        popups: {
          book: 'grand-telescope',
          first: 'const-teapot',
          scenes: {
            'const-teapot': ['const-teapot'],
            'const-bunny': ['const-bunny'],
            'const-whale': ['const-whale'],
            'const-moon': ['const-moon'],
            'const-bear': ['const-bear'],
            'const-train': ['const-train']
          },
          friends: {
            'const-teapot': 'const-teapot-pendant',
            'const-bunny': 'const-bunny-pendant',
            'const-whale': 'const-whale-pendant',
            'const-moon': 'const-moon-pendant',
            'const-bear': 'const-bear-pendant',
            'const-train': 'const-train-pendant'
          }
        },
        toys: [{
          id: 'grand-telescope',
          name: 'Grand Brass Telescope',
          x: 2*480, y: 2*520,
          width: 2*220, height: 2*250,
          r: 2*110,
          move: 'const-teapot',
          turns: ['const-teapot', 'const-bunny', 'const-whale', 'const-moon', 'const-bear', 'const-train']
        }]
      }),
      piece('pip', dial, [
        guest('pip', 'Pip', [1020, 1220], 225, ['pip'], ["Every wish came true tonight!", "The stars shine for everyone!"], {lantern: [1020+30, 1220-10]})
      ], {
        'show-scroll': {length: 2.2, show: on('prop-scroll', 0, 2.0), steps: [act('prop-scroll', 'nod', 14, 0, 2.0, [1020, 1220])]},
        'show-prism': {length: 2.2, show: on('prop-prism', 0, 2.0), steps: [act('prop-prism', 'shake', .12, 0, 2.0, [1020, 1220])]},
        'play-musicbox': {length: 2.2, show: on('prop-musicbox', 0, 2.0), steps: [act('prop-musicbox', 'twirl', 2, 0, 2.0, [1020, 1220])]},
        'hug-cub': {length: 3.5, show: on('pip-hug-cub', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-hug-cub', 'nod', 12, 0, 3.2, [1020, 1220])]}
      }),
      piece('star-cub', dial, [
        guest('star-cub', 'The little star cub', [1180, 1180], 135, ['star-cub'], ["I am wishing on falling stars!", "My golden pendant is glowing!"], {tap: 'cub-dance', lantern: [1180+20, 1180-10]})
      ], {
        'cub-dance': {length: 1.8, steps: [act('star-cub', 'hop', 20, 0, 1.8, [1180, 1180])]},
        wish: {
          length: 18.0,
          show: [...on('cub-reach', 0.5, 6.0), ...on('cub-pendant', 6.0, 12.0)],
          hide: on('star-cub', 0.5, 17.5),
          steps: [
            act('cub-reach', 'hop', 24, 0.5, 5.5, [1180, 1180]),
            act('cub-pendant', 'nod', 14, 6.0, 12.0, [1180, 1180])
          ]
        }
      }, {
        lasting: {'cub-pendant': 6.0}
      }),
      piece('meteors', dial, [], {
        burst: {length: 8.0, show: on('meteors', 0, 7.5), steps: [go('meteors', 0, 7.0, [1150, 200], [0], [1, 200, 300, 0, .1])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
