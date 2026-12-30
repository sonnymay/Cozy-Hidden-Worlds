// Lantern Lagoon (Scene 11)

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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'lantern-lagoon/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [landing, shallows, market, bower, reach] = [1, 2, 3, 4, 5];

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
    ['frog-ferryman', 'Frog ferryman', 1, [320,480], 140, ["Punt pole glides on river.", "Welcome aboard the ferry!"], 'sway', 'hop'],
    ['beaver-dockbuilder', 'Beaver dock-builder', 1, [190,560], 150, ["Cedar planks fit snugly.", "Slapping tail to test dock!"], 'hop', 'squash'],
    ['river-rat-sailor', 'River rat in a sailor cap', 1, [460,440], 135, ["Coiling hemp rope neatly.", "Saluting the peaceful river!"], 'doze', 'tip'],
    ['kingfisher-ticket', 'Kingfisher ticket collector', 1, [580,390], 120, ["Star punches on tickets!", "Punching tickets with care."], 'walk', 'hide'],
    ['water-vole-mail', 'Water vole with a mail sack', 1, [250,320], 130, ["Sorting river letters.", "Red paw stamp on mail!"], 'sway', 'spin'],
    ['goose-tourist', 'Goose tourist with luggage', 1, [650,520], 180, ["Wicker luggage packed.", "Happy honk in river breeze!"], 'hop', 'slide'],
    ['treefrog-porter', 'Green treefrog porter', 1, [120,410], 115, ["Balancing luggage cart.", "Hopping over dock posts!"], 'doze', 'up'],
    ['river-toad-conductor', 'River toad conductor', 1, [400,260], 145, ["Throat pouch puffs round.", "Gentle peep for departure!"], 'walk', 'wobble'],
    ['dragonfly-inspector', 'Dragonfly dock inspector', 1, [510,180], 85, ["Measuring water depth.", "Dock inspection complete!"], 'sway', 'nod'],
    ['duck-mother-ducklings', 'Duck mother + ducklings', 2, [340,1180], 160, ["Five ducklings in line.", "Paddling close behind mama."], 'hop', 'hop'],
    ['heron-fisher', 'Heron fisher', 2, [580,940], 200, ["Still as a willow branch.", "Blinking at river ripples."], 'doze', 'squash'],
    ['snail-postman', 'River snail postman', 2, [160,890], 80, ["Gliding along reed stalks.", "Dewdrop letters delivered!"], 'walk', 'tip'],
    ['marsh-harrier-spyglass', 'Marsh harrier with binoculars', 2, [680,1280], 175, ["Peering through the reeds.", "Spotting a baby newt!"], 'sway', 'hide'],
    ['snipe-mudprober', 'Snipe mud-prober', 2, [450,1380], 130, ["Probing soft river mud.", "Found a shiny river clam!"], 'hop', 'spin'],
    ['painted-turtle-sunbather', 'Painted turtle sunbather', 2, [210,1310], 105, ["Warm mossy rock nap.", "Wiggling my webbed feet!"], 'doze', 'slide'],
    ['reed-bunting-singer', 'Reed bunting singer', 2, [310,810], 110, ["Reed flute trills sweet.", "Melody floats on water."], 'walk', 'up'],
    ['water-beetle-paddler', 'Water beetle paddler', 2, [480,1050], 75, ["Rowing sparkling circles.", "Ripples dance on water!"], 'sway', 'wobble'],
    ['newt-goggles-swimmer', 'Newt swimmer in goggles', 2, [120,1120], 95, ["Backstroke across cove.", "Goggles keep water clear!"], 'hop', 'nod'],
    ['otter-boatmender', 'Otter boat-mender', 3, [910,1260], 155, ["Tapping copper rivets.", "Boat hull polished bright!"], 'doze', 'hop'],
    ['sleepy-koala-hammock', 'Sleepy koala in a hammock boat', 3, [1160,1340], 140, ["Swaying in rope hammock.", "Cozy punt snooze at dusk."], 'walk', 'squash'],
    ['porcupine-basket-seller', 'Porcupine basket seller', 3, [840,890], 145, ["Baskets on my quills!", "Willow baskets for trade."], 'sway', 'tip'],
    ['raccoon-fruit-vendor', 'Raccoon fruit vendor', 3, [1030,970], 150, ["Washing purple plums.", "Fruit gleams in the river!"], 'hop', 'hide'],
    ['possum-noodle-cook', 'Possum noodle cook', 3, [1280,1020], 145, ["Stirring warm lotus soup.", "Curly steam rises up!"], 'doze', 'spin'],
    ['chipmunk-snack-trader', 'Chipmunk snack trader', 3, [960,680], 115, ["Toasted seeds for trade.", "Trading snacks on pier!"], 'walk', 'slide'],
    ['river-badger-carpenter', 'River badger carpenter', 3, [1380,870], 160, ["Cedar ribbons curl off.", "Crafting smooth punt seats."], 'sway', 'up'],
    ['calico-cat-houseboat', 'Calico cat aboard a houseboat', 3, [1080,770], 135, ["Patting knitted toy fish.", "Watching ripples swim by."], 'hop', 'wobble'],
    ['cormorant-guardian', 'Cormorant boat guardian', 3, [1460,1220], 170, ["Perched upon boat bow.", "Spreading sleek dark wings."], 'doze', 'nod'],
    ['turtle-elder-teapot', 'Turtle elder with a teapot', 4, [1880,1140], 155, ["Steaming jasmine brew.", "Calm measured tea pour."], 'walk', 'hop'],
    ['crane-dancer', 'Crane dancer', 4, [2110,1080], 195, ["Gliding across pavilion.", "Graceful twilight dance!"], 'sway', 'squash'],
    ['silk-moth-taster', 'Silk moth tea taster', 4, [1740,1010], 100, ["Tasting honeyed dew.", "Velvet antennae flutter!"], 'hop', 'tip'],
    ['red-panda-tea-host', 'Red panda tea host', 4, [1980,1280], 155, ["Cups on cedar tray.", "Balancing striped tail high!"], 'doze', 'hide'],
    ['white-peacock-guest', 'White peacock guest', 4, [2210,1260], 185, ["Fanning white feathers.", "Admiring lagoon view!"], 'walk', 'spin'],
    ['flyingsquirrel-attendant', 'Flying squirrel attendant', 4, [1680,1220], 125, ["Gliding from the rafters.", "Fresh cozy for the pot!"], 'sway', 'slide'],
    ['dormouse-sugar-pot', 'Dormouse in a sugar pot', 4, [1820,890], 90, ["Brown sugar crystal nibble.", "Cozy in bamboo bowl."], 'hop', 'up'],
    ['squirrel-tea-artist', 'Grey squirrel tea artist', 4, [2040,880], 135, ["Whisking creamy matcha.", "Whisking rhythm for tea!"], 'doze', 'wobble'],
    ['treefrog-flute-player', 'Tree frog flute player', 4, [2180,930], 120, ["Bamboo pipe melody.", "Sweet tune across water."], 'walk', 'nod'],
    ['firefly-keeper-mouse', 'Firefly-keeper mouse', 5, [1320,360], 130, ["Opening firefly cage.", "Dancing lights on water!"], 'sway', 'hop'],
    ['willow-warbler-lantern', 'Willow warbler lantern hanger', 5, [1120,240], 110, ["Hanging red lantern.", "Glow on willow bough!"], 'hop', 'squash'],
    ['river-otter-photo', 'River otter photographer', 5, [1510,420], 145, ["Clicking lantern photo.", "Flash puff on the bridge!"], 'doze', 'tip'],
    ['moonlight-moth-guide', 'Moonlight moth guide', 5, [960,160], 95, ["Guiding night flyers.", "Amber glow in willow arch."], 'walk', 'hide'],
    ['harvest-mouse-painter', 'Harvest mouse bridge painter', 5, [1680,480], 115, ["Painting bridge rail red.", "Touching up footbridge!"], 'sway', 'spin'],
    ['weasel-boat-builder', 'Weasel lantern boat builder', 5, [1840,410], 140, ["Fastening paper sails.", "Pine glue holds boat true!"], 'hop', 'slide'],
    ['owl-astronomer-willow', 'Owl astronomer on the willow', 5, [2010,290], 170, ["Checking river stars.", "Lanterns mirror sky!"], 'doze', 'up'],
    ['shrew-candle-lighter', 'Shrew candle-lighter', 5, [1440,220], 105, ["Tapping floating wicks.", "Golden flames alight!"], 'walk', 'wobble'],
    ['glowworm-choir', 'Glow-worm choir on a mossy log', 5, [2170,450], 70, ["Twinkling in harmony.", "Six glow-worms sing soft."], 'sway', 'nod']
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) => {
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['wooden-oar-stripe', 'Wooden oar with a stripe', 1, 240, 620, 65, "An oar with one blue stripe.", 'frog-ferryman', "My spare oar for the ferry!"],
    ['woven-rope-fender', 'Woven rope fender', 1, 490, 540, 52, "Thick rope for boat bumps.", 'beaver-dockbuilder', "The dock stays safe now!"],
    ['carved-frog-whistle', 'Carved wooden frog whistle', 1, 620, 410, 48, "A frog whistle of pine.", 'axolotl-pup', "Peep! A voice for my raft!"],
    ['lily-pad-umbrella', 'Lily-pad umbrella', 2, 380, 1090, 56, "Green leaf to shed rain.", 'duck-mother-ducklings', "Dry feathers for my chicks!"],
    ['bamboo-dragonfly-toy', 'Bamboo dragonfly toy', 2, 610, 1220, 46, "Bamboo wings that balance.", 'marsh-harrier-spyglass', "It spins on my claw tip!"],
    ['folded-lotus-candle', 'Folded lotus candle', 2, 250, 1260, 44, "A pink paper lotus flame.", 'axolotl-pup', "A spark for my boat!"],
    ['brass-boat-bell', 'Brass boat bell', 3, 990, 830, 48, "A shiny bell for boats.", 'otter-boatmender', "Clear chimes for river fog!"],
    ['striped-market-pennant', 'Striped market pennant', 3, 1210, 910, 52, "A red and yellow banner.", 'raccoon-fruit-vendor', "Bright flags for my boat!"],
    ['glazed-ceramic-teacup', 'Glazed ceramic teacup', 3, 1320, 1150, 42, "Clay cup with blue wave.", 'axolotl-pup', "Sweet tea to brave the dark!"],
    ['jar-river-pebbles', 'Jar of river pebbles', 4, 1790, 1160, 50, "Smooth stones in clear glass.", 'turtle-elder-teapot', "The stones keep my heat!"],
    ['embroidered-silk-fan', 'Embroidered silk fan', 4, 2060, 1010, 54, "Silk fan with gold fish.", 'crane-dancer', "My fan for the night dance!"],
    ['sweet-honey-ricecake', 'Sweet honey rice-cake', 4, 1930, 960, 40, "A sweet cake with sesame.", 'red-panda-tea-host', "Sweet treats for tea time!"],
    ['orange-paper-lantern', 'Orange paper lantern', 5, 1560, 310, 58, "Paper globe glowing warm.", 'axolotl-pup', "Now my little boat shines!"],
    ['brass-willow-clasp', 'Brass willow-leaf clasp', 5, 1720, 390, 45, "A leaf clasp of pure brass.", 'willow-warbler-lantern', "My clasp for the lantern!"],
    ['hollow-bamboo-chime', 'Hollow bamboo chime', 5, 1240, 210, 55, "Bamboo tubes that chime.", 'firefly-keeper-mouse', "Soft songs in the breeze!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 310, y: 680, width: 58, height: 58, guest: 'river-rat-sailor', line: "Just firewood for the stove!"},
    {x: 520, y: 1340, width: 45, height: 45, guest: 'snipe-mudprober', line: "Only a hollow river reed!"},
    {x: 1120, y: 860, width: 46, height: 46, guest: 'porcupine-basket-seller', line: "A ring to tie up a boat!"},
    {x: 2150, y: 1190, width: 48, height: 48, guest: 'white-peacock-guest', line: "A paper bird, not a fan!"},
    {x: 1640, y: 240, width: 50, height: 50, guest: 'owl-astronomer-willow', line: "A leaf from the willow bough!"}
  ];

  const wheelScenes = {
    'turtles-tub': {layers: ['turtles-tub'], friends: 'turtles-tub-axolotl'},
    'kingfisher-tea': {layers: ['kingfisher-tea'], friends: 'kingfisher-tea-axolotl'},
    'water-shrew-flotilla': {layers: ['water-shrew-flotilla'], friends: 'water-shrew-flotilla-axolotl'},
    'crowned-carp': {layers: ['crowned-carp'], friends: 'crowned-carp-axolotl'},
    'beaver-juggler': {layers: ['beaver-juggler'], friends: 'beaver-juggler-axolotl'},
    'dragonfly-banner': {layers: ['dragonfly-banner'], friends: 'dragonfly-banner-axolotl'}
  };
  function wheelMove(id, extraSteps = []) {
    const s = wheelScenes[id];
    return {
      length: 6.0,
      show: [...on(s.layers, 0.5, 5.0)],
      steps: [
        act('waterwheel-wheel', 'twirl', 2, 0, 5.5, [820, 710]),
        fade(s.layers, 0, 1, 0.5, 1.2),
        ...extraSteps,
        fade(s.layers, 1, 0, 4.8, 1.0)
      ]
    };
  }

  return {
    id: 'lantern-lagoon',
    preview: true,
    scene: 11,
    title: 'Lantern Lagoon',
    size: {width: 2304, height: 1536},
    small: 'lantern-lagoon/small',
    arrival: {x: 820, y: 710, across: 1780, plays: {toy: 'weeping-willow-waterwheel', at: 0.8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Lantern Lagoon…', start: 'Tap the Weeping Willow Waterwheel.',
      instructions: 'A dusk river lagoon with floating lanterns. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole lagoon', ending: 'Lanterns glow upon the river!', allFound: 'All 15 found!', allThanks: 'The lantern flotilla has sailed!'
    },
    places: [
      {id: 1, name: 'Ferry Landing', x: 390, y: 360, width: 780, height: 720, outline: [[0, 0], [780, 0], [780, 720], [0, 720]]},
      {id: 2, name: 'Reed Shallows', x: 390, y: 1128, width: 780, height: 816, outline: [[0, 720], [780, 720], [780, 1536], [0, 1536]]},
      {id: 3, name: 'Floating Market Pier', x: 1160, y: 1008, width: 760, height: 1056, outline: [[780, 480], [1540, 480], [1540, 1536], [780, 1536]]},
      {id: 4, name: 'Tea Pavilion Bower', x: 1922, y: 1108, width: 764, height: 856, outline: [[1540, 680], [2304, 680], [2304, 1536], [1540, 1536]]},
      {id: 5, name: 'Firefly Reach', x: 1542, y: 340, width: 1524, height: 680, outline: [[780, 0], [2304, 0], [2304, 680], [780, 480]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who has a teal river sash?', tip: 'Look beside the market pier.'},
      {find: 'axolotl-pup', all: true, label: 'Help the axolotl pup', tag: ['Help the','axolotl pup'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'carved-frog-whistle', piece: 'pip', move: 'show-whistle', line: "Pip brings a merry whistle."},
      {find: 'folded-lotus-candle', piece: 'pip', move: 'show-candle', line: "Pip brings a lotus flame."},
      {find: 'glazed-ceramic-teacup', piece: 'pip', move: 'show-teacup', line: "Pip brings a warm teacup."}
    ],
    waits: "The little pup watches the river.",
    ending: {
      piece: 'axolotl-pup', move: 'sail', duration: 18,
      waitToy: 'weeping-willow-waterwheel',
      calm: 'weeping-willow-waterwheel',
      look: [
        {at: 0, x: 1120, y: 1160, near: 1},
        {at: 4, x: 820, y: 710, near: 1},
        {at: 8, x: 1882, y: 375, near: 1},
        {at: 12, x: 1882, y: 1143, near: 1},
        {at: 16, x: 1152, y: 768}
      ],
      cues: [
        {at: 10, guest: 'axolotl-pup', line: "Lanterns glow upon the river!"}
      ],
      then: then(
        [1.0, 'pip', 'wave-pup'],
        [3.0, 'flotilla', 'drift'],
        [5.0, 'weeping-willow-waterwheel', 'turtles-tub']
      ),
      dusk: {
        color: 'rgba(20, 25, 55, 0.5)',
        at: 4, for: 6,
        lantern: {picture: 'lagoon-lantern', size: 36, from: [1120, 1160], at: 4, for: 6},
        lights: [
          {x: 420, y: 370, r: 130, at: 4},
          {x: 420, y: 1138, r: 130, at: 5},
          {x: 1150, y: 768, r: 150, at: 4},
          {x: 1882, y: 375, r: 130, at: 6},
          {x: 1882, y: 1143, r: 130, at: 5}
        ]
      },
      wear: {
        picture: 'pilot-ribbon',
        size: 36,
        at: 12
      }
    },
    postcard: {
      image: 'scenes/lantern-lagoon/postcard.webp',
      alt: 'Pip and the little axolotl pup celebrate floating lanterns on Lantern Lagoon.',
      headline: 'Lanterns glow upon the river!',
      text: 'The lantern flotilla has sailed!\nThe peaceful lagoon glows warm with light.',
      download: 'Lantern-Lagoon.webp'
    },

    pieces: [
      piece('floor', landing, [], {}, {sharp: 1}),
      piece('finds', landing, [], {}, {finds}),
      piece('river-snail', landing, [
        guest('river-snail', 'Sleepy River Snail', [540, 660], 75, ['river-snail'], ["Peeking from porcelain teacup.", "Leaving a shiny pearl trail!"], {tap: 'wiggle'})
      ], {
        wiggle: {length: 1.8, steps: [act('river-snail', 'nod', 12, 0, 1.8, [540, 660])]}
      }),
      piece('duckling-floatie', market, [
        guest('duckling-floatie', 'Duckling in watermelon floatie', [1420, 1380], 90, ['duckling-floatie'], ["Paddling my watermelon ring!", "Splashing ripples under pier!"], {tap: 'paddle'})
      ], {
        paddle: {length: 1.8, steps: [act('duckling-floatie', 'hop', 20, 0, 1.8, [1420, 1380])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('weeping-willow-waterwheel', market, [], {
        'turtles-tub': wheelMove('turtles-tub', [act('turtles-tub', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'kingfisher-tea': wheelMove('kingfisher-tea', [act('kingfisher-tea', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'water-shrew-flotilla': wheelMove('water-shrew-flotilla', [act('water-shrew-flotilla', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'crowned-carp': wheelMove('crowned-carp', [act('crowned-carp', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'beaver-juggler': wheelMove('beaver-juggler', [act('beaver-juggler', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'dragonfly-banner': wheelMove('dragonfly-banner', [act('dragonfly-banner', 'nod', 14, 1.5, 3.0, [820, 710])])
      }, {
        popups: {
          book: 'weeping-willow-waterwheel',
          first: 'turtles-tub',
          scenes: {
            'turtles-tub': ['turtles-tub'],
            'kingfisher-tea': ['kingfisher-tea'],
            'water-shrew-flotilla': ['water-shrew-flotilla'],
            'crowned-carp': ['crowned-carp'],
            'beaver-juggler': ['beaver-juggler'],
            'dragonfly-banner': ['dragonfly-banner']
          },
          friends: {
            'turtles-tub': 'turtles-tub-axolotl',
            'kingfisher-tea': 'kingfisher-tea-axolotl',
            'water-shrew-flotilla': 'water-shrew-flotilla-axolotl',
            'crowned-carp': 'crowned-carp-axolotl',
            'beaver-juggler': 'beaver-juggler-axolotl',
            'dragonfly-banner': 'dragonfly-banner-axolotl'
          }
        },
        toys: [{
          id: 'weeping-willow-waterwheel',
          name: 'Weeping Willow Waterwheel',
          x: 2*820, y: 2*710,
          width: 2*190, height: 2*210,
          r: 2*100,
          move: 'turtles-tub',
          turns: ['turtles-tub', 'kingfisher-tea', 'water-shrew-flotilla', 'crowned-carp', 'beaver-juggler', 'dragonfly-banner']
        }]
      }),
      piece('pip', market, [
        guest('pip', 'Pip', [980, 1190], 225, ['pip'], ["Lanterns glow upon the river!", "The peaceful water shines!"], {lantern: [980+30, 1190-10]})
      ], {
        'show-whistle': {length: 2.2, show: on('prop-whistle', 0, 2.0), steps: [act('prop-whistle', 'nod', 14, 0, 2.0, [980, 1190])]},
        'show-candle': {length: 2.2, show: on('prop-candle', 0, 2.0), steps: [act('prop-candle', 'shake', .12, 0, 2.0, [980, 1190])]},
        'show-teacup': {length: 2.2, show: on('prop-teacup', 0, 2.0), steps: [act('prop-teacup', 'twirl', 2, 0, 2.0, [980, 1190])]},
        'wave-pup': {length: 3.5, show: on('pip-wave', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-wave', 'nod', 12, 0, 3.2, [980, 1190])]}
      }),
      piece('axolotl-pup', market, [
        guest('axolotl-pup', 'The little axolotl pup', [1120, 1160], 135, ['axolotl-pup'], ["My little raft is ready!", "Golden pilot ribbon on vest!"], {tap: 'pup-dance', lantern: [1120+20, 1160-10]})
      ], {
        'pup-dance': {length: 1.8, steps: [act('axolotl-pup', 'hop', 20, 0, 1.8, [1120, 1160])]},
        sail: {
          length: 18.0,
          show: [...on('pup-sail', 0.5, 6.0), ...on('pup-wave', 6.0, 12.0)],
          hide: on('axolotl-pup', 0.5, 17.5),
          steps: [
            act('pup-sail', 'hop', 24, 0.5, 5.5, [1120, 1160]),
            act('pup-wave', 'nod', 14, 6.0, 12.0, [1120, 1160])
          ]
        }
      }, {
        lasting: {'pup-wave': 6.0}
      }),
      piece('flotilla', market, [], {
        drift: {length: 8.0, show: on('flotilla', 0, 7.5), steps: [go('flotilla', 0, 7.0, [1150, 750], [0], [1, 200, 150, 0, .1])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
