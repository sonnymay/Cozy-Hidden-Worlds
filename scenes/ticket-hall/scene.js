// Scene 3 · The Train Station. This is the ticket hall, at its real place in the full
// 4608 x 3072 station. Everything outside it is only the approved sketch for now. The
// room has a world of its own until the station's rooms are joined. Its pictures live
// in ../train-station/ticket-hall, and that folder's README.md describes them.
addScene((() => {
  const part = number => ({id: 'hall-'+number, place: 'ticket-hall', layers: 'ticket-hall/hall-'+number, x: 1420, y: 680, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});

  // The picture board. The flaps fall over one after the other, all four show the same
  // picture for a while, and then the usual ones come back.
  const flaps = [1128,1376,1624,1872], usual = ['picture-engine','picture-bun','picture-hat','picture-strawberry'];
  const fall = (at, i) => ({do: 'flip', amount: 3, at: at+i*.13, for: .9, pivot: [flaps[i],868]});
  const picture = (name, i) => i || name==='bun' ? 'picture-'+name+'-'+(i+1) : 'picture-'+name;
  const announce = name => {
    const on = i => .45+i*.13, stay = 3.05;
    return {length: 4.45,
      steps: flaps.flatMap((_, i) => [{layers: ['flap-'+(i+1),usual[i],picture(name,i)], ...fall(0,i)}, {layers: ['flap-'+(i+1),usual[i],picture(name,i)], ...fall(stay,i)}]),
      show: flaps.map((_, i) => ({layer: picture(name,i), at: on(i), for: stay})), hide: flaps.map((_, i) => ({layer: usual[i], at: on(i), for: stay}))};
  };
  const surprises = ['dachshund','otter','bun','penguin','hats','duckling'];

  const llama = ['lost-llama','giant-map','sea-fold-closed','map-snapped','sea-fold-open'];
  const mole = ['mole-ticket-seller','nose-imprint','stamp-sleeve','stamp-arm','stamp-sleeve-front'];
  const giraffe = ['giraffe-tail','tall-giraffe'], shoulder = [2634,838], ears = [[1450,1222],[1654,1222]];
  const swing = (layer, amount, at, pivot) => ({layers: [layer], do: 'shake', amount, at, for: 2.2, pivot});

  return {
    id: 'ticket-hall',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/ticket-hall/whole.webp',
    small: 'ticket-hall/small',
    arrival: {x: 2170, y: 1110, across: 3700},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'All aboard, no hurry…', start: 'Tap the big picture board.',
      instructions: 'The ticket hall of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Stamp, stamp, stamp', allFound: 'All three found!', allThanks: 'Tickets, please!'
    },
    places: [{id: 'ticket-hall', name: 'Ticket hall', x: 2170, y: 1110, width: 1500, height: 860, spots: [[1790,1110],[2170,1110],[2550,1110]]}],
    tasks: [
      {find: 'mole-ticket-seller', label: 'Find the ticket seller', tag: ['Ticket','please'], clue: 'Who stamps everything?', tip: 'Look behind the little window.'}
    ],
    // It is a gear, but it is painted on. The poster winks about it.
    lookalikes: [{x: 1663, y: 1223, width: 62, height: 62, guest: 'clock-bat', line: 'That gear is only a daisy.', toy: 'poster'}],
    // Now and then the board flutters by itself, and the clock forgets which way to go.
    relays: {board: {every: 1, alone: 13, moves: [['hall-2','flutter']]}, clock: {every: 1, alone: 19, moves: [['hall-2','backwards']]}},
    ending: {
      piece: 'hall-3', move: 'stamps', duration: 10, hearts: [],
      // Pip's ticket is ready, so the board shows Pip's strawberry hood.
      then: [{at: 6, piece: 'hall-2', move: 'hoods'}, {at: 6.7, piece: 'hall-1', move: 'next'}],
      look: [{at: 0, x: 2650, y: 1080, near: 1.2}, {at: 5.5, x: 2650, y: 1080, near: 1.2}, {at: 6.4, x: 2170, y: 1110, near: 1}],
      cues: [{at: .95, chord: [67,71]}, {at: 2.15, chord: [67,71]}, {at: 3.45, chord: [67,71,74,79], always: true}]
    },
    // All three are home: one happy jump from everybody.
    party: {duration: 5, look: [{at: 0, x: 2170, y: 1110, near: 1}]},
    postcard: {
      image: 'scenes/ticket-hall/postcard.webp', alt: 'A mole in round glasses leans out of a ticket window. A red flower is stamped on a ticket, on the counter and on the mole’s own nose.',
      headline: 'Stamp! Stamp! Stamp!', text: 'The ticket, the counter, the nose.', download: 'Ticket-Hall.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: [{layers: ['west-garland'], sway: .02, every: 4.3, pivot: [346,84]}, {layers: ['shoe-sign'], sway: .05, every: 3.7, pivot: [198,1006]}],
        bends: [{layer: 'polishing-wing', pivot: [176,1512], joint: 16, swing: .09, every: 2.7}],
        // The little train runs off the edge of the map, not across the wall.
        frames: [{layers: ['map-train'], x: 150, y: 606, width: 600, height: 282}],
        characters: [
          {id: 'shoe-shine-magpie', name: 'Shoe-shine magpie', x: 194, y: 1510, r: 132, face: [120,1364,140,140], layers: ['shoe-shine-magpie','polishing-wing'], shadow: 'magpie-shadow', tap: 'admire',
            act: 'sway', pace: 1.35, feet: [188,1652],
            // Rub, rub, rub, and a proud look at the shoe.
            habit: {every: 5.6, steps: [{layers: ['polishing-wing'], do: 'drift', at: 0, for: 2.8, pivot: [176,1512], amount: [{at: 0}, ...[1,2,3,4,5,6,7].map(i => ({at: i/8, x: i%2 ? 6 : -2, turn: i%2 ? -.08 : .03})), {at: 1}]},
              {layers: ['shoe-shine-magpie','polishing-wing'], do: 'drift', at: 0, for: 2.8, pivot: [188,1652], amount: [{at: 0}, ...[1,2,3,4,5,6,7].map(i => ({at: i/8, x: i%2 ? 9 : -7, turn: i%2 ? .06 : -.03})), {at: 1}]},
              {layers: ['brogue'], do: 'squash', amount: .05, at: .4, for: 2, pivot: [329,1644]}, {layers: ['shoe-shine-magpie','polishing-wing'], do: 'lean', amount: .15, at: 3.1, for: 2.2, pivot: [188,1652]}]},
            above: [200,1360], below: [200,1668], loves: [330,1560], says: []},
          {id: 'lost-llama', name: 'Lost llama', x: 826, y: 1254, r: 126, face: [730,1122,200,200], layers: llama, shadow: 'llama-shadow', tap: 'which-way',
            act: 'sway', pace: 1.05, feet: [828,1650],
            // Which way? A look over the map, and the map goes round the other way.
            habit: {every: 7.4, first: 1.7, steps: [{layers: llama, do: 'drift', at: 0, for: 4.4, pivot: [828,1650], amount: [{at: 0}, {at: .2, x: -16, turn: -.07}, {at: .45, x: -16, turn: -.07}, {at: .65, x: 16, turn: .07}, {at: .85, x: 16, turn: .07}, {at: 1}]},
              {layers: ['lost-llama'], do: 'stretch', amount: .11, at: 4.7, for: 2.2, pivot: [828,1650]}]},
            hold: [844,1430,96], above: [828,1118], below: [828,1664], says: ['We are here. Or here.']}
        ],
        finds: [
          {id: 'blue-ticket', name: 'Blue ticket', x: 860, y: 1440, r: 96, size: 102, reaction: 'lost-llama', glad: 'snap',
            cover: {name: 'blue sea on the map', closed: 'sea-fold-closed', open: 'sea-fold-open'},
            riddle: 'I take you far. Keep me safe.', hint: 'Look in the llama’s big map.', thanks: 'So that’s where I’m going!'}
        ],
        toys: [
          {id: 'line-map', x: 450, y: 750, width: 660, height: 380, move: 'line-ride'},
          {id: 'poster', x: 492, y: 1076, width: 220, height: 240, move: 'wink'},
          {id: 'stool', x: 490, y: 1552, width: 176, height: 200, move: 'spin'},
          {id: 'shoe-sign', x: 198, y: 1088, width: 170, height: 180, move: 'sign'},
          {id: 'window-flowers', x: 244, y: 440, width: 160, height: 176, move: 'flowers'},
          {id: 'polish-tin', x: 381, y: 1384, width: 92, height: 76, move: 'tin'}
        ],
        moves: {
          // The shoe is so shiny. Who is that handsome bird?
          admire: {length: 2.2, steps: [{layers: ['shoe-shine-magpie','polishing-wing'], do: 'lean', amount: .13, at: 0, for: 2.2, pivot: [188,1652]},
            {layers: ['polishing-wing'], do: 'shake', amount: .14, at: .1, for: 1, pivot: [176,1512]}, {layers: ['brogue'], do: 'squash', amount: .09, at: .5, for: 1.2, pivot: [329,1644]}]},
          // This way? No, that way.
          'which-way': {length: 2, steps: [{layers: llama, do: 'ride', at: 0, for: 2, pivot: [828,1650], amount: [{at: 0}, {at: .14, x: -26, y: -16, turn: -.05}, {at: .26, x: -44, turn: -.02}, {at: .44, x: -44, turn: -.02},
            {at: .58, x: 0, y: -18, turn: .05}, {at: .7, x: 34, turn: .02}, {at: .86, x: 34, turn: .02}, {at: 1}]}]},
          // The map snaps shut with the llama inside, and takes one step on llama legs.
          snap: {length: 3.8, pocket: {at: .15, for: 3.35}, steps: [
            {layers: llama, do: 'squash', amount: .12, at: 0, for: 1, pivot: [828,1650]},
            {layers: llama, do: 'ride', at: 1.1, for: 2.4, pivot: [828,1650], amount: [{at: 0}, {at: .1, x: -10, y: -34, turn: -.1}, {at: .2, x: -34, turn: .03}, {at: .3, x: -48, y: -30, turn: .1}, {at: .4, x: -62},
              {at: .62, x: -62}, {at: .74, x: -34, y: -30, turn: .08}, {at: .86, x: -8, turn: -.03}, {at: 1}]}],
            show: [{layer: 'map-snapped', at: .15, for: 3.35}], hide: ['giant-map','sea-fold-closed','sea-fold-open'].map(layer => ({layer, at: .15, for: 3.35}))},
          // Along the line, off the edge of the map, one peek back, and home the long way.
          'line-ride': {length: 7, steps: [{layers: ['map-train'], do: 'ride', at: 0, for: 7, pivot: [362,740], amount: [
            {at: 0}, {at: .03, face: -1}, {at: .1, x: 76, y: 52, face: -1, turn: .1}, {at: .19, x: 206, y: -30, face: -1, turn: -.1}, {at: .28, x: 338, y: 50, face: -1, turn: .1}, {at: .36, x: 450, y: 52, face: -1},
            {at: .47, x: 450, y: 52, face: -1}, {at: .52, x: 356, y: 52, face: -1}, {at: .6, x: 356, y: 52, face: -1, turn: .06}, {at: .64, x: 450, y: 52, face: -1},
            {at: .71, x: 450, y: 52, face: -1}, {at: .711, x: -270, y: 52, face: -1}, {at: .82, x: -164, y: 50, face: -1, turn: -.1}, {at: .91, x: -56, y: -30, face: -1, turn: .1}, {at: .97, face: -1}, {at: 1}]}]},
          next: once(['next-stop'], 'shake', .16, 2, [568,877]),
          wink: {length: 2, steps: [{layers: ['poster-rest','poster-wink'], do: 'shake', amount: .07, at: 0, for: 2, pivot: [492,966]}], show: [{layer: 'poster-wink', at: .2, for: 1.6}], hide: [{layer: 'poster-rest', at: .2, for: 1.6}]},
          spin: {length: 2.4, steps: [{layers: ['stool-seat'], do: 'twirl', amount: 4, at: 0, for: 2.4, pivot: [490,1493]}, {layers: ['stool-seat'], do: 'raise', amount: 16, at: .1, for: 2.2, pivot: [490,1493]}]},
          sign: once(['shoe-sign'], 'shake', .4, 1.6, [198,1006]),
          flowers: once(['west-flowers'], 'shake', .12, 1.3, [244,526]),
          tin: once(['polish-tin'], 'hop', 34, 1, [381,1418])
        }
      },
      {
        ...part(2),
        idle: [{layers: ['west-lamp'], sway: .018, every: 4.7, pivot: [1056,40]}, {layers: ['hour-hand'], sway: .02, every: 2, pivot: [1500,360]}, {layers: ['minute-hand'], sway: .035, every: 2, pivot: [1500,360]}],
        bends: [
          {layer: 'guard-ear-left', pivot: [1450,1222], joint: 16, swing: .075, every: 3.1},
          {layer: 'guard-ear-right', pivot: [1654,1222], joint: 16, swing: .075, every: 3.7}
        ],
        characters: [
          {id: 'clock-bat', name: 'Clock bat', x: 1956, y: 156, r: 110, face: [1890,120,140,140], layers: ['clock-bat'], tap: 'dangle',
            act: 'sway', pace: 1.45, feet: [1958,42],
            // Hangs, swings, and gives the wings a shake.
            habit: {every: 4.7, first: .6, steps: [{layers: ['clock-bat'], do: 'drift', at: .4, for: 1.5, pivot: [1958,42], amount: [{at: 0}, ...[1,2,3,4,5].map(i => ({at: i/6, y: i%2 ? 4 : 0, face: i%2 ? .74 : 1.06})), {at: 1}]},
              {layers: ['clock-bat'], do: 'shake', amount: .24, at: 2.3, for: 2.2, pivot: [1958,42]}]},
            hold: [1938,164,74], above: [1958,40], below: [1958,262], says: ['It’s half past upside down.']},
          {id: 'sleepy-basset', name: 'Sleepy basset', x: 1554, y: 1226, r: 138, face: [1440,1080,230,230], layers: ['guard-ear-left','guard-ear-right','sleepy-basset'], shadow: 'basset-shadow', tap: 'flop',
            act: 'doze', pace: 1.8, feet: [1554,1338],
            // Sinks lower and lower, wakes with a start, flicks one ear and then the other.
            habit: {every: 8.8, first: 2.9, steps: [{layers: ['guard-ear-left','guard-ear-right','sleepy-basset'], do: 'drift', at: 0, for: 3.8, pivot: [1554,1338], amount: [{at: 0}, {at: .3, turn: -.05, size: .94, face: 1.09}, {at: .6, turn: .05, size: .89, face: 1.17}, {at: .85, turn: .07, size: .84, face: 1.25}, {at: 1}]},
              {layers: ['guard-ear-left','guard-ear-right','sleepy-basset'], do: 'hop', amount: 26, at: 3.7, for: 1, pivot: [1554,1338]},
              {layers: ['guard-ear-left'], do: 'lean', amount: .16, at: 3.8, for: .9, pivot: ears[0]}, {layers: ['guard-ear-right'], do: 'lean', amount: -.16, at: 3.8, for: .9, pivot: ears[1]},
              ...[5.2,6].map(at => ({layers: ['guard-ear-left'], do: 'lean', amount: .16, at, for: .7, pivot: ears[0]})), ...[7,7.8].map(at => ({layers: ['guard-ear-right'], do: 'lean', amount: -.16, at, for: .7, pivot: ears[1]}))]},
            above: [1554,1064], below: [1554,1380], says: []},
          {id: 'ducklings-in-a-coat', name: 'Ducklings in a coat', x: 1208, y: 1432, r: 144, face: [1120,1194,180,180], layers: ['ducklings-in-a-coat'], shadow: 'ducklings-shadow', tap: 'totter',
            act: 'walk', pace: .8, stroll: {to: [66,4], every: 17}, feet: [1210,1656], above: [1210,1190], below: [1210,1672], says: []},
          {id: 'photo-crab', name: 'Photo crab', x: 1612, y: 1546, r: 130, face: [1500,1416,230,230], layers: ['photo-crab','crab-camera'], shadow: 'photo-crab-shadow', tap: 'photo',
            act: 'walk', pace: 1.4, stroll: {to: [56,0], every: 12}, feet: [1610,1660], above: [1610,1412], below: [1610,1672], says: []}
        ],
        finds: [
          {id: 'little-gear', name: 'Little gear', x: 1500, y: 360, r: 92, size: 86, reaction: 'clock-bat', glad: 'fixed',
            // The flower swings shut again, so the clock keeps its middle.
            cover: {name: 'flower on the clock', closed: 'hub-flower-closed', open: 'hub-flower-open', shuts: 2.6},
            riddle: 'I turn my friends around.', hint: 'Look in the big clock.', thanks: 'Tick tock! It’s fixed!'}
        ],
        toys: [
          {id: 'picture-board', x: 1500, y: 870, width: 1040, height: 340, move: 'show-dachshund', turns: surprises.map(name => 'show-'+name)},
          {id: 'big-clock', x: 1500, y: 360, width: 600, height: 600, move: 'tick'},
          {id: 'west-lamp', x: 1056, y: 210, width: 130, height: 340, move: 'west-lamp'}
        ],
        moves: {
          ...Object.fromEntries(surprises.map(name => ['show-'+name,announce(name)])),
          hoods: announce('hood'),
          flutter: {length: 1.4, steps: flaps.map((_, i) => ({layers: ['flap-'+(i+1),usual[i]], ...fall(0,i), amount: 2}))},
          tick: {length: 1.5, steps: [{layers: ['minute-hand'], do: 'shake', amount: .3, at: 0, for: 1.5, pivot: [1500,360]}, {layers: ['hour-hand'], do: 'shake', amount: -.18, at: .1, for: 1.4, pivot: [1500,360]}]},
          backwards: {length: 3, steps: [{layers: ['minute-hand'], do: 'spin', amount: -1, at: 0, for: 3, pivot: [1500,360]}]},
          dangle: once(['clock-bat'], 'shake', .45, 2, [1958,42]),
          // The hands race round, and the bat goes with them.
          fixed: {length: 3.4, steps: [{layers: ['minute-hand'], do: 'spin', amount: 4, at: 0, for: 3.2, pivot: [1500,360]}, {layers: ['hour-hand'], do: 'spin', amount: 1, at: 0, for: 3.2, pivot: [1500,360]},
            {layers: ['clock-bat'], do: 'twirl', amount: 4, at: .1, for: 3.1, pivot: [1958,42]}]},
          // Both ears go up like wings. The guard sleeps on.
          flop: {length: 2.2, steps: [{layers: ['guard-ear-left'], do: 'lean', amount: .16, at: 0, for: 1.5, pivot: ears[0]}, {layers: ['guard-ear-right'], do: 'lean', amount: -.16, at: 0, for: 1.5, pivot: ears[1]},
            {layers: ['guard-ear-left','guard-ear-right','sleepy-basset'], do: 'squash', amount: .07, at: 1, for: 1.2, pivot: [1554,1338]}]},
          // Three in a coat, and nobody noticed.
          totter: {length: 2, steps: [{layers: ['ducklings-in-a-coat'], do: 'shake', amount: .11, at: 0, for: 2, pivot: [1210,1656]}, {layers: ['ducklings-in-a-coat'], do: 'stretch', amount: .08, at: .1, for: 1.6, pivot: [1210,1656]}]},
          // One step sideways, up with the camera, click! The ducklings pose.
          photo: {length: 2.4, steps: [{layers: ['photo-crab','crab-camera','photo-crab-shadow'], do: 'slide', amount: -54, at: 0, for: 2.4, pivot: [1610,1660]}, {layers: ['crab-camera'], do: 'raise', amount: 56, at: .35, for: 1.7, pivot: [1612,1530]},
            {layers: ['crab-camera'], do: 'squash', amount: .16, at: .95, for: .7, pivot: [1612,1598]}, {layers: ['ducklings-in-a-coat'], do: 'hop', amount: 46, at: 1, for: 1.1, pivot: [1210,1656]}]},
          'west-lamp': {length: 2.2, steps: [swing('west-lamp',.14,0,[1056,40])]}
        }
      },
      {
        ...part(3),
        idle: [{layers: ['lamp'], sway: .03, every: 3.9, pivot: [2104,632]}, {layers: ['east-garland'], sway: .02, every: 4.6, pivot: [2705,84]}],
        bends: [
          {layer: 'stamp-arm', pivot: shoulder, joint: 20, swing: .09, every: 2.8},
          {layer: 'giraffe-tail', pivot: [2222,1380], joint: 16, swing: .1, every: 2.4}
        ],
        // Three red flowers that stay once the story is told.
        lasting: {'ticket-imprint': .95, 'counter-imprint': 2.15, 'nose-imprint': 3.45},
        characters: [
          {id: 'mole-ticket-seller', name: 'Mole ticket seller', x: 2564, y: 786, r: 150, face: [2480,670,190,190], layers: mole, tap: 'stamp',
            act: 'sway', pace: 1.55, spring: 1.2,
            // Two stamps, a look at the ticket, and the next one.
            habit: {every: 5, first: .9, steps: [{layers: mole, do: 'drift', at: 0, for: 2.4, pivot: [2572,974], amount: [{at: 0}, {at: .25, y: -26, turn: .03}, {at: .42, y: 5}, {at: .5}, {at: .74, y: -26, turn: .03}, {at: .92, y: 5}, {at: 1}]},
              {layers: ['stamp-arm'], do: 'drift', at: 0, for: 2.4, pivot: shoulder, amount: [{at: 0}, {at: .25, turn: .13}, {at: .42}, {at: .5}, {at: .74, turn: .13}, {at: .92}, {at: 1}]},
              ...[1,2.2].map(at => ({layers: ['pip-ticket','ticket-imprint'], do: 'hop', amount: 9, at, for: .2, pivot: [2430,920]})), {layers: mole, do: 'lean', amount: -.09, at: 2.6, for: 2.2, pivot: [2572,974]}]},
            feet: [2572,974], above: [2572,664], below: [2572,1060], says: ['One ticket. Stamp! Stamp! Stamp!']},
          {id: 'tall-giraffe', name: 'Tall giraffe', x: 2082, y: 1254, r: 172, face: [1828,994,260,260], layers: giraffe, shadow: 'giraffe-shadow', tap: 'bump',
            act: 'sway', pace: 1.1, feet: [2118,1638],
            // Reaches for a better look at the board.
            habit: {every: 8.1, first: 3.8, steps: [{layers: giraffe, do: 'stretch', amount: .05, at: 0, for: 3, pivot: [2118,1638]}, {layers: giraffe, do: 'lean', amount: -.07, at: 0, for: 3, pivot: [2118,1638]}, {layers: giraffe, do: 'nod', amount: 14, at: 3.8, for: 1.6, pivot: [2118,1638]}]},
            above: [1960,990], below: [2118,1656], says: []},
          {id: 'news-pelican', name: 'News pelican', x: 2714, y: 1192, r: 138, face: [2690,1058,180,180], layers: ['pencil-tuck','news-pelican'], tap: 'gulp',
            act: 'sway', pace: 1.25, feet: [2736,1472],
            // Reads the paper on the desk, line by line.
            habit: {every: 6.3, first: 2.2, steps: [{layers: ['news-pelican','pencil-tuck'], do: 'drift', at: 0, for: 3.6, pivot: [2736,1472], amount: [{at: 0}, {at: .15, y: 20, turn: -.07}, {at: .4, y: 20, turn: .03}, {at: .5, y: 24, turn: -.07}, {at: .8, y: 24, turn: .03}, {at: 1}]},
              {layers: ['news-pelican','pencil-tuck'], do: 'hop', amount: 24, at: 4.1, for: 1.1, pivot: [2736,1472]}, {layers: ['paper-spare'], do: 'hop', amount: 14, at: 4.3, for: .8, pivot: [2758,1420]}]},
            hold: [2634,1206,102], above: [2760,1054], below: [2720,1650], says: ['Hot news! Slightly damp.']}
        ],
        finds: [
          {id: 'pencil-stub', name: 'Pencil stub', x: 2560, y: 1400, r: 96, size: 108, reaction: 'news-pelican', glad: 'tuck',
            // Up go the papers, and down they come again.
            cover: {name: 'striped newspapers', closed: 'newspapers-closed', open: 'newspapers-open', shuts: 1.7},
            riddle: 'I get shorter when I work.', hint: 'Lift the newspapers.', thanks: 'Now, seven across!'}
        ],
        toys: [
          {id: 'ticket-slot', x: 2746, y: 980, width: 180, height: 100, move: 'tickets'},
          {id: 'lamp', x: 2104, y: 790, width: 136, height: 330, move: 'swing'},
          {id: 'counter-bell', x: 2266, y: 856, width: 120, height: 120, move: 'ring'},
          {id: 'ticket-book', x: 2806, y: 866, width: 124, height: 96, move: 'book'},
          {id: 'window-pot', x: 2823, y: 444, width: 146, height: 168, move: 'pot'}
        ],
        moves: {
          stamp: {length: 1.8, steps: [{layers: ['stamp-arm'], do: 'ride', at: 0, for: 1.8, pivot: shoulder, amount: [{at: 0}, {at: .15, turn: .28}, {at: .27}, {at: .33}, {at: .47, turn: .28}, {at: .59}, {at: .65}, {at: .79, turn: .28}, {at: .91}, {at: 1}]},
            ...[.49,1.06,1.64].map(at => ({layers: ['pip-ticket','ticket-imprint','counter-bell','ticket-book'], do: 'hop', amount: 12, at, for: .16, pivot: [2500,920]}))]},
          // The ticket. The counter. The nose.
          stamps: {length: 5, steps: [{layers: ['stamp-arm'], do: 'ride', at: 0, for: 5, pivot: shoulder, amount: [{at: 0}, {at: .1, turn: .42}, {at: .16, turn: .42}, {at: .19}, {at: .27},
              {at: .33, x: 34, turn: .42, size: .86}, {at: .4, x: 34, turn: .42, size: .86}, {at: .43, x: 34, turn: -.04, size: .8}, {at: .5, x: 34, turn: -.04, size: .8},
              {at: .56, x: 0, turn: .5, size: .8}, {at: .65, x: -14, turn: .5, size: .86}, {at: .69, turn: .86, size: .76}, {at: .75, turn: .86, size: .76}, {at: .83, turn: .4, size: .9}, {at: .92}, {at: 1}]},
            {layers: mole.slice(0,2), do: 'squash', amount: .1, at: 3.42, for: 1.3, pivot: [2572,974]},
            ...[.95,2.15].map(at => ({layers: ['pip-ticket','ticket-imprint','counter-imprint','counter-bell','ticket-book'], do: 'hop', amount: 16, at, for: .3, pivot: [2500,920]}))]},
          ring: {length: 1.4, steps: [{layers: ['counter-bell'], do: 'squash', amount: .16, at: 0, for: .7, pivot: [2266,908]}, {layers: mole, do: 'hop', amount: 44, at: .15, for: 1.2, pivot: [2572,974]}]},
          // It looks up at the board, from the wrong side, and finds the lamp.
          bump: {length: 3.2, steps: [{layers: giraffe, do: 'stretch', amount: .1, at: 0, for: 1.8, pivot: [2118,1638]}, {layers: giraffe, do: 'lean', amount: .1, at: 0, for: 1.8, pivot: [2118,1638]},
            {layers: giraffe, do: 'squash', amount: .04, at: 1.8, for: 1, pivot: [2118,1638]}, swing('lamp',.42,.45,[2104,632])]},
          swing: {length: 2.2, steps: [swing('lamp',.42,0,[2104,632])]},
          gulp: {length: 1.6, steps: [{layers: ['news-pelican','pencil-tuck'], do: 'nod', amount: 22, at: 0, for: 1.5, pivot: [2736,1472]}, {layers: ['news-pelican','pencil-tuck'], do: 'shake', amount: .05, at: 0, for: 1.6, pivot: [2736,1472]}, {layers: ['paper-spare'], do: 'hop', amount: 22, at: .2, for: 1, pivot: [2758,1420]}]},
          // Behind the ear? There is no ear. Behind the ear? Oh well. In the beak.
          tuck: {length: 3.8, pocket: {at: 0, for: 3.6}, steps: [
            {layers: ['pencil-tuck'], do: 'ride', at: 0, for: 3.6, pivot: [2634,1206], amount: [{at: 0}, {at: .16, x: 196, y: -58, turn: -.5}, {at: .26, x: 196, y: -58, turn: -.5}, {at: .36, x: 236, y: 70, turn: 1}, {at: .42, x: 236, y: 70, turn: 1},
              {at: .55, x: 196, y: -58, turn: -.5}, {at: .65, x: 196, y: -58, turn: -.5}, {at: .75, x: 236, y: 70, turn: 1}, {at: .81, x: 236, y: 70, turn: 1}, {at: .95}, {at: 1}]},
            {layers: ['news-pelican','pencil-tuck'], do: 'shake', amount: .05, at: 1, for: .8, pivot: [2736,1472]}, {layers: ['news-pelican','pencil-tuck'], do: 'shake', amount: .05, at: 2.4, for: .8, pivot: [2736,1472]}],
            show: [{layer: 'pencil-tuck', at: 0, for: 3.6}]},
          // Out they fly, and back into the slot they go.
          tickets: {length: 2.6, steps: [{layers: ['dispenser'], do: 'squash', amount: .08, at: 0, for: 1, pivot: [2746,1024]}, ...[[-230,-20,-.5],[-60,86,-.1],[96,-104,.5]].map(([x, y, turn], i) => (
            {layers: ['flying-ticket-'+(i+1)], do: 'ride', at: .1+i*.14, for: 2.2, pivot: [2746,999], amount: [{at: 0, y: -20, size: .15}, {at: .2, x: x*.8, y: y-60, turn: turn*2, size: 1.1}, {at: .36, x, y, turn}, {at: .7, x: x+8, y: y+16, turn: turn*.6}, {at: 1, y: -20, size: .15}]}))],
            show: [0,1,2].map(i => ({layer: 'flying-ticket-'+(i+1), at: .1+i*.14, for: 2.2}))},
          book: once(['ticket-book'], 'hop', 30, 1, [2806,912]),
          pot: once(['east-pot'], 'shake', .1, 1.3, [2823,526])
        }
      }
    ]
  };
})());
