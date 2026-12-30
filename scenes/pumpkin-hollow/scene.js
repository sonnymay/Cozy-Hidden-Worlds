// Scene 8 · Pumpkin Hollow. Pop the lid of the giant harvest pumpkin,
// and three sleepy mice in autumn leaf hats peek out.
// Plan: docs/scene-8-pumpkin-hollow/.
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

  const guest = (id, name, [x, y], height, layers, says, {mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'pumpkin-hollow/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [rows, hay, cider, scarecrow, picnic] = [1, 2, 3, 4, 5];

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
    ['wheelbarrow-mole', 'Mole with a wheelbarrow', 1, [260,1380], 145, ["Gourds are heavy today!", "Careful with that round one!"], 'sway', 'hop'],
    ['scarf-crow', 'Crow with a scarf', 1, [520,1080], 135, ["My cozy scarf keeps wind off.", "Oops, tangled in my check!"], 'hop', 'squash'],
    ['field-mouse', 'Field mouse', 1, [150,1140], 90, ["Cozy inside my pumpkin nest!", "Wiggling my whiskers high!"], 'doze', 'tip'],
    ['measuring-woodchuck', 'Woodchuck', 1, [710,1320], 155, ["This prize pumpkin wins!", "Just measuring the prize!"], 'walk', 'hide'],
    ['cream-bunny', 'Cream bunny', 1, [380,1420], 140, ["Sweet crunchy carrot tops!", "Crunch crunch so fast!"], 'sway', 'spin'],
    ['blue-jay', 'Blue jay', 1, [630,920], 110, ["Cracking my sunflower seed!", "Bouncy pumpkin sends me up!"], 'hop', 'slide'],
    ['striped-chipmunk', 'Striped chipmunk', 1, [430,980], 105, ["Digging tiny autumn holes!", "Where did my acorns go?"], 'doze', 'up'],
    ['grey-squirrel', 'Grey squirrel', 1, [190,890], 130, ["My blossom sunhat is yellow!", "A busy bee buzzed by!"], 'walk', 'wobble'],
    ['mud-toad', 'Toad', 1, [760,1150], 85, ["My leaf umbrella keeps wet.", "Slippery pumpkin slide!"], 'sway', 'nod'],
    ['umbrella-squirrel', 'Squirrel with a leaf umbrella', 2, [210,640], 145, ["Gliding down on my leaf!", "Red maple leaves fly best!"], 'sway', 'hop'],
    ['pinecone-rabbit', 'Rabbit with pinecones', 2, [480,520], 155, ["Juggling two pinecones!", "Caught them behind my ears!"], 'hop', 'squash'],
    ['straw-dormouse', 'Dormouse', 2, [130,460], 80, ["Straw is so warm and soft.", "Only two twitchy ears show!"], 'doze', 'tip'],
    ['barn-owl', 'Barn owl', 2, [730,240], 150, ["Warm knitted ear warmers!", "Spinning my head around!"], 'walk', 'hide'],
    ['broom-badger', 'Badger with a broom', 2, [360,360], 160, ["Sweeping every loose straw!", "Achoo! Straw tickled me!"], 'sway', 'spin'],
    ['sock-duckling', 'Brown duckling', 2, [620,680], 95, ["My warm woolly sock bed!", "Wiggle across the soft hay!"], 'hop', 'slide'],
    ['leafy-hedgehog', 'Hedgehog', 2, [160,220], 100, ["Leaves stick to my spikes!", "Five more autumn leaves!"], 'doze', 'up'],
    ['grass-treefrog', 'Tree frog', 2, [550,160], 85, ["Pole vault with dry grass!", "Landed on the high bale!"], 'walk', 'wobble'],
    ['hay-ferret', 'Ferret', 2, [390,690], 120, ["Woven straw ties are fun!", "Popping out like a box!"], 'sway', 'nod'],
    ['acorn-cup-mouse', 'Mouse with an acorn cup', 3, [970,1180], 100, ["One sweet drop of cider!", "Catching golden juice!"], 'sway', 'hop'],
    ['honeypot-fox', 'Fox cub with a honey pot', 3, [1360,1220], 140, ["Sweet honey on my spoon!", "Oops, pot on my ears!"], 'hop', 'squash'],
    ['crank-raccoon', 'Raccoon', 3, [1020,780], 150, ["Turning the apple press!", "Fresh apple rolling down!"], 'doze', 'tip'],
    ['basket-beaver', 'Beaver with an apple basket', 3, [1260,890], 150, ["Three apples on my tail!", "Look at my flat paddle!"], 'walk', 'hide'],
    ['hanging-possum', 'Possum', 3, [1150,480], 130, ["Upside down cider sip!", "Rubbing my cozy tummy!"], 'sway', 'spin'],
    ['straw-chipmunk', 'Chipmunk', 3, [890,960], 105, ["Blowing big cider bubbles!", "Pop right on my nose!"], 'hop', 'slide'],
    ['slide-otter', 'River otter', 3, [1220,1420], 110, ["Hugging the cider jug!", "Belly slide on the bench!"], 'doze', 'up'],
    ['cinnamon-cardinal', 'Red cardinal', 3, [1390,560], 100, ["Pecking my cinnamon perch!", "Spice dusting on my beak!"], 'walk', 'wobble'],
    ['cup-marten', 'Pine marten', 3, [920,590], 145, ["Toasting the cider barrel!", "A white foam mustache!"], 'sway', 'nod'],
    ['lantern-owl', 'Owl with a lantern', 4, [1680,280], 155, ["Warm tin lantern shines!", "Dancing owl shadow moves!"], 'sway', 'hop'],
    ['patched-scarecrow', 'Patched scarecrow', 4, [1860,490], 185, ["Tipping my floppy hat!", "Three sparrows flutter out!"], 'hop', 'squash'],
    ['wig-harvestmouse', 'Harvest mouse', 4, [1540,660], 90, ["Corn silk makes a queen wig!", "Striking a harvest pose!"], 'doze', 'tip'],
    ['button-blackbird', 'Blackbird', 4, [2140,220], 115, ["Polishing my brass button!", "Shiny gleam in the sun!"], 'walk', 'hide'],
    ['corn-groundhog', 'Groundhog', 4, [1740,680], 140, ["Nibbling corn typewriter row!", "Ding at the end of the row!"], 'sway', 'spin'],
    ['scarf-robin', 'Robin', 4, [1980,390], 95, ["Warm knitted red scarf!", "Cozy nap under my wing."], 'hop', 'slide'],
    ['lasso-weasel', 'Weasel', 4, [2210,540], 135, ["Pumpkin vine lasso spin!", "Lassoed the fence post!"], 'doze', 'up'],
    ['fiddle-grasshopper', 'Grasshopper', 4, [1510,390], 80, ["Merry tune on my fiddle!", "Corn tassels sway along!"], 'walk', 'wobble'],
    ['petal-ladybug', 'Ladybug', 4, [2050,160], 65, ["Sunflower petal quilt!", "Soft nap under the petal."], 'sway', 'nod'],
    ['baker-hedgehog', 'Hedgehog baker', 5, [1620,1120], 145, ["Rolling out fresh pie crust!", "Floury apron in whiskers!"], 'sway', 'hop'],
    ['pie-bearcub', 'Bear cub with a pumpkin pie', 5, [2020,1260], 165, ["Warm steaming pumpkin pie!", "Licking sweet spicy nose!"], 'hop', 'squash'],
    ['cream-kitten', 'Cream kitten', 5, [1770,940], 110, ["Dipping paw in cream bowl!", "White cream mittens on!"], 'doze', 'tip'],
    ['cookie-redsquirrel', 'Red squirrel', 5, [1540,1380], 130, ["Leaf cookie basket ready!", "Nibbled one crunchy edge!"], 'walk', 'hide'],
    ['napkin-skunk', 'Skunk', 5, [2190,1040], 140, ["Dignified cloth napkin!", "Patting my polite muzzle!"], 'sway', 'spin'],
    ['server-badgercub', 'Badger cub', 5, [1880,1390], 125, ["Giant pie slice for me!", "Too big for my plate!"], 'hop', 'slide'],
    ['teapot-rabbit', 'Grey rabbit', 5, [1690,1460], 150, ["Pouring sweet herbal tea!", "Steam smiles like a bunny!"], 'doze', 'up'],
    ['fork-woodmouse', 'Wood mouse', 5, [1930,890], 90, ["Tiny fork walking cane!", "Marching around pie rim!"], 'walk', 'wobble'],
    ['berry-bluebird', 'Bluebird', 5, [2120,840], 95, ["Autumn berry on top!", "Chirp for the fresh tart!"], 'sway', 'nod']
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) => {
    const f = at(x, y);
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['orange-watering-can', 'Orange watering can', 1, 220, 1260, 54, "One orange pot pours a drink.", 'wheelbarrow-mole', "My pumpkin patch stays green!"],
    ['carved-gourd-rattle', 'Carved gourd rattle', 1, 610, 1390, 50, "One striped gourd can rattle.", 'field-mouse', "Now I can make merry music!"],
    ['seed-packet-envelope', 'Seed packet envelope', 1, 490, 950, 50, "One paper pocket holds seeds.", 'striped-chipmunk', "Seeds for next autumn's crop!"],
    ['cinnamon-bundle', 'Cinnamon sticks bundle', 2, 280, 580, 52, "One sweet bundle smells warm.", 'the-pie-mice', ""],
    ['golden-wheat-sheaf', 'Golden wheat sheaf', 2, 670, 420, 56, "One golden bundle has grains.", 'broom-badger', "Clean straw makes a fine bed!"],
    ['burlap-patch-badge', 'Burlap patch badge', 2, 440, 260, 50, "One brown patch has stitches.", 'sock-duckling', "A cozy patch for my sock!"],
    ['brass-bell', 'Brass dinner bell', 3, 1040, 890, 52, "One shiny bell calls to eat.", 'the-pie-mice', ""],
    ['glass-apple-bottle', 'Glass apple bottle', 3, 1340, 1120, 50, "One little bottle holds juice.", 'honeypot-fox', "Sweet cider warms my tummy!"],
    ['wooden-barrel-tap', 'Wooden barrel tap', 3, 910, 1140, 50, "One wooden peg turns cider on.", 'basket-beaver', "Now the sweet cider flows!"],
    ['leaf-spoon', 'Wooden leaf spoon', 4, 1780, 360, 54, "One carved leaf can scoop pie.", 'the-pie-mice', ""],
    ['cornhusk-dragonfly', 'Cornhusk dragonfly', 4, 1590, 580, 52, "One dry husk has four wings.", 'fiddle-grasshopper', "I love a dancing dragonfly!"],
    ['felt-patch-pumpkin', 'Felt patch pumpkin', 4, 2060, 290, 50, "One soft pumpkin is sewn on.", 'patched-scarecrow', "My jacket looks brand new!"],
    ['picnic-basket', 'Woven picnic basket', 5, 1680, 1280, 58, "One woven basket holds lunch.", 'the-pie-mice', ""],
    ['leaf-plate', 'Leaf cookie plate', 5, 1940, 1150, 54, "One green dish holds sweets.", 'pie-bearcub', "Just right for a big slice!"],
    ['berry-jam-jar', 'Berry jam jar', 5, 2160, 1340, 50, "One glass pot is full of jam.", 'baker-hedgehog', "The sweetest berry filling!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24, Math.round(size*.55));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 340, y: 1020, width: 54, height: 54, guest: 'wheelbarrow-mole', line: "That boils water for tea!"},
    {x: 560, y: 640, width: 52, height: 52, guest: 'pinecone-rabbit', line: "Too rough for baking pie!"},
    {x: 1210, y: 840, width: 52, height: 52, guest: 'acorn-cup-mouse', line: "That only fills cider cups!"},
    {x: 1920, y: 480, width: 52, height: 52, guest: 'lantern-owl', line: "That feather cannot scoop!"},
    {x: 1820, y: 1060, width: 52, height: 52, guest: 'baker-hedgehog', line: "That cloth wipes sticky paws!"}
  ];

  const popScenes = {
    'pop-sleepy': {layers: ['mice-sleepy'], friends: 'mice-sleepy-bibs'},
    'pop-kettle': {layers: ['mice-kettle', 'kettle-steam'], friends: 'mice-kettle-bibs'},
    'pop-megaphone': {layers: ['mice-megaphone'], friends: 'mice-megaphone-bibs'},
    'pop-juggle': {layers: ['mice-juggle', 'flying-seeds'], friends: 'mice-juggle-bibs'},
    'pop-banner': {layers: ['mice-banner'], friends: 'mice-banner-bibs'},
    'pop-nightcaps': {layers: ['mice-nightcaps'], friends: 'mice-nightcaps-bibs'}
  };
  function popMove(id, extraSteps = []) {
    const s = popScenes[id];
    return {
      length: 6.0,
      show: [...on('pumpkin-lid-open', 0, 5.5), ...on(s.layers, 0.5, 4.8)],
      hide: on('pumpkin-lid-closed', 0, 5.5),
      steps: [
        go('pumpkin-lid-open', 0, 1.2, [1140, 1260], [0, 0, 60, 0, .1], [1]),
        ...extraSteps,
        go('pumpkin-lid-open', 4.5, 1.0, [1140, 1260], [0], [1, 0, 60, 0, .1])
      ]
    };
  }

  return {
    id: 'pumpkin-hollow',
    preview: true,
    scene: 8,
    title: 'Pumpkin Hollow',
    size: {width: 2304, height: 1536},
    small: 'pumpkin-hollow/small',
    arrival: {x: 1140, y: 1260, across: 1780, plays: {toy: 'pop-the-lid', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening Pumpkin Hollow…', start: 'Pop the giant harvest pumpkin.',
      instructions: 'A sunlit autumn pumpkin hollow. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole hollow', ending: 'Harvest is sweetest together!', allFound: 'All 15 found!', allThanks: 'The feast is ready for all!'
    },
    places: [
      {id: 1, name: 'Pumpkin Rows', x: 420, y: 1148, width: 840, height: 776, outline: [[0, 760], [840, 760], [840, 1536], [0, 1536]]},
      {id: 2, name: 'Hay Bales', x: 420, y: 380, width: 840, height: 760, outline: [[0, 0], [840, 0], [840, 760], [0, 760]]},
      {id: 3, name: 'Cider Barrel', x: 1150, y: 768, width: 620, height: 1536, outline: [[840, 0], [1460, 0], [1460, 1536], [840, 1536]]},
      {id: 4, name: 'Scarecrow Patch', x: 1882, y: 380, width: 844, height: 760, outline: [[1460, 0], [2304, 0], [2304, 760], [1460, 760]]},
      {id: 5, name: 'Pie Picnic', x: 1882, y: 1148, width: 844, height: 776, outline: [[1460, 760], [2304, 760], [2304, 1536], [1460, 1536]]}
    ],
    lookalikes,
    tasks: [
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who has an orange scarf?', tip: 'Look beside the big pumpkin.'},
      {find: 'pie-bearcub', all: true, label: 'Wake the sleepy mice', tag: ['Wake the','mice'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    steps: [
      {find: 'cinnamon-bundle', piece: 'big-pumpkin', move: 'pop-kettle', line: "Warm spice wakes only one nose."},
      {find: 'brass-bell', piece: 'pip', move: 'ring-bell', line: "A merry chime brings a yawn."},
      {find: 'leaf-spoon', piece: 'pip', move: 'tap-spoon', line: "One spoon stirs a hungry tummy."}
    ],
    waits: "The pie mice are still asleep.",
    ending: {
      piece: 'pip', move: 'bake', duration: 18,
      waitToy: 'pop-the-lid',
      calm: 'pop-the-lid',
      look: [{at: 0, x: 1140, y: 1260, near: 1}, {at: 5, x: 1140, y: 1260, near: 1}, {at: 12, x: 1152, y: 768}],
      cues: [
        {at: 10, guest: 'pie-bearcub', line: "Harvest is sweetest together."}
      ],
      then: then(
        [1.5, 'picnic', 'unfurl'],
        [3.0, 'pip', 'bake'],
        [4.5, 'big-pumpkin', 'pop-sleepy'],
        [5.5, 'picnic', 'arrive-mice']
      ),
      dusk: {
        color: 'rgba(75, 40, 15, 0.45)',
        at: 4, for: 6,
        lantern: {picture: 'pumpkin-lantern', size: 36, from: [1140, 1340], at: 4, for: 6},
        lights: [
          {x: 420, y: 1100, r: 120, at: 4},
          {x: 450, y: 450, r: 110, at: 5},
          {x: 1150, y: 1100, r: 140, at: 4},
          {x: 1850, y: 450, r: 120, at: 6},
          {x: 1850, y: 1150, r: 130, at: 5}
        ]
      },
      wear: {
        picture: 'pie-slice',
        size: 36,
        at: 12
      }
    },
    postcard: {
      image: 'scenes/pumpkin-hollow/postcard.webp',
      alt: 'Pip and the three pie mice enjoy warm pumpkin pie together in Pumpkin Hollow.',
      headline: 'Harvest is sweetest together.',
      text: 'The pie mice are awake!\nThe harvest feast is served for all.',
      download: 'Pumpkin-Hollow.webp'
    },

    pieces: [
      piece('floor', rows, [], {}, {sharp: 1}),
      piece('finds', rows, [], {}, {finds}),
      piece('egg', rows, [], {
        wiggle: {length: 1, steps: [act('egg-stem-cap', 'shake', .12, 0, 1, [380, 1180])]},
        peek: {length: 1, steps: [go('egg-peek', 0, 1, [380, 1180], [0], [.3, 20, 0, .1], [.7, 20, 0, .1], [1])]},
        reveal: {length: 1.4, steps: [act('egg-seven', 'hop', 24, 0, 1.2, [380, 1180])]}
      }, {
        secrets: [{
          id: 'hollow-egg', name: 'One more pumpkin', x: 2*380, y: 2*1180, r: 2*40, rest: 'egg-stem-cap', blink: 6.5, after: 'egg-seven', again: 'wiggle',
          taps: [{show: 'egg-stem-cap', move: 'wiggle'}, {show: 'egg-peek', move: 'peek', shift: [20, -4]}, {show: 'egg-seven', move: 'reveal'}],
          prize: {picture: 'dragon-egg-7', size: 92, at: .5, path: [{at: 0, x: 2*380, y: 2*1180}, {at: .5, x: 2*400, y: 2*1160, size: 1.5, hop: 40}, {at: 1.8, x: 2*400, y: 2*1160, size: 1.5, wobble: .15}, {at: 2.8, x: 2*480, y: 2*1200, size: 1.2, hop: 100, roll: .8}, {at: 4.5, x: 2*700, y: 2*1220, size: 1.2, roll: 3}]}
        }]
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('big-pumpkin', cider, [
        guest('the-pie-mice', 'The three pie mice', [1140, 1260], 95, ['mice-sleepy'], ["Cozy inside our pumpkin nest!", "Pie picnic is sweetest of all!"], {tap: 'pop-sleepy'})
      ], {
        'pop-sleepy': popMove('pop-sleepy', [act('mice-sleepy', 'nod', 16, 2.0, 2.5, [1140, 1220])]),
        'pop-kettle': popMove('pop-kettle', [act('mice-kettle', 'lean', .1, 2.0, 2.5, [1140, 1220]), fade('kettle-steam', 0, 1, 1.8, 2.2)]),
        'pop-megaphone': popMove('pop-megaphone', [act('mice-megaphone', 'twirl', 1, 2.0, 2.0, [1140, 1220])]),
        'pop-juggle': popMove('pop-juggle', [act('flying-seeds', 'hop', 30, 1.8, 2.4, [1140, 1160])]),
        'pop-banner': popMove('pop-banner', [act('mice-banner', 'stretch', .2, 2.0, 2.5, [1140, 1220])]),
        'pop-nightcaps': popMove('pop-nightcaps', [act('mice-nightcaps', 'nod', 18, 2.0, 2.5, [1140, 1220])])
      }, {
        popups: {
          book: 'pop-the-lid',
          first: 'pop-sleepy',
          closed: 'pumpkin-lid-closed',
          open: 'pumpkin-lid-open',
          scenes: {
            'pop-sleepy': ['mice-sleepy'],
            'pop-kettle': ['mice-kettle', 'kettle-steam'],
            'pop-megaphone': ['mice-megaphone'],
            'pop-juggle': ['mice-juggle', 'flying-seeds'],
            'pop-banner': ['mice-banner'],
            'pop-nightcaps': ['mice-nightcaps']
          },
          friends: {
            'pop-sleepy': 'mice-sleepy-bibs',
            'pop-kettle': 'mice-kettle-bibs',
            'pop-megaphone': 'mice-megaphone-bibs',
            'pop-juggle': 'mice-juggle-bibs',
            'pop-banner': 'mice-banner-bibs',
            'pop-nightcaps': 'mice-nightcaps-bibs'
          }
        },
        toys: [{
          id: 'pop-the-lid',
          name: 'Pop the Lid',
          x: 2*1140, y: 2*1260,
          width: 2*320, height: 2*320,
          r: 2*110,
          move: 'pop-sleepy',
          turns: ['pop-sleepy', 'pop-kettle', 'pop-megaphone', 'pop-juggle', 'pop-banner', 'pop-nightcaps']
        }]
      }),
      piece('pip', cider, [
        guest('pip', 'Pip', [940, 1330], 225, ['pip'], ["The harvest feast is served!", "Warm pie for every friend!"], {lantern: [940+30, 1330-10]})
      ], {
        'ring-bell': {length: 2.2, show: on('prop-bell', 0, 2.0), steps: [act('prop-bell', 'shake', .12, 0, 2.0, [940, 1330])]},
        'tap-spoon': {length: 2.2, show: on('prop-spoon', 0, 2.0), steps: [act('prop-spoon', 'nod', 16, 0, 2.0, [940, 1330])]},
        bake: {length: 3.5, show: on('pip-bake', 0, 3.2), hide: on('pip', 0, 3.2), steps: [act('pip-bake', 'nod', 12, 0, 3.2, [940, 1330])]}
      }),
      piece('picnic', picnic, [], {
        unfurl: {
          length: 3.0,
          show: [...on('picnic-blanket', 0, 3.0), ...on('picnic-feast', 1.0, 2.0)],
          steps: [go('picnic-blanket', 0, 1.2, [1060, 1380], [0, 0, 30, 0, .2], [1])]
        },
        'arrive-mice': {
          length: 3.5,
          show: on('mice-picnic', 0, 3.5),
          steps: [act('mice-picnic', 'hop', 36, 0, 2.5, [1060, 1380])]
        }
      }, {
        lasting: {'picnic-blanket': 1.5, 'picnic-feast': 2.5, 'mice-picnic': 5.5}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
