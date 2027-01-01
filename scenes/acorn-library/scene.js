// Scene 7 · Acorn Library. Open the big pop-up book on the carved oak lectern
// and living paper worlds spring upright from the pages. Beside it sits a little
// owlet with a blank hardcover book of his own, waiting for a story.
// Plan: docs/scene-7-acorn-library/.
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
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'acorn-library/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [hearth, stairs, desk, windows, loft] = [1, 2, 3, 4, 5];

    const jokes = {
    hop: (id, feet) => act(id,'hop',12,0,1.2,feet),
    squash: (id, feet) => act(id,'squash',.10,0,1.4,feet),
    tip: (id, feet) => go(id,0,2.0,feet,[0],[.25,0,0,-.05],[.65,0,0,.08],[1]),
    hide: (id, feet) => act(id,'stretch',-.16,0,1.8,feet),
    spin: (id, feet) => act(id,'lean',.16,0,1.6,feet),
    slide: (id, feet) => go(id,0,2.0,feet,[0],[.35,8,0,.02],[.65,8,0,.02],[1]),
    up: (id, feet) => act(id,'stretch',.08,0,1.8,feet),
    wobble: (id, feet) => act(id,'shake',.05,0,1.6,feet),
    nod: (id, feet) => act(id,'nod',8,0,1.6,feet)
  };
  const jokeLengths = {hop: 1.2, squash: 1.4, tip: 2.0, hide: 1.8, spin: 1.6, slide: 2.0, up: 1.8, wobble: 1.6, nod: 1.6};

  const crowd = [
    ['armchair-fox', 'Fox in a reading chair', hearth, [195, 1265], 155, ["Mystery books are the best!", "That part was so scary!"], 'sway', 'hop'],
    ['knitting-sheep', 'Sheep in a rocking chair', hearth, [580, 1180], 155, ["Knit one, purl two!", "My bookmark is warm now!"], 'hop', 'squash'],
    ['hearth-cat', 'Ginger cat', hearth, [535, 1355], 95, ["Best reading spot ever!", "Nobody can turn this page!"], 'doze', 'tip'],
    ['fire-tortoise', 'Tortoise', hearth, [465, 1260], 98, ["A warm shell is cozy!", "Just toasting by the hearth."], 'walk', 'hide'],
    ['mantel-dormouse', 'Dormouse', hearth, [355, 975], 78, ["This teacup is so warm!", "Only my ears poke out!"], 'sway', 'spin'],
    ['footstool-corgi', 'Corgi', hearth, [495, 1435], 120, ["Bouncy cushions are fun!", "Oops, bounced off my stool!"], 'hop', 'slide'],
    ['tea-rabbit', 'Cream rabbit', hearth, [695, 1270], 135, ["One lump of sugar, please!", "Pouring tea while reading!"], 'doze', 'up'],
    ['ember-newt', 'Red newt', hearth, [335, 1280], 86, ["Marshmallows toast fast!", "Oops, toasted my nose tip!"], 'walk', 'wobble'],
    ['mantel-robin', 'Robin on the mantel', hearth, [430, 965], 82, ["Shh, quiet in the library!", "The fire crackled back!"], 'sway', 'nod'],
    ['book-mouse', 'Mouse', stairs, [775, 800], 118, ["Five books tall and steady!", "I peek through pages to see!"], 'hop', 'hop'],
    ['stack-hedgehog', 'Hedgehog', stairs, [1100, 895], 125, ["Three books on my spikes!", "Whoop, a fourth landed!"], 'doze', 'squash'],
    ['banister-otter', 'Otter', stairs, [1345, 1155], 132, ["Sliding down the banister!", "Made it to the bottom!"], 'walk', 'tip'],
    ['step-snail', 'Snail', stairs, [1025, 575], 74, ["One stair step at a time!", "Every step is a mountain!"], 'sway', 'hide'],
    ['step-duckling', 'Duckling', stairs, [1240, 425], 92, ["This giant book can glide!", "Down two steps we go!"], 'hop', 'spin'],
    ['trunk-woodpecker', 'Woodpecker', stairs, [1090, 680], 102, ["Tap the wooden stair peg!", "Pop! Two more came out!"], 'doze', 'slide'],
    ['scroll-raccoon', 'Raccoon', stairs, [1310, 995], 138, ["Rolling out a red carpet!", "Library scrolls are long!"], 'walk', 'up'],
    ['landing-frog', 'Frog', stairs, [1105, 1425], 104, ["Three library cards ready!", "Hop two steps at a time!"], 'sway', 'wobble'],
    ['carpet-pug', 'Pug', stairs, [1315, 1485], 118, ["Storytime is starting soon!", "My tail cannot stop wagging!"], 'hop', 'nod'],
    ['librarian-owl', 'Owl librarian', desk, [1920, 1175], 175, ["Quiet please, little ones!", "Tiny hoots are allowed."], 'doze', 'hop'],
    ['stamp-badger', 'Badger', desk, [2035, 1455], 155, ["Stamp the book with date!", "Oops, stamped my own paw!"], 'walk', 'squash'],
    ['drawer-chipmunk', 'Chipmunk', desk, [2090, 1235], 96, ["Acorns in the card drawer!", "A drawer full of snacks!"], 'sway', 'tip'],
    ['return-beaver', 'Beaver', desk, [1520, 1330], 145, ["Best return pile in town!", "My flat tail hides tooth marks!"], 'hop', 'hide'],
    ['line-turtle', 'Baby turtle', desk, [1720, 1360], 82, ["Returning my tiny slip!", "Tiptoes over the big desk!"], 'doze', 'spin'],
    ['ink-platypus', 'Platypus', desk, [1630, 1215], 122, ["Blotting the fresh ink!", "Look at my duck footprints!"], 'walk', 'slide'],
    ['whisper-mole', 'Mole', desk, [1490, 1035], 112, ["Reading the picture sign!", "Bumped my nose right on it!"], 'sway', 'up'],
    ['basket-cat', 'Tuxedo cat', desk, [1610, 1470], 115, ["Cozy inside the basket!", "Pop up when a book drops!"], 'hop', 'wobble'],
    ['band-koala', 'Koala', desk, [1830, 1475], 140, ["Rubber bands keep it safe!", "Spring! Open it pops!"], 'doze', 'nod'],
    ['sleepy-bear-cub', 'Bear cub', windows, [260, 585], 145, ["Sleeping on my favorite book!", "Woke up with page creases!"], 'walk', 'hop'],
    ['sunbeam-red-panda', 'Red panda', windows, [520, 575], 132, ["Chasing the warm sunbeam!", "Rolling across the seat!"], 'sway', 'squash'],
    ['sill-bluebird', 'Bluebird', windows, [185, 295], 84, ["Reading from outside!", "Peeking through round glass!"], 'hop', 'tip'],
    ['perch-chameleon', 'Chameleon', windows, [775, 165], 86, ["Matching the green cover!", "Now I am blue like this!"], 'doze', 'hide'],
    ['nook-fawn', 'Fawn', windows, [660, 720], 155, ["An oak leaf drifted in!", "It landed on its picture!"], 'walk', 'spin'],
    ['cushion-hamster', 'Hamster', windows, [145, 570], 92, ["Puffy cheeks full of seeds!", "Snack time in the nook!"], 'sway', 'slide'],
    ['sill-pigeon', 'Pigeon', windows, [630, 625], 98, ["Breeze through the window!", "Nodding into the fern!"], 'hop', 'up'],
    ['curtain-ferret', 'Ferret', windows, [790, 615], 128, ["Swinging on the tassel cord!", "All wrapped like a parcel!"], 'doze', 'wobble'],
    ['bench-capybara', 'Capybara', windows, [380, 720], 135, ["Book on head keeps sun off!", "Level to the very inch!"], 'walk', 'nod'],
    ['cart-squirrel', 'Squirrel', loft, [1780, 680], 142, ["Coasting on the book cart!", "Rolling down the loft rail!"], 'sway', 'hop'],
    ['rafter-bat', 'Bat', loft, [1560, 220], 108, ["Upside-down reading rules!", "Turning my book right side up!"], 'hop', 'squash'],
    ['ladder-lemur', 'Ring-tailed lemur', loft, [1360, 610], 165, ["Reaching for the top book!", "Rolling ladder on the move!"], 'doze', 'tip'],
    ['shelf-sloth', 'Sloth', loft, [1920, 570], 135, ["Turning one page gently.", "A tiny spider stopped by."], 'walk', 'hide'],
    ['rafter-spider', 'Friendly spider', loft, [1445, 225], 72, ["Silk thread elevator!", "Reading one line upside down!"], 'sway', 'spin'],
    ['loft-giraffe', 'Baby giraffe', loft, [2040, 735], 190, ["Tall neck for high shelves!", "The view up here is great!"], 'hop', 'slide'],
    ['dust-skunk', 'Skunk', loft, [1620, 635], 128, ["Dusting with my fluffy tail!", "Achoo! Shelf dust is sneaky!"], 'doze', 'up'],
    ['balance-weasel', 'Weasel', loft, [1460, 745], 130, ["Balancing the book stack!", "Careful pulling that one!"], 'walk', 'wobble'],
    ['lamp-moth', 'Luna moth', loft, [1895, 315], 86, ["Acorn spotlight shines bright!", "Found the chapter I wanted!"], 'sway', 'nod']
  ];

    const paces = {
    'armchair-fox': [.65, .22], 'knitting-sheep': [.60, .20], 'hearth-cat': [.55, .18],
    'fire-tortoise': [.50, .15], 'mantel-dormouse': [.68, .22], 'sleepy-bear-cub': [.55, .18],
    'bench-capybara': [.58, .20], 'shelf-sloth': [.45, .15], 'librarian-owl': [.62, .22],
    'basket-cat': [.55, .18], 'band-koala': [.65, .22], 'perch-chameleon': [.50, .15],
    'step-snail': [.45, .15], 'line-turtle': [.45, .15], 'whisper-mole': [.68, .24],
    'rafter-bat': [.65, .20], 'loft-giraffe': [.62, .22], 'nook-fawn': [.68, .24],
    'cushion-hamster': [1.15, .40], 'step-duckling': [1.10, .38], 'drawer-chipmunk': [1.20, .42],
    'sill-bluebird': [1.10, .35], 'cart-squirrel': [1.05, .35], 'ladder-lemur': [.95, .35],
    'book-mouse': [1.15, .38], 'ember-newt': [.92, .30], 'lamp-moth': [1.00, .30],
    'trunk-woodpecker': [.95, .32], 'footstool-corgi': [.80, .30], 'tea-rabbit': [.78, .28],
    'mantel-robin': [.85, .30], 'stack-hedgehog': [.72, .25], 'banister-otter': [.85, .30],
    'scroll-raccoon': [.80, .28], 'landing-frog': [.85, .30], 'carpet-pug': [.76, .28],
    'stamp-badger': [.76, .28], 'return-beaver': [.76, .28], 'ink-platypus': [.80, .30],
    'sunbeam-red-panda': [.75, .28], 'sill-pigeon': [.85, .30], 'curtain-ferret': [.85, .30],
    'rafter-spider': [.75, .25], 'dust-skunk': [.80, .30], 'balance-weasel': [.85, .30]
  };

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName], i) => {
    const f = at(x, y);
    const [pace, spring] = paces[id] || [.75, .28];
    const beat = (i * 1.618) % 3.0;
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace, spring, beat, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['plaid-cushion', 'Plaid cushion', hearth, 715, 1150, 62, "One square blanket is puffy.", 'little-owlet', ""],
    ['gingerbread-man', 'Gingerbread man', hearth, 415, 1300, 60, "One little brick smells sweet.", 'ember-newt', "That beats my marshmallow!"],
    ['spinning-top', 'Spinning top', hearth, 245, 1445, 58, "One acorn loves to twirl.", 'footstool-corgi', "Watch it spin across the rug!"],
    ['brass-hourglass', 'Brass hourglass', stairs, 1165, 860, 60, "One rail post counts the sand.", 'little-owlet', ""],
    ['paper-airplane', 'Paper airplane', stairs, 1235, 1310, 62, "One folded page wants to fly.", 'step-duckling', "Now we can glide together!"],
    ['wooden-yoyo', 'Wooden yo-yo', stairs, 1135, 515, 58, "One wood knot climbs a string.", 'banister-otter', "Up and down just like me!"],
    ['reading-glasses', 'Reading glasses', desk, 1735, 1185, 62, "Two shiny loops help you read.", 'little-owlet', ""],
    ['blue-inkpot', 'Blue inkpot', desk, 1845, 1185, 58, "One little bottle holds ink.", 'ink-platypus', "Time for fresh blue prints!"],
    ['pink-eraser', 'Pink eraser', desk, 1960, 1275, 58, "One pink bar rubs out slips.", 'return-beaver', "Maybe this hides tooth marks!"],
    ['green-apple', 'Green apple', windows, 525, 608, 58, "One round leaf is crunchy.", 'cushion-hamster', "My cheeks have plenty of room!"],
    ['origami-frog', 'Origami frog', windows, 690, 625, 58, "One folded leaf can hop.", 'perch-chameleon', "Even I cannot fold like that!"],
    ['wooden-ruler', 'Wooden ruler', windows, 365, 665, 64, "One strip of wood has marks.", 'bench-capybara', "My book is level to the inch."],
    ['red-crayon', 'Red crayon', loft, 1820, 568, 60, "One slim red spine can draw.", 'little-owlet', ""],
    ['brass-telescope', 'Brass telescope', loft, 1555, 625, 62, "One brass tube sees far away.", 'loft-giraffe', "Now I see the highest shelf!"],
    ['tassel-bookmark', 'Tassel bookmark', loft, 2065, 595, 60, "One silky tail saves your spot.", 'rafter-bat', "Now I never lose my chapter!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(28, Math.round(size*.58));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 665, y: 1085, width: 54, height: 54, guest: 'armchair-fox', line: "That knob stays on my chair!"},
    {x: 1325, y: 1265, width: 56, height: 56, guest: 'book-mouse', line: "That triangle is my tiny hat!"},
    {x: 1545, y: 1350, width: 54, height: 54, guest: 'stamp-badger', line: "That only washes inky paws!"},
    {x: 325, y: 735, width: 56, height: 56, guest: 'sunbeam-red-panda', line: "Too fuzzy for a crunchy bite!"},
    {x: 2115, y: 735, width: 56, height: 56, guest: 'cart-squirrel', line: "Way too spicy for drawing!"}
  ];

  const popupOrder = ['popup-ship', 'popup-castle', 'popup-rocket', 'popup-jungle', 'popup-stuck', 'popup-band'];
  const scenePopups = {
    'popup-ship': {layers: ['popup-ship-waves', 'popup-ship-front', 'popup-ship-octopus'], friends: 'popup-ship-friends'},
    'popup-castle': {layers: ['popup-castle-back', 'popup-castle-dragon', 'popup-castle-heart'], friends: 'popup-castle-friends'},
    'popup-rocket': {layers: ['popup-rocket-spring', 'popup-rocket-body', 'popup-rocket-chute'], friends: 'popup-rocket-friends'},
    'popup-jungle': {layers: ['popup-jungle-back', 'popup-jungle-giraffe'], friends: 'popup-jungle-friends'},
    'popup-stuck': {layers: ['popup-stuck-teacup', 'popup-stuck-engine', 'popup-stuck-steam'], friends: 'popup-stuck-friends'},
    'popup-band': {layers: ['popup-band-back', 'popup-band-mice'], friends: 'popup-band-friends'}
  };
  function popupMove(id, extraSteps = []) {
    const s = scenePopups[id];
    return {
      length: 6.0,
      show: [...on('book-open', 0, 5.5), ...on(s.layers, 0.5, 4.8)],
      hide: on('book-closed', 0, 5.5),
      then: then([0.2, 'little-owlet', 'peek'], [4.8, 'little-owlet', 'smile']),
      steps: [
        go(s.layers, 0.5, 1.4, [960, 1445], [0, 0, 60, 0, .1], [1]),
        ...extraSteps,
        go(s.layers, 4.5, 1.0, [960, 1445], [0], [1, 0, 60, 0, .1])
      ]
    };
  }

  return {
    id: 'acorn-library',
    preview: true,
    scene: 7,
    title: 'Acorn Library',
    size: {width: 2304, height: 1536},
    small: 'acorn-library/small',
    arrival: {x: 840, y: 1360, across: 1450, plays: {toy: 'pop-up-book', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Opening the big oak doors…', start: 'Tap the big pop-up book.',
      instructions: 'A giant acorn library with a living pop-up book. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole library', ending: 'Stories are best with a friend!', allFound: 'All 15 found!', allThanks: 'Look at the little owlet!'
    },
    places: [
      {id: hearth, name: 'Fireplace Corner', x: 410, y: 1148, width: 820, height: 776},
      {id: stairs, name: 'Spiral Stairs', x: 1150, y: 1008, width: 660, height: 1056},
      {id: desk, name: "The Owl's Desk", x: 1892, y: 1188, width: 824, height: 696},
      {id: windows, name: 'Window Nooks', x: 550, y: 380, width: 1100, height: 760},
      {id: loft, name: 'The Book Loft', x: 1702, y: 420, width: 1204, height: 840}
    ],
    tasks: [
      {find: 'little-owlet', talks: true, label: 'Find the little owlet', tag: ['Little','owlet'], clue: 'Who holds a blank book?', tip: 'Look beside the big pop-up book.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears glasses on her hood?', tip: 'Look near the carved lectern.'},
      {find: 'librarian-owl', all: true, label: 'Help him start a story', tag: ['Start a','story'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'He will try that soon!',
    steps: [
      {find: 'reading-glasses', piece: 'little-owlet', move: 'try-glasses', line: 'Not even glasses find a word.'},
      {find: 'brass-hourglass', piece: 'little-owlet', move: 'try-hourglass', line: 'Waiting will not fill a page.'},
      {find: 'red-crayon', piece: 'little-owlet', move: 'try-crayon', line: 'One little owlet looks lonely.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'sit-draw', duration: 18,
      waitToy: 'pop-up-book',
      then: then(
        [0.5, 'plaid-cushion', 'fly'],
        [2.0, 'little-owlet', 'pop-library']
      ),
      look: [
        {at: 0, x: 960, y: 1425, near: 1},
        {at: 3.5, x: 795, y: 1405, near: 1},
        {at: 6.0, x: 1152, y: 768},
        {at: 11.5, x: 1152, y: 768},
        {at: 14.5, x: 795, y: 1415, near: 1},
        {at: 17.0, x: 1152, y: 768}
      ],
      cues: [
        {at: 1.2, chord: [65,69,72]},
        {at: 2.5, chord: [60,67,72], guest: 'little-owlet', line: 'Stories are best with a friend!'},
        {at: 7.2, chord: [65,69,72,77]},
        {at: 8.5, chord: [60,64,67,72,76], guest: 'librarian-owl', line: 'Now every page has a friend.', always: true},
        {at: 12.0, chord: [67,71,74]},
        {at: 15.0, chord: [60,65,69,72,77]}
      ],
      hearts: [[2*960, 2*1405, 2.4], [2*795, 2*1385, 7.5]],
      dusk: {
        at: 7.0, for: 1.8, color: '#fffae8',
        lights: [
          {x: 410, y: 1148, r: 240, at: 7.0},
          {x: 1150, y: 1008, r: 240, at: 7.8},
          {x: 1892, y: 1188, r: 240, at: 8.6},
          {x: 550, y: 380, r: 240, at: 9.4},
          {x: 1702, y: 420, r: 240, at: 10.2},
          {x: 960, y: 1445, r: 320, at: 11.0}
        ],
        lantern: {picture: 'acorn-lamp', size: 40, glow: 48, from: [960, 1445], at: 7.4, for: 3.6}
      },
      wear: {picture: 'tiny-popup-book', size: 44, at: 11.5}
    },
    postcard: {
      image: 'scenes/acorn-library/postcard.webp',
      alt: 'Pip and the little owlet sit together in the Acorn Library as paper pop-ups glow.',
      headline: 'Now every page has a friend.',
      text: 'The blank book popped to life.\nStories are best with a friend.',
      download: 'Acorn-Library.webp'
    },

    pieces: [
      piece('floor', hearth, [], {}, {sharp: 1}),
      piece('finds', hearth, [], {}, {finds}),
      piece('egg', windows, [], {
        wiggle: {length: 1, steps: [act('egg-acorn-cap', 'shake', .12, 0, 1, [465, 160])]},
        peek: {length: 1, steps: [go('egg-peek', 0, 1, [465, 160], [0], [.3, 20, 0, .1], [.7, 20, 0, .1], [1])]},
        reveal: {length: 1.4, steps: [act('egg-orange', 'hop', 24, 0, 1.2, [465, 160])]}
      }, {
        secrets: [{
          id: 'library-egg', name: 'One more acorn', x: 2*465, y: 2*160, r: 2*40, rest: 'egg-acorn-cap', blink: 6.5, after: 'egg-orange', again: 'wiggle',
          taps: [{show: 'egg-acorn-cap', move: 'wiggle'}, {show: 'egg-peek', move: 'peek', shift: [20, -4]}, {show: 'egg-orange', move: 'reveal'}],
          prize: {picture: 'dragon-egg-6', size: 92, at: .5, path: [{at: 0, x: 2*465, y: 2*160}, {at: .5, x: 2*500, y: 2*180, size: 1.5, hop: 40}, {at: 1.8, x: 2*500, y: 2*180, size: 1.5, wobble: .15}, {at: 2.8, x: 2*600, y: 2*220, size: 1.2, hop: 120, roll: .8}, {at: 4.5, x: 2*900, y: 2*240, size: 1.2, roll: 3}]}
        }]
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1390).sort(byFeet),
      piece('big-book', stairs, [], {
        'popup-ship': popupMove('popup-ship', [act('popup-ship-octopus', 'twirl', 2, 2.2, 2.2, [960, 1295]), act('popup-ship-waves', 'lean', .1, 2.0, 2.5, [960, 1405])]),
        'popup-castle': popupMove('popup-castle', [act('popup-castle-dragon', 'hop', 20, 2.2, 2.0, [960, 1295]), act('popup-castle-heart', 'nod', 16, 2.4, 2.0, [960, 1245])]),
        'popup-rocket': popupMove('popup-rocket', [go('popup-rocket-body', 2.0, 2.2, [960, 1295], [0], [.3, 0, -80], [.7, 0, -40], [1])]),
        'popup-jungle': popupMove('popup-jungle', [act('popup-jungle-giraffe', 'stretch', .25, 2.0, 2.5, [960, 1295])]),
        'popup-stuck': popupMove('popup-stuck', [act(['popup-stuck-teacup', 'popup-stuck-engine'], 'shake', .08, 2.0, 2.2, [960, 1345])]),
        'popup-band': popupMove('popup-band', [act('popup-band-mice', 'nod', 18, 2.0, 2.5, [960, 1345])]),
        rustle: {length: .8, show: on('book-rustle', 0, .7), hide: on('book-closed', 0, .7), steps: [act('book-rustle', 'shake', .06, 0, .7, [960, 1445])]}
      }, {
        popups: {
          book: 'pop-up-book',
          first: 'popup-ship',
          closed: 'book-closed',
          open: 'book-open',
          scenes: {
            'popup-ship': ['popup-ship-waves', 'popup-ship-front', 'popup-ship-octopus'],
            'popup-castle': ['popup-castle-back', 'popup-castle-dragon', 'popup-castle-heart'],
            'popup-rocket': ['popup-rocket-spring', 'popup-rocket-body', 'popup-rocket-chute'],
            'popup-jungle': ['popup-jungle-back', 'popup-jungle-giraffe'],
            'popup-stuck': ['popup-stuck-teacup', 'popup-stuck-engine', 'popup-stuck-steam'],
            'popup-band': ['popup-band-back', 'popup-band-mice']
          },
          friends: {
            'popup-ship': 'popup-ship-friends',
            'popup-castle': 'popup-castle-friends',
            'popup-rocket': 'popup-rocket-friends',
            'popup-jungle': 'popup-jungle-friends',
            'popup-stuck': 'popup-stuck-friends',
            'popup-band': 'popup-band-friends'
          }
        },
        toys: [{
          id: 'pop-up-book', x: 2*960, y: 2*1445, width: 2*260, height: 2*210,
          move: 'popup-ship', turns: popupOrder, busy: 'rustle'
        }]
      }),
      piece('little-owlet', stairs, [
        guest('little-owlet', 'The little owlet', [795, 1435], 135,
          ['owlet-cushion', 'owlet-body', 'owlet-book-blank', 'owlet-glasses', 'owlet-hourglass', 'owlet-book-drawn', 'owlet-book-popup'],
          ['Look, a big pop-up book!', 'Oh, his own book is blank.'],
          {act: 'hop', pace: .65, spring: .4, tap: 'tap-owlet', lantern: false, wears: [...at(795, 1345), 0, .85], later: {at: 2.0, to: [0, 0], layers: ['owlet-cushion', 'owlet-body', 'owlet-book-popup']}}
        )
      ], {
        'tap-owlet': {length: 1.5, steps: [act(['owlet-body', 'owlet-book-blank'], 'hop', 20, 0, 1.3, [795, 1435])]},
        peek: {length: 1.8, steps: [act(['owlet-body', 'owlet-book-blank', 'owlet-book-drawn'], 'stretch', .2, 0, 1.6, [795, 1435])]},
        smile: {length: 1.2, steps: [act(['owlet-body', 'owlet-book-blank', 'owlet-book-drawn'], 'hop', 14, 0, 1.1, [795, 1435])]},
        'try-glasses': {length: 3.2, show: on('owlet-glasses', .1, 2.9), steps: [go(['owlet-body', 'owlet-glasses'], 0, 3.2, [795, 1435], [0], [.3, 0, -10], [.7, 0, 15, .08], [1])]},
        'try-hourglass': {length: 3.4, show: on('owlet-hourglass', .1, 3.1), steps: [act(['owlet-body', 'owlet-hourglass'], 'nod', 14, 0, 3.0, [795, 1435])]},
        'try-crayon': {length: 3.4, show: on('owlet-book-drawn', .8, 2.5), hide: on('owlet-book-blank', .8, 2.5), keep: keep(.8, ['owlet-book-drawn'], ['owlet-book-blank']), steps: [go('owlet-body', 0, 3.4, [795, 1435], [0], [.3, -10, 0, -.06], [.7, -10, 0, -.06], [1])]},
        'pop-library': {length: 7.0, show: on('owlet-book-popup', .2, 6.6), hide: on('owlet-book-blank', .2, 6.6), keep: keep(.2, ['owlet-book-popup'], ['owlet-book-blank']), steps: [go('owlet-book-popup', .2, 6.6, [795, 1395], [0, 0, 50, 0, .2], [.2, 0, 0, 0, 1.1], [.8, 0, 0, 0, 1.1], [1])]}
      }),
      piece('pip', stairs, [
        guest('pip', 'Pip with spectacles on hood', [655, 1485], 225,
          ['pip-suitcase', 'pip', 'pip-draw', 'prop-crayon'],
          ['Look, a big pop-up book!', 'Let us find him a story!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(655, 1355), 0, 1.05], later: {at: 1.5, to: [2*180, 2*(-20)], layers: ['pip-draw']}}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [655, 1485], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'sit-draw': {
          length: 6.0,
          show: [...on('pip-draw', 0, 5.8), ...on('prop-crayon', 0.5, 4.5)],
          hide: on('pip', 0, 5.8),
          keep: keep(1.5, ['pip-draw']),
          steps: [go('pip-draw', 0, 6.0, [655, 1485], [0], [.2, 180, -20], [.8, 180, -20], [1])]
        }
      }),
      piece('plaid-cushion', stairs, [], {
        fly: {
          length: 2.0,
          show: on('plaid-cushion-floor', 0.2, 1.8),
          steps: [go('plaid-cushion-floor', 0, 2.0, [1160, 1240], [0, -300, -200, -2, .4], [.4, 0, -80, 0, 1.1], [1])]
        }
      }, {
        lasting: {'plaid-cushion-floor': 0}
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1390).sort(byFeet)
    ]
  };
})());
