// Scene 3 · The Train Station. This is the café corner, at its real place in the full
// 4608 x 3072 station, under the waiting room. Everything outside it is only the
// approved sketch for now. The room has a world of its own until the station's rooms
// are joined. Its pictures live in ../train-station/cafe-corner, described there.
addScene((() => {
  const part = number => ({id: 'cafe-'+number, place: 'cafe-corner', layers: 'cafe-corner/cafe-'+number, x: 2980, y: 980, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  // Wool balls along the awning. Each hangs from its own loop, and none hang quite alike.
  const ball = n => [102+(n-1)*102,156], balls = (from, to) => Array.from({length: to-from+1}, (_, i) => from+i);
  const named = n => n===20 ? ['awning-ball-closed','awning-ball-open'] : ['tassel-'+n];
  const hang = (from, to) => balls(from,to).map(n => ({layers: named(n), sway: .07, every: 2.9+n%4*.35, pivot: ball(n)}));
  const wave = (from, to) => ({length: 1.7, steps: balls(from,to).map((n, i) => ({layers: named(n), do: 'shake', amount: .5, at: i*.09, for: 1.2, pivot: ball(n)}))});
  const awning = (id, x, width) => ({id: 'awning-'+id, x, y: 170, width, height: 170, move: 'balls', relay: 'awning'});

  const wombat = ['coffee-wombat','support-paw','latte-cup','foam-face','foam-wink','gold-spoon','stirring-paw','barista-sleeve-l','barista-sleeve-r'];
  const bear = ['hot-polar-bear','far-paw','cocoa-mug','marshmallow-in-cocoa','cocoa-paw','second-drop'], mug = ['cocoa-mug','marshmallow-in-cocoa','cocoa-paw'];
  const anteater = ['anteater-tail','milkshake-anteater'], gerbil = ['gerbil-tail','full-cheeked-gerbil','other-cheek','cookie-in-paws'];
  // Eight arms, eight cups. Every cup goes wherever its own arm goes.
  const arm = (side, colour, pivot) => ({layers: [`cup-${side}-${colour}`,`arm-${side}-${colour}`], pivot});
  const arms = [arm('l','sky',[1156,433]),arm('l','rose',[1172,500]),arm('l','lemon',[1190,560]),arm('l','leaf',[1190,510]),arm('r','leaf',[1318,510]),arm('r','lemon',[1318,560]),arm('r','rose',[1336,500]),arm('r','sky',[1352,433])];
  const waiter = [...arms.flatMap(a => a.layers),'octopus-waiter','rolling-bucket'], cart = [...waiter,'bucket-shadow'];
  // The three low arms of a side keep together, or their tips would knock the next cup.
  const low = (from, pivot) => ({layers: arms.slice(from,from+3).flatMap(a => a.layers), pivot}), juggled = [arms[0],low(1,[1185,520]),low(4,[1323,520]),arms[7]];
  const juggle = (from, gap, amount) => juggled.map((a, i) => ({...a, do: 'shake', amount: i<2 ? amount : -amount, at: from+i*gap, for: 1.3}));
  const birds = ['shared-straw','blue-budgie','green-budgie','blue-wing','green-wing'], snail = ['counter-snail','feelers'];
  const flap = at => [{layers: ['blue-wing'], do: 'shake', amount: .2, at, for: 1.1, pivot: [1718,455]}, {layers: ['green-wing'], do: 'shake', amount: -.2, at: at+.25, for: 1.1, pivot: [2017,453]}];
  const puffin = ['pancake-puffin','skillet','flying-pancake','pan-wing'], pan = {layers: ['skillet','flying-pancake','pan-wing'], pivot: [2635,467]}, cake = [2424,491];

  return {
    id: 'cafe-corner',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/cafe-corner/whole.webp',
    small: 'cafe-corner/small',
    arrival: {x: 3745, y: 1260, across: 2100},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Warming the cocoa…', start: 'Tap the red wool balls.',
      instructions: 'The café corner of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Coming through!', allFound: 'All three found!', allThanks: 'More cocoa for everybody!'
    },
    places: [{id: 'cafe-corner', name: 'Café corner', x: 3745, y: 1260, width: 1530, height: 560, spots: [[3330,1260],[3745,1260],[4160,1260]]}],
    tasks: [
      {find: 'octopus-waiter', label: 'Find the busy waiter', tag: ['Busy','waiter'], clue: 'Who carries eight cups?', tip: 'Look for the tall white hat.'}
    ],
    lookalikes: [
      {x: 843, y: 532, width: 130, height: 119, guest: 'hot-polar-bear', line: 'Just sugar. Very square.', toy: 'sugar'},
      {x: 2964, y: 932, width: 100, height: 90, guest: 'milkshake-anteater', line: 'That cherry opens a door!', toy: 'door'}
    ].map(item => ({...item, x: 2980+item.x/2, y: 980+item.y/2, width: item.width/2, height: item.height/2})),
    // Now and then the coffee winks and the machine puffs by themselves.
    relays: {
      awning: {every: .5, moves: [1,2,3,4,5,6].map(n => ['cafe-'+n,'balls'])},
      foam: {every: 1, alone: 13, moves: [['cafe-1','foam-winks']]},
      puff: {every: 1, alone: 17, moves: [['cafe-2','puff']]}
    },
    // Eight cups, one bucket, no spills. Everybody holds their breath, then cheers.
    ending: {
      piece: 'cafe-3', move: 'deliver', duration: 8.5, hearts: [[1254,200]],
      then: [{at: 1.2, piece: 'cafe-2', move: 'puff'}, {at: 2.2, piece: 'cafe-4', move: 'tug'}, {at: 2.8, piece: 'cafe-5', move: 'cake'}, {at: 3, piece: 'cafe-6', move: 'flip'},
        ...[1,2,3,4,5,6].map(n => ({at: 4.6+n*.35, piece: 'cafe-'+n, move: 'balls'}))],
      look: [{at: 0, x: 3607, y: 1200, near: 1.15}, {at: 4.4, x: 3607, y: 1200, near: 1.15}, {at: 6, x: 3745, y: 1260, near: 1}],
      cues: [{at: .5, chord: [67,71]}, {at: 4.4, chord: [67,71,74,79], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 3745, y: 1260, near: 1}]},
    postcard: {
      image: 'scenes/cafe-corner/postcard.webp', alt: 'An octopus in a chef’s hat holds eight full cups at once, riding in a bucket on wheels.',
      headline: 'Eight cups, no spills!', text: 'The café is open. Take your time.', download: 'Cafe-Corner.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: hang(1,5),
        bends: [
          {layer: 'stirring-paw', pivot: [125,443], joint: 17, swing: .055, every: 2.3}, {layer: 'gold-spoon', pivot: [125,443], joint: 17, swing: .055, every: 2.3},
          ...['cocoa-paw','cocoa-mug','marshmallow-in-cocoa'].map(layer => ({layer, pivot: [221,895], joint: 17, swing: .056, every: 3.4}))
        ],
        characters: [
          {id: 'coffee-wombat', name: 'Wombat at the coffee', x: 252, y: 382, r: 147, face: [130,240,250,230], layers: wombat, shadow: 'barista-shadow', tap: 'wink',
            act: 'sway', pace: .9, spring: .6, feet: [237,585],
            // Stir, stir. Lean back. Is it a face yet?
            habit: {every: 6.1, first: .7, steps: [{layers: wombat, do: 'drift', at: 0, for: 4.4, pivot: [237,585], amount: path([0],[.2,6,0,.05],[.4,6,0,.05],[.6,-8,0,-.06],[.8,-8,0,-.06],[1])}, {layers: wombat, do: 'stretch', amount: .06, at: 4.4, for: 1.5, pivot: [237,585]}]},
            above: [250,225], below: [237,600], says: ['Coffee? Cocoa? Hug?']},
          {id: 'hot-polar-bear', name: 'Hot polar bear', x: 247, y: 850, r: 160, face: [130,690,260,240], layers: bear, shadow: 'bear-shadow', tap: 'phew',
            act: 'sway', pace: 1.1, feet: [244,1068],
            // A sip, and then a very warm sigh.
            habit: {every: 7.4, first: 3.3, steps: [{layers: mug, do: 'lean', amount: -.1, at: 0, for: 2.4, pivot: [221,895]}, {layers: bear, do: 'lean', amount: -.05, at: 0, for: 2.4, pivot: [244,1068]}, {layers: bear, do: 'squash', amount: .07, at: 2.9, for: 2.4, pivot: [244,1068]}, {layers: bear, do: 'lean', amount: .05, at: 5, for: 2, pivot: [244,1068]}]},
            hold: [330,918,31], above: [250,680], below: [244,1080], says: ['I dressed for the wrong train.']}
        ],
        toys: [awning('1',255,510)],
        moves: {
          balls: wave(1,5),
          'foam-winks': {length: 1.6, steps: [{layers: ['foam-wink'], do: 'hop', amount: 5, at: 0, for: 1.4, pivot: [373,500]}], show: [{layer: 'foam-wink', at: 0, for: 1.5}], hide: [{layer: 'foam-face', at: 0, for: 1.5}]},
          // A face in the foam. Hello! It winks.
          wink: {length: 3.2, steps: [...again([0,.5,1], {layers: ['stirring-paw','gold-spoon'], do: 'lean', amount: -.06, for: .5, pivot: [125,443]}), {layers: wombat, do: 'lean', amount: .07, at: 0, for: 1.7, pivot: [237,585]}, {layers: wombat, do: 'hop', amount: 16, at: 1.8, for: 1.2, pivot: [237,585]}],
            show: [{layer: 'foam-wink', at: 1.5, for: 1.5}], hide: [{layer: 'foam-face', at: 1.5, for: 1.5}]},
          // Phew. One more drop.
          phew: {length: 3, steps: [{layers: bear, do: 'squash', amount: .08, at: 0, for: 1.4, pivot: [244,1068]}, {layers: bear, do: 'shake', amount: .04, at: 1.2, for: 1.6, pivot: [244,1068]}, {layers: ['second-drop'], do: 'drift', at: .3, for: 2.5, pivot: [396,753], amount: path([0,0,-10,0,.3],[.15],[.5,0,14],[.95,4,150],[1,4,160,0,.2])}], show: [{layer: 'second-drop', at: .3, for: 2.5}]},
          // Plop. Down, down into both scarves.
          sink: {length: 4.4, steps: [{layers: ['marshmallow-in-cocoa'], do: 'drift', at: 0, for: 1.6, pivot: [332,918], amount: path([0,0,-60,-.4,1.3],[.3,0,8,0,.9],[.5,0,-14,.2],[.75,0,4],[1])}, {layers: mug, do: 'lean', amount: -.08, at: 1.2, for: 2.8, pivot: [221,895]},
            {layers: bear, do: 'drift', at: .9, for: 3.4, pivot: [244,1068], amount: path([0],[.25,0,0,0,.9,1.13],[.7,0,0,0,.9,1.13],[.85,0,0,0,1.05,.96],[1])}]}
        }
      },
      {
        ...part(2),
        idle: [...hang(6,10), {layers: ['lamp-west'], sway: .035, every: 4.2, pivot: [559,196]}],
        finds: [
          {id: 'marshmallow', name: 'Marshmallow', x: 740, y: 800, r: 100, size: 77, reaction: 'hot-polar-bear', glad: 'sink', set: 'marshmallow-in-cocoa', watch: ['hot-polar-bear'],
            cover: {name: 'red sugar bowl', closed: 'top-cubes-closed', open: 'top-cubes-open'},
            riddle: 'I’m a pillow for cocoa.', hint: 'Open the sugar bowl.', thanks: 'A tiny snowball! Thanks!'}
        ],
        toys: [
          awning('2',765,510),
          {id: 'coffee-machine', x: 640, y: 480, width: 260, height: 226, move: 'puff'},
          {id: 'menu', x: 870, y: 327, width: 210, height: 138, move: 'menu'},
          {id: 'sugar', x: 843, y: 532, width: 130, height: 118, move: 'sugar'},
          {id: 'west-lamp', x: 559, y: 280, width: 150, height: 176, move: 'west-lamp'}
        ],
        moves: {
          balls: wave(6,10),
          // Shake, shake, puff!
          puff: {length: 3.4, steps: [{layers: ['espresso-machine'], do: 'shake', amount: .035, at: 0, for: 1, pivot: [638,590]}, {layers: ['espresso-machine'], do: 'squash', amount: .07, at: .7, for: 1.2, pivot: [638,590]},
            {layers: ['wisp'], do: 'drift', at: .7, for: 2.6, pivot: [518,455], amount: path([0,0,0,0,.15],[.25,0,-8,.05,.9],[.6,-10,-46,-.1,1.15],[.88,8,-96,.1,1],[1,8,-120,.1,.1])}], show: [{layer: 'wisp', at: .7, for: 2.6}]},
          menu: once(['menu-board'], 'spin', 1, 1.6, [870,327]),
          sugar: once(['sugar-lookalike'], 'squash', .16, 1.3, [843,588]),
          'west-lamp': once(['lamp-west'], 'shake', .35, 2.2, [559,196])
        }
      },
      {
        ...part(3),
        idle: hang(11,15),
        bends: [
          {layer: 'anteater-tail', pivot: [1404,975], joint: 20, swing: .13, every: 3.2},
          ...['arm-l-sky','cup-l-sky'].map(layer => ({layer, pivot: [1156,433], joint: 14, swing: .042, every: 2.5})), ...['arm-r-sky','cup-r-sky'].map(layer => ({layer, pivot: [1352,433], joint: 14, swing: .042, every: 2.9}))
        ],
        characters: [
          {id: 'octopus-waiter', name: 'Octopus waiter', x: 1256, y: 392, r: 141, face: [1130,215,250,250], layers: waiter, hangs: waiter.filter(id => id.startsWith('cup-')), shadow: 'bucket-shadow', tap: 'roll',
            act: 'sway', pace: 1.25, spring: .4, feet: [1254,607],
            // A little to the left, a little to the right, and mind the cups.
            habit: {every: 5.6, first: 2.2, steps: [{layers: cart, do: 'drift', at: 0, for: 5, pivot: [1254,607], amount: path([0],[.2,-24],[.35,-24],[.65,24],[.8,24],[1])}, ...juggle(.6,.2,.05), ...juggle(3,.2,-.05)]},
            above: [1254,205], below: [1254,625], says: []},
          {id: 'milkshake-anteater', name: 'Milkshake anteater', x: 1235, y: 858, r: 195, face: [1150,695,260,220], layers: anteater, shadow: 'anteater-shadow', tap: 'slurp',
            act: 'sway', pace: 1.3, feet: [1280,1060],
            // Dip, dip, and a happy wriggle.
            habit: {every: 6.7, first: 5, steps: [{layers: anteater, do: 'drift', at: 0, for: 3.6, pivot: [1280,1060], amount: path([0],[.15,0,0,-.045],[.3,0,0,.02],[.45,0,0,-.045],[.6,0,0,-.045],[.8,0,0,.05],[1])}, {layers: anteater, do: 'shake', amount: .04, at: 3.8, for: 1.8, pivot: [1280,1060]}]},
            hold: [1037,900,55], above: [1290,690], below: [1280,1075], says: ['Sluuurp. Built-in straw.']}
        ],
        toys: [awning('3',1275,510), {id: 'milkshake', x: 1040, y: 1010, width: 120, height: 130, move: 'milkshake'}],
        moves: {
          balls: wave(11,15),
          // Whoops, whoops, and stop. Not a drop.
          roll: {length: 3, steps: [{layers: cart, do: 'drift', at: 0, for: 3, pivot: [1254,607], amount: path([0],[.25,-54,0,-.05],[.45,46,0,.05],[.62,-28,0,-.03],[.8,14],[1])}, ...juggle(.2,.1,.06), ...juggle(1.6,.03,-.05)]},
          deliver: {length: 7, steps: [{layers: cart, do: 'drift', at: 0, for: 5, pivot: [1254,607], amount: path([0],[.12,-60,0,-.05],[.26,56,0,.05],[.4,-56,0,-.05],[.54,50,0,.05],[.68,-30,0,-.03],[.84,12],[1])}, ...juggle(.2,.15,.05), ...juggle(1.7,.15,-.05), ...juggle(3.2,.15,.06), {layers: waiter, do: 'hop', amount: 40, at: 5, for: 1.8, pivot: [1254,607]}]},
          slurp: {length: 2.8, steps: [{layers: anteater, do: 'lean', amount: -.06, at: 0, for: 1.9, pivot: [1280,1060]}, {layers: ['strawberry-shake','cherry-on-shake'], do: 'shake', amount: .06, at: .4, for: 1.4, pivot: [1040,1072]}, {layers: anteater, do: 'squash', amount: .05, at: 1.6, for: 1.2, pivot: [1280,1060]}]},
          // On top, up the nose, and pop! Out again.
          cherry: {length: 5, steps: [
            {layers: ['cherry-on-shake'], do: 'drift', at: 0, for: 5, pivot: [1030,905], amount: path([0],[.16],[.24,24,-22,.4],[.32,56,20,1,.3],[.36,72,6,1,.1],[.6,72,6,1,.1],[.64,30,-60,2.5,.7],[.72,-10,-170,4,1.15],[.82,0,8,6.28],[.88,0,-12,6.28],[.94,0,0,6.28],[1,0,0,6.283])},
            {layers: anteater, do: 'lean', amount: -.05, at: .5, for: 1.6, pivot: [1280,1060]}, {layers: anteater, do: 'squash', amount: .08, at: 1.7, for: 1.4, pivot: [1280,1060]}, {layers: anteater, do: 'lean', amount: .07, at: 2.9, for: 1.4, pivot: [1280,1060]}],
            hide: [{layer: 'cherry-on-shake', at: 1.8, for: 1.25}]},
          milkshake: once(['strawberry-shake','cherry-on-shake'], 'shake', .1, 1.6, [1040,1072])
        }
      },
      {
        ...part(4),
        idle: hang(16,19),
        bends: [
          {layer: 'blue-wing', pivot: [1718,455], joint: 14, swing: .19, every: 1.7}, {layer: 'green-wing', pivot: [2017,453], joint: 14, swing: .175, every: 2.1},
          {layer: 'feelers', pivot: [1975,746], joint: 10, swing: .22, every: 2.4}, {layer: 'curl', pivot: [1830,903], joint: 10, swing: .12, every: 3.8}
        ],
        characters: [
          {id: 'two-parakeets', name: 'Two parakeets', x: 1870, y: 415, r: 161, face: [1690,310,360,180], layers: birds, tap: 'tug', act: 'sway', pace: 1.4, spring: .4, feet: [1868,541],
            // Mine. No, mine. No, mine.
            habit: {every: 4.8, first: 1.9, steps: [{layers: birds, do: 'drift', at: 0, for: 4.75, pivot: [1868,541], amount: path([0],[.12,-24],[.2,-15],[.3,-26],[.45,22],[.55,13],[.65,26],[.8,-8],[1])}, {layers: birds, do: 'squash', amount: .05, at: .4, for: 2, pivot: [1868,541]}, {layers: birds, do: 'squash', amount: .05, at: 2.5, for: 2, pivot: [1868,541]}]},
            above: [1870,300], below: [1868,560], says: []},
          {id: 'checkered-chameleon', name: 'Checkered chameleon', x: 1857, y: 935, r: 85, face: [1734,839,227,124], layers: ['checkered-chameleon','curl','searching-eyes'], hangs: ['searching-eyes'], tap: 'peek', spring: .15, feet: [1873,959],
            // Left. Right. Blink. Nobody saw.
            habit: {every: 5.1, first: 4, steps: [{layers: ['searching-eyes'], do: 'drift', at: 0, for: 5, pivot: [1857,936], amount: path([0],[.1,-46],[.3,-46],[.42,46],[.62,46],[.68,20,-14],[.8,20,-14],[1])}, ...again([.9,2.6,3.7], {layers: ['searching-eyes'], do: 'flip', amount: 1, for: .3, pivot: [1857,936]})]},
            above: [1857,890], below: [1857,1000], says: []},
          {id: 'counter-snail', name: 'Snail at the counter', x: 1892, y: 788, r: 91, face: [1774,702,240,157], layers: snail, tap: 'oops', act: 'sway', pace: 1.2, spring: .5, feet: [1896,850],
            // Nearly there. Nearly there. Oh. Back again.
            habit: {every: 8.6, first: 6.5, steps: [{layers: snail, do: 'drift', at: 0, for: 8.4, pivot: [1896,850], amount: path([0],[.1,6,0,0,.95,1.13],[.2,16],[.3,22,0,0,.95,1.13],[.4,32],[.5,38,0,0,.95,1.13],[.6,48],[.74,48],[.86,-6,0,-.05],[1])}, {layers: ['feelers'], do: 'shake', amount: .22, at: 5.2, for: 1.3, pivot: [1975,746]}]},
            above: [1920,695], below: [1896,870], says: []}
        ],
        toys: [awning('4',1760,460), {id: 'pepper', x: 1666, y: 790, width: 112, height: 146, move: 'sneeze'}],
        moves: {
          balls: wave(16,19),
          tug: {length: 2.8, steps: [{layers: birds, do: 'drift', at: 0, for: 2.8, pivot: [1868,541], amount: path([0],[.12,-34],[.24,32],[.36,-34],[.5,32],[.62,-18],[.75,18],[1])}, ...flap(0), ...flap(1.2)]},
          // Here I am! No, I am not.
          peek: {length: 4.2, steps: [{layers: ['checkered-chameleon','curl'], do: 'drift', at: 0, for: 4.2, pivot: [1857,960], amount: path([0],[.12,0,6,0,1,-1],[.3,-225,112,0,1,-1],[.42,-225,98,0,1,-1],[.5,-225,112,0,1,-1],[.74,-225,112,0,1,-1],[.88,0,6,0,1,-1],[1])}], hide: [{layer: 'searching-eyes', at: .1, for: 3.9}]},
          oops: {length: 2.6, steps: [{layers: snail, do: 'drift', at: 0, for: 2.6, pivot: [1896,850], amount: path([0],[.15,0,0,0,.86,1.1],[.4,-44,0,-.06],[.55,-44],[.75,-20,0,0,.95,1.12],[1])}, {layers: ['feelers'], do: 'shake', amount: .25, at: .3, for: 1.5, pivot: [1975,746]}]},
          // Aaah… tchoo!
          sneeze: {length: 2.8, steps: [{layers: ['pepper-pot'], do: 'drift', at: 0, for: 2, pivot: [1666,860], amount: path([0],[.35,0,0,.2,1.06],[.5,0,0,.24,1.08],[.6,-10,0,-.34],[.8,0,0,.08],[1])},
            ...[[-90,-60],[-120,-10],[-70,40]].map(([x, y], i) => ({layers: ['sneeze-drop-'+(i+1)], do: 'drift', at: 1.15, for: 1.5, pivot: [1662,787], amount: path([0,-14,-10,0,.4],[.35,x,y-20,-.8,1.3],[.8,x-24,y+60,-.4],[1,x-26,y+80,0,.1])}))], show: [1,2,3].map(i => ({layer: 'sneeze-drop-'+i, at: 1.15, for: 1.5}))}
        }
      },
      {
        ...part(5),
        idle: [...hang(20,25), {layers: ['lamp-east'], sway: .035, every: 4.7, pivot: [2322,196]}],
        bends: [{layer: 'gerbil-tail', pivot: [2370,996], joint: 15, swing: .18, every: 1.9}],
        characters: [
          {id: 'full-cheeked-gerbil', name: 'Full-cheeked gerbil', x: 2289, y: 851, r: 142, face: [2140,700,290,230], layers: gerbil, shadow: 'gerbil-shadow', tap: 'munch',
            act: 'sway', pace: 1.45, feet: [2284,1048],
            // Chew, chew, chew. Look at the cake. Chew.
            habit: {every: 4.4, first: 3.4, steps: [...again([0,.7,1.4], {layers: gerbil, do: 'squash', amount: .06, for: .7, pivot: [2284,1048]}), {layers: gerbil, do: 'lean', amount: -.07, at: 2.2, for: 1.9, pivot: [2284,1048]}]},
            hold: [2282,931,60], above: [2289,690], below: [2284,1065], says: ['Mmf mmf, pweese.']}
        ],
        finds: [
          {id: 'cherry', name: 'Cherry', x: 2040, y: 200, r: 82, size: 65, reaction: 'milkshake-anteater', glad: 'cherry', set: 'cherry-on-shake', watch: ['milkshake-anteater'],
            cover: {name: 'red ball on the awning', closed: 'awning-ball-closed', open: 'awning-ball-open'},
            riddle: 'I always get to sit on top.', hint: 'Check the awning’s red balls.', thanks: 'My shake was lonely!'}
        ],
        toys: [
          awning('5',2330,430),
          {id: 'cake', x: 2242, y: 470, width: 180, height: 220, move: 'cake'},
          {id: 'bread', x: 2100, y: 1010, width: 160, height: 140, move: 'bread'},
          {id: 'east-lamp', x: 2322, y: 280, width: 150, height: 176, move: 'east-lamp'}
        ],
        moves: {
          balls: wave(20,25),
          munch: {length: 2.6, steps: [...again([0,.5,1,1.5], {layers: gerbil, do: 'squash', amount: .09, for: .6, pivot: [2284,1048]}), {layers: gerbil, do: 'hop', amount: 16, at: 1.4, for: 1.1, pivot: [2284,1048]}]},
          // Both paws. Hm. This cheek is full. The other one!
          biscuit: {length: 5, steps: [{layers: ['cookie-in-paws'], do: 'drift', at: 0, for: 3, pivot: [2282,931], amount: path([0],[.2,0,-8],[.55,0,0],[.75,0,-60,-.4,.9],[.9,-40,-84,-.9,.55],[1,-62,-80,-1.2,.2])}, {layers: gerbil, do: 'lean', amount: .07, at: .6, for: 1.4, pivot: [2284,1048]},
            {layers: ['other-cheek'], do: 'squash', amount: .3, at: 2.95, for: 1.4, pivot: [2210,890]}, {layers: gerbil, do: 'hop', amount: 26, at: 3.4, for: 1.4, pivot: [2284,1048]}],
            show: [{layer: 'cookie-in-paws', at: 0, for: 3}], hide: [{layer: 'other-cheek', at: 0, for: 2.9}]},
          cake: {length: 2.4, steps: [{layers: ['wobbly-cake'], do: 'shake', amount: .13, at: 0, for: 2.4, pivot: [2242,518]}, {layers: ['wobbly-cake'], do: 'squash', amount: .12, at: 0, for: 2, pivot: [2242,518]}]},
          bread: once(['pastry-basket'], 'hop', 22, 1.2, [2110,1080]),
          'east-lamp': once(['lamp-east'], 'shake', .35, 2.2, [2322,196])
        }
      },
      {
        ...part(6),
        idle: hang(26,29),
        bends: ['pan-wing','skillet','flying-pancake'].map(layer => ({layer, pivot: [2635,467], joint: 17, swing: .055, every: 2.7})),
        characters: [
          {id: 'pancake-puffin', name: 'Pancake puffin', x: 2606, y: 413, r: 144, face: [2490,250,240,240], layers: puffin, shadow: 'puffin-shadow', tap: 'flip',
            act: 'sway', pace: .85, spring: .5, feet: [2600,586],
            // And flip. Perfect. And flip.
            habit: {every: 5.3, first: 2.9, steps: [{...pan, do: 'lean', amount: .06, at: 0, for: 1.3}, {layers: ['flying-pancake'], do: 'ride', at: .7, for: 1.5, pivot: cake, amount: path([0],[.25,4,-95,1.6],[.45,6,-128,3],[.6,6,-118,4.2],[.8,3,-50,5.7],[.92,0,0,6.283],[1,0,0,6.283])}, {...pan, do: 'nod', amount: 7, at: 2, for: .8}, {layers: puffin, do: 'lean', amount: .06, at: 3, for: 1.9, pivot: [2600,586]}]},
            above: [2620,235], below: [2600,610], says: []}
        ],
        finds: [
          {id: 'cookie', name: 'Cookie', x: 2640, y: 840, r: 100, size: 94, reaction: 'full-cheeked-gerbil', glad: 'biscuit', set: 'other-cheek', watch: ['full-cheeked-gerbil'],
            cover: {name: 'stack of coasters', closed: 'top-coaster-closed', open: 'top-coaster-open', shuts: 1.6},
            riddle: 'I crumble when you hug me.', hint: 'Lift the round coasters.', thanks: 'There’s always room!'}
        ],
        toys: [
          awning('6',2805,510),
          {id: 'cups', x: 2883, y: 400, width: 290, height: 110, move: 'cups'},
          {id: 'pancakes', x: 2878, y: 526, width: 150, height: 120, move: 'pancakes'},
          {id: 'door', x: 2895, y: 840, width: 190, height: 280, move: 'door'}
        ],
        moves: {
          balls: wave(26,29),
          // Up it goes, and down it comes. On the head, like a hat.
          flip: {length: 4.6, steps: [{...pan, do: 'lean', amount: .07, at: 0, for: 1}, {layers: ['flying-pancake'], do: 'ride', at: .5, for: 4, pivot: cake, amount: path([0],[.08,30,-190,1.6],[.16,80,-300,3.2],[.24,140,-300,5],[.32,160,-245,6.283],[.36,160,-238,6.2],[.42,160,-245,6.35],[.7,160,-245,6.283],[.78,110,-310,7.6],[.86,40,-220,10],[.94,0,0,12.566],[1,0,0,12.566])},
            {layers: puffin, do: 'squash', amount: .06, at: 1.8, for: 1.1, pivot: [2600,586]}, {...pan, do: 'nod', amount: 8, at: 4, for: .6}]},
          // Clink, clink, clink.
          cups: {length: 2.6, steps: [[1,2795],[2,2885],[3,2975]].flatMap(([n, x], i) => [{layers: ['teacup-'+n], do: 'lean', amount: .3, at: i*.25, for: .8, pivot: [x,410]}, {layers: ['teacup-'+n], do: 'lean', amount: -.25, at: 1.7-i*.25, for: .8, pivot: [x,410]}])},
          pancakes: once(['pastries'], 'squash', .16, 1.4, [2878,584]),
          door: once(['kitchen-door','red-knob'], 'squash', .05, 1.3, [2909,1032])
        }
      }
    ]
  };
})());
