// Scene 16 · Honeybee Meadow. Tap the Honeycomb Music Carousel in the cedar
// Hive Tree, and merry woodland friends pop out across six playful meadow scenes!
// Plan: docs/scene-16-honeybee-meadow/.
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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'honeybee-meadow/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [hiveTree, sunflowerPatch, picnicLawn, lavenderBeds, lemonadeStand] = [1, 2, 3, 4, 5];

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
    ['bear-cub-honey-pot', 'Bear cub with a honey pot', 1, [310, 470], 145, ["Sweet clover honey is the best!", "Sticky paws make happy bears."], 'sway', 'hop'],
    ['field-mouse-honey-cake', 'Field mouse with honey cake', 1, [210, 390], 110, ["Fresh clover cakes cooling!", "Warm cinnamon and honey."], 'walk', 'squash'],
    ['woodpecker-hive-trimmer', 'Woodpecker in carpenter cap', 1, [460, 430], 125, ["Tapping the sweet cedar tap!", "Tap tap, the honey flows."], 'hop', 'tip'],
    ['chipmunk-honeycomb-stacker', 'Chipmunk stacking honeycomb', 1, [180, 560], 120, ["Hexagons fit so neatly!", "Six sides of golden comb."], 'doze', 'slide'],
    ['robin-blossom-scout', 'Robin on hollow branch', 1, [580, 520], 110, ["Fresh clover blossoms found!", "The meadow smells like sun."], 'sway', 'spin'],
    ['tree-frog-honey-dipper', 'Tree frog on mossy knot', 1, [390, 610], 115, ["Golden drops drip so slow!", "Sticky toes, sweet honey."], 'walk', 'nod'],
    ['dormouse-wax-candle', 'Dormouse rolling candle', 1, [480, 670], 105, ["Rolling honey-scented wax!", "Warm taper for the evening."], 'hop', 'wobble'],
    ['squirrel-pollen-sifter', 'Squirrel with pollen sieve', 1, [620, 420], 130, ["Golden pollen bright as sun!", "Dusting sweet yellow flour."], 'doze', 'up'],
    ['flying-squirrel-honey-glider', 'Flying squirrel on hive roof', 1, [260, 680], 125, ["Clover breezes from the east!", "Gliding over golden fields."], 'sway', 'hop'],
    ['rabbit-sunflower', 'Rabbit with a sunflower', 2, [890, 340], 140, ["Sunflowers taller than trees!", "Yellow petals tickle my ears."], 'walk', 'squash'],
    ['bat-sunflower', 'Bat roosting under petal', 2, [1120, 260], 115, ["Cozy shade under giant leaves!", "Daytime naps in the petals."], 'hop', 'tip'],
    ['mole-sunflower-trowel', 'Mole digging flowerbed', 2, [980, 460], 125, ["Rich black meadow soil!", "Tall stems need deep roots."], 'doze', 'slide'],
    ['hedgehog-seed-pecker', 'Hedgehog gathering seeds', 2, [1340, 310], 125, ["Plump seeds for our winter jar!", "Crunchy, sweet sun-seeds."], 'sway', 'spin'],
    ['chipmunk-cheek-seeds', 'Chipmunk with puffed cheeks', 2, [1210, 440], 120, ["Room for two more seeds!", "Puffed cheeks cannot whistle."], 'walk', 'nod'],
    ['goldfinch-sunflower-perch', 'Goldfinch on sunflower', 2, [840, 580], 110, ["Sunny yellow feathers shine!", "Singing to the midday sun."], 'hop', 'wobble'],
    ['field-mouse-leaf-ladder', 'Field mouse climbing stem', 2, [1080, 620], 110, ["Climbing to the very top!", "The view is golden from here."], 'doze', 'up'],
    ['shrew-sunflower-parasol', 'Shrew with petal parasol', 2, [1440, 520], 105, ["Petal shade keeps me cool!", "A parasol of yellow silk."], 'sway', 'hop'],
    ['caterpillar-leaf-sleeper', 'Caterpillar on velvet leaf', 2, [1280, 660], 95, ["Velvet leaves are soft beds.", "Chewing clover in the sun."], 'walk', 'squash'],
    ['owl-picnic-basket', 'Owl with a picnic basket', 3, [890, 860], 155, ["Packed with summer treats!", "A delightful meadow picnic."], 'hop', 'tip'],
    ['frog-leaf-parasol', 'Frog with a leaf parasol', 3, [1120, 840], 125, ["Ribbit! Shade by the brook.", "Cool grass and warm sunshine."], 'doze', 'slide'],
    ['grey-hare-teapot', 'Grey hare pouring tea', 3, [1340, 890], 150, ["Chamomile and clover tea!", "A sip of summer flowers."], 'sway', 'spin'],
    ['woodchuck-sandwich-cutter', 'Woodchuck slicing bread', 3, [840, 1020], 145, ["Clover cucumber sandwiches!", "No crusts on my picnic plate."], 'walk', 'nod'],
    ['otter-berry-tosser', 'Otter on picnic blanket', 3, [1030, 1060], 140, ["Plump ripe blueberries!", "Catch it on the first bounce."], 'hop', 'wobble'],
    ['dormouse-napkin-folder', 'Dormouse folding napkins', 3, [1280, 1040], 105, ["Neat yellow fan napkins!", "Manners make the picnic sweet."], 'doze', 'up'],
    ['ferret-picnic-blanket', 'Ferret smoothing rug', 3, [910, 1260], 145, ["Smooth the wrinkles flat!", "Plenty of room on the rug."], 'sway', 'hop'],
    ['badger-strawberry-bowl', 'Badger with strawberries', 3, [1120, 1310], 160, ["Sweet wild strawberries!", "Picked fresh this morning."], 'walk', 'squash'],
    ['robin-crumb-catcher', 'Robin on gingham cloth', 3, [1320, 1280], 110, ["Picnic crumbs taste best!", "Chirp! Happy picnic day."], 'hop', 'tip'],
    ['badger-lavender', 'Badger with lavender', 4, [1640, 290], 160, ["Lavender calms the spirit.", "Purple blooms smell so sweet."], 'doze', 'slide'],
    ['hedgehog-watering-can', 'Hedgehog with water can', 4, [1840, 240], 125, ["Gentle showers for blooms!", "Cool drops on purple spikes."], 'sway', 'spin'],
    ['bumblebee-lavender-dozer', 'Bumblebee on blossom', 4, [2060, 260], 110, ["Buzzzz, sweet summer nectar!", "Pollen baskets full of gold."], 'walk', 'nod'],
    ['wood-mouse-lavender-sachet', 'Wood mouse sewing sachets', 4, [1680, 460], 110, ["Stitching sweet sleep sachets!", "Lavender dreams under pillow."], 'hop', 'wobble'],
    ['shrew-flower-snipper', 'Shrew with herb scissors', 4, [1880, 420], 105, ["Snip snip, three sprigs high!", "Fresh blossoms for the stand."], 'doze', 'up'],
    ['tree-frog-dew-collector', 'Tree frog with dew dropper', 4, [2120, 450], 115, ["Crystal dew from the dawn!", "Clean water for sweet tea."], 'sway', 'hop'],
    ['chipmunk-lavender-ribbon', 'Chipmunk tying ribbons', 4, [1660, 660], 120, ["Violet bows on every bunch!", "Tied tight with satin ribbon."], 'walk', 'squash'],
    ['mole-flowerbed-weeder', 'Mole weeding rows', 4, [1860, 680], 125, ["Tidy rows, healthy flowers!", "The soil breathes easy now."], 'hop', 'tip'],
    ['swallow-lavender-skimmer', 'Swallow skimming blooms', 4, [2080, 640], 120, ["Gliding low on summer winds!", "Sweet scent on every draft."], 'doze', 'slide'],
    ['fox-cub-lemonade-jar', 'Fox cub with lemonade jar', 5, [1640, 890], 145, ["Clink clink! Ice cold lemonade!", "Sweet honey and tart lemons."], 'sway', 'spin'],
    ['raccoon-lemon-squeezer', 'Raccoon at citrus press', 5, [1840, 840], 145, ["Squeezing fresh yellow lemons!", "Tangy drops into the bowl."], 'walk', 'nod'],
    ['beaver-counter-builder', 'Beaver polishing counter', 5, [2060, 860], 150, ["Smooth cedar counter shines!", "Built strong for thirsty cubs."], 'hop', 'wobble'],
    ['field-mouse-mint-sprig', 'Field mouse with mint', 5, [1680, 1060], 110, ["Garden mint smells crisp!", "One green leaf in every cup."], 'doze', 'up'],
    ['woodchuck-ice-bucket', 'Woodchuck with ice bucket', 5, [1880, 1020], 150, ["Cold crystal ice for drinks!", "Keep the pitchers frosty cold."], 'sway', 'hop'],
    ['chipmunk-straw-dispenser', 'Chipmunk with paper straws', 5, [2120, 1050], 120, ["Red and white striped straws!", "Sip your honey lemonade slow."], 'walk', 'squash'],
    ['dormouse-lemonade-bell', 'Dormouse at counter bell', 5, [1660, 1260], 105, ["Ding! Fresh cold drinks ready!", "Step right up to the stand!"], 'hop', 'tip'],
    ['possum-awning-hanger', 'Possum hanging bunting', 5, [1860, 1280], 130, ["Yellow bunting looks festive!", "Tying banners from the roof."], 'doze', 'slide'],
    ['canary-stand-perch', 'Canary on lemonade sign', 5, [2080, 1240], 110, ["One acorn per cold glass!", "Cheep! Sweetest drink in town."], 'sway', 'spin']
  ];

  const hidden = [
    ['golden-honey-dipper', 'Golden honey dipper', 1, 380, 520, 48, 'Who holds the golden dipper?', 'bear-cub-honey-pot', 'Drizzles clover sweetness!'],
    ['carved-honeycomb-tile', 'Carved honeycomb tile', 1, 560, 480, 46, 'Where is the honeycomb tile?', 'chipmunk-honeycomb-stacker', 'Fits the hive wall neatly!'],
    ['beeswax-candle-taper', 'Beeswax candle taper', 1, 220, 620, 46, 'Who needs the beeswax candle?', 'dormouse-wax-candle', 'Glows with honey fragrance!'],
    ['sunflower-glasses', 'Sunflower glasses', 2, 890, 840, 46, 'Who lost sunny petal glasses?', 'rabbit-sunflower', 'Now every sunflower shines!'],
    ['wooden-seed-scoop', 'Wooden seed scoop', 2, 1120, 860, 48, 'Who holds the carved seed scoop?', 'hedgehog-seed-pecker', 'Fills the winter seed sack!'],
    ['striped-garden-twine', 'Striped garden twine', 2, 1340, 920, 46, 'Where is the green twine ball?', 'field-mouse-leaf-ladder', 'Ties tall sunflowers straight!'],
    ['gingham-picnic-cloth', 'Gingham picnic cloth', 3, 890, 1180, 52, 'Where is the red picnic cloth?', 'owl-picnic-basket', 'Spreads across warm green moss!'],
    ['carved-wooden-plate', 'Carved wooden plate', 3, 1120, 1220, 48, 'Who needs a clean wooden plate?', 'woodchuck-sandwich-cutter', 'Holds sweet clover cakes!'],
    ['painted-ceramic-teacup', 'Painted ceramic teacup', 3, 1320, 1140, 46, 'Where is the floral teacup?', 'grey-hare-teapot', 'Pours fragrant clover tea!'],
    ['crescent-moon-garden-lantern', 'Crescent-moon garden lantern', 4, 1640, 280, 50, 'Who holds the moon lantern?', 'badger-lavender', 'Lights purple lavender paths!'],
    ['copper-sprinkler-nozzle', 'Copper sprinkler nozzle', 4, 1860, 320, 46, 'Where is the sprinkler head?', 'hedgehog-watering-can', 'Showers blossoms with dew!'],
    ['embroidered-herb-pouch', 'Embroidered herb pouch', 4, 2080, 260, 48, 'Who dropped the linen sachet?', 'wood-mouse-lavender-sachet', 'Keeps lavender fragrance safe!'],
    ['striped-lemonade-packet', 'Striped lemonade packet', 5, 1640, 1160, 48, 'Who has the lemonade packet?', 'fox-cub-lemonade-jar', 'Stirs up sweet frosty glasses!'],
    ['wooden-citrus-reamer', 'Wooden citrus reamer', 5, 1880, 1220, 46, 'Where is the wooden juicer?', 'raccoon-lemon-squeezer', 'Squeezes fresh yellow lemons!'],
    ['brass-service-bell', 'Brass service bell', 5, 2100, 1180, 46, 'Who rings the counter bell?', 'dormouse-lemonade-bell', 'Chimes cold lemonade is ready!']
  ];
  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24,Math.round(size*.55));
    return {id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2),2*(y-size/2),2*size,2*size]};
  });

  const lookalikes = [
    {x: 420, y: 680, width: 46, height: 46, guest: 'bear-cub-honey-pot', line: 'A pinecone, not the dipper!'},
    {x: 1020, y: 440, width: 46, height: 46, guest: 'rabbit-sunflower', line: 'A yellow leaf, not glasses!'},
    {x: 1240, y: 1280, width: 48, height: 48, guest: 'owl-picnic-basket', line: 'A napkin, not the cloth!'},
    {x: 1780, y: 380, width: 46, height: 46, guest: 'badger-lavender', line: 'A clover blossom, not a lamp!'},
    {x: 1740, y: 1260, width: 44, height: 44, guest: 'fox-cub-lemonade-jar', line: 'A toy block, not lemonade!'}
  ];

  const carouselOrder = ['scene-bee-waggle', 'scene-bear-honey', 'scene-frog-parasol', 'scene-mouse-cake', 'scene-owl-tea', 'scene-sunflower-bloom'];
  function carouselMove(sceneLayer) {
    return {
      length: 5.0,
      show: [...on('carousel-shutters-open', 0.3, 4.2), ...on(sceneLayer, 0.6, 3.6), ...on('carousel-sparkles', 1.0, 3.0)],
      hide: on('carousel-shutters-closed', 0.3, 4.2),
      steps: [
        act('carousel-wheel-spin', 'twirl', 2, 0, 4.8, [420, 880]),
        act('carousel-pendant', 'hop', 16, 0, 4.8, [420, 960]),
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
    id: 'honeybee-meadow',
    preview: true,
    scene: 16,
    title: 'Honeybee Meadow',
    size: {width: 2304, height: 1536},
    small: 'honeybee-meadow/small',
    arrival: {x: 420, y: 880, across: 1780, plays: {toy: 'honeycomb-carousel', at: .8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Buzzing honeybees…',
      start: 'Tap the Honeycomb Carousel.',
      instructions: 'A sunny honeybee meadow under giant sunflowers. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole meadow',
      ending: 'Sweet meadow honey for all!',
      allFound: 'All 15 found!',
      allThanks: 'Look at little Bramble!'
    },
    places: [
      {id: hiveTree, name: 'Hive Tree', x: 390, y: 380, width: 780, height: 760},
      {id: sunflowerPatch, name: 'Sunflower Patch', x: 1160, y: 380, width: 760, height: 760},
      {id: picnicLawn, name: 'Picnic Lawn', x: 1160, y: 1148, width: 760, height: 776},
      {id: lavenderBeds, name: 'Lavender Beds', x: 1922, y: 380, width: 764, height: 760},
      {id: lemonadeStand, name: 'Lemonade Stand', x: 1922, y: 1148, width: 764, height: 776}
    ],
    tasks: [
      {find: 'bramble-bear', talks: true, label: 'Find Bramble the bear cub', tag: ['Find','Bramble'], clue: 'Who wears a daisy sunhat?', tip: 'Look by the picnic lawn.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a strawberry hood?', tip: 'Look by the picnic lawn.'},
      {find: 'bear-cub-honey-pot', all: true, label: 'Gather meadow treasures', tag: ['Gather','treasures'], clue: 'Now find all the meadow things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Bramble will share that soon!',
    steps: [
      {find: 'striped-lemonade-packet', piece: 'bramble-bear', move: 'step-lemonade', line: 'Pip stirs sweet tart lemons.'},
      {find: 'golden-honey-dipper', piece: 'bramble-bear', move: 'step-honey', line: 'Bramble drizzles clover honey.'},
      {find: 'wooden-seed-scoop', piece: 'bramble-bear', move: 'step-seeds', line: 'Pip scoops sweet sun-seeds.'},
      {find: 'crescent-moon-garden-lantern', piece: 'bramble-bear', move: 'step-lantern', line: 'Bramble hangs the evening lamp.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'raise-jar', duration: 18,
      waitToy: 'honeycomb-carousel',
      then: then(
        [0.5, 'bramble-bear', 'cheer-dance'],
        [1.0, 'pollen-canopy', 'glow']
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
        {at: 2.5, chord: [60,67,72], guest: 'pip', line: 'Sweet meadow honey for all!'},
        {at: 7.0, chord: [65,69,72,77]},
        {at: 10.0, chord: [60,64,67,72,76], guest: 'bramble-bear', line: 'Sweet meadow honey for all!', always: true},
        {at: 13.0, chord: [67,71,74]},
        {at: 16.0, chord: [60,65,69,72,77]}
      ],
      hearts: [[2*980, 2*1120, 2.5], [2*1160, 2*1100, 7.5]],
      dusk: {
        at: 6.0, for: 2.0, color: '#fff6d6',
        lights: [
          {x: 1150, y: 750, r: 280, at: 6.0},
          {x: 390, y: 370, r: 220, at: 6.8},
          {x: 1160, y: 370, r: 220, at: 7.6},
          {x: 1922, y: 370, r: 240, at: 8.4},
          {x: 1922, y: 1138, r: 240, at: 9.2}
        ],
        lantern: {picture: 'crescent-moon-garden-lantern', size: 40, glow: 48, from: [420, 880], at: 6.5, for: 3.5}
      },
      wear: {picture: 'sunflower-pin', size: 40, at: 10.0}
    },
    postcard: {
      image: 'scenes/honeybee-meadow/postcard.webp',
      alt: 'Pip and Bramble celebrate under giant sunflowers in Honeybee Meadow.',
      headline: 'Sweet meadow honey for all!',
      text: 'Warm sunshine and buzzing meadow friends.\nHoneybee Meadow glows with sweet golden joy.',
      download: 'Honeybee-Meadow.webp'
    },
    pieces: [
      piece('floor', picnicLawn, [], {}, {sharp: 1}),
      piece('finds', picnicLawn, [], {}, {finds}),
      piece('honeycomb-carousel', hiveTree, [], {
        'scene-bee-waggle': carouselMove('scene-bee-waggle'),
        'scene-bear-honey': carouselMove('scene-bear-honey'),
        'scene-frog-parasol': carouselMove('scene-frog-parasol'),
        'scene-mouse-cake': carouselMove('scene-mouse-cake'),
        'scene-owl-tea': carouselMove('scene-owl-tea'),
        'scene-sunflower-bloom': carouselMove('scene-sunflower-bloom'),
        spin: {length: 0.8, show: on('carousel-wheel-spin', 0, 0.7), hide: on('carousel-shutters-closed', 0, 0.7), steps: [act('carousel-wheel-spin', 'shake', .06, 0, .7, [420, 880])]}
      }, {
        toys: [{
          id: 'honeycomb-carousel', x: 2*420, y: 2*880, width: 2*220, height: 2*240,
          move: 'scene-bee-waggle', turns: carouselOrder, busy: 'spin'
        }]
      }),
      piece('pollen-canopy', picnicLawn, [], {
        glow: {
          length: 12.0,
          show: [...on('pollen-glow', 0, 11.5), ...on('pollen-sparkles', 0.5, 11.0)],
          hide: on('pollen-normal', 0, 11.5),
          steps: [
            act('pollen-glow', 'stretch', .2, 0, 11.5, [1150, 750]),
            act('pollen-sparkles', 'twirl', 3, 0.5, 11.0, [1150, 700])
          ]
        }
      }, {
        lasting: {'pollen-glow': 0}
      }),
      piece('sleepy-ladybug', hiveTree, [
        guest('sleepy-ladybug', 'Sleepy ladybug tucked inside buttercup flower', [680, 680], 45,
          ['sleepy-ladybug'], [], {act: 'doze', shadow: 'sleepy-ladybug-shadow', tap: 'curl'})
      ], {
        curl: {length: 1.8, steps: [act('sleepy-ladybug', 'stretch', -.2, 0, 1.8, [680, 680])]}
      }),
      piece('fuzzy-honeybee', lavenderBeds, [
        guest('fuzzy-honeybee', 'Fuzzy honeybee asleep on lavender pillow', [1620, 940], 50,
          ['fuzzy-honeybee'], [], {act: 'doze', shadow: 'fuzzy-honeybee-shadow', tap: 'peek'})
      ], {
        peek: {length: 1.8, steps: [act('fuzzy-honeybee', 'hop', 16, 0, 1.8, [1620, 940])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1000).sort(byFeet),
      piece('bramble-bear', picnicLawn, [
        guest('bramble-bear', 'Bramble the bear cub', [1160, 1160], 135,
          ['bramble-blanket', 'bramble-bear', 'bramble-dance', 'prop-honey-pot'],
          ['Sweet clover honey is ready!', 'Warm sunshine across the meadow!'],
          {shadow: 'bramble-shadow', act: 'sway', pace: .65, spring: .4, tap: 'sip', wears: [...at(1160, 1070), 0, .85]}
        )
      ], {
        sip: {length: 1.6, steps: [act('bramble-bear', 'nod', 16, 0, 1.5, [1160, 1160])]},
        'step-lemonade': {length: 2.8, steps: [act('bramble-bear', 'hop', 18, 0, 2.6, [1160, 1160])]},
        'step-honey': {length: 2.8, steps: [act('bramble-bear', 'stretch', .18, 0, 2.6, [1160, 1160])]},
        'step-seeds': {length: 2.8, steps: [act('bramble-bear', 'twirl', 1, 0, 2.6, [1160, 1160])]},
        'step-lantern': {length: 2.8, steps: [act('bramble-bear', 'hop', 24, 0, 2.6, [1160, 1160])]},
        'cheer-dance': {
          length: 8.0,
          show: on('bramble-dance', 0, 7.8),
          hide: on('bramble-bear', 0, 7.8),
          steps: [
            act('bramble-dance', 'hop', 22, 0, 7.5, [1160, 1160])
          ]
        }
      }),
      piece('pip', picnicLawn, [
        guest('pip', 'Pip in strawberry hood', [980, 1190], 225,
          ['pip-suitcase', 'pip', 'pip-mason-jar', 'prop-mason-jar'],
          ['Warm sun and buzzing meadow!', 'Sweetest clover honey ever!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(980, 1025), 0, 1.05]}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [980, 1190], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'raise-jar': {
          length: 4.0,
          show: [...on('pip-mason-jar', 0, 3.8), ...on('prop-mason-jar', 0.5, 3.2)],
          hide: on('pip', 0, 3.8),
          steps: [
            act('pip-mason-jar', 'hop', 16, 0, 3.5, [980, 1190]),
            act('prop-mason-jar', 'twirl', 1, 0.5, 3.0, [1000, 1080])
          ]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1000).sort(byFeet)
    ]
  };
})());
