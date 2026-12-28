// Scene 3 · The Train Station. This is the Sleeper, two carriages of the night train,
// at their real place in the full 4608 x 3072 station. Everything outside them is only
// the approved sketch for now. The room has a world of its own until the station's
// rooms are joined. Its pictures live in ../train-station/sleeper.
addScene((() => {
  const part = number => ({id: 'sleeper-'+number, place: 'sleeper', layers: 'station-sleeper/sleeper-'+number, x: 2400, y: 2400, scale: .5, sharp: 1.5});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  const climber = ['climbing-elephant','elephant-pillow','elephant-arm'], rung = [255,896];
  const mouse = ['bunk-dormouse'], bed = [500,800], quilt = ['bunk-covers'], hem = [668,810], rail = [662,310];
  const reader = ['reading-sheep','sheep-book','sheep-hoof'], legs = [1575,897], page = [1590,745];
  const bear = ['torch-beam','torch-bear','bear-torch','bear-fingers'], soles = [1110,902], hook = [1294,384];
  const heron = ['heron-pillow','sleepy-heron'], toes = [1990,900], seat = [2190,790];
  const cow = ['curler-cow','cow-curler'], hooves = [3020,900], roll = [2857,645];
  const croc = ['tooth-crocodile','crocodile-brush','crocodile-fist'], feet = [3810,900], brush = ['crocodile-brush','crocodile-fist'], fist = [3716,703];
  const guard = ['ticket-pangolin','ticket-punch','pangolin-claws'], curl = [4205,898], grip = [4255,780];
  const bowl = [3500,732], roller = [3887,336];
  // Ding ding! Up. Oh. It is still dark. Down again.
  const upAndDown = (layers, pivot, far = 40) => [{layers, do: 'drift', at: 0, for: 2.6, pivot, amount: path([0],[.12,0,-far,0,1.04],[.24,0,0,0,.98],[.36,0,-far/3],[.5],[.7,0,0,.03],[1])}];
  const drowsy = (number, at, pivot) => ({layers: ['z-'+number], do: 'drift', at, for: 2.6, pivot, amount: path([0,-16,30,-.2,.3],[.25,0,0,.15,1],[.6,14,-34,-.15,1.3],[1,30,-76,.1,1.5])});

  return {
    id: 'station-sleeper',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/station-sleeper/whole.webp',
    small: 'station-sleeper/small',
    arrival: {x: 3300, y: 2700, across: 3000},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Fluffing the pillows…', start: 'Tap the sheep.',
      instructions: 'The night train. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Good night.', allFound: 'All three found!', allThanks: 'The whole train says thanks!'
    },
    places: [{id: 'sleeper', name: 'Sleeper', x: 3504, y: 2736, width: 2208, height: 672, spots: [[2680,2720],[3020,2720],[3360,2720],[3700,2720],[4040,2720],[4370,2720]]}],
    tasks: [
      {find: 'sleepy-heron', label: 'Find the sleepwalker', tag: ['Sleep','walker'], clue: 'Who walks with eyes shut?', tip: 'Look for the long legs.'}
    ],
    lookalikes: [
      {x: 3622, y: 686, width: 60, height: 96, guest: 'tooth-crocodile', line: 'That’s a paintbrush. I checked.'}
    ].map(item => ({...item, x: 2400+item.x/2, y: 2400+item.y/2, width: item.width/2, height: item.height/2})),
    // Three steps out, three steps home, and nobody woke up. The lamp goes low.
    ending: {
      piece: 'sleeper-4', move: 'sleepwalk', duration: 7.4, hearts: [[2000,470]],
      then: [{at: 2.2, piece: 'sleeper-3', move: 'dim'}, {at: 3, piece: 'sleeper-2', move: 'snore'}, {at: 4, piece: 'sleeper-6', move: 'moo'}],
      look: [{at: 0, x: 3360, y: 2710, near: 1.1}, {at: 4.8, x: 3340, y: 2710, near: 1.1}, {at: 6.6, x: 3300, y: 2720, near: 1}],
      cues: [{at: .3, chord: [60,64,67]}, {at: 4.4, chord: [72], always: true}]
    },
    // The view rides along the whole train, from the ticket pangolin to the elephant.
    party: {duration: 8, look: [{at: 0, x: 4370, y: 2720, near: 1}, {at: 1.8, x: 4370, y: 2720, near: 1}, {at: 7, x: 2660, y: 2720, near: 1}]},
    postcard: {
      image: 'scenes/station-sleeper/postcard.webp', alt: 'A heron in a nightgown walks through a night train with its eyes shut, carrying a pillow.',
      headline: 'Good night.', text: 'Everyone is in bed. Almost.', download: 'Sleeper.webp'
    },
    pieces: [
      {
        ...part(1),
        characters: [
          {id: 'climbing-elephant', name: 'Elephant going to bed', x: 235, y: 670, r: 165, face: [150,485,170,160], layers: climber, shadow: 'elephant-shadow', tap: 'climb',
            pace: .8, spring: .4, feet: rung,
            // One rung up. Yawn. One rung to go.
            habit: {every: 5.9, first: .6, steps: [{layers: climber, do: 'drift', at: 0, for: 4.6, pivot: rung, amount: path([0],[.25,0,-6,-.05],[.5,0,0,.025],[.72,0,-6,-.05],[1])}, {layers: ['elephant-pillow','elephant-arm'], do: 'shake', amount: .03, at: 1, for: 2.4, pivot: [199,677]}]},
            above: [235,435], below: [240,912], says: []}
        ],
        moves: {
          wake: {length: 2.8, steps: upAndDown(climber,rung,26)},
          // Hup. Hup. The top bunk is very far up.
          climb: {length: 3.4, steps: [{layers: climber, do: 'drift', at: 0, for: 3.2, pivot: rung, amount: path([0],[.14,0,-34,-.06],[.28,0,-8,.04],[.44,0,-46,-.06],[.58,0,-14,.04],[.74,0,-20,0,1.04],[.88,0,6,0,.97],[1])}]}
        }
      },
      {
        ...part(2),
        idle: [{layers: ['bunk-curtain','bunk-curtain-open'], sway: .008, every: 4.3, pivot: rail}],
        characters: [
          {id: 'bunk-dormouse', name: 'Sleeping dormouse', x: 520, y: 690, r: 105, face: [445,600,150,130], layers: mouse, tap: 'snore',
            pace: .6, spring: .3, feet: bed,
            // In goes the night. Out goes the night.
            habit: {every: 5.2, first: 1.2, steps: [{layers: mouse, do: 'drift', at: 0, for: 4.8, pivot: bed, amount: path([0],[.3,0,-7,-.05,1.09],[.5,0,-7,-.05,1.09],[.85],[1])}, {layers: quilt, do: 'drift', at: 0, for: 4.8, pivot: hem, amount: path([0],[.3,0,0,0,1.018],[.5,0,0,0,1.018],[.85],[1])}]},
            above: [530,580], below: [520,912], says: []}
        ],
        toys: [{id: 'bunk-curtain', x: 662, y: 415, width: 500, height: 214, move: 'peek'}],
        moves: {
          wake: {length: 2.8, steps: [...upAndDown(mouse,bed,14), {layers: quilt, do: 'drift', at: 0, for: 2.6, pivot: hem, amount: path([0],[.12,0,0,0,1.03],[.24],[1])}]},
          // Swish. Nobody up here yet. Swish.
          peek: {length: 4.4, hide: [{layer: 'bunk-curtain', at: .3, for: 3.4}], show: [{layer: 'bunk-curtain-open', at: .3, for: 3.4}],
            steps: [{layers: ['bunk-curtain'], do: 'drift', at: 0, for: 4.2, pivot: rail, amount: path([0],[.06,0,0,.012,.985],[.9,0,0,-.012,.985],[.95,0,0,.01],[1])}, {layers: ['bunk-curtain-open'], do: 'shake', amount: .02, at: .3, for: 1.4, pivot: rail}]},
          // Snoooore. The quilt goes along.
          snore: {length: 4.2, show: [1,2].map(i => ({layer: 'z-2-'+i, at: .4+i*.6, for: 2.6})),
            steps: [{layers: mouse, do: 'drift', at: 0, for: 4, pivot: bed, amount: path([0],[.2,0,-8,-.05,1.1],[.42,0,0,.03,.97],[.65,0,-8,-.05,1.1],[.88,0,0,0,.98],[1])},
              {layers: quilt, do: 'drift', at: 0, for: 4, pivot: hem, amount: path([0],[.2,0,0,0,1.035],[.42,0,0,0,.99],[.65,0,0,0,1.035],[.88],[1])}, drowsy('2-1',1,[561,561]), drowsy('2-2',1.6,[594,517])]}
        }
      },
      {
        ...part(3),
        idle: [{layers: ['wall-lamp'], sway: .05, every: 3.3, pivot: hook}],
        characters: [
          {id: 'reading-sheep', name: 'Sheep with a sheep book', x: 1560, y: 690, r: 175, face: [1430,490,200,180], layers: reader, shadow: 'sheep-shadow', tap: 'count',
            spring: .3, feet: legs,
            // Nineteen. Twenty. Wait, that one was a cloud.
            habit: {every: 5.5, first: 2.1, steps: [{layers: reader, do: 'drift', at: 0, for: 4.2, pivot: legs, amount: path([0],[.22,0,0,.042],[.45,0,0,.042],[.62,0,0,-.035],[.84,0,0,-.035],[1])}, {layers: ['sheep-book','sheep-hoof'], do: 'shake', amount: .035, at: .8, for: 2, pivot: page}]},
            above: [1530,470], below: [1575,912], says: []},
          {id: 'torch-bear', name: 'Bear cub with a torch', x: 1110, y: 710, r: 150, face: [1015,550,190,150], layers: bear, shadow: 'bear-shadow', tap: 'shine',
            pace: 1.2, spring: .6, feet: soles,
            // Is that a monster? No. That is a sheep.
            habit: {every: 4.7, first: .2, steps: [{layers: bear, do: 'drift', at: 0, for: 3.6, pivot: soles, amount: path([0],[.18,10,-10,.05],[.36,22,0,.04],[.55,20,0,-.05],[.75,8,-10,-.03],[1])}]},
            above: [1110,530], below: [1110,916], says: []}
        ],
        toys: [{id: 'wall-lamp', x: 1294, y: 434, width: 90, height: 130, move: 'dim'}],
        moves: {
          wake: {length: 2.8, steps: [...upAndDown(reader,legs,30), ...upAndDown(bear,soles,50)]},
          // Low. Lower. Bright again!
          dim: {length: 3.6, steps: [{layers: ['wall-lamp'], do: 'drift', at: 0, for: 3.4, pivot: hook, amount: path([0],[.14,0,0,.3,.96],[.3,0,0,-.26,.88],[.46,0,0,.18,.82],[.6,0,0,-.1,.82],[.72,0,0,.06,1.16],[.86,0,0,-.04,1.04],[1])}]},
          // Baa. Baa. Three sheep, and all of them are me.
          count: {length: 3.4, steps: [...again([0,.9,1.8], {layers: ['sheep-book','sheep-hoof'], do: 'hop', amount: 26, for: .7, pivot: page}), {layers: reader, do: 'drift', at: 0, for: 3.2, pivot: legs, amount: path([0],[.12,0,-20,-.02],[.24],[.4,0,-20,.02],[.52],[.68,0,-20,-.02],[.8],[1])}]},
          shine: {length: 3.2, steps: [{layers: bear, do: 'drift', at: 0, for: 3, pivot: soles, amount: path([0],[.12,0,0,-.12],[.28,0,0,.08],[.42,0,0,-.12],[.56,0,0,.08],[.7,0,-44,0,1.04],[.84,0,0,0,.98],[1])}]}
        }
      },
      {
        ...part(4),
        idle: [{layers: ['plump-pillow'], sway: .035, every: 3.7, pivot: seat}],
        characters: [
          {id: 'sleepy-heron', name: 'Sleepwalking heron', x: 1990, y: 690, r: 165, face: [1920,475,170,120], layers: heron, shadow: 'heron-shadow', tap: 'sleepwalk',
            pace: .7, spring: .3, feet: toes,
            // Tip. Toe. Still asleep.
            habit: {every: 6.1, first: 1.6, steps: [{layers: heron, do: 'drift', at: 0, for: 5, pivot: toes, amount: path([0],[.15,-10,-10,.03],[.3,-22,0],[.5,-22,0,-.03],[.68,-10,-10,.03],[.85],[1])}]},
            above: [1990,462], below: [1990,914], says: []}
        ],
        toys: [{id: 'plump-pillow', x: 2190, y: 733, width: 150, height: 130, move: 'plump'}],
        moves: {
          wake: {length: 2.8, steps: upAndDown(heron,toes,60)},
          // Pat. Pat. Pooof.
          plump: {length: 2.8, steps: [{layers: ['plump-pillow'], do: 'drift', at: 0, for: 2.6, pivot: seat, amount: path([0],[.1,0,0,0,.86],[.22,0,0,0,.94],[.34,0,0,0,.8],[.5,0,-34,.14,1.28],[.64,0,0,-.06,1.12],[.8,0,0,.03,1.04],[1])}]},
          // Out of bed, once around the rug, and home. Good night.
          sleepwalk: {length: 6.6, show: [1,2].map(i => ({layer: 'z-4-'+i, at: 1.6+i*.8, for: 2.6})),
            steps: [{layers: heron, do: 'drift', at: 0, for: 6.4, pivot: toes, amount: path([0],[.07,-24,-22,.05],[.14,-48,0],[.21,-72,-22,.05],[.28,-96,0],[.36,-96,0,0,1.03],[.44,-96,0,0,1,.1],[.5,-96,0,0,1,-1],[.58,-64,-22,-.05,1,-1],[.65,-32,0,0,1,-1],[.72,0,-22,-.05,1,-1],[.79,0,0,0,1,-1],[.86,0,0,0,1,.1],[.92,0,0,0,1.03],[1])},
              drowsy('4-1',2.4,[2061,461]), drowsy('4-2',3.2,[2094,417]), {layers: ['plump-pillow'], do: 'hop', amount: 24, at: 5, for: .8, pivot: seat}]}
        }
      },
      {
        ...part(5),
        finds: [
          {id: 'lost-slipper', name: 'Lost slipper', x: 2575, y: 759, r: 60, size: 62, reaction: 'curler-cow', glad: 'slipper', watch: ['curler-cow'],
            cover: {name: 'folded blanket', closed: 'blanket-folded', open: 'blanket-lifted'},
            riddle: 'I have a twin, left or right.', hint: 'Lift the folded blanket.', thanks: 'My toes are cozy again!'}
        ],
        moves: {}
      },
      {
        ...part(6),
        characters: [
          {id: 'curler-cow', name: 'Cow with a curler', x: 3000, y: 735, r: 180, face: [2780,575,190,200], layers: cow, shadow: 'cow-shadow', tap: 'moo',
            pace: .8, spring: .4, feet: hooves,
            // Blink. Blink. Nearly.
            habit: {every: 5.7, first: 2.6, steps: [{layers: cow, do: 'drift', at: 0, for: 4.4, pivot: hooves, amount: path([0],[.25,0,0,-.05],[.5,0,0,-.05,1.02],[.65,0,0,.04],[.85,0,0,.04],[1])}, {layers: ['cow-curler'], do: 'shake', amount: .1, at: 1.2, for: 1.6, pivot: roll}]},
            above: [2900,560], below: [3010,914], says: ['Moo-night, everyone.']}
        ],
        moves: {
          wake: {length: 2.8, steps: upAndDown(cow,hooves,34)},
          moo: {length: 3, steps: [{layers: cow, do: 'drift', at: 0, for: 2.8, pivot: hooves, amount: path([0],[.2,0,0,.05,1.03],[.5,0,0,-.06,1.03],[.75,0,0,.02],[1])}, {layers: ['cow-curler'], do: 'spin', amount: 1, at: .5, for: 1.4, pivot: roll}]},
          // One warm hoof. Tap, tap. Three more to go.
          slipper: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'slipper-on', at: .1, for: 5.2}],
            steps: [{layers: [...cow,'slipper-on'], do: 'drift', at: .2, for: 4.8, pivot: hooves, amount: path([0],[.12,0,-34,-.04],[.22],[.34,0,-34,.04],[.44],[.55,0,0,-.05],[.66,0,0,.04],[.76,0,0,-.05],[.88,0,-24],[1])}, {layers: ['slipper-on'], do: 'shake', amount: .16, at: 2.8, for: 1.6, pivot: [2925,906]}, {layers: ['cow-curler'], do: 'spin', amount: 2, at: .8, for: 2, pivot: roll}]}
        }
      },
      {
        ...part(7),
        idle: [{layers: ['soup-bowl'], sway: .025, every: 2.6, pivot: bowl}],
        characters: [
          {id: 'tooth-crocodile', name: 'Crocodile with a toothbrush', x: 3830, y: 730, r: 160, face: [3680,560,230,140], layers: croc, hangs: ['crocodile-brush'], shadow: 'crocodile-shadow', tap: 'scrub',
            pace: 1.3, spring: .5, feet,
            // Up, down, up, down. Every single one.
            habit: {every: 4.4, first: .9, steps: [{layers: croc, do: 'drift', at: 0, for: 3.6, pivot: feet, amount: path([0],[.2,0,0,.055],[.4,0,0,-.045],[.6,0,0,.055],[.8,0,0,-.045],[1])}, {layers: brush, do: 'drift', at: .2, for: 3, pivot: fist, amount: path([0],[.12,5,-5],[.24,-3,3],[.36,5,-5],[.48,-3,3],[.6,5,-5],[.72,-3,3],[.84,5,-5],[1])}]},
            above: [3830,548], below: [3820,914], says: ['Halfway done. Forty to go.']}
        ],
        finds: [
          {id: 'toothbrush', name: 'Toothbrush', x: 3413, y: 521, r: 50, size: 60, reaction: 'tooth-crocodile', glad: 'sparkle', watch: ['tooth-crocodile'],
            cover: {name: 'flowers by the sink', closed: 'vase-with-brush', open: 'vase'},
            riddle: 'I tickle your smile.', hint: 'Check the flowers by the sink.', thanks: 'All 64 teeth say thanks!'}
        ],
        toys: [{id: 'soup-bowl', x: 3500, y: 674, width: 116, height: 126, move: 'slide'}],
        moves: {
          wake: {length: 2.8, steps: upAndDown(croc,feet,44)},
          // The train leans. The soup goes for a little ride.
          slide: {length: 3.2, steps: [{layers: ['soup-bowl'], do: 'drift', at: 0, for: 3, pivot: bowl, amount: path([0],[.1,-4,0,-.08],[.34,46,0,.1],[.44,46,0,-.06],[.74,-14,0,-.1],[.86,3,0,.04],[1])}]},
          scrub: {length: 3, show: [1,2,3].map(i => ({layer: 'foam-'+i, at: .2+i*.3, for: 1.7})),
            steps: [...again([0,.7,1.4], {layers: brush, do: 'shake', amount: .1, for: .7, pivot: fist}), {layers: croc, do: 'hop', amount: 30, at: 2, for: .8, pivot: feet},
              ...[[3704,661],[3761,674],[3724,609]].map((pivot, i) => ({layers: ['foam-'+(i+1)], do: 'drift', at: .5+i*.3, for: 1.7, pivot, amount: path([0,20,20,0,.3],[.3,0,0,0,1.1],[.7,-14,-40,0,1.3],[1,-24,-70,0,.5])}))]},
          // Wider. Wider. Ting!
          sparkle: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'big-sparkle', at: 1.6, for: 2.8}, ...[1,2,3].map(i => ({layer: 'foam-'+i, at: .2+i*.4, for: 3.4}))],
            steps: [...again([.1,.7], {layers: brush, do: 'shake', amount: .12, for: .6, pivot: fist}), {layers: croc, do: 'drift', at: 0, for: 5, pivot: feet, amount: path([0],[.26,0,0,.03,.98],[.36,0,-36,-.07,1.06],[.48,0,0,-.07,1.05],[.64,0,0,.05,1.05],[.8,0,-26],[.9],[1])},
              {layers: ['big-sparkle'], do: 'drift', at: 1.6, for: 2.8, pivot: [3731,626], amount: path([0,0,0,-1,.1],[.2,0,0,.1,1.7],[.4,0,0,-.1,1.2],[.6,0,0,.1,1.6],[.82,0,0,0,1.2],[1,0,0,1,.1])},
              ...[[3704,661],[3761,674],[3724,609]].map((pivot, i) => ({layers: ['foam-'+(i+1)], do: 'drift', at: .6+i*.4, for: 3.4, pivot, amount: path([0,20,20,0,.3],[.2,0,0,0,1.2],[.55,-34+i*14,-80,0,1.6],[1,-20+i*20,-180,0,1.2])}))]}
        }
      },
      {
        ...part(8),
        idle: [{layers: ['window-blind'], sway: .012, every: 3.9, pivot: roller}],
        characters: [
          {id: 'ticket-pangolin', name: 'Ticket pangolin', x: 4205, y: 750, r: 145, face: [4150,585,180,150], layers: guard, shadow: 'pangolin-shadow', tap: 'snip',
            pace: 1.1, spring: .6, feet: curl,
            // Snip. A moon. Snip. A star.
            habit: {every: 5, first: 1.8, steps: [{layers: guard, do: 'drift', at: 0, for: 3.8, pivot: curl, amount: path([0],[.22,0,0,-.06],[.48,0,0,.05],[.74,0,0,-.05],[1])}, {layers: ['ticket-punch','pangolin-claws'], do: 'shake', amount: .08, at: .4, for: 2.6, pivot: grip}]},
            above: [4205,575], below: [4205,914], says: ['Snip! Sweet dreams.']}
        ],
        finds: [
          {id: 'little-alarm', name: 'Little alarm clock', x: 4206, y: 539, r: 48, size: 60, reaction: 'ticket-pangolin', glad: 'ring', watch: ['ticket-pangolin'],
            cover: {name: 'round plates', closed: 'plate-and-clock', open: 'plate-red'},
            riddle: 'I shout good morning.', hint: 'Look behind the round plates.', thanks: 'Now nobody oversleeps!'}
        ],
        toys: [{id: 'window-blind', x: 3887, y: 385, width: 270, height: 136, move: 'snap'}],
        moves: {
          // Pull. Pull. Fwip!
          snap: {length: 3, steps: [{layers: ['window-blind'], do: 'drift', at: 0, for: 2.8, pivot: roller, amount: path([0],[.12,0,8,.01,1.03],[.24,0,14,-.01,1.05],[.34,0,-26,.03,.9],[.44,0,8,-.03,1.04],[.56,0,-6,.02],[.7,0,3,-.01],[1])}]},
          snip: {length: 2.6, steps: [...again([0,.6], {layers: ['ticket-punch','pangolin-claws'], do: 'shake', amount: .08, for: .6, pivot: grip}), {layers: guard, do: 'drift', at: 1, for: 1.4, pivot: curl, amount: path([0],[.3,0,0,-.16],[.65,0,0,.14],[1])}]},
          // Rrring! Up they all sit. It is still night. Down they all lie.
          ring: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'ringing-clock', at: .1, for: 5}],
            then: [[1,1.5],[2,1.3],[3,1.1],[4,.9],[6,.7],[7,.5]].map(([number, at]) => ({at, piece: 'sleeper-'+number, move: 'wake'})),
            steps: [{layers: ['ringing-clock'], do: 'drift', at: .1, for: 5, pivot: [4296,880], amount: path([0,-30,30,0,.4],[.08],...[...Array(12).keys()].map(i => [.12+i*.03,0,i%2 ? -8 : -14,i%2 ? .16 : -.16,1.08]),[.5],[.86],[1,-30,30,0,.4])},
              {layers: guard, do: 'drift', at: .2, for: 4.8, pivot: curl, amount: path([0],[.08,0,-40],[.18],[.28,0,-30],[.38],[.55,0,0,-.08],[.7,0,0,.06],[.85,0,0,-.04],[1])}]}
        }
      }
    ]
  };
})());
