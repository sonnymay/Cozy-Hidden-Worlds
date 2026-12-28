// Scene 3 · The Train Station. This is the clock-tower roof, at its real place in the
// full 4608 x 3072 station, at the top, over the big old clock. Everything outside it
// is only the approved sketch for now. The room has a world of its own until the
// station's rooms are joined. Its pictures live in ../train-station/clock-roof.
addScene((() => {
  const part = number => ({id: 'clock-roof-'+number, place: 'clock-roof', layers: 'station-clock-roof/clock-roof-'+number, x: 1360, y: 0, scale: .5, sharp: 1.5});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  const iguana = ['sun-iguana'], stone = [480,1284], pot = [630,536], vane = [492,532];
  const robin = ['robin-singer','robin-baton','robin-feathers'], perch = [884,532], stick = [962,412];
  const row = [['pigeon-1',[1040,421]],['pigeon-2',[1132,421]],['pigeon-3',[1318,421]],['pigeon-4',[1412,421]]];
  const toad = ['weather-toad','toad-umbrella','toad-fingers'], sit = [1064,1308], fist = [1088,1104];
  const ram = ['hand-bell','bell-ram'], hooves = [1420,1302], ringer = [1528,1130], beam = [1626,182];
  const tapir = ['telescope','star-tapir'], back = [1780,1312], eye = [1762,1088];
  const coati = ['sweep-coati','sweep-brush','coati-paws'], ridge = [1872,422], hold = [1852,344];
  const rooster = ['arrow-rooster','rooster-arrow','rooster-wing'], claws = [2470,642], shaft = [2490,570];
  const walker = ['puddle-bucket','bucket-platypus'], soles = [2660,1308], handle = [2820,1172];
  const round = [2200,1294], full = [2985,1322];
  // The pigeons sing along, one after the other.
  const choir = (at, far = 34) => row.map(([layer, pivot], i) => ({layers: [layer], do: 'hop', amount: far, at: at+i*.14, for: .6, pivot}));
  const ding = (at, length, far) => ({layers: ['tower-bell'], do: 'shake', amount: far, at, for: length, pivot: beam});

  return {
    id: 'station-clock-roof',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/station-clock-roof/whole.webp',
    small: 'station-clock-roof/small',
    arrival: {x: 2170, y: 390, across: 1640},
    // The roof is at the very top of the station. The buttons need some sky.
    sky: {height: 130, color: '#fcefdb'},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Counting the pigeons…', start: 'Tap the ram.',
      instructions: 'The roof of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Hello, star!', allFound: 'All three found!', allThanks: 'The whole roof says thanks!'
    },
    places: [{id: 'clock-roof', name: 'Clock-tower roof', x: 2170, y: 337, width: 1620, height: 674, spots: [[1600,480],[1900,440],[2250,480],[2690,480]]}],
    tasks: [
      {find: 'star-tapir', label: 'Find the stargazer', tag: ['Star','gazer'], clue: 'Who looks for shy stars?', tip: 'Look below the round window.'}
    ],
    lookalikes: [
      {x: 2222, y: 368, width: 72, height: 104, guest: 'sweep-coati', line: 'That one really is a chimney.'}
    ].map(item => ({...item, x: 1360+item.x/2, y: item.y/2, width: item.width/2, height: item.height/2})),
    // The stars are shy. Then one comes out. Then three. The big bell says hello.
    ending: {
      piece: 'clock-roof-3', move: 'stargaze', duration: 7.2, hearts: [[1720,1040]],
      then: [{at: 2.4, piece: 'clock-roof-2', move: 'sing'}, {at: 2.8, piece: 'clock-roof-4', move: 'cheer'}, {at: 3.2, piece: 'clock-roof-5', move: 'splash'}, {at: 3.4, piece: 'clock-roof-1', move: 'love'}],
      look: [{at: 0, x: 2250, y: 480, near: 1.1}, {at: 4.8, x: 2250, y: 480, near: 1.1}, {at: 6.4, x: 2170, y: 400, near: 1}],
      cues: [{at: .3, chord: [60,64,67]}, {at: 4.4, chord: [84], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 2170, y: 420, near: 1}]},
    postcard: {
      image: 'scenes/station-clock-roof/postcard.webp', alt: 'A small tapir lies on its back on a roof and looks up through a telescope.',
      headline: 'Hello, star!', text: 'Shh. The stars are shy.', download: 'Clock-Roof.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: [{layers: ['weather-arrow'], sway: .05, every: 3.1, pivot: vane}],
        characters: [
          {id: 'sun-iguana', name: 'Sleepy iguana', x: 460, y: 1190, r: 185, face: [245,1115,170,130], layers: ['warm-stone',...iguana], hangs: ['warm-stone'], shadow: 'stone-shadow', tap: 'over',
            pace: .7, spring: .3, feet: stone,
            // In. Out. The stone is warm.
            habit: {every: 5.6, first: .4, steps: [{layers: iguana, do: 'drift', at: 0, for: 5, pivot: stone, amount: path([0],[.25,-5,0,-.03,1.09],[.5],[.75,5,0,.03,1.09],[1])}]},
            above: [440,1066], below: [470,1330], says: []}
        ],
        toys: [{id: 'heart-chimney', x: 630, y: 492, width: 116, height: 100, move: 'love'}, {id: 'weather-arrow', x: 492, y: 472, width: 134, height: 124, move: 'turn'}],
        moves: {
          // Zzz. Roll. Zzz. The other side is warm too.
          over: {length: 4.6, steps: [{layers: iguana, do: 'drift', at: 0, for: 4.4, pivot: stone, amount: path([0],[.1,0,0,0,1.05],[.2,0,-30,0,1,.1],[.3,0,0,0,1,-1],[.62,0,0,0,1.05,-1],[.74,0,-30,0,1,-.1],[.84],[1])}]},
          // Hic. A heart!
          love: {length: 3.8, show: [{layer: 'smoke-heart', at: .5, for: 3.1}], steps: [{layers: ['heart-pot'], do: 'squash', amount: .12, at: 0, for: .8, pivot: pot},
            {layers: ['smoke-heart'], do: 'drift', at: .5, for: 3.1, pivot: [640,430], amount: path([0,0,24,0,.15],[.2,0,0,.06,1],[.5,14,-60,-.08,1.3],[.8,-10,-130,.08,1.5],[1,6,-170,0,1.7])}]},
          turn: {length: 3.2, steps: [{layers: ['weather-arrow'], do: 'drift', at: 0, for: 3, pivot: vane, amount: path([0],[.1,0,0,0,1,.1],[.2,0,0,0,1,-1],[.3,0,0,0,1,.1],[.4],[.52,0,0,0,1,.1],[.64,0,0,0,1,-1],[.8,0,0,0,1,.1],[.92],[1])}]}
        }
      },
      {
        ...part(2),
        idle: row.map(([layer, pivot], i) => ({layers: [layer], sway: .055, every: 2.1+i*.37, pivot})),
        characters: [
          {id: 'robin-singer', name: 'Singing robin', x: 880, y: 450, r: 110, face: [825,375,130,110], layers: robin, hangs: ['robin-baton'], tap: 'sing',
            pace: 1.4, spring: .8, feet: perch,
            // And one, and two, and la.
            habit: {every: 4.1, first: 1.6, steps: [{layers: robin, do: 'drift', at: 0, for: 3.2, pivot: perch, amount: path([0],[.2,0,-8,-.1],[.4,0,0,.09],[.6,0,-8,-.1],[.8,0,0,.09],[1])}, {layers: ['robin-baton'], do: 'shake', amount: .22, at: .2, for: 2.8, pivot: stick}]},
            above: [880,360], below: [884,548], says: []},
          {id: 'weather-toad', name: 'Weather toad', x: 1062, y: 1160, r: 160, face: [950,1050,190,160], layers: toad, hangs: ['toad-umbrella'], shadow: 'toad-shadow', tap: 'forecast',
            spring: .5, feet: sit,
            // Hm, hm. The air smells of buckets.
            habit: {every: 5.3, first: 2.7, steps: [{layers: toad, do: 'drift', at: 0, for: 4, pivot: sit, amount: path([0],[.2,0,0,0,1.05],[.35,0,0,0,.98],[.55,0,0,.05,1.05],[.7,0,0,0,.98],[1])}, {layers: ['toad-umbrella'], do: 'shake', amount: .06, at: .4, for: 3, pivot: fist}]},
            above: [1060,955], below: [1066,1322], says: ['Sunny, with some buckets.']}
        ],
        finds: [
          {id: 'paper-crane', name: 'Paper crane', x: 1227, y: 387, r: 54, size: 62, reaction: 'robin-singer', glad: 'choir', watch: ['robin-singer'],
            cover: {name: 'row of pigeons', closed: 'crane-in-row', open: 'feather'},
            riddle: 'I’m a bird with folded wings.', hint: 'Check the row of pigeons.', thanks: 'A new singer!'},
          {id: 'sun-hat', name: 'Sun hat', x: 1212, y: 833, r: 54, size: 64, reaction: 'weather-toad', glad: 'sunny', watch: ['weather-toad'],
            cover: {name: 'wall lamp', closed: 'hat-on-lamp', open: 'lamp-spark'},
            riddle: 'I make my own shade.', hint: 'Check the wall lamps.', thanks: 'New forecast: sun!'}
        ],
        moves: {
          sing: {length: 3, show: [0,1,2].map(i => ({layer: 'note-'+(i+1), at: .3+i*.35, for: 1.7})),
            steps: [{layers: robin, do: 'hop', amount: 30, at: 0, for: .7, pivot: perch}, {layers: robin, do: 'stretch', amount: .12, at: .8, for: 1.6, pivot: perch}, ...choir(.9), ...choir(1.8),
              ...[0,1,2].map(i => ({layers: ['note-'+(i+1)], do: 'drift', at: .3+i*.35, for: 1.7, pivot: [990+i*75,240], amount: path([0,-20,40,0,.3],[.25,0,0,.2,1],[.6,10,-30,-.2,1.1],[1,24,-70,.2,.6])}))]},
          // La, la, la. The new one is very quiet. It has a lovely fold.
          choir: {length: 5.8, pocket: {at: 0, for: 5.4}, show: [{layer: 'crane-singer', at: .1, for: 5.2}, ...[0,1,2].map(i => ({layer: 'note-'+(i+1), at: 1.2+i*.5, for: 2.6}))],
            steps: [{layers: ['crane-singer'], do: 'drift', at: .1, for: 5.2, pivot: [1040,300], amount: path([0,60,60,0,.6],[.12],[.25,0,-26,-.15],[.37,0,0,.12],[.5,0,-26,-.15],[.62,0,0,.12],[.75,0,-26,-.15],[.88],[1,60,60,0,.6])},
              ...again([.5,1.9,3.3], {layers: robin, do: 'hop', amount: 34, for: .9, pivot: perch}), {layers: ['robin-baton'], do: 'shake', amount: .3, at: .4, for: 4, pivot: stick}, ...choir(1), ...choir(2.2), ...choir(3.4),
              ...[0,1,2].map(i => ({layers: ['note-'+(i+1)], do: 'drift', at: 1.2+i*.5, for: 2.6, pivot: [990+i*75,240], amount: path([0,40,20,0,.3],[.25,70,-20,.2,1.2],[.6,110,-60,-.2,1.3],[1,150,-110,.2,.6])}))]},
          forecast: {length: 2.8, steps: [{layers: toad, do: 'stretch', amount: .1, at: 0, for: 1.4, pivot: sit}, {layers: ['toad-umbrella'], do: 'drift', at: .2, for: 2.4, pivot: fist, amount: path([0],[.2,0,0,-.25],[.45,0,0,.2],[.7,0,0,-.12],[1])}, {layers: toad, do: 'hop', amount: 34, at: 1.6, for: .8, pivot: sit}]},
          // The hat goes on. The sun comes up. Told you.
          sunny: {length: 5.8, pocket: {at: 0, for: 5.4}, show: [{layer: 'hat-on-toad', at: .1, for: 5.2}, {layer: 'peek-sun', at: .9, for: 4.3}],
            steps: [{layers: ['peek-sun'], do: 'drift', at: .9, for: 4.3, pivot: [1072,1010], amount: path([0,0,190,0,.8],[.25,-70,-30,-.25,1.1],[.5,-60,-40,.2,1.1],[.75,-70,-30,-.2,1.1],[1,0,190,0,.8])},
              {layers: [...toad,'hat-on-toad'], do: 'drift', at: .3, for: 4.6, pivot: sit, amount: path([0],[.12,0,0,0,.95],[.24,0,-40,.05],[.36,0,0,0,.96],[.5,0,0,0,1.05],[.65,0,0,-.05,1.02],[.8,0,0,.05,1.04],[1])}]}
        }
      },
      {
        ...part(3),
        idle: [{layers: ['tower-bell'], sway: .05, every: 3.4, pivot: beam}, {layers: ['soot'], sway: .12, every: 2.7, pivot: [1940,240]}],
        characters: [
          {id: 'bell-ram', name: 'Bell ram', x: 1420, y: 1140, r: 160, face: [1335,1000,190,150], layers: ram, hangs: ['hand-bell'], shadow: 'ram-shadow', tap: 'butt',
            spring: .5, feet: hooves,
            // Ding. Was that ten? Ding. Let us say ten.
            habit: {every: 4.8, first: 1, steps: [{layers: ram, do: 'drift', at: 0, for: 3.6, pivot: hooves, amount: path([0],[.2,0,0,.055],[.4,0,0,-.045],[.6,0,0,.055],[.8,0,0,-.03],[1])}, {layers: ['hand-bell'], do: 'shake', amount: .16, at: .4, for: 2.2, pivot: ringer}]},
            above: [1420,975], below: [1420,1318], says: ['I do it with my head. Hello?']},
          {id: 'star-tapir', name: 'Stargazing tapir', x: 1785, y: 1175, r: 165, face: [1640,1070,200,150], layers: tapir, hangs: ['telescope'], shadow: 'tapir-shadow', tap: 'stargaze',
            pace: .8, spring: .4, feet: back,
            // A little to the left. A little to the right. Nobody yet.
            habit: {every: 6, first: 2.2, steps: [{layers: tapir, do: 'drift', at: 0, for: 4.8, pivot: back, amount: path([0],[.2,0,0,-.05],[.45,0,0,-.05],[.6,0,0,.05],[.82,0,0,.05],[1])}, {layers: ['telescope'], do: 'shake', amount: .035, at: 1, for: 3, pivot: eye}]},
            above: [1760,1000], below: [1785,1328], says: []},
          {id: 'sweep-coati', name: 'Little sweep', x: 1890, y: 300, r: 125, face: [1785,200,160,120], layers: coati, hangs: ['sweep-brush'], tap: 'sweep',
            pace: 1.2, spring: .6, feet: ridge,
            // Swish, swish. More comes out than goes in.
            habit: {every: 4.5, first: 3, steps: [{layers: ['sweep-brush','coati-paws'], do: 'drift', at: 0, for: 3.2, pivot: hold, amount: path([0],[.2,0,-8,-.08],[.4,0,5,.05],[.6,0,-8,-.08],[.8,0,5,.05],[1])}, {layers: coati, do: 'drift', at: 0, for: 3.2, pivot: ridge, amount: path([0],[.25,0,0,-.075],[.55,0,0,.05],[.8,0,0,-.05],[1])}]},
            above: [1880,170], below: [1872,436], says: ['I was white this morning.']}
        ],
        toys: [{id: 'tower-bell', x: 1626, y: 244, width: 120, height: 140, move: 'ring'}],
        moves: {
          ring: {length: 3.4, steps: [ding(0,3.2,.5)]},
          // Bonk. The big bell answers.
          butt: {length: 3.6, steps: [{layers: ram, do: 'drift', at: 0, for: 2, pivot: hooves, amount: path([0],[.2,-14,0,-.12],[.38,20,0,.2],[.55,0,0,-.05],[.8,0,-24],[1])}, {layers: ['hand-bell'], do: 'shake', amount: .5, at: .7, for: 2, pivot: ringer}, ding(.8,2.6,.42)]},
          sweep: {length: 3, steps: [{layers: ['sweep-brush','coati-paws'], do: 'drift', at: 0, for: 2.2, pivot: hold, amount: path([0],[.15,0,-16,-.16],[.3,0,10,.08],[.45,0,-16,-.16],[.6,0,10,.08],[.75,0,-16,-.16],[1])}, {layers: ['soot'], do: 'drift', at: .3, for: 2.6, pivot: [1940,190], amount: path([0],[.25,-30,-20,.3,1.6],[.6,-60,-50,-.2,2],[.85,-20,-20,0,1.3],[1])}, {layers: coati, do: 'hop', amount: 26, at: 2.1, for: .7, pivot: ridge}]},
          // One boot. So: hop. And hop. And hop.
          oneboot: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'boot-on-paw', at: .1, for: 5}],
            steps: [{layers: [...coati,'boot-on-paw'], do: 'drift', at: .2, for: 4.7, pivot: ridge, amount: path([0],[.1,0,0,-.08],[.2,-18,-44,-.08],[.3,-34,0,-.08],[.4,-18,-44,-.08],[.5,0,0,-.08],[.6,-18,-44,-.08],[.7,-34,0,-.08],[.8,-18,-30],[.88],[1])}, {layers: ['soot'], do: 'drift', at: .6, for: 4, pivot: [1940,190], amount: path([0],[.3,20,-30,.4,1.3],[.6,-10,-20,-.3,1.2],[1])}]},
          // Shh. There. One. Two. Three!
          stargaze: {length: 6.4, show: [1.4,2.2,3].map((at, i) => ({layer: 'star-'+(i+1), at, for: 6.2-at})),
            steps: [{layers: tapir, do: 'drift', at: 0, for: 6, pivot: back, amount: path([0],[.12,0,0,-.08],[.24,0,0,-.08],[.34,0,0,.06],[.46,0,0,.06],[.55,0,0,0,1.05],[.65,0,-26,-.04],[.75],[.88,0,0,0,1.03],[1])}, {layers: ['telescope'], do: 'shake', amount: .06, at: 1, for: 3, pivot: eye},
              ...[[1975,890],[1735,850],[1870,740]].map((pivot, i) => ({layers: ['star-'+(i+1)], do: 'drift', at: 1.4+i*.8, for: 4.8-i*.8, pivot, amount: path([0,0,0,-.6,.1],[.15,0,0,.15,1.3],[.3],[.5,0,-10,-.15,1.12],[.7,0,0,.15,1],[.88,0,-10,0,1.1],[1,0,0,0,.2])})), ding(3.6,2.4,.3), {layers: ram, do: 'hop', amount: 30, at: 3.8, for: .8, pivot: hooves}]}
        }
      },
      {
        ...part(4),
        characters: [
          {id: 'arrow-rooster', name: 'Weather rooster', x: 2470, y: 520, r: 130, face: [2470,395,100,120], layers: rooster, hangs: ['rooster-arrow'], tap: 'spin',
            spring: .4, feet: claws,
            // The wind is there. Or there. It is certainly somewhere.
            habit: {every: 5, first: 1.3, steps: [{layers: rooster, do: 'drift', at: 0, for: 3.8, pivot: claws, amount: path([0],[.2,0,0,-.07],[.45,0,0,-.07],[.6,0,0,.06],[.85,0,0,.06],[1])}, {layers: ['rooster-arrow'], do: 'shake', amount: .06, at: .6, for: 2.4, pivot: shaft}]},
            above: [2490,385], below: [2470,656], says: []}
        ],
        finds: [
          {id: 'yellow-boot', name: 'Yellow boot', x: 2137, y: 301, r: 44, size: 58, reaction: 'sweep-coati', glad: 'oneboot', watch: ['sweep-coati'],
            cover: {name: 'small chimney pots', closed: 'boot-in-pots', open: 'clay-pot'},
            riddle: 'I love puddles.', hint: 'Check the small chimney pots.', thanks: 'Dry toes! On one foot.'}
        ],
        toys: [{id: 'puffed-pigeon', x: 2200, y: 1198, width: 190, height: 196, move: 'puff'}],
        idle: [{layers: ['puffed-pigeon'], sway: .035, every: 2.9, pivot: round}],
        moves: {
          // Bigger. Bigger. Bigger… pfff.
          puff: {length: 3.4, steps: [{layers: ['puffed-pigeon'], do: 'drift', at: 0, for: 3.2, pivot: round, amount: path([0],[.14,0,0,0,1.12],[.22,0,0,0,1.08],[.36,0,0,0,1.24],[.44,0,0,0,1.2],[.58,0,0,0,1.38],[.66,-14,-60,-.3,.86],[.74,14,-40,.3,.84],[.84,0,0,0,.92],[1])}]},
          spin: {length: 3.2, steps: [{layers: rooster, do: 'drift', at: 0, for: 3, pivot: claws, amount: path([0],[.1,0,0,0,1,.1],[.2,0,0,0,1,-1],[.3,0,0,0,1,.1],[.4],[.5,0,0,0,1,.1],[.6,0,0,0,1,-1],[.72,0,0,0,1,.1],[.82,0,-24],[.92],[1])}]},
          cheer: {length: 2.4, steps: [...again([0,1], {layers: rooster, do: 'hop', amount: 36, for: .8, pivot: claws}), {layers: ['puffed-pigeon'], do: 'hop', amount: 40, at: .5, for: .8, pivot: round}]}
        }
      },
      {
        ...part(5),
        characters: [
          {id: 'bucket-platypus', name: 'Platypus with a bucket', x: 2690, y: 1170, r: 155, face: [2670,1035,190,130], layers: walker, hangs: ['puddle-bucket'], shadow: 'platypus-shadow', tap: 'splash',
            pace: 1.1, spring: .6, feet: soles,
            // Plip. Got it. Plop. Got it.
            habit: {every: 4.6, first: 2, steps: [{layers: walker, do: 'drift', at: 0, for: 3.6, pivot: soles, amount: path([0],[.16,12,-8,.05],[.32,18,0,.04],[.5,18,0,-.03],[.66,8,-8,-.05],[.82],[1])}, {layers: ['puddle-bucket'], do: 'shake', amount: .14, at: .2, for: 3, pivot: handle}]},
            above: [2700,1022], below: [2680,1322], says: []}
        ],
        toys: [{id: 'full-bucket', x: 2985, y: 1230, width: 180, height: 180, move: 'overflow'}],
        idle: [{layers: ['full-bucket'], sway: .025, every: 2.3, pivot: full}],
        moves: {
          // One more drop will fit. No, it will not.
          overflow: {length: 2.8, steps: [{layers: ['full-bucket'], do: 'drift', at: 0, for: 2.6, pivot: full, amount: path([0],[.12,0,0,0,.92],[.28,0,-20,-.12,1.12],[.42,0,0,.1,.96],[.58,0,-10,-.07,1.06],[.76,0,0,.04],[1])}]},
          splash: {length: 2.8, steps: [{layers: ['puddle-bucket'], do: 'drift', at: 0, for: 2.4, pivot: handle, amount: path([0],[.18,0,0,-.55],[.4,0,0,.5],[.6,0,0,-.3],[.8,0,0,.15],[1])}, ...again([.2,1.3], {layers: walker, do: 'hop', amount: 34, for: .8, pivot: soles})]}
        }
      }
    ]
  };
})());
