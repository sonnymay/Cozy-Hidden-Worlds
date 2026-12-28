// Scene 3 · The Train Station. This is the post office, at its real place in the full
// 4608 x 3072 station, at the top left. Everything outside it is only the approved
// sketch for now. The room has a world of its own until the station's rooms are
// joined. Its pictures live in ../train-station/post-office, described there.
addScene((() => {
  const part = number => ({id: 'post-office-'+number, place: 'post-office', layers: 'station-post-office/post-office-'+number, x: 60, y: 420, scale: .5, sharp: 1.5});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  const ferret = ['writing-ferret','love-letter','ferret-thumb'], seat = [390,962], letter = [368,850];
  const paws = ['paw-1','paw-2','paw-3'];
  const cat = ['cat-box','box-cat','cat-box-front'], floor = [575,650], rim = [575,600];
  const guinea = ['proud-guinea'], pan = [973,516], foot = [973,652];
  const stork = ['stork-postie'], legs = [755,956], parcel = [905,960];
  const mice = ['mail-mice'], counter = [1366,650];
  const wolf = ['wolf-tail','present-wolf','wolf-tape'], box = [1300,958], wag = [1430,846];
  const calf = ['licking-calf'], hooves = [1800,955], big = [1654,965];
  const ball = [1074,920], stamp = [1795,648], boots = [2205,970];
  const wagging = (length, far) => ({layers: ['wolf-tail'], do: 'shake', amount: far, at: 0, for: length, pivot: wag});

  return {
    id: 'station-post-office',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/station-post-office/whole.webp',
    small: 'station-post-office/small',
    arrival: {x: 710, y: 680, across: 1320},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Licking the stamps…', start: 'Tap the stork.',
      instructions: 'The post office of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Surprise!', allFound: 'All three found!', allThanks: 'All the mail is on its way!'
    },
    places: [{id: 'post-office', name: 'Post office', x: 710, y: 665, width: 1300, height: 490, spots: [[300,700],[560,700],[760,700],[1010,700]]}],
    tasks: [
      {find: 'present-wolf', label: 'Find the odd present', tag: ['Furry','present'], clue: 'Which present has a tail?', tip: 'Look for a lot of tape.'}
    ],
    lookalikes: [
      {x: 1162, y: 630, width: 100, height: 44, guest: 'writing-ferret', line: 'Just a crayon. I tasted it.'}
    ].map(item => ({...item, x: 60+item.x/2, y: 420+item.y/2, width: item.width/2, height: item.height/2})),
    // The present cannot keep still, and the letter holes throw letters like confetti.
    ending: {
      piece: 'post-office-3', move: 'party', duration: 6.6, hearts: [[1290,640]],
      then: [{at: .6, piece: 'post-office-4', move: 'cheer'}, {at: .9, piece: 'post-office-2', move: 'cheer'}, {at: 1.2, piece: 'post-office-1', move: 'cheer'}, {at: 1.4, piece: 'post-office-5', move: 'walk'}],
      look: [{at: 0, x: 710, y: 800, near: 1.1}, {at: 4.4, x: 710, y: 800, near: 1.1}, {at: 6, x: 710, y: 700, near: 1}],
      cues: [{at: .3, chord: [60,64,67]}, {at: 4, chord: [79], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 710, y: 700, near: 1}]},
    postcard: {
      image: 'scenes/station-post-office/postcard.webp', alt: 'A young wolf sits in a parcel with a lot of tape on it. A fluffy tail sticks out.',
      headline: 'Surprise!', text: 'I’m a present. You peeked.', download: 'Post-Office.webp'
    },
    pieces: [
      {
        ...part(1),
        characters: [
          {id: 'writing-ferret', name: 'Writing ferret', x: 390, y: 790, r: 170, face: [290,640,190,150], layers: ferret, hangs: ['love-letter'], shadow: 'ferret-shadow', tap: 'write',
            spring: .5, feet: seat,
            // Dear… no. Dear… no. Dear…
            habit: {every: 5.4, first: 1.2, steps: [{layers: ferret, do: 'drift', at: 0, for: 4.2, pivot: seat, amount: path([0],[.16,0,0,.05],[.34,0,0,.05],[.48,0,0,-.05,1.02],[.66,0,0,-.05,1.02],[.8,0,0,.03],[1])}, {layers: ['love-letter'], do: 'shake', amount: .05, at: 1.7, for: 1.4, pivot: letter}]},
            hold: [262,756,40], above: [385,625], below: [390,975], says: ['Dear… dear… oh dear.']}
        ],
        moves: {
          write: {length: 3, steps: [{layers: ferret, do: 'shake', amount: .045, at: 0, for: 1.4, pivot: seat}, {layers: ['love-letter'], do: 'drift', at: 1, for: 1.9, pivot: letter, amount: path([0],[.2,-8,-34,-.16],[.45,-8,-34,.12],[.7,0,-14,-.05],[1])}, {layers: ferret, do: 'hop', amount: 24, at: 1.6, for: .8, pivot: seat}]},
          // Plop. Plop. Plop! Everything is sealed.
          seal: {length: 5.6, show: [{layer: 'paw-3', at: .7, for: 4.5}, {layer: 'paw-1', at: 1.7, for: 3.5}, {layer: 'paw-2', at: 2.7, for: 2.5}],
            steps: [{layers: [...ferret,'paw-3'], do: 'drift', at: .1, for: 4.4, pivot: seat, amount: path([0],[.06,0,-26],[.13,0,0,-.03,.97],[.28,0,-30,-.08],[.36,-10,0,-.1,.97],[.5,0,-34,.08],[.6,12,0,.1,.97],[.75],[.88,0,0,0,1.03],[1])},
              ...paws.slice(0,2).map((layer, i) => ({layers: [layer], do: 'drift', at: 1.7+i, for: 1, pivot: i ? [592,740] : [240,690], amount: path([0,0,0,0,1.6],[.25,0,0,0,.9],[.5],[1])}))]},
          cheer: {length: 2.4, steps: again([0,1], {layers: ferret, do: 'hop', amount: 34, for: .9, pivot: seat})}
        }
      },
      {
        ...part(2),
        characters: [
          {id: 'box-cat', name: 'Box cat', x: 575, y: 555, r: 125, face: [600,480,110,80], layers: cat, shadow: 'cat-shadow', tap: 'sink',
            pace: .8, spring: .3, feet: floor,
            // It is exactly the right size.
            habit: {every: 6.6, first: 3.1, steps: [{layers: ['box-cat'], do: 'drift', at: 0, for: 5, pivot: rim, amount: path([0],[.2,-13,2,-.055],[.45,13,2,.05],[.7,-13,2,-.055],[1])}]},
            above: [600,470], below: [575,662], says: []},
          {id: 'proud-guinea', name: 'Proud guinea pig', x: 973, y: 425, r: 105, face: [940,330,110,100], layers: guinea, tap: 'proud',
            pace: 1.2, spring: .5, feet: pan,
            // A little bigger. A little bigger still.
            habit: {every: 4.7, first: .9, steps: [...again([0,1.5], {layers: guinea, do: 'stretch', amount: .07, for: 1.2, pivot: pan}), {layers: guinea, do: 'drift', at: 0, for: 3.4, pivot: pan, amount: path([0],[.25,-3,0,-.1],[.6,3,0,.09],[1])}, {layers: ['letter-scale'], do: 'squash', amount: .02, at: 0, for: 2.6, pivot: foot}]},
            above: [973,312], below: [973,660], says: []},
          {id: 'stork-postie', name: 'Stork postie', x: 770, y: 790, r: 165, face: [780,625,170,170], layers: stork, shadow: 'stork-shadow', tap: 'bend',
            spring: .5, feet: legs,
            // Who is it for? Closer. Who is it from? Closer.
            habit: {every: 5.8, first: 2.3, steps: [{layers: stork, do: 'drift', at: 0, for: 4.2, pivot: legs, amount: path([0],[.18,0,0,.07],[.42,0,0,.07],[.55,0,0,-.03],[.7,0,0,.06],[.85,0,0,.06],[1])}, {layers: ['sock-parcel'], do: 'shake', amount: .05, at: 1.6, for: 1.1, pivot: parcel}]},
            hold: [838,660,56], above: [810,606], below: [770,975], says: ['No babies today. Only socks.']}
        ],
        finds: [
          {id: 'red-wax', name: 'Red wax stick', x: 798, y: 598, r: 54, size: 62, reaction: 'writing-ferret', glad: 'seal', watch: ['writing-ferret'],
            cover: {name: 'jar of crayons', closed: 'wax-in-jar', open: 'plain-jar'},
            riddle: 'I melt to keep a secret.', hint: 'Look in the jar of crayons.', thanks: 'Sealed with a paw!'},
          {id: 'gold-clip', name: 'Gold paper clip', x: 1076, y: 523, r: 44, size: 54, reaction: 'mail-mice', glad: 'tidy', watch: ['mail-mice'],
            cover: {name: 'guinea pig’s scale', closed: 'clip-on-scale', open: 'clip-gone'},
            riddle: 'I hug papers all day.', hint: 'Check the guinea pig’s scale.', thanks: 'No more flying letters!'}
        ],
        toys: [{id: 'letter-scale', x: 973, y: 602, width: 190, height: 96, move: 'weigh'}],
        moves: {
          // The cat goes down. The cat comes up. The cat is still in the box.
          sink: {length: 3, steps: [{layers: ['box-cat'], do: 'drift', at: 0, for: 2.8, pivot: rim, amount: path([0],[.2,4,54,0,.8],[.5,4,54,0,.8],[.62,0,-26,0,1.05],[.78],[1])}, {layers: ['cat-box','cat-box-front'], do: 'shake', amount: .05, at: .6, for: .9, pivot: floor}]},
          proud: {length: 2.4, steps: [{layers: guinea, do: 'stretch', amount: .16, at: 0, for: 1.4, pivot: pan}, {layers: guinea, do: 'hop', amount: 26, at: 1.4, for: .7, pivot: pan}]},
          // Boing. The guinea pig goes up, and the scale goes with it.
          weigh: {length: 2.6, steps: [{layers: ['letter-scale'], do: 'squash', amount: .12, at: 0, for: .7, pivot: foot}, {layers: guinea, do: 'drift', at: 0, for: 2.2, pivot: pan, amount: path([0],[.14,0,18,0,.97],[.36,0,-74,.12,1.03],[.6,0,14,0,.97],[.76,0,-16],[1])}, {layers: ['letter-scale'], do: 'squash', amount: .07, at: 1.2, for: .8, pivot: foot}]},
          bend: {length: 2.8, steps: [{layers: stork, do: 'lean', amount: .13, at: 0, for: 1.7, pivot: legs}, {layers: ['sock-parcel'], do: 'hop', amount: 34, at: .7, for: .8, pivot: parcel}, {layers: stork, do: 'hop', amount: 30, at: 1.8, for: .8, pivot: legs}]},
          // The stamp is on. Ready for take-off!
          fly: {length: 5.6, pocket: {at: 0, for: 5.2}, show: [{layer: 'stamp-forehead', at: .1, for: 5}],
            steps: [{layers: [...stork,'stamp-forehead'], do: 'drift', at: .2, for: 4.9, pivot: legs, amount: path([0],[.1,0,0,0,.95],[.18,0,0,-.05,.95],[.36,-20,-120,-.1,1.02],[.48,20,-150,.08,1.02],[.6,-14,-130,-.08,1.02],[.74,0,0,0,.94],[.82],[1])}, {layers: ['sock-parcel'], do: 'shake', amount: .08, at: 1.4, for: 2, pivot: parcel}, {layers: guinea, do: 'lean', amount: -.08, at: 1.4, for: 2.2, pivot: pan}]},
          cheer: {length: 2.6, steps: [...again([0,1], {layers: stork, do: 'hop', amount: 40, for: .9, pivot: legs}), ...again([.4,1.4], {layers: guinea, do: 'hop', amount: 30, for: .8, pivot: pan}), {layers: ['box-cat'], do: 'stretch', amount: .06, at: .3, for: 1.6, pivot: rim}]}
        }
      },
      {
        ...part(3),
        characters: [
          {id: 'mail-mice', name: 'Three mail mice', x: 1366, y: 575, r: 125, face: [1290,490,180,110], layers: mice, shadow: 'mice-shadow', tap: 'peek',
            pace: 1.3, spring: .7, feet: counter,
            // Is it for us? It is never for us. Is it for us?
            habit: {every: 4.4, first: 1.9, steps: [{layers: mice, do: 'drift', at: 0, for: 3.4, pivot: counter, amount: path([0],[.2,12,0,.075],[.4,12,0,.075],[.55,-10,0,-.055],[.75,12,0,.075],[1])}, {layers: ['mice-letter'], do: 'shake', amount: .07, at: .8, for: .9, pivot: [1472,650]}]},
            above: [1366,476], below: [1366,662], says: []},
          {id: 'present-wolf', name: 'Wolf in a parcel', x: 1300, y: 800, r: 165, face: [1165,640,200,160], layers: wolf, hangs: ['wolf-tape'], shadow: 'wolf-shadow', tap: 'party',
            spring: .4, feet: box,
            // A present keeps very still. The tail has not heard about that.
            habit: {every: 4.9, first: .5, steps: [wagging(3.4,.16), {layers: ['present-wolf','wolf-tail'], do: 'drift', at: .3, for: 3.2, pivot: box, amount: path([0],[.25,0,0,-.025],[.5,0,0,.025],[.75,0,0,-.025],[1])}]},
            above: [1270,632], below: [1300,972], says: []}
        ],
        finds: [
          {id: 'tiny-stamp', name: 'Tiny stamp', x: 1157, y: 474, r: 46, size: 56, reaction: 'stork-postie', glad: 'fly', watch: ['stork-postie'],
            cover: {name: 'letter holes', closed: 'stamp-in-hole', open: 'heart-letter'},
            riddle: 'Lick me and I travel.', hint: 'Check the letter holes.', thanks: 'Air mail! Stand back!'}
        ],
        toys: [{id: 'string-ball', x: 1074, y: 922, width: 120, height: 92, move: 'unroll'}, {id: 'letter-slot', x: 1549, y: 750, width: 200, height: 84, move: 'sneeze'}],
        moves: {
          // It rolls away. It rolls back. It is a very good ball.
          unroll: {length: 3.4, steps: [{layers: ['string-shadow'], do: 'drift', at: 0, for: 3.2, pivot: ball, amount: path([0],[.4,-250],[.5,-250],[.92,8],[1])}, {layers: ['string-ball'], do: 'drift', at: 0, for: 3.2, pivot: ball, amount: path([0],[.4,-250,0,-5.4],[.5,-250,0,-5.4],[.92,8,0,.3],[1])}]},
          // Ah… ah… choo!
          sneeze: {length: 4, show: [0,1,2].map(i => ({layer: 'letter-'+(i+1), at: 1+i*.12, for: 2.6})),
            steps: [{layers: ['letter-slot'], do: 'drift', at: 0, for: 1.8, pivot: [1549,750], amount: path([0],[.25,0,0,0,1.1],[.4,0,0,0,1.06],[.52,0,0,0,1.16],[.62,0,10,0,.9],[.8,0,0,0,1.03],[1])},
              ...[[-110,-.6],[6,.3],[120,.7]].map(([x,turn], i) => ({layers: ['letter-'+(i+1)], do: 'drift', at: 1+i*.12, for: 2.6, pivot: [1549,753], amount: path([0,0,0,0,.4],[.18,x*.5,-70,turn,1.1],[.4,x*.8,20,-turn,1.1],[.65,x,150,turn*.4,1.1],[.85,x,180,0,1.1],[1,x,180,0,.3])}))]},
          peek: {length: 2.8, steps: [{layers: mice, do: 'hop', amount: 26, at: 0, for: .7, pivot: counter}, {layers: ['mice-letter'], do: 'drift', at: .5, for: 2, pivot: [1472,650], amount: path([0],[.25,0,-40,-.3],[.5,0,-46,.3],[.75,0,-10,0],[1])}, {layers: mice, do: 'stretch', amount: .1, at: .9, for: 1.4, pivot: counter}]},
          // The letters fly in circles. Clip! Now they are one neat pile.
          tidy: {length: 5.8, pocket: {at: 0, for: 5.4}, show: [...[0,1,2].map(i => ({layer: 'letter-'+(i+1), at: .1, for: 2.4})), {layer: 'letter-pile', at: 2.5, for: 2.9}],
            steps: [...[0,1,2].map(i => ({layers: ['letter-'+(i+1)], do: 'drift', at: .1, for: 2.4, pivot: [1549,753], amount: path([0,-20+i*30,-150,0,.5],[.2,-300+i*60,-260-i*20,-.7,1],[.45,-180+i*90,-330+i*20,.6,1],[.7,-60+i*70,-250-i*30,-.5,1],[1,-24,-146,0,1.1])})),
              ...again([.2,1.1], {layers: mice, do: 'hop', amount: 34, for: .8, pivot: counter}), {layers: ['letter-pile'], do: 'drift', at: 2.5, for: 2.9, pivot: [1525,645], amount: path([0,0,0,0,1.2],[.08,0,0,0,.9],[.16],[.9],[1,0,0,0,.6])}, {layers: mice, do: 'nod', amount: .07, at: 3.1, for: 1.8, pivot: counter}]},
          // Nobody can see me. Boing. Nobody. Boing. Surprise!
          party: {length: 5.6, steps: [wagging(5.4,.34), {layers: wolf, do: 'drift', at: 0, for: 5, pivot: box, amount: path([0],[.08,0,0,0,.96],[.18,0,-46,-.06],[.27,0,0,0,.97],[.38,0,-46,.06],[.47,0,0,0,.95],[.62,0,-86,0,1.04],[.76,0,0,0,.96],[.86],[1])}, ...again([.4,1.6,2.8], {layers: mice, do: 'hop', amount: 30, for: .8, pivot: counter}), {layers: ['letter-slot'], do: 'shake', amount: .04, at: 1, for: 3, pivot: [1549,750]}]}
        }
      },
      {
        ...part(4),
        idle: [{layers: ['hopping-stamp'], sway: .035, every: 2.9, pivot: stamp}],
        characters: [
          {id: 'licking-calf', name: 'Stamp-licking calf', x: 1800, y: 830, r: 150, face: [1660,720,200,150], layers: ['big-stamp',...calf], hangs: ['big-stamp'], shadow: 'calf-shadow', tap: 'lick',
            pace: 1.1, spring: .5, feet: hooves,
            // Lick. Hm. It tastes of flowers. Lick.
            habit: {every: 5.1, first: 1.5, steps: [{layers: calf, do: 'drift', at: 0, for: 3.6, pivot: hooves, amount: path([0],[.18,-16,-6,.09],[.36,10,0,-.07],[.54,-16,-6,.09],[.74,10,0,-.07],[1])}, {layers: ['big-stamp'], do: 'shake', amount: .035, at: .2, for: 2.6, pivot: big}]},
            above: [1760,706], below: [1790,972], says: []}
        ],
        toys: [{id: 'hopping-stamp', x: 1796, y: 602, width: 104, height: 100, move: 'hop'}],
        moves: {
          hop: {length: 2.8, steps: [{layers: ['hopping-stamp'], do: 'drift', at: 0, for: 2.6, pivot: stamp, amount: path([0],[.08,0,0,0,.92],[.2,44,-60,.3],[.32,88,0],[.42,88,0,0,.92],[.56,40,-84,-3.14],[.7,0,0,-6.283],[.8,0,-22,-6.283],[1,0,0,-6.283])}]},
          // Liiiick. It stuck! Pop. It came off.
          lick: {length: 3.6, steps: [{layers: calf, do: 'drift', at: 0, for: 3.4, pivot: hooves, amount: path([0],[.12,-12,6,.06],[.3,-4,-14,-.02],[.45,20,-6,-.08],[.6,20,-6,-.08],[.7,0,-26,.02],[.82],[1])}, {layers: ['big-stamp'], do: 'drift', at: 0, for: 3.4, pivot: big, amount: path([0],[.12],[.3,0,-10,.03],[.45,24,-40,.14],[.6,24,-40,.08],[.72,-20,-30,-.2],[.84,0,0,.05],[1])}]},
          cheer: {length: 2.6, steps: [...again([0,1], {layers: ['big-stamp',...calf], do: 'hop', amount: 36, for: .9, pivot: hooves}), {layers: ['hopping-stamp'], do: 'hop', amount: 50, at: .4, for: .9, pivot: stamp}]}
        }
      },
      {
        ...part(5),
        idle: [{layers: ['walking-parcel'], sway: .03, every: 2.1, pivot: boots}],
        toys: [{id: 'walking-parcel', x: 2205, y: 898, width: 144, height: 150, move: 'walk'}],
        moves: {
          // One step. Two steps. Oh, somebody is looking.
          walk: {length: 4.2, steps: [{layers: ['parcel-shadow'], do: 'drift', at: 0, for: 4, pivot: boots, amount: path([0],[.12,30],[.24,64],[.36,98],[.6,98],[.72,64],[.84,30],[1])}, {layers: ['walking-parcel'], do: 'drift', at: 0, for: 4, pivot: boots, amount: path([0],[.06,16,-22,-.12],[.12,30],[.18,46,-22,.12],[.24,64],[.3,80,-22,-.12],[.36,98],[.46,98,0,0,.94],[.52,98,0,0,1,-1],[.6,98,0,0,1,-1],[.66,80,-22,.12,1,-1],[.72,64,0,0,1,-1],[.78,46,-22,-.12,1,-1],[.84,30,0,0,1,-1],[.92,0,-10,0,1,-1],[1])}]}
        }
      }
    ]
  };
})());
