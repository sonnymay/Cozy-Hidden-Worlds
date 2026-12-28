// Scene 3 · The Train Station. For now it holds one finished room, the luggage room,
// at its real place in the full 4608 x 3072 station. The other nine places are only
// the approved sketch in the small picture of everything. See luggage-room/README.md.
addScene((() => {
  // One case yawns and the next ones catch it. The purple one top left never does.
  const cases = {
    tangerine: {part: 1, x: 572, y: 313, width: 224, height: 158, foot: 392, every: 3.4},
    cherry: {part: 1, x: 858, y: 317, width: 210, height: 150, foot: 392, every: 4.1},
    teal: {part: 2, x: 1140, y: 311, width: 232, height: 162, foot: 392, every: 3.7},
    gold: {part: 2, x: 1420, y: 317, width: 206, height: 150, foot: 392, every: 4.6},
    blue: {part: 2, x: 1112, y: 505, width: 214, height: 146, foot: 578, every: 3.9},
    rose: {part: 1, x: 824, y: 503, width: 220, height: 150, foot: 578, every: 4.4},
    cocoa: {part: 1, x: 536, y: 507, width: 196, height: 142, foot: 578, every: 3.2},
    lime: {part: 1, x: 254, y: 503, width: 228, height: 150, foot: 578, every: 4.9}
  };
  const sleepers = part => Object.entries(cases).filter(([, item]) => item.part===part);
  const yawning = part => Object.fromEntries(sleepers(part).map(([colour, {x, foot}]) => ['yawn-'+colour, {length: 1.7,
    steps: [{layers: ['case-'+colour+'-lid'], do: 'raise', amount: 20, at: 0, for: 1.7, pivot: [x,foot]},
      {layers: ['case-'+colour+'-base','case-'+colour+'-lid','yawn-'+colour], do: 'stretch', amount: .07, at: 0, for: 1.7, pivot: [x,foot]}],
    show: [{layer: 'yawn-'+colour, at: .25, for: 1.05}]}]));
  const napping = part => sleepers(part).map(([colour, {x, y, width, height}]) => ({id: 'case-'+colour, x, y, width, height, move: 'yawn-'+colour, relay: 'yawns'}));
  const breathing = part => sleepers(part).map(([colour, {foot, x, every}]) => ({layers: ['case-'+colour+'-lid'], rise: 3, every, pivot: [x,foot]}));
  const part = number => ({id: 'luggage-'+number, place: 'luggage-room', layers: 'train-station/luggage-'+number, x: 60, y: 980, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});
  const tags = [['hook-1',2008,271],['hook-2',2160,271],['hook-3',2318,271],['hook-4',2008,445],['hook-5',2318,445]];
  const trunk = ['sticker-trunk','lock-left','lock-right','brass-lock-closed','brass-lock-open','fob'];

  return {
    id: 'train-station',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/train-station/whole-smooth.webp',
    small: 'train-station/small',
    arrival: {x: 790, y: 1260, across: 3700},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Shh. The suitcases are asleep…', start: 'Drag to explore. Tap a suitcase.',
      instructions: 'The luggage room of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Up goes the trunk', allFound: 'All three found!', allThanks: 'Back to sleep.'
    },
    places: [{id: 'luggage-room', name: 'Luggage room', x: 710, y: 1260, width: 1300, height: 560, spots: [[410,1260],[1010,1260]]}],
    tasks: [
      {find: 'shrew-porter', label: 'Find the tiny porter', tag: ['Tiny','porter'], clue: 'Whose feet are under that trunk?', tip: 'Peek under the big trunk.'}
    ],
    lookalikes: [{x: 1116, y: 1477, width: 66, height: 66, guest: 'rhino-porter', line: 'Round, but no oceans.'}],
    relays: {yawns: {every: .55, alone: 11, last: ['luggage-1','caught'], moves: Object.entries(cases).map(([colour, item]) => ['luggage-'+item.part,'yawn-'+colour])}},
    ending: {
      piece: 'luggage-3', move: 'lift', duration: 5, hearts: [[1958,900]],
      look: [{at: 0, x: 1000, y: 1400, near: 1.1}, {at: 3.6, follow: 'shrew-porter', near: 1.25}],
      cues: [{at: .2, chord: [67,71]}, {at: 1.2, chord: [67,71,74,79], always: true}]
    },
    postcard: {
      image: 'scenes/train-station/postcard-smooth.webp', alt: 'A tiny shrew in a green cap throws both arms up in front of a huge trunk covered in stickers.',
      headline: 'So that’s who!', text: 'The tiny porter carried it all alone.', download: 'Luggage-Room.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: [...breathing(1), {layers: ['peacock-fan'], sway: .05, every: 5.2, pivot: [314,948]}],
        characters: [
          {id: 'hat-box-peacock', name: 'Hat-box peacock', x: 324, y: 888, r: 122, face: [250,744,180,180], layers: ['peacock-fan','hat-box-peacock'], tap: 'show-off',
            act: 'doze', pace: .8, feet: [336,1036], hold: [250,668,104], above: [370,600], below: [336,1046], says: ['I packed light this time.']}
        ],
        finds: [
          {id: 'little-globe', name: 'Little globe', x: 720, y: 880, r: 80, size: 84, reaction: 'hat-box-peacock', spin: 4,
            cover: {name: 'smallest hat box', closed: 'hat-box-closed', open: 'hat-box-open'},
            riddle: 'The whole world fits on me.', hint: 'Open the smallest hat box.', thanks: 'I’ve been there. And there!'}
        ],
        secrets: [
          {id: 'old-suitcase', name: 'Old suitcase', x: 280, y: 290, r: 104, rest: 'old-case-peek', blink: 6.5, after: 'old-case-empty', again: 'chuckle',
            taps: [{show: 'old-case-closed', move: 'snore'}, {show: 'old-case-closed', move: 'shuffle', shift: [-14,-6], dim: .34}, {show: 'old-case-open', move: 'giggle'}],
            // The egg hops out, shows its number, bounces on the floor and rolls away.
            prize: {picture: 'dragon-egg-2', size: 104, at: 1.7, path: [{at: 0, x: 278, y: 247}, {at: .55, x: 300, y: 150, size: 1.7, hop: 60}, {at: 2.1, x: 300, y: 150, size: 1.7, wobble: .16},
              {at: 3, x: 190, y: 1020, size: 1.3, hop: 190, roll: -.5}, {at: 3.55, x: 90, y: 1030, size: 1.3, hop: 130, roll: -1.2}, {at: 3.95, x: 20, y: 1034, size: 1.3, hop: 44, roll: -1}, {at: 5.1, x: -220, y: 1034, size: 1.3, roll: -4}]}}
        ],
        toys: [
          ...napping(1),
          {id: 'trolley', x: 540, y: 990, width: 236, height: 180, move: 'roll'},
          {id: 'hat-boxes', x: 610, y: 780, width: 440, height: 300, move: 'wobble'},
          {id: 'ivy', x: 164, y: 88, width: 156, height: 136, move: 'ivy'},
          {id: 'hats', x: 138, y: 706, width: 190, height: 180, move: 'hats'}
        ],
        steam: [{x: 372, y: 262, size: 54, high: 130, wide: 26, count: 3, every: 1.3, when: 'snore'}],
        moves: {
          ...yawning(1),
          'show-off': {length: 1.8, steps: [{layers: ['peacock-fan'], do: 'stretch', amount: .12, at: 0, for: 1.8, pivot: [314,948]}, {layers: ['peacock-fan'], do: 'shake', amount: .05, at: .3, for: 1.4, pivot: [314,948]}]},
          roll: {length: 2.6, steps: [
            {layers: ['trolley','trolley-back-wheel','trolley-front-wheel','trolley-shadow'], do: 'slide', amount: -130, at: 0, for: 2.2, pivot: [540,1076]},
            {layers: ['trolley-back-wheel'], do: 'lean', amount: -4.8, at: 0, for: 2.2, pivot: [495,1049]},
            {layers: ['trolley-front-wheel'], do: 'lean', amount: -4.8, at: 0, for: 2.2, pivot: [623,1049]},
            {layers: ['trolley'], do: 'shake', amount: .05, at: 2.05, for: .55, pivot: [660,1076]},
            // It bumps into the tail. The nerve!
            {layers: ['peacock-fan','hat-box-peacock'], do: 'hop', amount: 34, at: .42, for: .8, pivot: [336,1036]},
            {layers: ['peacock-fan'], do: 'stretch', amount: .16, at: .42, for: 1.6, pivot: [314,948]}]},
          hats: {length: 1.7, steps: [
            {layers: ['hat-straw'], do: 'hop', amount: 120, at: 0, for: 1.4, pivot: [157,700]}, {layers: ['hat-straw'], do: 'shake', amount: .1, at: 0, for: 1.4, pivot: [157,700]},
            {layers: ['hat-fedora'], do: 'hop', amount: 80, at: .3, for: 1.4, pivot: [107,760]}, {layers: ['hat-fedora'], do: 'shake', amount: -.1, at: .3, for: 1.4, pivot: [107,760]}]},
          wobble: {length: 1.2, steps: [{layers: ['hat-boxes-six','hat-boxes-five','hat-box-closed','hat-box-open'], do: 'shake', amount: .035, at: 0, for: 1.2, pivot: [610,940]}]},
          ivy: once(['ivy'], 'shake', .1, 1.2, [110,30]),
          // Everybody has yawned. Oh no. Did anyone see?
          caught: {length: 1.1, steps: [{layers: ['old-case-peek','old-case-closed'], do: 'hop', amount: 22, at: 0, for: .6, pivot: [280,392]}, {layers: ['old-case-peek','old-case-closed'], do: 'shake', amount: .08, at: .1, for: 1, pivot: [280,392]}]},
          snore: {length: 3, steps: [0,1,2].map(n => ({layers: ['old-case-closed'], do: 'stretch', amount: .1, at: n, for: 1, pivot: [280,392]}))},
          shuffle: {length: .9, steps: [{layers: ['old-case-closed'], do: 'shake', amount: .06, at: 0, for: .9, pivot: [280,392]}]},
          giggle: {length: 1.7, steps: [{layers: ['old-case-open'], do: 'squash', amount: .09, at: 0, for: 1.7, pivot: [280,392]}, {layers: ['old-case-open'], do: 'shake', amount: .05, at: 0, for: 1.7, pivot: [280,392]}]},
          chuckle: {length: 1.1, steps: [{layers: ['old-case-empty'], do: 'squash', amount: .07, at: 0, for: 1.1, pivot: [280,392]}]}
        }
      },
      {
        ...part(2),
        idle: breathing(2),
        bends: [
          {layer: 'gecko-tail', pivot: [1082,126], joint: 12, swing: .13, every: 2.9},
          {layer: 'kangaroo-arm', pivot: [1034,810], joint: 14, swing: .12, every: 2.9},
          {layer: 'kangaroo-tail', pivot: [1038,890], joint: 16, swing: .09, every: 3.8},
          {layer: 'rhino-arm', pivot: [1281,852], joint: 18, swing: .105, every: 2.5}
        ],
        characters: [
          {id: 'wardrobe-moth', name: 'Moth in the wardrobe trunk', x: 1720, y: 452, r: 86, face: [1650,360,140,140], layers: ['wardrobe-moth'], tap: 'nibble',
            act: 'doze', pace: 1.2, feet: [1722,542], above: [1720,360], below: [1722,545], says: []},
          {id: 'sticker-gecko', name: 'Sticker gecko', x: 1038, y: 138, r: 80, face: [960,140,130,100], layers: ['gecko-tail','sticker-gecko'], tap: 'pull',
            act: 'sway', pace: .7, feet: [1090,56], above: [1030,20], below: [1030,236], says: []},
          {id: 'kangaroo-clerk', name: 'Kangaroo clerk', x: 1094, y: 766, r: 108, face: [990,616,210,210], layers: ['kangaroo-tail','kangaroo-clerk','kangaroo-arm','kangaroo-sleeve'], tap: 'rummage',
            act: 'sway', pace: .55, feet: [1092,980], hold: [1118,876,64], above: [1110,614], below: [1092,1040], says: ['Lost something? Check my pocket.']},
          {id: 'hermit-crab', name: 'Hermit crab', x: 850, y: 990, r: 82, face: [820,930,130,130], layers: ['hermit-crab'], shadow: 'crab-shadow', tap: 'duck',
            act: 'walk', pace: 1.5, stroll: {to: [110,6], every: 13}, feet: [854,1076], above: [850,906], below: [854,1084], says: []},
          {id: 'rhino-porter', name: 'Big rhino porter', x: 1414, y: 802, r: 146, face: [1290,622,240,240], layers: ['rhino-porter','rhino-arm','rhino-sleeve'], tap: 'strain',
            act: 'sway', pace: .45, feet: [1396,1020], hold: [1448,888,64], above: [1420,620], below: [1396,1026], says: ['Careful. This one’s heavy.']}
        ],
        toys: [...napping(2), {id: 'peeking-trunk', x: 1392, y: 510, width: 230, height: 146, move: 'peek'},
          {id: 'bell', x: 1120, y: 976, width: 190, height: 130, move: 'ring'},
          {id: 'flowers', x: 1456, y: 94, width: 116, height: 116, move: 'flowers'}],
        moves: {
          ...yawning(2),
          // A big bite, and it flutters for joy.
          nibble: {length: 1.7, steps: [{layers: ['wardrobe-moth'], do: 'hop', amount: 34, at: 0, for: 1.7, pivot: [1722,542]}, {layers: ['wardrobe-moth'], do: 'shake', amount: .16, at: 0, for: 1.5, pivot: [1722,470]}, {layers: ['spare-sock'], do: 'shake', amount: .1, at: .2, for: 1.2, pivot: [1716,570]}]},
          rummage: {length: 1.5, steps: [{layers: ['kangaroo-arm','kangaroo-sleeve'], do: 'shake', amount: .13, at: .1, for: 1.4, pivot: [1034,810]}]},
          // One letter. So heavy.
          strain: {length: 1.9, steps: [{layers: ['rhino-porter','rhino-arm','rhino-sleeve'], do: 'stretch', amount: -.1, at: 0, for: 1.9, pivot: [1396,1020]}, {layers: ['rhino-porter','rhino-arm','rhino-sleeve'], do: 'shake', amount: .035, at: .1, for: 1.7, pivot: [1396,1020]}]},
          // Ding! The clerk pops up behind the counter.
          ring: {length: 1.3, steps: [{layers: ['desk','ledger','pencil'], do: 'squash', amount: .05, at: 0, for: .5, pivot: [1047,1040]}, {layers: ['kangaroo-tail','kangaroo-clerk','kangaroo-arm','kangaroo-sleeve'], do: 'hop', amount: 60, at: .15, for: 1.1, pivot: [1092,980]}]},
          flowers: once(['flowers'], 'shake', .14, 1.2, [1456,150]),
          pull: {length: 1.8, steps: [{layers: ['gecko-tail','sticker-gecko'], do: 'stretch', amount: .16, at: 0, for: 1.3, pivot: [1090,56]}, {layers: ['gecko-tail','sticker-gecko'], do: 'shake', amount: .12, at: 1, for: .8, pivot: [1090,56]}]},
          duck: once(['hermit-crab'], 'squash', .16, 1.3, [854,1076]),
          // The needle goes round, so the porter does too, and then sits down dizzy.
          dizzy: {length: 4.4, steps: [{layers: ['rhino-porter','rhino-arm','rhino-sleeve'], do: 'twirl', amount: 3, at: 0, for: 2.6, pivot: [1396,1020]},
            {layers: ['rhino-porter','rhino-arm','rhino-sleeve'], do: 'stretch', amount: -.13, at: 2.5, for: 1.9, pivot: [1396,1020]},
            {layers: ['rhino-porter','rhino-arm','rhino-sleeve'], do: 'shake', amount: .05, at: 2.6, for: 1.8, pivot: [1396,1020]}]},
          // The pocket is locked, with the paw still inside. So is the key.
          locked: {length: 3.4, steps: [{layers: ['kangaroo-tail','kangaroo-clerk','kangaroo-arm','kangaroo-sleeve'], do: 'shake', amount: .06, at: 0, for: 1.5, pivot: [1092,980]},
            {layers: ['kangaroo-tail','kangaroo-clerk','kangaroo-arm','kangaroo-sleeve'], do: 'hop', amount: 36, at: 1.5, for: 1.2, pivot: [1092,980]}],
            show: [{layer: 'clerk-key', at: 1.2, for: 2.1}]},
          peek: {length: 2.8, steps: [{layers: ['peek-lid'], do: 'raise', amount: 44, at: 0, for: 2.8, pivot: [1392,500]}, {layers: ['peek-eyes'], do: 'nod', amount: 4, at: .8, for: 1.2, pivot: [1392,480]}],
            show: [{layer: 'peek-eyes', at: .3, for: 2.1}]}
        }
      },
      {
        ...part(3),
        // The trunk shifts a little, because somebody is holding it up.
        idle: [{layers: trunk, sway: .011, rise: 3, every: 1.9, pivot: [1840,1024], tillEnding: true}],
        characters: [
          {id: 'shrew-porter', name: 'Tiny shrew porter', x: 1836, y: 1022, r: 80, face: [1800,808,140,140], layers: ['shrew-porter','porter-out'], shadow: 'shrew-shadow', tap: 'wobble',
            act: 'sway', pace: 2, feet: [1832,1044], above: [1836,690], below: [1832,1050], later: {at: 1.2, to: [126,45], layers: ['porter-out']}, says: ['Easy! Where’s the wall?']},
          {id: 'rolling-armadillo', name: 'Rolling armadillo', x: 1548, y: 1004, r: 92, face: [1560,924,120,120], layers: ['rolling-armadillo'], tap: 'roll',
            act: 'sway', pace: .7, feet: [1550,1084], above: [1548,920], below: [1550,1090], says: []},
          {id: 'ostrich', name: 'Ostrich in a suitcase', x: 2326, y: 776, r: 128, face: [2210,640,240,240], layers: ['ostrich'], tap: 'rummage',
            act: 'doze', pace: 1.1, feet: [2324,1016], above: [2326,630], below: [2324,1054], says: []}
        ],
        finds: [
          {id: 'compass', name: 'Compass', x: 1840, y: 880, r: 86, size: 74, reaction: 'rhino-porter', glad: 'dizzy',
            cover: {name: 'lock on the sticker trunk', closed: 'brass-lock-closed', open: 'brass-lock-open'},
            riddle: 'I always know the way north.', hint: 'Check the trunk with stickers.', thanks: 'This way! No, that way!'},
          {id: 'heart-padlock', name: 'Heart padlock', x: 2140, y: 440, r: 80, size: 84, reaction: 'kangaroo-clerk', glad: 'locked',
            cover: {name: 'heart tag on the board', closed: 'heart-tag-closed', open: 'heart-tag-open'},
            riddle: 'Keep me shut. I love secrets.', hint: 'Check the hearts on the board.', thanks: 'Now, where is the key?'}
        ],
        toys: [
          {id: 'umbrella', x: 2136, y: 779, width: 96, height: 300, move: 'umbrella'},
          ...tags.map(([name, x, y]) => ({id: name, x, y, width: 112, height: 146, move: name})),
          {id: 'big-trunk', x: 1850, y: 800, width: 400, height: 240, move: 'wobble'},
          {id: 'red-case', x: 2366, y: 985, width: 324, height: 138, move: 'rummage'}],
        moves: {
          // The wrong tags only swing.
          ...Object.fromEntries(tags.map(([name, x, y]) => [name, once([name], 'shake', .3, 1.3, [x,y-55])])),
          umbrella: {length: 3, steps: [{layers: ['umbrella-closed'], do: 'shake', amount: .06, at: 0, for: .4, pivot: [2136,926]}, {layers: ['umbrella-open'], do: 'squash', amount: .14, at: .3, for: 1.2, pivot: [2136,926]}],
            show: [{layer: 'umbrella-open', at: .3, for: 2.3}], hide: [{layer: 'umbrella-closed', at: .3, for: 2.3}]},
          roll: {length: 3.4, steps: [
            {layers: ['rolling-armadillo'], do: 'squash', amount: .1, at: 0, for: .3, pivot: [1550,1084]},
            {layers: ['armadillo-ball','armadillo-shadow'], do: 'slide', amount: 396, at: .2, for: 3, pivot: [1554,1084]},
            {layers: ['armadillo-ball'], do: 'lean', amount: 6.2832, at: .2, for: 3, pivot: [1554,1002]},
            // Strike! The ball bumps the red case, and somebody in there notices.
            {layers: ['blue-bowling-ball','bowling-ball-shadow'], do: 'slide', amount: 34, at: .76, for: 1.1, pivot: [2113,1056]},
            {layers: ['blue-bowling-ball'], do: 'lean', amount: .6, at: .76, for: 1.1, pivot: [2113,995]},
            {layers: ['ostrich','ostrich-case-front','ostrich-case-back'], do: 'shake', amount: .035, at: .96, for: 1, pivot: [2370,1052]},
            {layers: ['ostrich'], do: 'hop', amount: 30, at: .96, for: .9, pivot: [2324,1016]}],
            show: [{layer: 'armadillo-ball', at: .2, for: 3}], hide: [{layer: 'rolling-armadillo', at: .2, for: 3}]},
          rummage: {length: 1.6, steps: [{layers: ['ostrich'], do: 'nod', amount: 18, at: 0, for: 1.5, pivot: [2324,1016]}, {layers: ['ostrich'], do: 'shake', amount: .045, at: 0, for: 1.6, pivot: [2324,1016]}, {layers: ['ostrich-case-front','ostrich-case-back'], do: 'shake', amount: .02, at: .1, for: 1.4, pivot: [2370,1052]}]},
          wobble: once(trunk, 'shake', .03, 1.2, [1840,1024]),
          // Up it goes, out pops the porter, and down it comes with a thud that
          // everybody feels.
          lift: {length: 4, steps: [{layers: trunk, do: 'shake', amount: .025, at: 0, for: .8, pivot: [1840,1024]}, {layers: trunk, do: 'raise', amount: 150, at: .5, for: 2.3, pivot: [1840,1024]},
            {layers: ['porter-out'], do: 'hop', amount: 70, at: 1.25, for: 1.5, pivot: [1958,1089]}, {layers: trunk, do: 'squash', amount: .07, at: 2.7, for: .9, pivot: [1840,1024]},
            {layers: ['rolling-armadillo','ostrich','porter-out','blue-bowling-ball','umbrella-closed'], do: 'hop', amount: 34, at: 2.75, for: .8, pivot: [1840,1084]}]}
        }
      }
    ]
  };
})());
