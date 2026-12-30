// Scene 17 · Autumn Orchard Barn. Tap the Apple Press Music Mill in the cedar
// Cider Press Shed, and merry woodland friends pop out across six playful harvest scenes!
// Plan: docs/scene-17-autumn-orchard-barn/.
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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'autumn-orchard-barn/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [orchardRows, bigRedBarn, ciderPressShed, pumpkinPatch, hayloftPicnic] = [1, 2, 3, 4, 5];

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
    ['bear-cub-apple-basket', 'Bear cub with an apple basket', 1, [310, 470], 145, ["Crisp autumn apples smell sweet!", "Three full baskets picked today!"], 'sway', 'hop'],
    ['hedgehog-wooden-ladder', 'Hedgehog with a wooden ladder', 1, [210, 390], 125, ["Reaching for the top red apple!", "Steady paws on every rung!"], 'walk', 'squash'],
    ['bat-tiny-apple', 'Bat with a tiny apple', 1, [460, 430], 115, ["Apples taste great upside down!", "Sweetest little harvest treat!"], 'hop', 'tip'],
    ['robin-apple-branch', 'Robin on apple branch', 1, [180, 560], 110, ["Chirp! Red apples everywhere!", "Autumn brings cool breezes!"], 'doze', 'slide'],
    ['squirrel-acorn-pouch', 'Red squirrel with acorn pouch', 1, [580, 520], 120, ["Storing acorns for the winter!", "Acorns and apples fill my tree!"], 'sway', 'spin'],
    ['dormouse-cider-mug', 'Dormouse with warm cider cup', 1, [390, 610], 105, ["Warm spiced cider warms my nose!", "Sweet cinnamon in every sip!"], 'walk', 'nod'],
    ['woodpecker-apple-sorter', 'Woodpecker tapping apple crate', 1, [480, 670], 125, ["Tidy crates keep fruit safe!", "Only first-grade apples packed!"], 'hop', 'wobble'],
    ['chipmunk-apple-cheeks', 'Chipmunk with stuffed cheeks', 1, [620, 420], 120, ["Sweet apple juice is delicious!", "Cheeks full of autumn treats!"], 'doze', 'up'],
    ['flying-squirrel-leaf-glider', 'Flying squirrel on maple leaf', 1, [260, 680], 125, ["Gliding on crisp autumn wind!", "Orchard view from up in the air!"], 'sway', 'hop'],
    ['badger-dried-corn', 'Badger with dried corn', 2, [890, 340], 160, ["Golden corn dried for harvest!", "Winter pantry is looking full!"], 'walk', 'squash'],
    ['owl-apple-pie', 'Owl with an apple pie', 2, [1120, 260], 155, ["Baked apple pie smells warm!", "Cinnamon sugar on flaky crust!"], 'hop', 'tip'],
    ['grey-squirrel-hay-fork', 'Grey squirrel with hay fork', 2, [980, 460], 130, ["Fluffing sweet golden hay!", "Cozy warm bedding for the barn!"], 'doze', 'slide'],
    ['woodchuck-barn-broom', 'Woodchuck sweeping cedar chaff', 2, [1340, 310], 145, ["A clean barn keeps tools dry!", "Sweeping cedar shavings flat!"], 'sway', 'spin'],
    ['shrew-weather-vane', 'Shrew polishing brass vane', 2, [1210, 440], 105, ["North wind brings apple weather!", "Polishing the barn rooster!"], 'walk', 'nod'],
    ['mouse-wheat-bundle', 'Field mouse tying wheat sheaf', 2, [840, 580], 110, ["Tying golden harvest sheaves!", "Sweet wheat grains for the barn!"], 'hop', 'wobble'],
    ['cat-hay-sleeper', 'Barn cat napping on golden hay', 2, [1080, 620], 140, ["Purr! Warmest hay bale in town!", "Sunbeams through the barn door!"], 'doze', 'up'],
    ['swallow-barn-rafter', 'Barn swallow perched on rafter', 2, [1440, 520], 120, ["High view across the red barn!", "Sweet cedar scent in rafters!"], 'sway', 'hop'],
    ['mole-wooden-mallet', 'Mole tapping barrel hoop', 2, [1280, 660], 125, ["Thump! Snug barrel keeps cider!", "Good oak casks last fifty years!"], 'walk', 'squash'],
    ['fox-cub-cider-jug', 'Fox cub with an apple cider jug', 3, [890, 860], 145, ["Fresh sweet cider tastes best!", "Cold pressed apples are sweet!"], 'hop', 'tip'],
    ['beaver-cider-press-crank', 'Beaver turning oak press wheel', 3, [1120, 840], 150, ["Turn the heavy oak press wheel!", "Golden cider flows like honey!"], 'doze', 'slide'],
    ['otter-cinnamon-stirrer', 'River otter stirring cinnamon', 3, [1340, 890], 140, ["Cinnamon bark spices the brew!", "Warm apple cider bubbling slow!"], 'sway', 'spin'],
    ['raccoon-cider-tester', 'Raccoon tasting fresh cider', 3, [840, 1020], 145, ["Sweet tart flavor is balanced!", "Best autumn harvest batch yet!"], 'walk', 'nod'],
    ['hedgehog-cider-funnel', 'Hedgehog holding copper funnel', 3, [1030, 1060], 125, ["Guiding sweet cider into jars!", "Not a single drop spilled!"], 'hop', 'wobble'],
    ['tree-frog-drop-catcher', 'Tree frog catching cider drops', 3, [1280, 1040], 115, ["Sweetest juice in the shed!", "Sticky sweet apple drops!"], 'doze', 'up'],
    ['chipmunk-apple-peeler', 'Chipmunk with spiral peeler', 3, [910, 1260], 120, ["Long red apple peel ribbon!", "Peeling apples for the press!"], 'sway', 'hop'],
    ['woodmouse-sugar-jar', 'Wood mouse with raw sugar crock', 3, [1120, 1310], 110, ["A pinch of brown sugar helps!", "Sweet spices make cider glow!"], 'walk', 'squash'],
    ['robin-press-perch', 'Robin on press roof beam', 3, [1320, 1280], 110, ["Spiced cloves for the kettle!", "Chirp! The press smells lovely!"], 'hop', 'tip'],
    ['rabbit-small-pumpkin', 'Rabbit with a small pumpkin', 4, [1640, 290], 140, ["Sweet sugar pumpkin for pie!", "Plumpest pumpkin in the patch!"], 'doze', 'slide'],
    ['frog-leaf-umbrella', 'Frog with a leaf umbrella', 4, [1840, 240], 125, ["Pumpkin leaves make fine shade!", "Cool morning dew under leaves!"], 'sway', 'spin'],
    ['field-mouse-vine-climber', 'Field mouse climbing vine', 4, [2060, 260], 110, ["Swinging on pumpkin vines!", "Giant orange pumpkins below!"], 'walk', 'nod'],
    ['hedgehog-gourd-roller', 'Hedgehog rolling bumpy gourd', 4, [1680, 460], 125, ["Bumpy gourds have fun shapes!", "Rolling the harvest prize home!"], 'hop', 'wobble'],
    ['mole-pumpkin-trowel', 'Mole scooping harvest soil', 4, [1880, 420], 125, ["Rich soil grows big pumpkins!", "Soft autumn earth feels great!"], 'doze', 'up'],
    ['canary-sunflower-stalk', 'Goldfinch on dry stalk', 4, [2120, 450], 110, ["Sunflower seeds for the winter!", "Golden feathers in sunbeams!"], 'sway', 'hop'],
    ['badger-giant-pumpkin', 'Badger with prize pumpkin', 4, [1660, 660], 160, ["Five feet around the middle!", "Winner of the county ribbon!"], 'walk', 'squash'],
    ['dormouse-blossom-sleeper', 'Dormouse asleep in flower', 4, [1860, 680], 105, ["Soft yellow flower bed!", "Sweet autumn dreams in bloom!"], 'hop', 'tip'],
    ['shrew-pumpkin-carver', 'Shrew carving smiling star', 4, [2080, 640], 105, ["Smiling face on the gourd!", "Autumn lanterns glow so bright!"], 'doze', 'slide'],
    ['field-mouse-pie-cart', 'Field mouse with apple pie cart', 5, [1640, 890], 110, ["Fresh warm pie arriving now!", "Cinnamon crust baked golden!"], 'sway', 'spin'],
    ['hare-harvest-teapot', 'Hare pouring spiced tea', 5, [1840, 840], 150, ["Spiced apple tea for everyone!", "Steaming cups warm chilly paws!"], 'walk', 'nod'],
    ['otter-pie-server', 'River otter with pie server', 5, [2060, 860], 140, ["A big slice of harvest pie!", "Apples baked soft and sweet!"], 'hop', 'wobble'],
    ['skunk-flannel-apron', 'Skunk in red flannel apron', 5, [1680, 1060], 135, ["Turnovers fresh from the oven!", "Flaky pastry dusted in sugar!"], 'doze', 'up'],
    ['woodchuck-cider-toast', 'Woodchuck raising cider mug', 5, [1880, 1020], 150, ["Cheers to the apple harvest!", "Good friends and sweet cider!"], 'sway', 'hop'],
    ['chipmunk-napkin-stacker', 'Chipmunk with plaid napkins', 5, [2120, 1050], 120, ["Neat tables for harvest feast!", "Plaid napkins match autumn!"], 'walk', 'squash'],
    ['dormouse-pie-crust-nibbler', 'Dormouse nibbling flaky crust', 5, [1660, 1260], 105, ["Flakiest crust in the world!", "Sugar dust on my whiskers!"], 'hop', 'tip'],
    ['possum-hay-loft-hanger', 'Possum hanging in hayloft', 5, [1860, 1280], 130, ["Hayloft view is upside down!", "Sweet apples stored up high!"], 'doze', 'slide'],
    ['robin-picnic-bench', 'Robin on wooden bench', 5, [2080, 1240], 110, ["Chirp! Best harvest feast ever!", "Autumn songs for sunny days!"], 'sway', 'spin']
  ];

  const hidden = [
    ['wooden-apple-scoop', 'Wooden apple scoop', 1, 380, 520, 48, 'Who holds the wooden scoop?', 'bear-cub-apple-basket', 'Scoops crisp autumn apples!'],
    ['carved-branch-ladder', 'Carved branch ladder', 1, 560, 480, 46, 'Where is the branch ladder?', 'hedgehog-wooden-ladder', 'Reaches top apple branches!'],
    ['enamel-fruit-picker', 'Enamel fruit picker', 1, 220, 620, 46, 'Who has the red fruit picker?', 'robin-apple-branch', 'Picks sweet ripe red apples!'],
    ['golden-orchard-key', 'Golden orchard key', 2, 890, 840, 48, 'Which key unlocks the barn?', 'badger-dried-corn', 'Unlocks the cozy red barn!'],
    ['brass-barn-horseshoe', 'Brass barn horseshoe', 2, 1120, 860, 46, 'Where is the lucky horseshoe?', 'owl-apple-pie', 'Brings good harvest luck!'],
    ['hand-knit-wool-mittens', 'Hand-knit wool mittens', 2, 1340, 920, 46, 'Who lost warm wool mittens?', 'grey-squirrel-hay-fork', 'Keeps busy paws toasty warm!'],
    ['striped-cider-packet', 'Striped cider packet', 3, 890, 1180, 48, 'Where is the cider spice pack?', 'fox-cub-cider-jug', 'Spices the sweet cider pot!'],
    ['carved-oak-press-spigot', 'Carved oak press spigot', 3, 1120, 1220, 46, 'Who needs the wooden spigot?', 'beaver-cider-press-crank', 'Pours golden apple cider!'],
    ['copper-cider-mug', 'Copper cider mug', 3, 1320, 1140, 46, 'Who holds the warm cider mug?', 'otter-cinnamon-stirrer', 'Holds hot cinnamon cider!'],
    ['painted-acorn-whistle', 'Painted acorn whistle', 4, 1640, 280, 46, 'Who has the acorn whistle?', 'rabbit-small-pumpkin', 'Plays a cheerful autumn tune!'],
    ['rustic-twine-spool', 'Rustic twine spool', 4, 1860, 320, 46, 'Where is the garden twine?', 'frog-leaf-umbrella', 'Ties heavy pumpkin vines!'],
    ['miniature-wheelbarrow', 'Miniature wheelbarrow', 4, 2080, 260, 48, 'Who wheels the mini barrow?', 'field-mouse-vine-climber', 'Hauls plump orange pumpkins!'],
    ['crescent-moon-hay-lantern', 'Crescent-moon hay lantern', 5, 1640, 1160, 50, 'Who holds the hay lantern?', 'field-mouse-pie-cart', 'Lights cozy hayloft corners!'],
    ['cinnamon-sugar-shaker', 'Cinnamon sugar shaker', 5, 1880, 1220, 46, 'Where is the cinnamon shaker?', 'hare-harvest-teapot', 'Dusts sweet pie with spice!'],
    ['checkered-harvest-basket', 'Checkered harvest basket', 5, 2100, 1180, 48, 'Who carries the plaid basket?', 'skunk-flannel-apron', 'Carries warm fresh apple pie!']
  ];
  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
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
      text: 'Crisp autumn breezes and happy harvest friends.\nAutumn Orchard Barn glows with cozy harvest cheer.',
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
