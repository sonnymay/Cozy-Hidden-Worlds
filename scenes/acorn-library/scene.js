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
    ['armchair-fox', 'Fox in a reading chair', hearth, [175,1260], 155, ["Mystery books are the best!", "That part was so scary!"], 'sway', 'hop'],
    ['knitting-sheep', 'Sheep in a rocking chair', hearth, [590,1185], 155, ["Knit one, purl two!", "My bookmark is warm now!"], 'hop', 'squash'],
    ['hearth-cat', 'Ginger cat', hearth, [380,1340], 95, ["Best reading spot ever!", "Nobody can turn this page!"], 'doze', 'tip'],
    ['fire-tortoise', 'Tortoise', hearth, [440,1205], 98, ["A warm shell is cozy!", "Just toasting by the hearth."], 'walk', 'hide'],
    ['mantel-dormouse', 'Dormouse', hearth, [260,985], 78, ["This teacup is so warm!", "Only my ears poke out!"], 'sway', 'spin'],
    ['footstool-corgi', 'Corgi', hearth, [640,1370], 120, ["Bouncy cushions are fun!", "Oops, bounced off my stool!"], 'hop', 'slide'],
    ['tea-rabbit', 'Cream rabbit', hearth, [720,1340], 135, ["One lump of sugar, please!", "Pouring tea while reading!"], 'doze', 'up'],
    ['ember-newt', 'Red newt', hearth, [320,1205], 86, ["Marshmallows toast fast!", "Oops, toasted my nose tip!"], 'walk', 'wobble'],
    ['mantel-robin', 'Robin on the mantel', hearth, [480,985], 82, ["Shh, quiet in the library!", "The fire crackled back!"], 'sway', 'nod'],
    ['book-mouse', 'Mouse', stairs, [1000,825], 118, ["Five books tall and steady!", "I peek through pages to see!"], 'hop', 'hop'],
    ['stack-hedgehog', 'Hedgehog', stairs, [1200,910], 125, ["Three books on my spikes!", "Whoop, a fourth landed!"], 'doze', 'squash'],
    ['banister-otter', 'Otter', stairs, [1390,960], 132, ["Sliding down the banister!", "Made it to the bottom!"], 'walk', 'tip'],
    ['step-snail', 'Snail', stairs, [950,645], 74, ["One stair step at a time!", "Every step is a mountain!"], 'sway', 'hide'],
    ['step-duckling', 'Duckling', stairs, [1280,780], 92, ["This giant book can glide!", "Down two steps we go!"], 'hop', 'spin'],
    ['trunk-woodpecker', 'Woodpecker', stairs, [980,575], 102, ["Tap the wooden stair peg!", "Pop! Two more came out!"], 'doze', 'slide'],
    ['scroll-raccoon', 'Raccoon', stairs, [1310,1040], 138, ["Rolling out a red carpet!", "Library scrolls are long!"], 'walk', 'up'],
    ['landing-frog', 'Frog', stairs, [1190,1420], 104, ["Three library cards ready!", "Hop two steps at a time!"], 'sway', 'wobble'],
    ['carpet-pug', 'Pug', stairs, [1040,1490], 118, ["Storytime is starting soon!", "My tail cannot stop wagging!"], 'hop', 'nod'],
    ['librarian-owl', 'Owl librarian', desk, [1930,1220], 175, ["Quiet please, little ones!", "Tiny hoots are allowed."], 'doze', 'hop'],
    ['stamp-badger', 'Badger', desk, [2100,1420], 155, ["Stamp the book with date!", "Oops, stamped my own paw!"], 'walk', 'squash'],
    ['drawer-chipmunk', 'Chipmunk', desk, [2140,1270], 96, ["Acorns in the card drawer!", "A drawer full of snacks!"], 'sway', 'tip'],
    ['return-beaver', 'Beaver', desk, [1580,1380], 145, ["Best return pile in town!", "My flat tail hides tooth marks!"], 'hop', 'hide'],
    ['line-turtle', 'Baby turtle', desk, [1720,1240], 82, ["Returning my tiny slip!", "Tiptoes over the big desk!"], 'doze', 'spin'],
    ['ink-platypus', 'Platypus', desk, [1980,1250], 122, ["Blotting the fresh ink!", "Look at my duck footprints!"], 'walk', 'slide'],
    ['whisper-mole', 'Mole', desk, [1540,1040], 112, ["Reading the picture sign!", "Bumped my nose right on it!"], 'sway', 'up'],
    ['basket-cat', 'Tuxedo cat', desk, [1660,1470], 115, ["Cozy inside the basket!", "Pop up when a book drops!"], 'hop', 'wobble'],
    ['band-koala', 'Koala', desk, [2180,1440], 140, ["Rubber bands keep it safe!", "Spring! Open it pops!"], 'doze', 'nod'],
    ['sleepy-bear-cub', 'Bear cub', windows, [320,525], 145, ["Sleeping on my favorite book!", "Woke up with page creases!"], 'walk', 'hop'],
    ['sunbeam-red-panda', 'Red panda', windows, [380,580], 132, ["Chasing the warm sunbeam!", "Rolling across the seat!"], 'sway', 'squash'],
    ['sill-bluebird', 'Bluebird', windows, [175,295], 84, ["Reading from outside!", "Peeking through round glass!"], 'hop', 'tip'],
    ['perch-chameleon', 'Chameleon', windows, [860,245], 86, ["Matching the green cover!", "Now I am blue like this!"], 'doze', 'hide'],
    ['nook-fawn', 'Fawn', windows, [480,675], 155, ["An oak leaf drifted in!", "It landed on its picture!"], 'walk', 'spin'],
    ['cushion-hamster', 'Hamster', windows, [140,620], 92, ["Puffy cheeks full of seeds!", "Snack time in the nook!"], 'sway', 'slide'],
    ['sill-pigeon', 'Pigeon', windows, [660,610], 98, ["Breeze through the window!", "Nodding into the fern!"], 'hop', 'up'],
    ['curtain-ferret', 'Ferret', windows, [910,460], 128, ["Swinging on the tassel cord!", "All wrapped like a parcel!"], 'doze', 'wobble'],
    ['bench-capybara', 'Capybara', windows, [315,700], 135, ["Book on head keeps sun off!", "Level to the very inch!"], 'walk', 'nod'],
    ['cart-squirrel', 'Squirrel', loft, [1630,500], 142, ["Coasting on the book cart!", "Rolling down the loft rail!"], 'sway', 'hop'],
    ['rafter-bat', 'Bat', loft, [1945,225], 108, ["Upside-down reading rules!", "Turning my book right side up!"], 'hop', 'squash'],
    ['ladder-lemur', 'Ring-tailed lemur', loft, [1320,430], 165, ["Reaching for the top book!", "Rolling ladder on the move!"], 'doze', 'tip'],
    ['shelf-sloth', 'Sloth', loft, [2165,370], 135, ["Turning one page gently.", "A tiny spider stopped by."], 'walk', 'hide'],
    ['rafter-spider', 'Friendly spider', loft, [1460,195], 72, ["Silk thread elevator!", "Reading one line upside down!"], 'sway', 'spin'],
    ['loft-giraffe', 'Baby giraffe', loft, [2210,740], 190, ["Tall neck for high shelves!", "The view up here is great!"], 'hop', 'slide'],
    ['dust-skunk', 'Skunk', loft, [1780,740], 128, ["Dusting with my fluffy tail!", "Achoo! Shelf dust is sneaky!"], 'doze', 'up'],
    ['balance-weasel', 'Weasel', loft, [1580,740], 130, ["Balancing the book stack!", "Careful pulling that one!"], 'walk', 'wobble'],
    ['lamp-moth', 'Luna moth', loft, [1165,220], 86, ["Acorn spotlight shines bright!", "Found the chapter I wanted!"], 'sway', 'nod']
  ];

  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];
  const others = crowd.map(([id, name, placeId, [x, y], h, says, actName, jokeName]) => {
    const f = at(x, y);
    return piece(id, placeId, [guest(id, name, [x, y], h, [id], says, {act: actName, pace: .7, spring: .35, tap: jokeName})], {
      [jokeName]: {length: jokeLengths[jokeName], steps: [jokes[jokeName](id, [x, y])]}
    });
  });

  const hidden = [
    ['plaid-cushion', 'Plaid cushion', hearth, 480, 1270, 58, "One square blanket is puffy.", 'little-owlet', ""],
    ['gingerbread-man', 'Gingerbread man', hearth, 180, 1280, 52, "One little brick smells sweet.", 'ember-newt', "That beats my marshmallow!"],
    ['spinning-top', 'Spinning top', hearth, 370, 985, 50, "One acorn loves to twirl.", 'footstool-corgi', "Watch it spin across the rug!"],
    ['brass-hourglass', 'Brass hourglass', stairs, 1140, 880, 54, "One rail post counts the sand.", 'little-owlet', ""],
    ['paper-airplane', 'Paper airplane', stairs, 1320, 860, 56, "One folded page wants to fly.", 'step-duckling', "Now we can glide together!"],
    ['wooden-yoyo', 'Wooden yo-yo', stairs, 1180, 570, 50, "One wood knot climbs a string.", 'banister-otter', "Up and down just like me!"],
    ['reading-glasses', 'Reading glasses', desk, 2050, 1070, 56, "Two shiny loops help you read.", 'little-owlet', ""],
    ['blue-inkpot', 'Blue inkpot', desk, 1730, 1180, 50, "One little bottle holds ink.", 'ink-platypus', "Time for fresh blue prints!"],
    ['pink-eraser', 'Pink eraser', desk, 1880, 1185, 50, "One pink bar rubs out slips.", 'return-beaver', "Maybe this hides tooth marks!"],
    ['green-apple', 'Green apple', windows, 215, 210, 52, "One round leaf is crunchy.", 'cushion-hamster', "My cheeks have plenty of room!"],
    ['origami-frog', 'Origami frog', windows, 780, 520, 50, "One folded leaf can hop.", 'perch-chameleon', "Even I cannot fold like that!"],
    ['wooden-ruler', 'Wooden ruler', windows, 465, 290, 60, "One strip of wood has marks.", 'bench-capybara', "My book is level to the inch."],
    ['red-crayon', 'Red crayon', loft, 1835, 410, 54, "One slim red spine can draw.", 'little-owlet', ""],
    ['brass-telescope', 'Brass telescope', loft, 1400, 420, 58, "One brass tube sees far away.", 'loft-giraffe', "Now I see the highest shelf!"],
    ['tassel-bookmark', 'Tassel bookmark', loft, 2095, 195, 54, "One silky tail saves your spot.", 'rafter-bat', "Now I never lose my chapter!"]
  ];
  const finds = hidden.map(([id, name, placeId, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(28, Math.round(size*.58));
    return {id, name, place: placeId, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2), 2*(y-size/2), 2*size, 2*size]};
  });

  const lookalikes = [
    {x: 280, y: 1150, width: 50, height: 50, guest: 'armchair-fox', line: "That knob stays on my chair!"},
    {x: 980, y: 800, width: 54, height: 54, guest: 'book-mouse', line: "That triangle is my tiny hat!"},
    {x: 2140, y: 1300, width: 50, height: 50, guest: 'stamp-badger', line: "That only washes inky paws!"},
    {x: 400, y: 560, width: 52, height: 52, guest: 'sunbeam-red-panda', line: "Too fuzzy for a crunchy bite!"},
    {x: 1680, y: 490, width: 52, height: 52, guest: 'cart-squirrel', line: "Way too spicy for drawing!"}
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
        go(s.layers, 0.5, 1.4, [1160, 1260], [0, 0, 60, 0, .1], [1]),
        ...extraSteps,
        go(s.layers, 4.5, 1.0, [1160, 1260], [0], [1, 0, 60, 0, .1])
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
    arrival: {x: 1160, y: 1200, across: 1780, plays: {toy: 'pop-up-book', at: 1}},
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
        {at: 0, x: 1160, y: 1240, near: 1},
        {at: 3.5, x: 1200, y: 1200, near: 1},
        {at: 6.0, x: 1152, y: 768},
        {at: 11.5, x: 1152, y: 768},
        {at: 14.5, x: 1200, y: 1220, near: 1},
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
      hearts: [[2*1160, 2*1220, 2.4], [2*1290, 2*1180, 7.5]],
      dusk: {
        at: 7.0, for: 1.8, color: '#fffae8',
        lights: [
          {x: 410, y: 1148, r: 240, at: 7.0},
          {x: 1150, y: 1008, r: 240, at: 7.8},
          {x: 1892, y: 1188, r: 240, at: 8.6},
          {x: 550, y: 380, r: 240, at: 9.4},
          {x: 1702, y: 420, r: 240, at: 10.2},
          {x: 1160, y: 1260, r: 320, at: 11.0}
        ],
        lantern: {picture: 'acorn-lamp', size: 40, glow: 48, from: [1160, 1260], at: 7.4, for: 3.6}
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
        wiggle: {length: 1, steps: [act('egg-acorn-cap', 'shake', .12, 0, 1, [475, 195])]},
        peek: {length: 1, steps: [go('egg-peek', 0, 1, [475, 195], [0], [.3, 20, 0, .1], [.7, 20, 0, .1], [1])]},
        reveal: {length: 1.4, steps: [act('egg-orange', 'hop', 24, 0, 1.2, [475, 195])]}
      }, {
        secrets: [{
          id: 'library-egg', name: 'One more acorn', x: 2*475, y: 2*195, r: 2*40, rest: 'egg-acorn-cap', blink: 6.5, after: 'egg-orange', again: 'wiggle',
          taps: [{show: 'egg-acorn-cap', move: 'wiggle'}, {show: 'egg-peek', move: 'peek', shift: [20, -4]}, {show: 'egg-orange', move: 'reveal'}],
          prize: {picture: 'dragon-egg-6', size: 92, at: .5, path: [{at: 0, x: 2*475, y: 2*195}, {at: .5, x: 2*500, y: 2*180, size: 1.5, hop: 40}, {at: 1.8, x: 2*500, y: 2*180, size: 1.5, wobble: .15}, {at: 2.8, x: 2*600, y: 2*220, size: 1.2, hop: 120, roll: .8}, {at: 4.5, x: 2*900, y: 2*240, size: 1.2, roll: 3}]}
        }]
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*800).sort(byFeet),
      piece('big-book', stairs, [], {
        'popup-ship': popupMove('popup-ship', [act('popup-ship-octopus', 'twirl', 2, 2.2, 2.2, [1160, 1100]), act('popup-ship-waves', 'lean', .1, 2.0, 2.5, [1160, 1220])]),
        'popup-castle': popupMove('popup-castle', [act('popup-castle-dragon', 'hop', 20, 2.2, 2.0, [1160, 1100]), act('popup-castle-heart', 'nod', 16, 2.4, 2.0, [1160, 1050])]),
        'popup-rocket': popupMove('popup-rocket', [go('popup-rocket-body', 2.0, 2.2, [1160, 1100], [0], [.3, 0, -80], [.7, 0, -40], [1])]),
        'popup-jungle': popupMove('popup-jungle', [act('popup-jungle-giraffe', 'stretch', .25, 2.0, 2.5, [1160, 1100])]),
        'popup-stuck': popupMove('popup-stuck', [act(['popup-stuck-teacup', 'popup-stuck-engine'], 'shake', .08, 2.0, 2.2, [1160, 1150])]),
        'popup-band': popupMove('popup-band', [act('popup-band-mice', 'nod', 18, 2.0, 2.5, [1160, 1150])]),
        rustle: {length: .8, show: on('book-rustle', 0, .7), hide: on('book-closed', 0, .7), steps: [act('book-rustle', 'shake', .06, 0, .7, [1160, 1260])]}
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
          id: 'pop-up-book', x: 2*1160, y: 2*1270, width: 2*260, height: 2*210,
          move: 'popup-ship', turns: popupOrder, busy: 'rustle'
        }]
      }),
      piece('little-owlet', stairs, [
        guest('little-owlet', 'The little owlet', [1290, 1240], 135,
          ['owlet-cushion', 'owlet-body', 'owlet-book-blank', 'owlet-glasses', 'owlet-hourglass', 'owlet-book-drawn', 'owlet-book-popup'],
          ['Look, a big pop-up book!', 'Oh, his own book is blank.'],
          {act: 'hop', pace: .65, spring: .4, tap: 'tap-owlet', lantern: false, wears: [...at(1290, 1140), 0, .85], later: {at: 2.0, to: [0, 0], layers: ['owlet-cushion', 'owlet-body', 'owlet-book-popup']}}
        )
      ], {
        'tap-owlet': {length: 1.5, steps: [act(['owlet-body', 'owlet-book-blank'], 'hop', 20, 0, 1.3, [1290, 1240])]},
        peek: {length: 1.8, steps: [act(['owlet-body', 'owlet-book-blank', 'owlet-book-drawn'], 'stretch', .2, 0, 1.6, [1290, 1240])]},
        smile: {length: 1.2, steps: [act(['owlet-body', 'owlet-book-blank', 'owlet-book-drawn'], 'hop', 14, 0, 1.1, [1290, 1240])]},
        'try-glasses': {length: 3.2, show: on('owlet-glasses', .1, 2.9), steps: [go(['owlet-body', 'owlet-glasses'], 0, 3.2, [1290, 1240], [0], [.3, 0, -10], [.7, 0, 15, .08], [1])]},
        'try-hourglass': {length: 3.4, show: on('owlet-hourglass', .1, 3.1), steps: [act(['owlet-body', 'owlet-hourglass'], 'nod', 14, 0, 3.0, [1290, 1240])]},
        'try-crayon': {length: 3.4, show: on('owlet-book-drawn', .8, 2.5), hide: on('owlet-book-blank', .8, 2.5), keep: keep(.8, ['owlet-book-drawn'], ['owlet-book-blank']), steps: [go('owlet-body', 0, 3.4, [1290, 1240], [0], [.3, -10, 0, -.06], [.7, -10, 0, -.06], [1])]},
        'pop-library': {length: 7.0, show: on('owlet-book-popup', .2, 6.6), hide: on('owlet-book-blank', .2, 6.6), keep: keep(.2, ['owlet-book-popup'], ['owlet-book-blank']), steps: [go('owlet-book-popup', .2, 6.6, [1290, 1200], [0, 0, 50, 0, .2], [.2, 0, 0, 0, 1.1], [.8, 0, 0, 0, 1.1], [1])]}
      }),
      piece('pip', stairs, [
        guest('pip', 'Pip with spectacles on hood', [955, 1340], 225,
          ['pip-suitcase', 'pip', 'pip-draw', 'prop-crayon'],
          ['Look, a big pop-up book!', 'Let us find him a story!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(955, 1175), 0, 1.05], later: {at: 1.5, to: [2*180, 2*(-20)], layers: ['pip-draw']}}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [955, 1340], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'sit-draw': {
          length: 6.0,
          show: [...on('pip-draw', 0, 5.8), ...on('prop-crayon', 0.5, 4.5)],
          hide: on('pip', 0, 5.8),
          keep: keep(1.5, ['pip-draw']),
          steps: [go('pip-draw', 0, 6.0, [955, 1340], [0], [.2, 180, -20], [.8, 180, -20], [1])]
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
      ...others.filter(one => one.characters[0].feet[1] >= 2*800).sort(byFeet)
    ]
  };
})());
