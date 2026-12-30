// Moonlit Greenhouse (Scene 12)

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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'greenhouse/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [pottingBench, succulentTerrace, centralFountain, nightBower, harvestTrellis] = [1, 2, 3, 4, 5];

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
    ['hedgehog-gardener', 'Hedgehog gardener', 1, [310,470], 145, ["Pruning dry leaves carefully.", "Wiping shears on my apron!"], 'sway', 'hop'],
    ['mole-seedpacket', 'Mole with a seed packet', 1, [190,560], 130, ["Paper packet with red stripes.", "Seeds tucked under the bench!"], 'hop', 'squash'],
    ['robin-seed-sorter', 'Robin seed-sorter', 1, [460,430], 115, ["Sorting shiny pumpkin seeds.", "Ticking bill against iron!"], 'doze', 'tip'],
    ['shrew-potting-assistant', 'Shrew potting assistant', 1, [580,390], 105, ["Filling small pots with loam.", "Tamping rich dark soil down!"], 'walk', 'hide'],
    ['dormouse-flowerpot-sleeper', 'Dormouse in a flower pot', 1, [250,330], 95, ["Curled inside a terracotta pot.", "Fast asleep until morning!"], 'sway', 'spin'],
    ['badger-compost-master', 'Badger compost master', 1, [660,520], 170, ["Checking warm compost bins.", "Turning the rich black loam!"], 'hop', 'slide'],
    ['chipmunk-garden-twine', 'Chipmunk with garden twine', 1, [120,410], 115, ["Holding spool of jute twine.", "Twine tied with neat bows!"], 'doze', 'up'],
    ['toad-bench-sleeper', 'Toad under the bench', 1, [410,270], 130, ["Cool shade beneath the bench.", "Blinking at evening stars!"], 'walk', 'wobble'],
    ['fieldmouse-calligraphy', 'Field mouse with plant tags', 1, [510,190], 110, ["Writing neat plant labels.", "Inking tiny wooden stakes!"], 'sway', 'nod'],
    ['snail-babypot', 'Snail with a baby plant pot', 2, [330,1180], 90, ["Riding a thimble flowerpot.", "Leaving a shiny silver trail!"], 'hop', 'hop'],
    ['bat-tinypot', 'Bat with a tiny plant pot', 2, [570,940], 135, ["Hanging upside down neatly.", "Peeking into a baby planter!"], 'doze', 'squash'],
    ['chameleon-succulent', 'Chameleon sun-seeker', 2, [160,910], 110, ["Blending with jade rosettes.", "Changing shades with petals!"], 'walk', 'tip'],
    ['harvestmouse-cactus', 'Harvest mouse on a cactus pad', 2, [680,1270], 120, ["Perched on a prickly pad.", "Nibbling tiny yellow fruit!"], 'sway', 'hide'],
    ['gecko-dewdrop-collector', 'Gecko dewdrop collector', 2, [440,1370], 100, ["Sticky toes grip wet glass.", "Catching cold mineral dew!"], 'hop', 'spin'],
    ['tortoise-terrarium-inspector', 'Tortoise terrarium inspector', 2, [210,1320], 125, ["Slow rounds along terrace.", "Polishing smooth moonstones!"], 'doze', 'slide'],
    ['treefrog-jadeleaf', 'Tree frog on a jade leaf', 2, [310,810], 95, ["Resting on a jade leaf.", "Puffing up green throat!"], 'walk', 'up'],
    ['woodmouse-pebbles', 'Wood mouse with plant pebbles', 2, [480,1060], 115, ["Arranging white moonstones.", "Paving paths around cactus!"], 'sway', 'wobble'],
    ['grasshopper-polisher', 'Grasshopper leaf-polisher', 2, [120,1130], 85, ["Buffing thick aloe leaves.", "Rubbing antennae clean!"], 'hop', 'nod'],
    ['frog-watering-apron', 'Frog in a watering apron', 3, [910,1260], 140, ["Watering can filled to brim.", "Sprinkling thirsty ferns!"], 'doze', 'hop'],
    ['fieldmouse-wheelbarrow', 'Field mouse with a wheelbarrow', 3, [1160,1340], 125, ["Wheeling moss to the pool.", "Balancing a heavy load!"], 'walk', 'squash'],
    ['otter-fountain-keeper', 'Otter fountain caretaker', 3, [840,900], 150, ["Washing fresh mint bundles.", "Splashing cool fountain mist!"], 'sway', 'tip'],
    ['dragonfly-mist-pilot', 'Dragonfly fountain pilot', 3, [1030,970], 85, ["Hovering over the fountain.", "Wings shimmer in moonlight!"], 'hop', 'hide'],
    ['waterbeetle-coach', 'Water beetle swimming coach', 3, [1280,1020], 80, ["Teaching snails how to swim.", "Blowing tiny river bubbles!"], 'doze', 'spin'],
    ['kingfisher-fountain-rim', 'Kingfisher on the fountain rim', 3, [960,680], 120, ["Perched on carved stone lily.", "Preening blue wing feathers!"], 'walk', 'slide'],
    ['newt-fountain-diver', 'Newt fountain diver', 3, [1380,880], 105, ["Sunken ledge dive practice.", "Splashing drops on lily pads!"], 'sway', 'up'],
    ['duckling-floating-candle', 'Duckling with a waterlily leaf', 3, [1080,770], 95, ["Paddling with a waterlily leaf.", "Guiding a tiny floating glow!"], 'hop', 'wobble'],
    ['pondsnail-plinth', 'Pond snail on the stone plinth', 3, [1460,1220], 75, ["Gliding along carved stone.", "Resting by fountain spray!"], 'doze', 'nod'],
    ['owl-night-gardener', 'Owl night gardener', 4, [1870,1140], 170, ["Watching over midnight blooms.", "Adjusting round spectacles!"], 'walk', 'hop'],
    ['luna-moth-pollinator', 'Luna moth pollinator', 4, [2110,1080], 115, ["Emerald wings in the air.", "Trailing glowing silver dust!"], 'sway', 'squash'],
    ['silkmoth-weaver', 'Silk moth weaver', 4, [1740,1010], 100, ["Spinning soft white cocoon.", "Weaving delicate silk lace!"], 'hop', 'tip'],
    ['treefrog-bower-singer', 'Tree frog bower singer', 4, [1980,1280], 115, ["Singing sweet evening tune.", "Catching moonlit dew drops!"], 'doze', 'hide'],
    ['white-ferret-nightcap', 'White ferret in a nightcap', 4, [2210,1260], 160, ["Snug in tassel sleeping cap.", "Yawns among jasmine vines!"], 'walk', 'spin'],
    ['flyingsquirrel-bower', 'Flying squirrel night visitor', 4, [1680,1220], 130, ["Gliding from bower rafter.", "Landing softly on a branch!"], 'sway', 'slide'],
    ['dormouse-nectar-sipper', 'Dormouse on the moonflower', 4, [1820,890], 95, ["Sipping sweet moonflower drops.", "Licking sticky front paws!"], 'hop', 'up'],
    ['greyhare-botanist', 'Grey hare night reader', 4, [2040,880], 165, ["Reading an ancient plant book.", "Studying star-bloom petals!"], 'doze', 'wobble'],
    ['canary-night-watch', 'Canary night watchman', 4, [2180,930], 110, ["Guarding nocturnal blossoms.", "Tucking head under wing!"], 'walk', 'nod'],
    ['rabbit-carrots', 'Rabbit with carrots', 5, [1320,360], 160, ["Harvesting crunchy carrots.", "Twitching nose at sweet tops!"], 'sway', 'hop'],
    ['badger-tomatoes', 'Badger with tomatoes', 5, [1120,240], 165, ["Checking ripe cherry tomatoes.", "Heavy basket full of fruit!"], 'hop', 'squash'],
    ['woodchuck-vine-trainer', 'Woodchuck vine trainer', 5, [1510,420], 145, ["Guiding climbing melon vines.", "Tying loose tendrils safe!"], 'doze', 'tip'],
    ['guineapig-lettuce', 'Guinea pig lettuce inspector', 5, [960,160], 110, ["Inspecting crisp lettuce heads.", "Wheeking at tender leaves!"], 'walk', 'hide'],
    ['skunk-strawberry-picker', 'Striped skunk strawberry picker', 5, [1680,480], 140, ["Picking sweet wild berries.", "Gentle paws among briars!"], 'sway', 'spin'],
    ['porcupine-pea-sheller', 'Porcupine pea sheller', 5, [1840,410], 140, ["Shelling sweet garden peas.", "Popping pods with my quills!"], 'hop', 'slide'],
    ['groundhog-melon-tapper', 'Groundhog melon tapper', 5, [2010,290], 150, ["Tapping striped watermelons.", "Listening for ripe hollow thud!"], 'doze', 'up'],
    ['fieldmouse-cucumber-guard', 'Field mouse cucumber guard', 5, [1440,220], 105, ["Standing watch by cucumbers.", "Saluting passing snails!"], 'walk', 'wobble'],
    ['treefrog-tomato-sponge', 'Tree frog on tomato trellis', 5, [2170,450], 110, ["Moistening tomato roots.", "Soaking in cool leaf dew!"], 'sway', 'nod']
  ];

  const others = crowd.map(([id, name, placeId, feet, height, says, habit, joke]) => {
    const len = jokeLengths[joke] || 1.8;
    return piece(id, placeId, [
      guest(id, name, feet, height, [id], says, {act: habit, tap: joke, lantern: [feet[0]+15, feet[1]-15]})
    ], {
      [joke]: {length: len, steps: [jokes[joke](id, feet)]}
    });
  });

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];

  const hidden = [
    ['striped-seed-packet', 'Striped seed packet', 1, 240, 620, 48, "Paper pouch with red stripes.", 'mole-seedpacket', "Sweet pumpkin seeds to sow!"],
    ['wooden-potting-dibber', 'Wooden potting dibber', 1, 490, 530, 52, "Turned wood for seed holes.", 'hedgehog-gardener', "The right tool for deep holes!"],
    ['brass-garden-trowel', 'Brass garden trowel', 1, 620, 410, 50, "A shiny trowel of brass.", 'dormouse-sprout', "Soft earth for my seed!"],
    ['terracotta-pot-sprout', 'Terracotta pot with a sprout', 2, 380, 1100, 54, "One clay pot has green leaves.", 'snail-babypot', "My little seedling has a home!"],
    ['glowing-moonstone-pebble', 'Glowing moonstone pebble', 2, 610, 1220, 44, "A stone that glows in blue.", 'gecko-dewdrop-collector', "Cool starlight for my roots!"],
    ['woven-raffia-plant-tie', 'Woven raffia plant tie', 2, 250, 1260, 46, "Twisted grass to stake vines.", 'harvestmouse-cactus', "Safe ties for climbing stems!"],
    ['golden-watering-can', 'Golden watering can', 3, 990, 830, 58, "A shiny can for sweet water.", 'frog-watering-apron', "Gold rain for thirsty leaves!"],
    ['carved-frog-fountain-spout', 'Carved frog fountain spout', 3, 1210, 910, 52, "A stone frog that spits dew.", 'dormouse-sprout', "Sweet water from the pool!"],
    ['floating-glass-mist-orb', 'Floating glass mist orb', 3, 1320, 1150, 48, "Glass ball in cool ripples.", 'otter-fountain-keeper', "It catches the fountain mist!"],
    ['round-gardening-glasses', 'Round gardening glasses', 4, 1790, 1160, 46, "Round lenses in brass wire.", 'owl-night-gardener', "Now night blooms are sharp!"],
    ['crescent-moon-plant-marker', 'Crescent-moon plant marker', 4, 2060, 1010, 52, "A silver crescent on a stem.", 'luna-moth-pollinator', "The mark of the night flower!"],
    ['silver-night-bloom-bell', 'Silver night-bloom bell', 4, 1930, 960, 42, "Silver bell that chimes soft.", 'dormouse-sprout', "A song to wake the bloom!"],
    ['painted-wooden-plant-stake', 'Painted wooden plant stake', 5, 1560, 310, 56, "Painted marker of red wood.", 'badger-tomatoes', "Marks my sweetest tomatoes!"],
    ['mini-brass-garden-shears', 'Miniature brass garden shears', 5, 1720, 390, 44, "Tiny snips for green stems.", 'rabbit-carrots', "Sharp snips for carrot tops!"],
    ['velvet-seed-saving-envelope', 'Velvet seed-saving envelope', 5, 1240, 210, 42, "Dark velvet pouch for seeds.", 'dormouse-sprout', "The starry sprout unfolds!"]
  ];

  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 310, y: 680, width: 55, height: 55, guest: 'shrew-potting-assistant', line: "For grinding herbs, not seeds!"},
    {x: 520, y: 1340, width: 45, height: 45, guest: 'tortoise-terrarium-inspector', line: "Just dry chalk, no blue glow!"},
    {x: 1120, y: 860, width: 48, height: 48, guest: 'newt-fountain-diver', line: "A closed stone flower bud!"},
    {x: 2150, y: 1190, width: 46, height: 46, guest: 'greyhare-botanist', line: "Wire for vines, no glass here!"},
    {x: 1640, y: 240, width: 52, height: 52, guest: 'woodchuck-vine-trainer', line: "Just kindling for the stove!"}
  ];

  const fountainScenes = {
    'frogs-tub': {layers: ['frogs-tub'], friends: 'frogs-tub-bloom'},
    'chameleon-wand': {layers: ['chameleon-wand'], friends: 'chameleon-wand-bloom'},
    'moles-pots': {layers: ['moles-pots'], friends: 'moles-pots-bloom'},
    'slippers-bee': {layers: ['slippers-bee'], friends: 'slippers-bee-bloom'},
    'hedgehog-pots': {layers: ['hedgehog-pots'], friends: 'hedgehog-pots-bloom'},
    'snails-race': {layers: ['snails-race'], friends: 'snails-race-bloom'}
  };
  function fountainMove(id, extraSteps = []) {
    const s = fountainScenes[id];
    return {
      length: 6.0,
      show: [...on(s.layers, 0.5, 5.0)],
      steps: [
        act('fountain-lily', 'twirl', 2, 0, 5.5, [820, 710]),
        fade(s.layers, 0, 1, 0.5, 1.2),
        ...extraSteps,
        fade(s.layers, 1, 0, 4.8, 1.0)
      ]
    };
  }

  return {
    id: 'greenhouse',
    preview: true,
    scene: 12,
    title: 'Moonlit Greenhouse',
    size: {width: 2304, height: 1536},
    small: 'greenhouse/small',
    arrival: {x: 820, y: 710, across: 1780, plays: {toy: 'whispering-lily-fountain', at: 0.8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Moonlit Greenhouse…', start: 'Tap the Whispering Lily Fountain.',
      instructions: 'A peaceful moonlit greenhouse with glowing night blooms. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole greenhouse', ending: 'Moonlit petals bloom and glow!', allFound: 'All 15 found!', allThanks: 'The Star-Lily has bloomed!'
    },
    places: [
      {id: 1, name: 'Potting Shed Bench', x: 390, y: 370, width: 780, height: 740, outline: [[0, 0], [780, 0], [780, 740], [0, 740]]},
      {id: 2, name: 'Succulent Terrace', x: 390, y: 1138, width: 780, height: 796, outline: [[0, 740], [780, 740], [780, 1536], [0, 1536]]},
      {id: 3, name: 'Central Fountain', x: 1160, y: 1008, width: 760, height: 1056, outline: [[780, 480], [1540, 480], [1540, 1536], [780, 1536]]},
      {id: 4, name: 'Night Bloom Bower', x: 1922, y: 1108, width: 764, height: 856, outline: [[1540, 680], [2304, 680], [2304, 1536], [1540, 1536]]},
      {id: 5, name: 'Harvest Trellis Corner', x: 1542, y: 340, width: 1524, height: 680, outline: [[780, 0], [2304, 0], [2304, 680], [780, 480]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a botanical apron?', tip: 'Look near the central pool.'},
      {find: 'dormouse-sprout', all: true, label: 'Help the little dormouse', tag: ['Help the','dormouse'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'brass-garden-trowel', piece: 'pip', move: 'show-trowel', line: "Pip loosens the rich soil."},
      {find: 'carved-frog-fountain-spout', piece: 'pip', move: 'show-spout', line: "Pip brings cool fountain dew."},
      {find: 'silver-night-bloom-bell', piece: 'pip', move: 'show-bell', line: "Pip rings the silver bell."}
    ],
    waits: "The little sprout waits for dew.",
    ending: {
      piece: 'dormouse-sprout', move: 'bloom', duration: 18,
      waitToy: 'whispering-lily-fountain',
      calm: 'whispering-lily-fountain',
      look: [
        {at: 0, x: 1120, y: 1160, near: 1},
        {at: 4, x: 820, y: 710, near: 1},
        {at: 8, x: 1922, y: 1108, near: 1},
        {at: 12, x: 1542, y: 340, near: 1},
        {at: 16, x: 1152, y: 768}
      ],
      cues: [
        {at: 10, guest: 'dormouse-sprout', line: "Moonlit petals bloom and glow!"}
      ],
      then: then(
        [1.0, 'pip', 'wave-dormouse'],
        [3.0, 'motes', 'drift'],
        [5.0, 'whispering-lily-fountain', 'frogs-tub']
      ),
      wear: {picture: 'star-flower', size: 36, at: 10},
      dusk: {
        lantern: {picture: 'greenhouse-lantern', width: 28, height: 48, from: [1152, 768], at: 0.5, for: 17.5}
      }
    },
    postcard: {
      image: 'scenes/greenhouse/postcard.webp',
      alt: 'Pip and the little dormouse celebrate the Star-Lily bloom in the moonlit greenhouse.',
      headline: 'The Star-Lily Blooms!',
      text: 'Beneath the moonlit glass panes, the rare Star-Lily has opened its glowing petals.',
      download: 'Moonlit-Greenhouse.webp'
    },

    pieces: [
      piece('floor', pottingBench, [], {}, {sharp: 1}),
      piece('finds', pottingBench, [], {}, {finds}),
      piece('sleepy-moth', nightBower, [
        guest('sleepy-moth', 'Sleepy Moth in cocoon', [1620, 1310], 75, ['sleepy-moth'], ["Snug in cocoon sleeping bag.", "Dreaming of moonlit pollen!"], {tap: 'flutter'})
      ], {
        flutter: {length: 1.8, steps: [act('sleepy-moth', 'shake', .12, 0, 1.8, [1620, 1310])]}
      }),
      piece('toad-terrarium', centralFountain, [
        guest('toad-terrarium', 'Toad in teacup terrarium', [880, 1420], 90, ['toad-terrarium'], ["Resting in mossy teacup.", "Watching the fountain droplets!"], {tap: 'blink'})
      ], {
        blink: {length: 1.8, steps: [act('toad-terrarium', 'nod', 12, 0, 1.8, [880, 1420])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('whispering-lily-fountain', centralFountain, [], {
        'frogs-tub': fountainMove('frogs-tub', [act('frogs-tub', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'chameleon-wand': fountainMove('chameleon-wand', [act('chameleon-wand', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'moles-pots': fountainMove('moles-pots', [act('moles-pots', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'slippers-bee': fountainMove('slippers-bee', [act('slippers-bee', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'hedgehog-pots': fountainMove('hedgehog-pots', [act('hedgehog-pots', 'nod', 14, 1.5, 3.0, [820, 710])]),
        'snails-race': fountainMove('snails-race', [act('snails-race', 'nod', 14, 1.5, 3.0, [820, 710])])
      }, {
        popups: {
          book: 'whispering-lily-fountain',
          first: 'frogs-tub',
          scenes: {
            'frogs-tub': ['frogs-tub'],
            'chameleon-wand': ['chameleon-wand'],
            'moles-pots': ['moles-pots'],
            'slippers-bee': ['slippers-bee'],
            'hedgehog-pots': ['hedgehog-pots'],
            'snails-race': ['snails-race']
          },
          friends: {
            'frogs-tub': 'frogs-tub-bloom',
            'chameleon-wand': 'chameleon-wand-bloom',
            'moles-pots': 'moles-pots-bloom',
            'slippers-bee': 'slippers-bee-bloom',
            'hedgehog-pots': 'hedgehog-pots-bloom',
            'snails-race': 'snails-race-bloom'
          }
        },
        toys: [{
          id: 'whispering-lily-fountain',
          name: 'Whispering Lily Fountain',
          x: 2*820, y: 2*710,
          width: 2*200, height: 2*220,
          r: 2*105,
          move: 'frogs-tub',
          turns: ['frogs-tub', 'chameleon-wand', 'moles-pots', 'slippers-bee', 'hedgehog-pots', 'snails-race']
        }]
      }),
      piece('pip', centralFountain, [
        guest('pip', 'Pip', [980, 1190], 225, ['pip'], ["Moonlit petals bloom and glow!", "The peaceful greenhouse shines!"], {lantern: [980+30, 1190-10]})
      ], {
        'show-trowel': {length: 2.2, show: on('prop-trowel', 0, 2.0), steps: [act('prop-trowel', 'nod', 14, 0, 2.0, [980, 1190])]},
        'show-spout': {length: 2.2, show: on('prop-spout', 0, 2.0), steps: [act('prop-spout', 'shake', .12, 0, 2.0, [980, 1190])]},
        'show-bell': {length: 2.2, show: on('prop-bell', 0, 2.0), steps: [act('prop-bell', 'twirl', 2, 0, 2.0, [980, 1190])]},
        'wave-dormouse': {length: 3.5, show: on('pip-wave', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-wave', 'nod', 12, 0, 3.2, [980, 1190])]}
      }),
      piece('dormouse-sprout', centralFountain, [
        guest('dormouse-sprout', 'The little dormouse sprout-keeper', [1120, 1160], 135, ['dormouse-sprout'], ["My starry sprout is ready!", "Watching the gentle pool mist!"], {tap: 'dormouse-dance', lantern: [1120+20, 1160-10]})
      ], {
        'dormouse-dance': {length: 1.8, steps: [act('dormouse-sprout', 'hop', 20, 0, 1.8, [1120, 1160])]},
        bloom: {
          length: 18.0,
          show: [...on('sprout-bloom', 0.5, 6.0), ...on('dormouse-hug', 6.0, 12.0)],
          hide: on('dormouse-sprout', 0.5, 17.5),
          steps: [
            act('sprout-bloom', 'hop', 24, 0.5, 5.5, [1120, 1160]),
            act('dormouse-hug', 'nod', 14, 6.0, 12.0, [1120, 1160])
          ]
        }
      }, {
        lasting: {'dormouse-hug': 6.0}
      }),
      piece('motes', centralFountain, [], {
        drift: {length: 8.0, show: on('motes', 0, 7.5), steps: [go('motes', 0, 7.0, [1150, 750], [0], [1, 200, 150, 0, .1])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
