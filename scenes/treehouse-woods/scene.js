// Treehouse Woods (Scene 9)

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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'treehouse-woods/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [watchtower, bridge, square, bakery, balcony] = [1, 2, 3, 4, 5];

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
    ['watchtower-owl', 'Watchtower owl in a nightcap', 1, [310,320], 175, ["The nightcap keeps my ears warm.", "Spotting moths in the canopy!"], 'sway', 'hop'],
    ['lookout-robin', 'Robin on the lookout post', 1, [150,480], 95, ["Wind in my feathers feels sweet.", "Ready to catch the morning breeze!"], 'hop', 'squash'],
    ['bark-nuthatch', 'Nuthatch on the bark wall', 1, [620,240], 85, ["Counting oak leaves upside down.", "Bark is nice and rough today!"], 'doze', 'tip'],
    ['signal-squirrel', 'Grey squirrel with signal flags', 1, [480,460], 135, ["Left flag high, right flag low!", "Signal flags fluttering bright!"], 'walk', 'hide'],
    ['lookout-pigeon', 'Wood pigeon', 1, [260,610], 125, ["Looking for little acorn bugs.", "Magnifying glass shows beetles!"], 'sway', 'spin'],
    ['compass-frog', 'Tree frog on the compass dial', 1, [720,520], 80, ["The dewdrop shines like a jewel.", "Warm morning dew on my tummy!"], 'hop', 'slide'],
    ['weather-chipmunk', 'Chipmunk with a notebook', 1, [410,640], 115, ["Writing weather notes today.", "Watching cloud shapes drift by!"], 'doze', 'up'],
    ['megaphone-jay', 'Blue jay lookout', 1, [690,380], 130, ["Good morning to the whole woods!", "An echo answers from the oaks!"], 'walk', 'wobble'],
    ['tea-mouse', 'Field mouse with a tin mug', 1, [550,680], 90, ["Rosehip tea is piping hot.", "Blowing sweet steam into leaves!"], 'sway', 'nod'],
    ['hiking-hedgehog', 'Hedgehog in hiking boots', 2, [160,920], 125, ["Hiking boots click on the bridge.", "Steady steps across the planks!"], 'hop', 'hop'],
    ['basket-possum', 'Mother possum and two joeys', 2, [340,880], 155, ["Two little joeys in my pouch!", "High-five with tiny curly tails!"], 'doze', 'squash'],
    ['rope-chipmunk', 'Chipmunk on the bridge railing', 2, [510,840], 110, ["Balancing high on the top rope.", "Acrobat hops on the guide rope!"], 'walk', 'tip'],
    ['map-badger', 'Badger tourist', 2, [680,890], 160, ["Where does this forest path go?", "Folding my giant tourist map!"], 'sway', 'hide'],
    ['garland-sparrow', 'Tree sparrow', 2, [230,1120], 85, ["Stringing berries for the birds.", "Berry garland bright and red!"], 'hop', 'spin'],
    ['pack-toad', 'Toad with a pack', 2, [420,1180], 95, ["Giant hop over three planks!", "My knapsack is light and cozy."], 'doze', 'slide'],
    ['scarf-marten', 'Pine marten in a scarf', 2, [600,1140], 140, ["Soft scarf for breezy bridges.", "Steadying the suspension cable."], 'walk', 'up'],
    ['runner-squirrel', 'Red squirrel runner', 2, [280,1380], 120, ["Delivering birchbark parcels!", "Fastest runner in the canopy!"], 'sway', 'wobble'],
    ['inspector-woodpecker', 'Woodpecker inspector', 2, [710,1360], 130, ["Testing bridge timbers with care.", "The oak planks play a tune!"], 'hop', 'nod'],
    ['crier-raven', 'Town crier raven', 3, [960,480], 150, ["Hear ye, hear ye, forest friends!", "Tipping my hat to the village."], 'doze', 'hop'],
    ['porridge-dormouse', 'Dormouse at the community table', 3, [1120,520], 95, ["Stirring porridge for breakfast.", "Big bowl of sweet acorn mash!"], 'walk', 'squash'],
    ['pram-rabbit', 'Mother rabbit with a stroller', 3, [1320,490], 165, ["Three bunnies sleeping cozy.", "Morning walk across the deck."], 'sway', 'tip'],
    ['scroll-mouse', 'Harvest mouse librarian', 3, [950,780], 115, ["Stacking leaf scrolls neatly.", "A quiet story for everyone."], 'hop', 'hide'],
    ['mechanic-raccoon', 'Raccoon mechanic', 3, [1340,790], 145, ["Tightening cogs on the pulley!", "The wheel turns smooth and true."], 'doze', 'spin'],
    ['sunglasses-mole', 'Mole visitor', 3, [910,1020], 120, ["Sunlight is bright up here!", "Adjusting my dark sunglasses."], 'walk', 'slide'],
    ['choir-finches', 'Finches choir', 3, [1360,1030], 100, ["Chirping sweet morning harmony!", "Singing trills with my sister."], 'sway', 'up'],
    ['water-otter', 'Otter with a freshwater bucket', 3, [980,1420], 150, ["Fresh spring water on the wood!", "Belly slide across clean deck!"], 'hop', 'wobble'],
    ['elder-tortoise', 'Tortoise elder', 3, [1310,1400], 110, ["One slow, thoughtful step.", "Smiling at the leafy canopy."], 'doze', 'nod'],
    ['head-baker-squirrel', 'Head squirrel baker', 4, [1620,310], 145, ["Rolling fresh nut pastry dough!", "Flour on my twitchy whiskers!"], 'walk', 'hop'],
    ['apprentice-squirrel', 'Apprentice red squirrel', 4, [1810,260], 130, ["Whisking purple berry cream.", "Tasting a sweet dollop!"], 'sway', 'squash'],
    ['pastry-chipmunk', 'Chipmunk pastry chef', 4, [2020,280], 120, ["Warm acorn cookies on the tray.", "Sweet cinnamon aroma drifts!"], 'hop', 'tip'],
    ['spice-dormouse', 'Dormouse baker', 4, [2200,320], 90, ["Shaking sweet spices on pie.", "A tiny sneeze of spice dust!"], 'doze', 'hide'],
    ['roll-hedgehog', 'Hedgehog delivery boy', 4, [1640,560], 125, ["Warm bread rolls fresh to go!", "One warm roll on my quill!"], 'walk', 'spin'],
    ['tasting-mouse', 'Field mouse tasting assistant', 4, [1840,520], 95, ["A delicious crumb of cake!", "Joyful spin on the counter!"], 'sway', 'slide'],
    ['customer-pigeon', 'Wood pigeon customer', 4, [2030,540], 130, ["Waiting for warm nut muffins.", "Tapping claws for fresh bread."], 'hop', 'up'],
    ['trimmer-weasel', 'Weasel pie trimmer', 4, [2210,560], 140, ["Crimping pie crusts in waves.", "Click-click goes the wheel!"], 'doze', 'wobble'],
    ['eaves-bat', 'Brown bat asleep under the eaves', 4, [1930,110], 95, ["Cozy nap under bakery eaves.", "Wrapped in a berry croissant."], 'walk', 'nod'],
    ['conductor-canary', 'Canary conductor', 5, [1620,940], 95, ["Conducting the forest choir.", "Baton high for the fanfare!"], 'sway', 'hop'],
    ['soloist-goldfinch', 'Goldfinch soloist', 5, [1810,910], 90, ["Singing a soaring sunny solo.", "Melody rings like wind chimes!"], 'hop', 'squash'],
    ['flutist-bluebird', 'Bluebird flutist', 5, [2010,920], 105, ["Sweet flute trills in breeze.", "Swaying on my twig swing."], 'doze', 'tip'],
    ['basket-robin', 'Robin in a rocking basket', 5, [2200,960], 115, ["Sipping seed tea in my basket.", "Rocking gently in the wind."], 'walk', 'hide'],
    ['percussion-thrush', 'Thrush percussionist', 5, [1640,1260], 110, ["Pebbles tapping out rhythm.", "Click-clack on the hollow log."], 'sway', 'spin'],
    ['listener-frog', 'Tree frog listener', 5, [1830,1280], 85, ["Moss cushion is soft and cool.", "Listening to choir harmonies."], 'hop', 'slide'],
    ['dancer-moth', 'Moth dancer', 5, [2030,1240], 90, ["Dancing figures around light.", "Silk wings flutter gracefully."], 'doze', 'up'],
    ['host-chickadee', 'Chickadee welcoming host', 5, [2200,1280], 95, ["Welcome to Birdsong Balcony!", "A seed cracker for our guests."], 'walk', 'wobble'],
    ['muffler-caterpillar', 'Caterpillar spectator', 5, [1920,1480], 65, ["Warm knitted muffler on railing.", "Wiggling in time to music!"], 'sway', 'nod']
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) => {
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['brass-compass', 'Brass pocket compass', 1, 510, 220, 52, "It points the way home.", 'watchtower-owl', "North is right where we sit!"],
    ['wooden-owl', 'Carved wooden owl', 1, 220, 530, 54, "One little owl never hoots.", 'bark-nuthatch', "A handsome twin on my shelf!"],
    ['paper-glider', 'Paper glider', 1, 440, 580, 58, "Folded bark ready to soar.", 'lookout-robin', "Whoosh! Look how it glides."],
    ['feather-chime', 'Feather wind chime', 2, 360, 960, 56, "Feathers that softly ring.", 'pack-toad', "Tinkling tunes in the breeze!"],
    ['pinecone-whistle', 'Pinecone whistle', 2, 540, 1020, 50, "Blow to whistle for wind.", 'rope-chipmunk', "Toot! The breeze answered."],
    ['vine-bracelet', 'Braided vine bracelet', 2, 180, 1260, 48, "Woven green for a wrist.", 'basket-possum', "A pretty green bracelet for me!"],
    ['berry-flask', 'Berry juice flask', 3, 1040, 620, 52, "Sweet juice for brave hops.", 'porridge-dormouse', "Slurp! Ready to leap!"],
    ['clothes-peg', 'Wooden clothes peg', 3, 1240, 680, 46, "One peg holds the laundry.", 'scroll-mouse', "Now my cozy scarf will not fly!"],
    ['feather-quill', 'Spotted feather quill', 3, 1080, 1340, 58, "Striped quill ready to pen.", 'crier-raven', "A fine quill for village notes!"],
    ['walnut-bowl', 'Walnut shell bowl', 4, 1740, 360, 52, "Half a nut makes a dish.", 'head-baker-squirrel', "The walnut bowl fits my sugar!"],
    ['flour-sifter', 'Flour sifter', 4, 2110, 340, 56, "It shakes out soft flour.", 'apprentice-squirrel', "Flour falls like soft snow!"],
    ['acorn-scoop', 'Acorn flour scoop', 4, 1760, 640, 48, "A tiny scoop for nut flour.", 'spice-dormouse', "Nut flour scooped just right!"],
    ['ribbon-cape', 'Silken ribbon cape', 5, 1720, 840, 56, "A bright red flyer cape.", 'conductor-canary', "Spread wings! Up he soars!"],
    ['bird-flute', 'Clay bird flute', 5, 2110, 860, 50, "Clay bird that sings music.", 'conductor-canary', "Tweet! A cheerful clay whistle!"],
    ['suet-ball', 'Hanging suet ball', 5, 1940, 1140, 54, "A round feast for finches.", 'soloist-goldfinch', "The seeds are delicious!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 660, y: 290, width: 50, height: 50, guest: 'lookout-robin', line: "It ticks, but shows no north!"},
    {x: 480, y: 940, width: 48, height: 48, guest: 'rope-chipmunk', line: "Solid wood. No whistle toot!"},
    {x: 1180, y: 720, width: 50, height: 50, guest: 'porridge-dormouse', line: "Do not drink. That is for ink!"},
    {x: 1910, y: 390, width: 46, height: 46, guest: 'apprentice-squirrel', line: "A cup for tea, not for dough!"},
    {x: 1890, y: 880, width: 52, height: 52, guest: 'flutist-bluebird', line: "A pressed leaf! It cannot fly."}
  ];

  const liftScenes = {
    'pass-bluebirds': {layers: ['pass-bluebirds'], friends: 'pass-bluebirds-cape'},
    'pass-badger': {layers: ['pass-badger'], friends: 'pass-badger-cape'},
    'pass-pinecones': {layers: ['pass-pinecones'], friends: 'pass-pinecones-cape'},
    'pass-postman': {layers: ['pass-postman'], friends: 'pass-postman-cape'},
    'pass-hedgehogs': {layers: ['pass-hedgehogs'], friends: 'pass-hedgehogs-cape'},
    'pass-chipmunks': {layers: ['pass-chipmunks'], friends: 'pass-chipmunks-cape'}
  };
  function liftMove(id, extraSteps = []) {
    const s = liftScenes[id];
    return {
      length: 6.0,
      show: [...on('lift-basket', 0, 5.5), ...on(s.layers, 0.5, 4.8)],
      steps: [
        act('pulley-wheel', 'twirl', 3, 0, 5.5, [1160, 650]),
        act('hemp-rope', 'shake', .06, 0, 5.5, [1160, 850]),
        go('lift-basket', 0, 1.8, [1160, 890], [0, 0, 120, 0, .1], [1]),
        ...extraSteps,
        go('lift-basket', 4.5, 1.2, [1160, 890], [0], [1, 0, 120, 0, .1])
      ]
    };
  }

  return {
    id: 'treehouse-woods',
    preview: true,
    scene: 9,
    title: 'Treehouse Woods',
    size: {width: 2304, height: 1536},
    small: 'treehouse-woods/small',
    arrival: {x: 1160, y: 890, across: 1780, plays: {toy: 'pulley-lift', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Treehouse Woods…', start: 'Tap the canopy pulley lift.',
      instructions: 'A sun-dappled treetop village. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole canopy', ending: 'Now the woods are full of joy.', allFound: 'All 15 found!', allThanks: 'The little flyer took flight!'
    },
    places: [
      {id: 1, name: 'Acorn Watchtower', x: 420, y: 360, width: 840, height: 720, outline: [[0, 0], [840, 0], [840, 720], [0, 720]]},
      {id: 2, name: 'Rope Bridge Crossing', x: 420, y: 1128, width: 840, height: 816, outline: [[0, 720], [840, 720], [840, 1536], [0, 1536]]},
      {id: 3, name: 'Village Canopy Square', x: 1150, y: 768, width: 620, height: 1536, outline: [[840, 0], [1460, 0], [1460, 1536], [840, 1536]]},
      {id: 4, name: 'Squirrel Bakery', x: 1882, y: 380, width: 844, height: 760, outline: [[1460, 0], [2304, 0], [2304, 760], [1460, 760]]},
      {id: 5, name: 'Birdsong Balcony', x: 1882, y: 1148, width: 844, height: 776, outline: [[1460, 760], [2304, 760], [2304, 1536], [1460, 1536]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a strawberry hood?', tip: 'Look near the pulley lift.'},
      {find: 'flying-squirrel', all: true, label: 'Help the little flyer', tag: ['Help the','flyer'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'paper-glider', piece: 'pip', move: 'toss-glider', line: "Whoosh! Look how it glides."},
      {find: 'pinecone-whistle', piece: 'pip', move: 'blow-whistle', line: "Toot! The breeze answered."},
      {find: 'berry-flask', piece: 'pip', move: 'sip-flask', line: "Slurp! Ready to leap!"}
    ],
    waits: "The little flyer is nervous.",
    ending: {
      piece: 'flying-squirrel', move: 'soar', duration: 18,
      waitToy: 'pulley-lift',
      calm: 'pulley-lift',
      look: [
        {at: 0, x: 1210, y: 1150, near: 1},
        {at: 4, x: 420, y: 360, near: 1},
        {at: 8, x: 1882, y: 380, near: 1},
        {at: 12, x: 1882, y: 1148, near: 1},
        {at: 16, x: 1152, y: 768}
      ],
      cues: [
        {at: 10, guest: 'flying-squirrel', line: "Now the woods are full of joy."}
      ],
      then: then(
        [1.0, 'pip', 'tie-cape'],
        [4.0, 'pulley-lift', 'pass-bluebirds']
      ),
      dusk: {
        color: 'rgba(50, 70, 30, 0.4)',
        at: 4, for: 6,
        lantern: {picture: 'acorn-lantern', size: 36, from: [1210, 1150], at: 4, for: 6},
        lights: [
          {x: 420, y: 360, r: 130, at: 4},
          {x: 420, y: 1128, r: 130, at: 5},
          {x: 1150, y: 768, r: 150, at: 4},
          {x: 1882, y: 380, r: 130, at: 6},
          {x: 1882, y: 1148, r: 130, at: 5}
        ]
      },
      wear: {
        picture: 'leaf-confetti',
        size: 36,
        at: 12
      }
    },
    postcard: {
      image: 'scenes/treehouse-woods/postcard.webp',
      alt: 'Pip and the little flying squirrel celebrate soaring flight over Treehouse Woods.',
      headline: 'Now the woods are full of joy.',
      text: 'The little flyer took flight!\nThe treetop canopy shines with joy.',
      download: 'Treehouse-Woods.webp'
    },

    pieces: [
      piece('floor', watchtower, [], {}, {sharp: 1}),
      piece('finds', watchtower, [], {}, {finds}),
      piece('egg', bridge, [], {
        wiggle: {length: 1, steps: [act('egg-pinecone', 'shake', .12, 0, 1, [380, 1260])]},
        peek: {length: 1, steps: [go('egg-peek', 0, 1, [380, 1260], [0], [.3, 20, 0, .1], [.7, 20, 0, .1], [1])]},
        reveal: {length: 1.4, steps: [act('egg-seven', 'hop', 24, 0, 1.2, [380, 1260])]}
      }, {
        secrets: [{
          id: 'woods-egg', name: 'One more pinecone', x: 2*380, y: 2*1260, r: 2*40, rest: 'egg-pinecone', blink: 6.5, after: 'egg-seven', again: 'wiggle',
          taps: [{show: 'egg-pinecone', move: 'wiggle'}, {show: 'egg-peek', move: 'peek', shift: [20, -4]}, {show: 'egg-seven', move: 'reveal'}],
          prize: {picture: 'dragon-egg-7', size: 92, at: .5, path: [{at: 0, x: 2*380, y: 2*1260}, {at: .5, x: 2*400, y: 2*1240, size: 1.5, hop: 40}, {at: 1.8, x: 2*400, y: 2*1240, size: 1.5, wobble: .15}, {at: 2.8, x: 2*480, y: 2*1280, size: 1.2, hop: 100, roll: .8}, {at: 4.5, x: 2*700, y: 2*1300, size: 1.2, roll: 3}]}
        }]
      }),
      piece('caterpillar', balcony, [
        guest('aviator-caterpillar', 'Aviator caterpillar', [1780, 1420], 65, ['caterpillar'], ["Ready for high canopy flight!", "Two-leaf salute to the flyers!"], {tap: 'salute'})
      ], {
        salute: {length: 1.8, steps: [act('caterpillar', 'nod', 14, 0, 1.8, [1780, 1420])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('pulley-lift', square, [], {
        'pass-bluebirds': liftMove('pass-bluebirds', [act('pass-bluebirds', 'nod', 16, 2.0, 2.5, [1160, 890])]),
        'pass-badger': liftMove('pass-badger', [act('pass-badger', 'nod', 16, 2.0, 2.5, [1160, 890])]),
        'pass-pinecones': liftMove('pass-pinecones', [act('pass-pinecones', 'nod', 16, 2.0, 2.5, [1160, 890])]),
        'pass-postman': liftMove('pass-postman', [act('pass-postman', 'nod', 16, 2.0, 2.5, [1160, 890])]),
        'pass-hedgehogs': liftMove('pass-hedgehogs', [act('pass-hedgehogs', 'nod', 16, 2.0, 2.5, [1160, 890])]),
        'pass-chipmunks': liftMove('pass-chipmunks', [act('pass-chipmunks', 'nod', 16, 2.0, 2.5, [1160, 890])])
      }, {
        popups: {
          book: 'pulley-lift',
          first: 'pass-bluebirds',
          closed: 'lift-basket',
          open: 'lift-basket',
          scenes: {
            'pass-bluebirds': ['pass-bluebirds'],
            'pass-badger': ['pass-badger'],
            'pass-pinecones': ['pass-pinecones'],
            'pass-postman': ['pass-postman'],
            'pass-hedgehogs': ['pass-hedgehogs'],
            'pass-chipmunks': ['pass-chipmunks']
          },
          friends: {
            'pass-bluebirds': 'pass-bluebirds-cape',
            'pass-badger': 'pass-badger-cape',
            'pass-pinecones': 'pass-pinecones-cape',
            'pass-postman': 'pass-postman-cape',
            'pass-hedgehogs': 'pass-hedgehogs-cape',
            'pass-chipmunks': 'pass-chipmunks-cape'
          }
        },
        toys: [{
          id: 'pulley-lift',
          name: 'Canopy Pulley Lift',
          x: 2*1160, y: 2*890,
          width: 2*210, height: 2*240,
          r: 2*105,
          move: 'pass-bluebirds',
          turns: ['pass-bluebirds', 'pass-badger', 'pass-pinecones', 'pass-postman', 'pass-hedgehogs', 'pass-chipmunks']
        }]
      }),
      piece('pip', square, [
        guest('pip', 'Pip', [1020, 1180], 225, ['pip'], ["Now the woods are full of joy!", "A little flyer spreads wings!"], {lantern: [1020+30, 1180-10]})
      ], {
        'toss-glider': {length: 2.2, show: on('prop-glider', 0, 2.0), steps: [act('prop-glider', 'hop', 30, 0, 2.0, [1020, 1180])]},
        'blow-whistle': {length: 2.2, show: on('prop-whistle', 0, 2.0), steps: [act('prop-whistle', 'shake', .12, 0, 2.0, [1020, 1180])]},
        'sip-flask': {length: 2.2, show: on('prop-flask', 0, 2.0), steps: [act('prop-flask', 'nod', 16, 0, 2.0, [1020, 1180])]},
        'tie-cape': {length: 3.5, show: on('pip-tie-cape', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-tie-cape', 'nod', 12, 0, 3.2, [1020, 1180])]}
      }),
      piece('flying-squirrel', square, [
        guest('flying-squirrel', 'The little flying squirrel', [1210, 1150], 130, ['squirrel'], ["I want to soar with the birds!", "The treetops are wonderful!"], {tap: 'flutter', lantern: [1210+20, 1150-10]})
      ], {
        flutter: {length: 1.8, steps: [act('squirrel', 'shake', .1, 0, 1.8, [1210, 1150])]},
        soar: {
          length: 18.0,
          show: [...on('squirrel-flight', 2.0, 12.0), ...on('squirrel-cape', 14.0, 4.0)],
          hide: on('squirrel', 2.0, 16.0),
          steps: [
            go('squirrel-flight', 2.0, 12.0, [1210, 1150], [0], [.2, -600, -500, 0, .2], [.4, -800, 200, 0, .2], [.6, 400, -400, 0, .2], [.8, 600, 200, 0, .2], [1])
          ]
        }
      }, {
        lasting: {'squirrel-cape': 14.0}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
