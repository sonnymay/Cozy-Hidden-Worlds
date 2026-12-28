// Scene 3 · The Train Station. This is the flower arcade, at its real place in the full
// 4608 x 3072 station, under the café corner. Everything outside it is only the
// approved sketch for now. The room has a world of its own until the station's rooms
// are joined. Its pictures live in ../train-station/flower-arcade, described there.
addScene((() => {
  const part = number => ({id: 'arcade-'+number, place: 'flower-arcade', layers: 'flower-arcade/arcade-'+number, x: 3080, y: 1585, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));
  // A butterfly flaps by getting narrow and wide again.
  const flaps = (layer, pivot, at, length, wings = 5) => again(Array.from({length: wings}, (_, i) => at+i*length/wings), {layers: [layer], do: 'squash', amount: -.3, for: length/wings, pivot});

  const alpaca = ['alpaca-flower','grazing-alpaca'], mouth = [293,602], hooves = [415,812];
  const bull = ['nervous-bull','teacup'], stand = [668,808];
  const poodle = ['perfume-bottle','perfume-poodle'], toes = [925,812];
  const hamster = ['hamster-pot','hamster-pot-front','flower-pot-hamster'], inside = ['flower-pot-hamster'], rim = [1236,690], pot = [1236,819];
  // The bell is a piece of its own and goes wherever the bicycle goes.
  const bike = ['bicycle-bulldog','bike-bell'], ride = [...bike,'bike-shadow'], wheels = [2235,765];
  const flock = [['big-butterfly',[1701,590]],['blue-butterfly',[1774,520]],['pink-butterfly',[1839,540]]];
  const donkey = [...flock.map(([id]) => id),'butterfly-donkey'];
  const aardvark = ['sneezing-aardvark','checked-hanky'], paws = [2545,818], hanky = [2430,630];
  // Two pictures of him: tucked into the pot, and up with both paws free. They swap.
  const up = ['hedgehog-pot','hedgehog-out'], hedgehog = [...up,'cactus-hedgehog'], base = [2791,824], hug = ['hug-cactus'], hugged = [2869,751];
  const swap = (at, length) => ({show: up.map(layer => ({layer, at, for: length})), hide: [{layer: 'cactus-hedgehog', at, for: length}]});
  const pots = ['1','closed','3'].map((n, i) => ({layers: n==='closed' ? ['pot-closed','pot-open'] : ['pot-'+n], pivot: [948+i*82,404]}));
  const little = [['coral',[1089,489]],['sky',[1060,500]],['lemon',[1116,502]]];
  const petals = [[1,[1516,790]],[2,[1492,812]],[3,[1533,814]]];
  const storm = [[-330,-150],[-560,-40],[-760,-230],[-980,-90],[-1240,-250],[-1500,-60],[-1800,-210],[-2140,-120]];

  return {
    id: 'flower-arcade',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/flower-arcade/whole.webp',
    small: 'flower-arcade/small',
    arrival: {x: 3820, y: 1795, across: 2100},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Watering the tulips…', start: 'Tap the little cactuses.',
      instructions: 'The flower arcade of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Aah… aah…', allFound: 'All three found!', allThanks: 'Flowers for everybody!'
    },
    places: [{id: 'flower-arcade', name: 'Flower arcade', x: 3820, y: 1795, width: 1480, height: 420, spots: [[3420,1795],[3820,1795],[4220,1795]]}],
    tasks: [
      {find: 'sneezing-aardvark', label: 'Find the sneezy guest', tag: ['Sneezy','guest'], clue: 'Who says aah… aah…?', tip: 'Look for the checked hanky.'}
    ],
    lookalikes: [
      {x: 1048, y: 716, width: 76, height: 90, guest: 'flower-pot-hamster', line: 'That one is much too big!'},
      {x: 822, y: 494, width: 90, height: 80, guest: 'grazing-alpaca', line: 'Only roses. I ate one.'}
    ].map(item => ({...item, x: 3080+item.x/2, y: 1585+item.y/2, width: item.width/2, height: item.height/2})),
    // A bell rings, and every butterfly in the room goes for a little flight.
    relays: {bells: {every: 1.1, alone: 19, moves: [['arcade-2','ring'],['arcade-4','flutter']]}},
    // The biggest sneeze at the station. Petals everywhere, and everybody shakes.
    ending: {
      piece: 'arcade-5', move: 'sneeze', duration: 8.5, hearts: [[2562,480]],
      then: [{at: 3.2, piece: 'arcade-4', move: 'gust'}, {at: 3.7, piece: 'arcade-3', move: 'gust'}, {at: 4.1, piece: 'arcade-2', move: 'gust'}, {at: 4.6, piece: 'arcade-1', move: 'gust'}],
      look: [{at: 0, x: 4330, y: 1800, near: 1.15}, {at: 3, x: 4330, y: 1800, near: 1.15}, {at: 5.6, x: 3620, y: 1795, near: 1}, {at: 7.6, x: 4240, y: 1800, near: 1}],
      cues: [{at: .5, chord: [67,71]}, {at: 3, chord: [67,71,74,79], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 3820, y: 1795, near: 1}]},
    postcard: {
      image: 'scenes/flower-arcade/postcard.webp', alt: 'An aardvark sneezes into a checked hanky and petals fly past a bulldog on a flowery bicycle.',
      headline: 'Bless you!', text: 'The flowers are fine. Mostly.', download: 'Flower-Arcade.webp'
    },
    pieces: [
      {
        ...part(1),
        characters: [
          {id: 'grazing-alpaca', name: 'Grazing alpaca', x: 390, y: 650, r: 150, face: [275,490,170,170], layers: alpaca, shadow: 'alpaca-shadow', tap: 'munch',
            act: 'sway', pace: .95, spring: .7, feet: hooves,
            // Chew, chew. Look at the tulips. Chew.
            habit: {every: 5.9, first: 1.1, steps: [...again([0,.6,1.2], {layers: ['alpaca-flower'], do: 'lean', amount: .16, for: .6, pivot: mouth}), {layers: alpaca, do: 'lean', amount: -.07, at: 2, for: 2.8, pivot: hooves}, ...again([2.6,3.2,3.8], {layers: ['alpaca-flower'], do: 'lean', amount: .16, for: .6, pivot: mouth})]},
            hold: [345,506,46], above: [350,480], below: [410,828], says: ['I’ll take these. I took these.']}
        ],
        finds: [
          {id: 'strawberry', name: 'Strawberry', x: 150, y: 686, r: 60, size: 52, reaction: 'grazing-alpaca', glad: 'hat', watch: ['grazing-alpaca'],
            cover: {name: 'red tulip', closed: 'tulip-closed', open: 'tulip-open'},
            riddle: 'I wear my seeds outside.', hint: 'Look in the red tulips.', thanks: 'Oh! I nearly ate a tulip.'}
        ],
        toys: [{id: 'tulips', x: 100, y: 765, width: 200, height: 110, move: 'tulips'}],
        moves: {
          tulips: once(['tulip-tub','tulip-closed','tulip-open'], 'squash', .13, 1.5, [122,819]),
          gust: {length: 2, steps: [{layers: ['tulip-tub','tulip-closed','tulip-open'], do: 'lean', amount: -.07, at: 0, for: 1.6, pivot: [122,819]}, {layers: alpaca, do: 'lean', amount: -.1, at: .2, for: 1.7, pivot: hooves}]},
          // In it goes, stem and all. Oh, here is another one.
          munch: {length: 3.6, steps: [{layers: ['alpaca-flower'], do: 'drift', at: 0, for: 3.6, pivot: mouth, amount: path([0],[.12,0,0,.2,.8],[.2,0,0,-.2,.6],[.28,0,0,.2,.4],[.36,2,0,-.2,.2],[.42,4,0,0,.04],[.72,4,0,0,.04],[.82,0,0,0,1.2],[.9,0,0,0,.95],[1])},
            ...again([0,.45,.9,1.35], {layers: alpaca, do: 'squash', amount: .045, for: .5, pivot: hooves}), {layers: alpaca, do: 'hop', amount: 16, at: 2.4, for: 1.1, pivot: hooves}]},
          // A strawberry for a hat. Very smart. And then a tulip anyway.
          hat: {length: 4.4, steps: [{layers: alpaca, do: 'shake', amount: .035, at: 0, for: 1.3, pivot: hooves}, {layers: alpaca, do: 'lean', amount: -.17, at: 1.4, for: 2.4, pivot: hooves}, {layers: ['tulip-tub'], do: 'shake', amount: .03, at: 2, for: 1.2, pivot: [122,819]}, ...again([2,2.4,2.8], {layers: ['alpaca-flower'], do: 'lean', amount: .2, for: .4, pivot: mouth})]}
        }
      },
      {
        ...part(2),
        idle: [...pots.map((p, i) => ({...p, sway: .06, every: 3.1+i*.45})), ...little.map(([n, pivot], i) => ({layers: ['butterfly-'+n], sway: .12, rise: 3, every: 1.3+i*.25, pivot}))],
        characters: [
          {id: 'nervous-bull', name: 'Nervous bull', x: 656, y: 655, r: 135, face: [545,490,240,190], layers: bull, hangs: ['teacup'], shadow: 'bull-shadow', tap: 'wobble',
            act: 'sway', pace: 1.2, spring: .5, feet: stand,
            // A big bull, a tiny cup, and a lot of china wobbles.
            habit: {every: 5.2, first: 2.6, steps: [{layers: bull, do: 'shake', amount: .028, at: 0, for: 1.8, pivot: stand}, {layers: ['teacup'], do: 'shake', amount: .16, at: .1, for: 1.8, pivot: [762,674]}, {layers: ['teacup'], do: 'hop', amount: 9, at: .2, for: 1.2, pivot: [762,674]}, {layers: bull, do: 'lean', amount: .06, at: 2.4, for: 2.2, pivot: stand}]},
            above: [660,480], below: [668,828], says: ['Don’t spill. Don’t spill.']},
          {id: 'perfume-poodle', name: 'Perfume poodle', x: 932, y: 660, r: 130, face: [830,490,190,190], layers: poodle, shadow: 'poodle-shadow', tap: 'spray',
            act: 'sway', pace: 1.05, feet: toes,
            // Sniff. Sniff. Divine.
            habit: {every: 6.6, first: 4.8, steps: [...again([0,.7], {layers: poodle, do: 'stretch', amount: .045, for: .7, pivot: toes}), {layers: poodle, do: 'lean', amount: -.075, at: 1.6, for: 2.6, pivot: toes}, {layers: poodle, do: 'lean', amount: .05, at: 4.3, for: 1.9, pivot: toes}]},
            above: [932,485], below: [925,828], says: []}
        ],
        finds: [
          {id: 'little-can', name: 'Little watering can', x: 1030, y: 456, r: 54, size: 54, reaction: 'flower-pot-hamster', glad: 'shower', watch: ['flower-pot-hamster'],
            cover: {name: 'hanging flower pot', closed: 'pot-closed', open: 'pot-open'},
            riddle: 'I make my own rain.', hint: 'Check the hanging flower pots.', thanks: 'Showers for flowers!'}
        ],
        toys: [
          {id: 'counter-bell', x: 1096, y: 548, width: 92, height: 70, move: 'ring', relay: 'bells'},
          {id: 'west-pot', x: 948, y: 462, width: 70, height: 90, move: 'sway'},
          {id: 'east-pot', x: 1114, y: 454, width: 70, height: 74, move: 'sway'}
        ],
        moves: {
          sway: {length: 2, steps: pots.map((p, i) => ({...p, do: 'shake', amount: .3, at: i*.14, for: 1.6}))},
          gust: {length: 2.6, steps: [...pots.map((p, i) => ({...p, do: 'shake', amount: .55, at: .3-i*.12, for: 2.1})), {layers: poodle, do: 'lean', amount: -.1, at: .2, for: 1.7, pivot: toes}, {layers: bull, do: 'shake', amount: .035, at: .5, for: 1.8, pivot: stand}, {layers: ['teacup'], do: 'drift', at: .5, for: 2, pivot: [762,674], amount: path([0],[.25,-10,-70,-.5],[.5,6,-90,.5],[.75,0,-10,.1],[1])}]},
          // Whoops, the cup. Got it. Not a drop.
          wobble: {length: 3.4, steps: [{layers: bull, do: 'shake', amount: .045, at: 0, for: 1.5, pivot: stand}, {layers: ['teacup'], do: 'drift', at: .3, for: 2.5, pivot: [762,674], amount: path([0],[.12,0,-12,-.2],[.35,14,-130,.5],[.5,10,-150,.9],[.72,2,-20,.2],[.8,0,6],[.9,0,-5],[1])}, {layers: ['nervous-bull'], do: 'stretch', amount: .06, at: .8, for: 1.5, pivot: stand}, {layers: bull, do: 'squash', amount: .06, at: 2.3, for: 1, pivot: stand}]},
          // Pfff. A cloud, and every butterfly wants to be in it.
          spray: {length: 3.6, then: [{at: .9, piece: 'arcade-2', move: 'ring'}], steps: [{layers: ['perfume-bottle'], do: 'squash', amount: .12, at: .1, for: 1, pivot: [1040,646]}, {layers: poodle, do: 'lean', amount: -.08, at: .3, for: 2.6, pivot: toes},
            {layers: ['perfume-puff'], do: 'drift', at: .25, for: 2.6, pivot: [1022,585], amount: path([0,0,0,0,.3],[.2,10,-40,.1,1.7],[.55,24,-92,-.1,2.7],[.85,14,-134,.1,2.9],[1,18,-150,.1,.1])}], show: [{layer: 'perfume-puff', at: .25, for: 2.6}]},
          // Ding! Off they go.
          ring: {length: 3.2, steps: [{layers: ['counter-bell'], do: 'shake', amount: .16, at: 0, for: 1.4, pivot: [1090,581]}, {layers: ['counter-bell'], do: 'squash', amount: .12, at: 0, for: .9, pivot: [1090,581]},
            ...[[-120,-60],[-40,-120],[70,-90]].flatMap(([x, y], i) => [{layers: ['butterfly-'+['sky','coral','lemon'][i]], do: 'drift', at: .1+i*.12, for: 2.8, pivot: little[[1,0,2][i]][1], amount: path([0],[.2,x*.5,y,-.3,1.5],[.45,x,y*.6,.3,1.7],[.7,x*.4,y*1.1,-.2,1.5],[1])}])]}
        }
      },
      {
        ...part(3),
        characters: [
          {id: 'flower-pot-hamster', name: 'Hamster in the flower pot', x: 1236, y: 680, r: 135, face: [1165,540,140,130], layers: hamster, shadow: 'hamster-shadow', tap: 'duck',
            act: 'sway', pace: 1.3, spring: .3, feet: pot,
            // Down. Up! Is anybody there?
            habit: {every: 4.9, first: 3.6, steps: [{layers: inside, do: 'drift', at: 0, for: 3.4, pivot: rim, amount: path([0],[.2,0,0,0,.8,1.04],[.45,0,0,0,.8,1.04],[.6,0,0,0,1.09,.98],[.75,0,0,.05,1.06],[.88,0,0,-.05,1.03],[1])}, {layers: hamster, do: 'shake', amount: .03, at: 3.5, for: 1.2, pivot: pot}]},
            hold: [1298,664,66], above: [1236,500], below: [1236,832], says: ['My garden has a ladder.']}
        ],
        toys: [
          {id: 'fountain', x: 1478, y: 560, width: 250, height: 190, move: 'splash'},
          {id: 'petals', x: 1450, y: 735, width: 150, height: 150, move: 'petals'}
        ],
        moves: {
          // Plip, plop, plip.
          splash: {length: 1.9, steps: [[-70,-150,0],[30,-210,.15],[90,-140,.3]].map(([x, y, at], i) => ({layers: ['splash-'+(i+1)], do: 'ride', at, for: 1.5, pivot: [1420+i*64,655], amount: path([0,0,0,0,.4],[.25,x*.4,y*.8,0,1.3],[.42,x*.65,y,0,1.4],[.65,x*.9,y*.55,0,1.3],[.95,x*1.1,18,0,1],[1,x*1.1,20,0,.1])})), show: [0,.15,.3].map((at, i) => ({layer: 'splash-'+(i+1), at, for: 1.5}))},
          petals: {length: 3, steps: [{layers: ['petal-basket'], do: 'shake', amount: .1, at: 0, for: 1.6, pivot: [1449,795]}, ...petals.map(([n, pivot], i) => ({layers: ['petal-'+n], do: 'drift', at: i*.12, for: 2.7, pivot, amount: path([0],[.2,20-i*40,-120-i*30,1.4,1.3],[.4,50-i*50,-90,2.6,1.3],[.6,10-i*30,-60,4,1.2],[.85,0,-6,6.1],[1,0,0,6.283])}))]},
          gust: {length: 3, then: [{at: 0, piece: 'arcade-3', move: 'petals'}], steps: [{layers: inside, do: 'drift', at: 0, for: 2.6, pivot: rim, amount: path([0],[.12,0,0,-.05,.76],[.6,0,0,0,.76],[.8,0,0,0,1.1],[1])}]},
          // Gone. No, here!
          duck: {length: 2.8, steps: [{layers: inside, do: 'drift', at: 0, for: 2.8, pivot: rim, amount: path([0],[.12,0,0,0,.72,1.05],[.42,0,0,0,.72,1.05],[.55,0,0,0,1.16,.97],[.68,0,0,0,.97],[.8,0,0,0,1.04],[1])}, {layers: hamster, do: 'hop', amount: 18, at: 1.3, for: 1.2, pivot: pot}]},
          // One small shower, and every flower stands up straight.
          shower: {length: 4.2, then: [{at: 1.6, piece: 'arcade-1', move: 'tulips'}, {at: 1.9, piece: 'arcade-2', move: 'sway'}, {at: 2.2, piece: 'arcade-3', move: 'petals'}],
            steps: [{layers: hamster, do: 'lean', amount: -.05, at: 0, for: 2.6, pivot: pot}, {layers: ['can-water'], do: 'drift', at: .4, for: 2, pivot: [1186,640], amount: path([0,78,52,0,.2],[.2,78,56,0,.7],[.5,78,60,0,.8],[.8,78,56,0,.7],[1,78,72,0,.15])}, {layers: inside, do: 'stretch', amount: .12, at: 1.4, for: 2.2, pivot: rim}], show: [{layer: 'can-water', at: .4, for: 2}]}
        }
      },
      {
        ...part(4),
        idle: flock.map(([id, pivot], i) => ({layers: [id], sway: .09, rise: i ? 5 : 0, every: 1.7+i*.35, pivot})),
        characters: [
          {id: 'bicycle-bulldog', name: 'Bulldog on a bicycle', x: 2240, y: 440, r: 200, face: [2080,250,270,250], layers: bike, hangs: ['bike-bell'], shadow: 'bike-shadow', tap: 'ride', spring: .3, feet: wheels,
            // A little back, a little forward. Ding ding!
            habit: {every: 7.2, first: 1.7, steps: [{layers: ride, do: 'drift', at: 0, for: 6.4, pivot: wheels, amount: path([0],[.2,-70,0,-.015],[.32,-70],[.55,26,0,.015],[.7,26],[1])}, {layers: bike, do: 'nod', amount: 5, at: .3, for: 1.2, pivot: wheels}, {layers: ['bike-bell'], do: 'shake', amount: .2, at: 2.2, for: .9, pivot: [2337,424]}]},
            above: [2240,235], below: [2235,790], says: []},
          {id: 'butterfly-donkey', name: 'Donkey with butterflies', x: 1800, y: 660, r: 135, face: [1665,500,190,190], layers: donkey, hangs: flock.map(([id]) => id), shadow: 'donkey-shadow', tap: 'flutter',
            act: 'sway', pace: .8, spring: .25, feet: [1826,808],
            // Do not move. They will think I am a flower.
            habit: {every: 8.1, first: 5.6, steps: [{layers: ['big-butterfly'], do: 'drift', at: 0, for: 5, pivot: flock[0][1], amount: path([0],[.15,-26,-50,-.2],[.35,40,-78,.25],[.55,90,-48,.1],[.75,30,-60,-.2],[1])}, ...flaps('big-butterfly',flock[0][1],.2,4.6,8), {layers: ['blue-butterfly'], do: 'drift', at: .8, for: 4, pivot: flock[1][1], amount: path([0],[.3,40,-36,.3],[.6,-30,-54,-.3],[1])}, {layers: ['butterfly-donkey'], do: 'lean', amount: -.03, at: 1, for: 3, pivot: [1826,808]}]},
            above: [1760,480], below: [1826,828], says: []}
        ],
        toys: [{id: 'bicycle-basket', x: 2445, y: 385, width: 110, height: 150, move: 'jingle'}],
        moves: {
          jingle: {length: 1.5, then: [{at: .3, piece: 'arcade-4', move: 'flutter'}], steps: [{layers: ['bike-bell'], do: 'shake', amount: .22, at: 0, for: 1.4, pivot: [2337,424]}, {layers: bike, do: 'nod', amount: 8, at: 0, for: 1, pivot: wheels}]},
          // Up, all of them, and down again. He never moved.
          flutter: {length: 4, steps: [
            {layers: ['big-butterfly'], do: 'drift', at: 0, for: 4, pivot: flock[0][1], amount: path([0],[.12,-30,-70,-.3,1.15],[.35,110,-150,.3,1.25],[.6,170,-60,-.2,1.2],[.8,40,-90,.2,1.1],[1])}, ...flaps('big-butterfly',flock[0][1],.1,3.8,8),
            {layers: ['blue-butterfly'], do: 'drift', at: .2, for: 3.6, pivot: flock[1][1], amount: path([0],[.25,-90,-70,-.4,1.6],[.55,-20,-140,.4,1.7],[.8,60,-60,.2,1.4],[1])},
            {layers: ['pink-butterfly'], do: 'drift', at: .3, for: 3.5, pivot: flock[2][1], amount: path([0],[.25,70,-60,.4,1.6],[.55,120,-130,-.4,1.7],[.8,30,-50,.2,1.4],[1])},
            {layers: ['butterfly-donkey'], do: 'nod', amount: 6, at: 3.1, for: .8, pivot: [1826,808]}]},
          gust: {length: 2.4, then: [{at: 0, piece: 'arcade-4', move: 'flutter'}], steps: [{layers: ride, do: 'drift', at: 0, for: 2.4, pivot: wheels, amount: path([0],[.35,-190,0,-.03],[.55,-190],[1])}, {layers: ['bike-bell'], do: 'shake', amount: .22, at: 0, for: 1.8, pivot: [2337,424]}]},
          // All the way past the donkey, a turn, and back again. Ding ding!
          ride: {length: 6.4, then: [{at: 1, piece: 'arcade-4', move: 'flutter'}], steps: [{layers: ride, do: 'drift', at: 0, for: 6.4, pivot: wheels, amount: path([0],[.06,16,0,.02],[.11,0,0,0,1,-1],[.42,-560,0,0,1,-1],[.5,-560,0,0,1,-1],[.55,-560],[.9,24,0,.02],[1])}, ...again([.9,4], {layers: ['bike-bell'], do: 'shake', amount: .22, for: 1.2, pivot: [2337,424]}), {layers: bike, do: 'nod', amount: 7, at: 1, for: 1.6, pivot: wheels}, {layers: bike, do: 'nod', amount: 7, at: 3.8, for: 1.6, pivot: wheels}]}
        }
      },
      {
        ...part(5),
        idle: [['big',[2890,600],4.3],['middle',[2801,594],3.7]].map(([n, pivot, every]) => ({layers: ['cactus-'+n], sway: .018, every, pivot})),
        characters: [
          {id: 'sneezing-aardvark', name: 'Sneezing aardvark', x: 2545, y: 655, r: 145, face: [2405,490,240,210], layers: aardvark, hangs: ['checked-hanky'], shadow: 'aardvark-shadow', tap: 'nearly',
            act: 'sway', pace: 1.1, spring: .6, feet: paws,
            // Aah… aah… no. Gone again.
            habit: {every: 6.3, first: 3.9, steps: [{layers: aardvark, do: 'drift', at: 0, for: 4.6, pivot: paws, amount: path([0],[.16,0,0,.05],[.26,0,0,.03],[.44,0,0,.1,1.03],[.62,0,0,.1,1.03],[.76,0,0,-.03],[1])}, {layers: ['checked-hanky'], do: 'shake', amount: .12, at: 1.2, for: 2, pivot: hanky}]},
            above: [2560,480], below: [2545,836], says: ['Aah… aah… no. Wait. Aah…']},
          {id: 'cactus-hedgehog', name: 'Hedgehog in a pot', x: 2790, y: 700, r: 125, face: [2700,540,205,160], layers: hedgehog, shadow: 'hedgehog-shadow', tap: 'peep',
            act: 'sway', pace: 1.35, spring: .35, feet: base,
            habit: {every: 5.5, first: .5, steps: [{layers: hedgehog, do: 'drift', at: 0, for: 4, pivot: base, amount: path([0],[.2,0,0,-.055],[.35,0,0,-.055],[.55,0,0,.055],[.7,0,0,.055],[1])}, {layers: hedgehog, do: 'squash', amount: .045, at: 4, for: 1.4, pivot: base}]},
            hold: [2866,692,44], above: [2800,525], below: [2791,838], says: ['We don’t hug others much.']}
        ],
        finds: [
          {id: 'garden-glove', name: 'Garden glove', x: 2734, y: 536, r: 56, size: 58, reaction: 'cactus-hedgehog', glad: 'cuddle', watch: ['cactus-hedgehog'],
            cover: {name: 'smallest cactus', closed: 'cactus-closed', open: 'cactus-open', shuts: 1.6},
            riddle: 'Five fingers, no hand.', hint: 'Check the smallest cactus.', thanks: 'Now I can hug you!'}
        ],
        toys: [
          {id: 'big-cactus', x: 2895, y: 505, width: 130, height: 180, move: 'blush'},
          {id: 'middle-cactus', x: 2806, y: 486, width: 80, height: 76, move: 'blush-too'}
        ],
        moves: {
          blush: once(['cactus-big'], 'squash', .15, 1.5, [2890,600]),
          'blush-too': once(['cactus-middle'], 'squash', .16, 1.5, [2801,594]),
          // Out of the pot for a moment. Hello! And in again.
          peep: {length: 3, ...swap(.35,2.1), steps: [{layers: hedgehog, do: 'drift', at: 0, for: 3, pivot: base, amount: path([0],[.1,0,0,0,.9,1.06],[.18,0,0,0,1.08,.97],[.3],[.45,0,0,-.05],[.6,0,0,.05],[.76,0,0,0,.94,1.04],[.86,0,0,0,1.04],[1])}]},
          // With a glove on, even a cactus can be hugged.
          cuddle: {length: 5, pocket: {at: 0, for: 4.4}, show: [...swap(.4,4).show, {layer: 'hug-cactus', at: .8, for: 3.6}], hide: [{layer: 'cactus-hedgehog', at: .4, for: 4}, {layer: 'cactus-closed', at: .8, for: 3.6}, {layer: 'cactus-open', at: .8, for: 3.6}],
            steps: [{layers: hedgehog, do: 'drift', at: 0, for: 1, pivot: base, amount: path([0],[.3,0,0,0,.9,1.06],[.5,0,0,0,1.07,.97],[1])}, {layers: hug, do: 'drift', at: .8, for: 1, pivot: hugged, amount: path([0,-70,-120,-.5,.8],[.6,6,6,.1,1.05],[1])},
              {layers: [...up,...hug], do: 'drift', at: 1.8, for: 2.6, pivot: base, amount: path([0],[.2,0,0,-.06],[.4,0,0,.06],[.6,0,0,-.06],[.8,0,0,.06],[1])}, {layers: hug, do: 'squash', amount: .09, at: 1.9, for: 1.8, pivot: hugged}]},
          // Aah… aah… AAH… no.
          nearly: {length: 3.4, steps: [{layers: aardvark, do: 'drift', at: 0, for: 3.4, pivot: paws, amount: path([0],[.12,0,0,.06],[.2,0,0,.03],[.34,0,0,.11,1.03],[.42,0,0,.08],[.6,0,0,.17,1.06],[.74,0,0,.17,1.06],[.84,0,0,-.04],[1])}, {layers: ['checked-hanky'], do: 'shake', amount: .16, at: .6, for: 2, pivot: hanky}]},
          // Aah… aah… TCHOO!
          sneeze: {length: 8, steps: [
            {layers: aardvark, do: 'drift', at: 0, for: 4.2, pivot: paws, amount: path([0],[.1,0,0,.06],[.17,0,0,.03],[.32,0,0,.12,1.03],[.4,0,0,.08],[.58,0,0,.2,1.08],[.68,0,0,.2,1.08],[.73,-20,0,-.2,.92,1.08],[.82,-12,0,-.12,.97],[1])},
            {layers: ['checked-hanky'], do: 'drift', at: 3, for: 4, pivot: hanky, amount: path([0],[.12,-160,-120,-1.2,1.1],[.3,-250,-240,-2.6,1.15],[.5,-200,-230,-4,1.1],[.72,-120,-90,-5.4,1.05],[.88,-30,-10,-6.1],[1,0,0,-6.283])},
            {layers: aardvark.slice(0,1), do: 'hop', amount: 26, at: 5.8, for: 1.6, pivot: paws}, ...[['big',[2890,600]],['middle',[2801,594]],['closed',[2735,588]],['open',[2735,588]]].map(([n, pivot]) => ({layers: ['cactus-'+n], do: 'squash', amount: .16, at: 3.1, for: 2, pivot})),
            {layers: hedgehog, do: 'drift', at: 3, for: 2.4, pivot: base, amount: path([0],[.1,0,0,.05,.86,1.08],[.6,0,0,0,.86,1.08],[.75,0,0,0,1.06],[1])},
            ...storm.map(([x, y], i) => ({layers: ['storm-'+(i+1)], do: 'drift', at: 3+i*.05, for: 3.2+i*.17, pivot: [2404,629], amount: path([0,0,0,0,.4],[.25,x*.45,y,2+i,2.8],[.55,x*.8,y*.5,4+i,2.6],[.8,x*.95,y*.2+90,6+i,2.1],[.95,x,165,7+i,1.6],[1,x,170,7+i,.1])}))],
            show: storm.map((_, i) => ({layer: 'storm-'+(i+1), at: 3+i*.05, for: 3.2+i*.17}))}
        }
      }
    ]
  };
})());
