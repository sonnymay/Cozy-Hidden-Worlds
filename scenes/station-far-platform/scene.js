// Scene 3 · The Train Station. This is the far platform, at its real place in the
// full 4608 x 3072 station, on the left of the Sleeper's track. Everything outside it
// is only the approved sketch for now. The room has a world of its own until the
// station's rooms are joined. Its pictures live in ../train-station/far-platform.
addScene((() => {
  const part = number => ({id: 'far-platform-'+number, place: 'far-platform', layers: 'station-far-platform/far-platform-'+number, x: 900, y: 2370, scale: .5, sharp: 1.5});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  const seal = ['beach-seal','sunny-drink','seal-flipper'], towel = [335,1022], glass = [405,905];
  // Everything on the washing line hangs from its own peg.
  const hung = [['hung-1',[178,650]],['hung-2',[224,660]],['hung-3',[270,668]],['hung-4',[352,668]],['hung-5',[440,658]],['hung-6',[490,646]]], cuff = [440,668];
  const walrus = ['laundry-walrus','laundry-basket'], boots = [640,950], basket = [782,948];
  const gorilla = ['chair-gorilla','gorilla-book','gorilla-fingers-far','gorilla-fingers-near'], chair = [1018,1020], book = [932,830], snack = [960,850];
  const camel = ['tent-camel','camel-tent'], hooves = [1385,912], back = [1430,880];
  const newt = ['toasty-newt','marshmallow','newt-paw-near','newt-paw-far'], toes = [1420,972], grip = [1470,900], fire = ['fire-base','fire-flames'], embers = [1690,925], star = [1690,742];
  const cook = ['soup-warthog','ladle','warthog-hand-far','warthog-hand-near'], feet = [2010,948], wrist = [1905,785], bowl = [1878,1010], bubble = [1878,850];
  const toucan = ['story-toucan','toucan-kettle'], claws = [2235,1028], cream = [2373,1026];
  const kettle = ['kettle-pot','kettle-lid'], stove = [2060,1036], rim = [2063,970];
  const hammock = ['orangutan-hammock','hammock-orangutan','hammock-front'], hook = [2586,380];
  const emu = ['lost-emu','signpost'], legs = [2700,1020], sign = [2843,1012], hinge = [2446,970];
  const breeze = (at, length, far) => hung.map(([layer, pivot], i) => ({layers: [layer], do: 'shake', amount: far*(i===3 ? .5 : 1), at: at+i*.06, for: length, pivot}));
  const swing = (length, far) => ({layers: hammock, do: 'drift', at: 0, for: length, pivot: hook, amount: path([0],[.12,0,0,far],[.3,0,0,-far],[.48,0,0,far*.8],[.65,0,0,-far*.6],[.82,0,0,far*.3],[1])});

  return {
    id: 'station-far-platform',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/station-far-platform/whole.webp',
    small: 'station-far-platform/small',
    arrival: {x: 1640, y: 2740, across: 1500},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Any day now…', start: 'Tap the camel.',
      instructions: 'The far platform of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Shh…', allFound: 'All three found!', allThanks: 'Best camp ever. Day nine!'
    },
    places: [{id: 'far-platform', name: 'Far platform', x: 1640, y: 2707, width: 1480, height: 674, spots: [[1120,2780],[1500,2780],[1890,2780],[2200,2780]]}],
    tasks: [
      {find: 'hammock-orangutan', label: 'Find the napper', tag: ['Sleepy','napper'], clue: 'Who naps above the floor?', tip: 'Look between two lamps.'}
    ],
    lookalikes: [
      {x: 868, y: 545, width: 70, height: 100, guest: 'chair-gorilla', line: 'That banana lights up. Hm.'}
    ].map(item => ({...item, x: 900+item.x/2, y: 2370+item.y/2, width: item.width/2, height: item.height/2})),
    // The hammock goes high, a star comes out of the fire, and everybody whispers.
    ending: {
      piece: 'far-platform-5', move: 'dream', duration: 7.4, hearts: [[2500,560]],
      then: [{at: .5, piece: 'far-platform-3', move: 'spark'}, {at: 1.2, piece: 'far-platform-4', move: 'hush'}, {at: 1.8, piece: 'far-platform-2', move: 'hush'}, {at: 2.2, piece: 'far-platform-1', move: 'hush'}],
      look: [{at: 0, x: 2180, y: 2740, near: 1.1}, {at: 5, x: 2180, y: 2740, near: 1.1}, {at: 6.6, x: 2000, y: 2740, near: 1}],
      cues: [{at: .3, chord: [55,59,62]}, {at: 4.6, chord: [79], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 1640, y: 2760, near: 1}]},
    postcard: {
      image: 'scenes/station-far-platform/postcard.webp', alt: 'A small orangutan in striped pyjamas sleeps in a hammock between two lamp posts.',
      headline: 'Shh…', text: 'Day nine. Still cozy.', download: 'Far-Platform.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: hung.map(([layer, pivot], i) => ({layers: i===4 ? [layer,'shell-in-sock','sand-left'] : [layer], sway: i===3 ? .025 : .06, every: 2.3+i*.27, pivot})),
        characters: [
          {id: 'beach-seal', name: 'Beach seal', x: 320, y: 890, r: 175, face: [150,760,220,170], layers: seal, hangs: ['sunny-drink'], shadow: 'seal-shadow', tap: 'sip',
            pace: .9, spring: .5, feet: towel,
            // Roll to this side. Roll to that side. Lovely.
            habit: {every: 5.2, first: 1.1, steps: [{layers: seal, do: 'drift', at: 0, for: 4, pivot: towel, amount: path([0],[.2,0,0,-.055,1.02],[.45,0,0,.045],[.7,0,0,-.055,1.02],[1])}, {layers: ['sunny-drink'], do: 'shake', amount: .08, at: .4, for: 3, pivot: glass}]},
            hold: [440,810,54], above: [270,745], below: [330,1046], says: ['Is this the beach train?']}
        ],
        finds: [
          {id: 'seashell', name: 'Seashell', x: 452, y: 665, r: 48, size: 54, reaction: 'beach-seal', glad: 'listen', watch: ['beach-seal'],
            cover: {name: 'washing line', closed: 'shell-in-sock', open: 'sand-left'},
            riddle: 'Hold me and hear the sea.', hint: 'Check the washing line.', thanks: 'The beach! I found the beach!'}
        ],
        toys: [{id: 'washing-line', x: 250, y: 700, width: 220, height: 90, move: 'wash'}],
        moves: {
          wash: {length: 2.8, steps: breeze(0,2.4,.42)},
          // Mmm. Slurp. The hat goes up a little.
          sip: {length: 2.6, steps: [{layers: ['sunny-drink'], do: 'drift', at: 0, for: 2, pivot: glass, amount: path([0],[.3,-26,-12,-.2],[.65,-26,-12,-.2],[1])}, {layers: seal, do: 'lean', amount: .05, at: .3, for: 1.3, pivot: towel}, {layers: seal, do: 'hop', amount: 20, at: 1.8, for: .7, pivot: towel}]},
          // Shhh, shhh, says the shell. The whole towel goes up and down like a wave.
          listen: {length: 5.4, pocket: {at: 0, for: 5}, show: [{layer: 'shell-ear', at: .2, for: 4.7}],
            steps: [{layers: [...seal,'shell-ear'], do: 'drift', at: .3, for: 4.4, pivot: towel, amount: path([0],[.12,-14,-26,-.09],[.28,14,0,.07],[.42,-14,-30,-.09],[.58,14,0,.07],[.72,-14,-30,-.09],[.88,8,0,.04],[1])}, ...breeze(.4,4,.3)]},
          hush: {length: 2, steps: [{layers: seal, do: 'lean', amount: .06, at: 0, for: 1.8, pivot: towel}]}
        }
      },
      {
        ...part(2),
        idle: [{layers: ['moon-lamp'], sway: .06, every: 3.7, pivot: [883,442]}],
        characters: [
          {id: 'laundry-walrus', name: 'Laundry aunt', x: 660, y: 760, r: 150, face: [560,610,200,170], layers: walrus, hangs: ['laundry-basket'], shadow: 'walrus-shadow', tap: 'fold',
            spring: .4, feet: boots,
            // Is that him? No. Is that him? No.
            habit: {every: 6.3, first: 2.6, steps: [{layers: ['laundry-walrus'], do: 'drift', at: 0, for: 4.4, pivot: boots, amount: path([0],[.15,0,0,.06],[.38,0,0,.06],[.52,0,0,-.055],[.76,0,0,-.055],[1])}, {layers: ['laundry-basket'], do: 'squash', amount: .05, at: 1.2, for: 1.2, pivot: basket}]},
            above: [660,600], below: [660,970], says: ['He never calls. He whistles.']},
          {id: 'chair-gorilla', name: 'Deck-chair gorilla', x: 1020, y: 830, r: 160, face: [900,645,230,170], layers: gorilla, hangs: ['gorilla-book'], shadow: 'gorilla-shadow', tap: 'rock',
            pace: .8, spring: .3, feet: chair,
            // A very good page. The chair rocks along.
            habit: {every: 4.9, first: .7, steps: [{layers: gorilla, do: 'drift', at: 0, for: 3.8, pivot: chair, amount: path([0],[.25,0,0,-.05],[.5,0,0,.04],[.75,0,0,-.05],[1])}, {layers: ['gorilla-book'], do: 'shake', amount: .07, at: 1.4, for: 1, pivot: book}]},
            hold: [905,760,56], above: [1010,640], below: [1018,1044], says: ['No rush. I brought a chair.']}
        ],
        finds: [
          {id: 'banana', name: 'Banana', x: 1087, y: 487, r: 54, size: 56, reaction: 'chair-gorilla', glad: 'munch', watch: ['chair-gorilla'],
            cover: {name: 'little flags', closed: 'banana-flag', open: 'yellow-flag'},
            riddle: 'I wear a coat. You peel it.', hint: 'Check the little flags.', thanks: 'I saved you half. Oh. Oops.'}
        ],
        moves: {
          fold: {length: 2.6, steps: [{layers: ['laundry-basket'], do: 'drift', at: 0, for: 2.2, pivot: basket, amount: path([0],[.2,0,-46,-.08],[.4,0,0,0,1.03],[.55,0,-30,.08],[.75],[1])}, {layers: ['laundry-walrus'], do: 'hop', amount: 18, at: .3, for: .8, pivot: boots}, {layers: ['laundry-walrus'], do: 'nod', amount: .05, at: 1.2, for: 1.2, pivot: boots}]},
          rock: {length: 3, steps: [{layers: gorilla, do: 'drift', at: 0, for: 2.9, pivot: chair, amount: path([0],[.16,0,0,.13],[.34,0,0,-.11],[.52,0,0,.09],[.7,0,0,-.06],[.86,0,0,.03],[1])}]},
          // One bite. It is all gone. Would you like the peel?
          munch: {length: 5.8, pocket: {at: 0, for: 5.4}, show: [{layer: 'banana-half', at: .3, for: 2}, {layer: 'banana-peel', at: 2.4, for: 3}],
            steps: [{layers: ['banana-half'], do: 'drift', at: .3, for: 2.1, pivot: snack, amount: path([0,-10,20,0,.4],[.2],[.55],[.8,34,-46,.25],[1,44,-60,.3,.7])}, {layers: ['gorilla-book'], do: 'drift', at: 0, for: 5.6, pivot: book, amount: path([0],[.06,6,60,.1,.9],[.93,6,60,.1,.9],[1])},
              {layers: gorilla, do: 'drift', at: 1.8, for: 3.8, pivot: chair, amount: path([0],[.08,0,0,.05],[.16,0,0,0,1.04],[.24,0,0,0,1],[.32,0,0,0,1.03],[.4],[.55,0,0,-.08],[.85,0,0,-.08],[1])}, {layers: ['banana-peel'], do: 'drift', at: 2.4, for: 3, pivot: snack, amount: path([0,0,0,0,.6],[.12],[.35],[.5,-70,-6,-.15],[.88,-70,-6,-.15],[1,-70,0,0,.5])}]},
          hush: {length: 2, steps: [{layers: gorilla, do: 'lean', amount: -.05, at: 0, for: 1.8, pivot: chair}, {layers: ['laundry-walrus'], do: 'lean', amount: .06, at: .1, for: 1.8, pivot: boots}]}
        }
      },
      {
        ...part(3),
        idle: [{layers: ['fire-flames'], sway: .05, every: .9, pivot: embers}],
        characters: [
          {id: 'tent-camel', name: 'Tent camel', x: 1330, y: 730, r: 155, face: [1185,590,230,180], layers: camel, hangs: ['camel-tent'], shadow: 'camel-shadow', tap: 'pop',
            pace: 1.1, spring: .5, feet: hooves,
            // Is it still there? It is still there.
            habit: {every: 5.8, first: 3.3, steps: [{layers: camel, do: 'drift', at: 0, for: 3.6, pivot: hooves, amount: path([0],[.2,-16,0,-.035],[.4,16,0,.035],[.6,-16,0,-.035],[.8,10,0,.02],[1])}, {layers: ['camel-tent'], do: 'shake', amount: .05, at: .3, for: 3, pivot: back}]},
            above: [1310,580], below: [1385,934], says: []},
          {id: 'toasty-newt', name: 'Toasting newt', x: 1415, y: 885, r: 105, face: [1335,785,150,120], layers: newt, hangs: ['marshmallow'], shadow: 'newt-shadow', tap: 'toast',
            pace: 1.3, spring: .7, feet: toes,
            // Not too brown. Turn it. Turn it.
            habit: {every: 4.3, first: 2.1, steps: [{layers: ['marshmallow'], do: 'drift', at: 0, for: 3.4, pivot: grip, amount: path([0],[.2,0,0,-.1],[.45,0,0,.05],[.7,0,0,-.1],[1])}, ...again([.3,1.6], {layers: ['toasty-newt','newt-paw-near','newt-paw-far'], do: 'stretch', amount: .07, for: 1.1, pivot: toes})]},
            above: [1420,775], below: [1420,994], says: []}
        ],
        finds: [
          {id: 'wind-chime', name: 'Wind chime', x: 1789, y: 700, r: 56, size: 84, reaction: 'soup-warthog', glad: 'taste', watch: ['soup-warthog'],
            cover: {name: 'flower box', closed: 'hanging-chime', open: 'flower-up'},
            riddle: 'I sing when the wind blows.', hint: 'Check the flower box.', thanks: 'A dinner bell! Soup’s ready!'}
        ],
        toys: [{id: 'campfire', x: 1690, y: 965, width: 220, height: 120, move: 'spark'}],
        moves: {
          // Crackle, crackle… a star!
          spark: {length: 3.6, show: [{layer: 'fire-star', at: .5, for: 2.8}], steps: [{layers: fire, do: 'squash', amount: .05, at: 0, for: .6, pivot: [1690,1028]}, {layers: ['fire-flames'], do: 'stretch', amount: .3, at: .3, for: 1.4, pivot: embers},
            {layers: ['fire-star'], do: 'drift', at: .5, for: 2.8, pivot: star, amount: path([0,0,170,0,.4],[.25,24,-60,.8,1.7],[.55,-24,-230,2.2,2.4],[.85,20,-400,3.6,2],[1,10,-460,4.4,.2])}]},
          // Fffp. The tent falls down. Pop! The tent is up.
          pop: {length: 3.4, steps: [{layers: ['camel-tent'], do: 'drift', at: 0, for: 3.2, pivot: back, amount: path([0],[.2,0,34,0,.86,1.1],[.45,0,34,0,.86,1.1],[.55,0,-40,.08,1.14],[.68,0,0,-.05,.98],[.8,0,0,.03,1.02],[1])}, {layers: ['tent-camel'], do: 'squash', amount: .05, at: .2, for: 1.2, pivot: hooves}, {layers: camel, do: 'hop', amount: 46, at: 1.7, for: .8, pivot: hooves}]},
          toast: {length: 2.8, steps: [{layers: ['marshmallow'], do: 'drift', at: 0, for: 2.6, pivot: grip, amount: path([0],[.2,0,0,-.34],[.42,0,0,.06],[.6,0,0,-.22],[.8,0,0,.04],[1])}, ...again([.2,1.1], {layers: newt, do: 'hop', amount: 26, for: .7, pivot: toes})]}
        }
      },
      {
        ...part(4),
        characters: [
          {id: 'soup-warthog', name: 'Soup warthog', x: 1990, y: 790, r: 150, face: [1860,600,230,180], layers: cook, hangs: ['ladle'], shadow: 'warthog-shadow', tap: 'stir',
            spring: .5, feet,
            // Stir, stir, sniff.
            habit: {every: 5.5, first: 1.7, steps: [{layers: ['ladle'], do: 'shake', amount: .07, at: 0, for: 2.4, pivot: wrist}, {layers: cook, do: 'drift', at: 0, for: 4, pivot: feet, amount: path([0],[.15,0,0,-.05],[.3,0,0,.03],[.45,0,0,-.05],[.6,0,0,.03],[.8,0,0,-.07],[1])}]},
            hold: [1888,690,58], above: [1990,600], below: [2000,966], says: ['Soup’s on! It’s day nine.']},
          {id: 'story-toucan', name: 'Old toucan', x: 2215, y: 885, r: 145, face: [2110,735,240,160], layers: toucan, hangs: ['toucan-kettle'], shadow: 'toucan-shadow', tap: 'tell',
            pace: .9, spring: .6, feet: claws,
            // A story needs both wings. This one has the big wind in it.
            habit: {every: 6.1, first: 4.2, steps: [{layers: ['story-toucan'], do: 'drift', at: 0, for: 4.4, pivot: claws, amount: path([0],[.14,0,0,.07],[.3,0,0,-.06],[.46,0,0,.07],[.62,0,0,-.06],[.8,0,0,.05,1.03],[1])}]},
            above: [2225,735], below: [2235,1050], says: ['Once, long ago, one was early.']}
        ],
        toys: [{id: 'kettle', x: 2060, y: 985, width: 120, height: 110, move: 'boil'}],
        moves: {
          // The lid cannot stay down.
          boil: {length: 3, steps: [{layers: kettle, do: 'shake', amount: .05, at: 0, for: 2.6, pivot: stove}, {layers: ['kettle-lid'], do: 'drift', at: .2, for: 2.6, pivot: rim, amount: path([0],[.12,-4,-34,-.3],[.24],[.36,6,-52,.35],[.48],[.62,-4,-74,-.4],[.76],[.86,0,-18,.15],[1])}]},
          stir: {length: 2.8, steps: [{layers: ['ladle'], do: 'shake', amount: .2, at: 0, for: 2.2, pivot: wrist}, {layers: cook, do: 'shake', amount: .04, at: 0, for: 2.2, pivot: feet}, {layers: ['soup-bowl'], do: 'squash', amount: .07, at: .4, for: 1, pivot: bowl}, {layers: ['soup-bowl'], do: 'stretch', amount: .08, at: 1.4, for: 1, pivot: bowl}]},
          // Ding, ding! Dinner… and the soup blows a bubble as big as the pot.
          taste: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'soup-bubble', at: 1.2, for: 3.9}],
            steps: [{layers: cook, do: 'shake', amount: .05, at: .2, for: 1.6, pivot: feet}, {layers: ['soup-bowl'], do: 'shake', amount: .06, at: .2, for: 2.6, pivot: bowl}, {layers: ['soup-bubble'], do: 'drift', at: 1.2, for: 3.9, pivot: bubble, amount: path([0,0,30,0,.12],[.2,0,10,0,.5],[.4,0,-40,.05,1.15],[.55,-10,-110,-.06,1.1],[.8,16,-260,.08,1.15],[.94,0,-330,0,1.2],[1,0,-345,0,.05])},
              {layers: cook, do: 'lean', amount: -.07, at: 2.4, for: 2.2, pivot: feet}, {layers: cook, do: 'hop', amount: 30, at: 4.8, for: .7, pivot: feet}]},
          tell: {length: 3.2, steps: [{layers: ['story-toucan'], do: 'drift', at: 0, for: 3, pivot: claws, amount: path([0],[.12,0,0,0,.95],[.28,0,-20,.12,1.07],[.45,0,0,-.12,1.02],[.6,0,-20,.12,1.07],[.78,0,0,-.06],[1])}, {layers: ['toucan-kettle'], do: 'hop', amount: 30, at: 1.2, for: .8, pivot: cream}]},
          hush: {length: 2, steps: [{layers: cook, do: 'lean', amount: .05, at: 0, for: 1.8, pivot: feet}, {layers: toucan, do: 'lean', amount: .05, at: .2, for: 1.8, pivot: claws}]}
        }
      },
      {
        ...part(5),
        characters: [
          {id: 'hammock-orangutan', name: 'Hammock orangutan', x: 2540, y: 640, r: 170, face: [2400,500,220,190], layers: hammock, tap: 'dream',
            pace: .7, spring: .3, feet: hook,
            // To and fro. Nothing to wait for.
            habit: {every: 6.7, first: .3, steps: [swing(6.2,.05)]},
            above: [2520,480], below: [2560,850], says: []},
          {id: 'lost-emu', name: 'Lost emu', x: 2690, y: 870, r: 125, face: [2620,700,200,140], layers: emu, hangs: ['signpost'], shadow: 'emu-shadow', tap: 'turn',
            spring: .5, feet: legs,
            // This way? That way?
            habit: {every: 5, first: 2.9, steps: [{layers: ['lost-emu'], do: 'drift', at: 0, for: 3.6, pivot: legs, amount: path([0],[.2,-10,0,-.06],[.4,-10,0,-.06],[.55,10,0,.06],[.8,10,0,.06],[1])}, {layers: ['signpost'], do: 'shake', amount: .06, at: 1.6, for: 1.2, pivot: sign}]},
            above: [2700,690], below: [2720,1042], says: ['Is this the other platform?']}
        ],
        toys: [{id: 'crossing-gate', x: 2510, y: 945, width: 180, height: 130, move: 'bow'}],
        moves: {
          // Good evening. Good evening. Good evening.
          bow: {length: 3.2, steps: [{layers: ['gate-bar'], do: 'drift', at: 0, for: 3, pivot: hinge, amount: path([0],[.16,0,0,-.5],[.32,0,0,.16],[.45,0,0,.16],[.62,0,0,-.35],[.78,0,0,.1],[1])}]},
          turn: {length: 3, steps: [{layers: ['signpost'], do: 'drift', at: 0, for: 2.6, pivot: sign, amount: path([0],[.15,0,0,0,1,.1],[.3,0,0,0,1,-1],[.45,0,0,0,1,.1],[.6],[.75,0,0,0,1,-1],[.9],[1])}, {layers: ['lost-emu'], do: 'stretch', amount: .09, at: .5, for: 1, pivot: legs}, {layers: ['lost-emu'], do: 'shake', amount: .05, at: 1.5, for: 1.3, pivot: legs}]},
          dream: {length: 6.4, steps: [swing(6.2,.15)]}
        }
      }
    ]
  };
})());
