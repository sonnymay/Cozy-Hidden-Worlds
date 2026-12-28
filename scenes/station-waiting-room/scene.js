// Scene 3 · The Train Station. This is the waiting room, at its real place in the full
// 4608 x 3072 station. Everything outside it is only the approved sketch for now. The
// room has a world of its own until the station's rooms are joined. Its pictures live
// in ../train-station/waiting-room, and that folder's README.md describes them.
addScene((() => {
  const part = number => ({id: 'room-'+number, place: 'waiting-room', layers: 'station-waiting-room/room-'+number, x: 2980, y: 420, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));

  // The nest is part of the moose. It goes wherever the antlers go.
  const birds = ['lemon-bird','sky-bird','peach-bird'], perch = {'lemon-bird': [161,316], 'sky-bird': [276,338], 'peach-bird': [581,316]};
  const moose = ['moose-antlers','sleeping-moose','moose-ear',...birds,'twig-nest','speckled-egg-left','speckled-egg-right','nest-egg-closed','nest-egg-open'];
  const tortoise = ['thinking-tortoise','playing-flipper'], hare = ['restless-hare','hare-far-foot','hare-near-foot'];
  // Paws go wherever the thing they hold goes.
  const posy = ['bouquet','skunk-paws'];
  // The lion has no front legs, only the paws on his paper, so the paper never leaves his lap.
  // It goes down a little, or unfolds upwards from its bottom edge.
  const cub = ['shy-lion','lion-flat'], paper = ['lion-newspaper'], lion = ['lion-flat','comb-stroke',...paper,'shy-lion'], lap = [1127,397], fold = [1118,411];
  const meerkat = ['lookout-tail','lookout-meerkat'], yak = ['knitting-yak','knitting-left','knitting-right'];
  const skunk = ['skunk-plume','skunk-with-flowers',...posy], lemur = ['lemur-tail','yo-yo-lemur','spinning-yo-yo'];
  const near = {layers: ['hare-near-foot'], do: 'lean', amount: -.24, for: .42, pivot: [1373,819]}, far = {layers: ['hare-far-foot'], do: 'lean', amount: -.24, for: .42, pivot: [1274,815]};
  const left = {layers: ['knitting-left'], pivot: [2040,304]}, right = {layers: ['knitting-right'], pivot: [2316,299]};

  // One very long scarf in nine runs. A wave goes along all of them, part after part.
  const wave = (run, pivot, turn = .018) => ({length: .9, steps: [{layers: [run], do: 'drift', at: 0, for: .9, pivot, amount: [{at: 0}, {at: .35, y: -36, turn}, {at: .7, y: 12, turn: -turn}, {at: 1}]}]});
  const waves = {
    'room-3': {'wave-yak': once(['scarf-from-yak'], 'shake', .05, .9, [2190,330]), 'wave-east': wave('scarf-east',[1880,634]), 'wave-low-east': wave('scarf-low-east',[2110,950]), 'wave-tassels': once(['scarf-tassels'], 'shake', .2, 1.1, [2480,880])},
    'room-2': {'wave-middle': wave('scarf-middle',[1510,638]), 'wave-low-middle': wave('scarf-low-middle',[1423,946])},
    'room-1': {'wave-west': wave('scarf-west',[800,634]), 'wave-turn': once(['scarf-turn'], 'shake', .03, .9, [330,784]), 'wave-low-west': wave('scarf-low-west',[717,942])}
  };
  const along = [['room-3','wave-yak'],['room-3','wave-east'],['room-2','wave-middle'],['room-1','wave-west'],['room-1','wave-turn'],['room-1','wave-low-west'],['room-2','wave-low-middle'],['room-3','wave-low-east'],['room-3','wave-tassels']];
  const scarf = (id, x, y, width, height, move) => ({id: 'scarf-'+id, x, y, width, height, move, relay: 'scarf'});

  const ribs = ['rib-1','rib-2','rib-3',['heater-fin-closed','heater-fin-open'],'rib-5','rib-6','rib-7'];
  // Flowers up, flowers out, and flowers floating down on everybody.
  const petals = [[-330,-250,-1],[-190,-330,1.4],[-30,-370,-.8],[150,-350,1.1],[300,-280,-1.3],[430,-170,.9],[-260,-90,1.2],[240,-130,-1],[500,-330,1.5]];

  return {
    id: 'station-waiting-room',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/station-waiting-room/whole.webp',
    small: 'station-waiting-room/small',
    arrival: {x: 3860, y: 680, across: 2100},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'No hurry. Take a seat…', start: 'Tap the very long scarf.',
      instructions: 'The waiting room of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'For a very good friend', allFound: 'All three found!', allThanks: 'Waiting is fun here!'
    },
    places: [{id: 'waiting-room', name: 'Waiting room', x: 3745, y: 680, width: 1530, height: 520, spots: [[3330,680],[3745,680],[4160,680]]}],
    tasks: [
      {find: 'skunk-with-flowers', label: 'Find who has flowers', tag: ['Flower','friend'], clue: 'Who is waiting with flowers?', tip: 'Look beside the pink heater.'}
    ],
    lookalikes: [{x: 758, y: 142, width: 196, height: 192, guest: 'thinking-tortoise', line: 'That horse never moves.', toy: 'painting'}]
      .map(item => ({...item, x: 2980+item.x/2, y: 420+item.y/2, width: item.width/2, height: item.height/2})),
    // Now and then the cuckoo tries again by itself.
    relays: {scarf: {every: .13, moves: along}, clock: {every: 1, alone: 16, moves: [['room-1','cuckoo']]}},
    ending: {
      piece: 'room-3', move: 'flowers', duration: 9, hearts: [[2027,560]],
      then: [{at: 2.4, piece: 'room-2', move: 'lookout'}, ...along.map(([piece, move], i) => ({at: 4.2+i*.13, piece, move}))],
      look: [{at: 0, x: 3990, y: 700, near: 1.15}, {at: 5, x: 3990, y: 700, near: 1.15}, {at: 6.4, x: 3860, y: 680, near: 1}],
      cues: [{at: .5, chord: [67,71]}, {at: 1.4, chord: [67,71,74,79], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 3745, y: 680, near: 1}]},
    postcard: {
      image: 'scenes/station-waiting-room/postcard.webp', alt: 'A skunk with a big bunch of flowers sits on a bench. Loose flowers float all around it.',
      headline: 'Flowers everywhere!', text: 'Everything is ready for a friend.', download: 'Waiting-Room.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: [{layers: ['acorn-pendulum'], sway: .16, every: 1.9, pivot: [406,206]}, {layers: ['west-lamp'], sway: .03, every: 4.1, pivot: [219,50]}],
        bends: [
          {layer: 'moose-ear', pivot: [368,531], joint: 18, swing: .1, every: 3.7},
          {layer: 'playing-flipper', pivot: [838,766], joint: 19, swing: .11, every: 4.5}
        ],
        characters: [
          {id: 'sleeping-moose', name: 'Sleeping moose', x: 438, y: 586, r: 154, face: [330,400,320,230], layers: moose, shadow: 'moose-shadow', tap: 'snore',
            act: 'doze', pace: 1.35, spring: .8, feet: [397,850],
            // The head sinks, comes up again, and the birds shuffle back into place.
            habit: {every: 9.2, first: 1.1, steps: [{layers: moose, do: 'drift', at: 0, for: 5.4, pivot: [397,850], amount: [{at: 0}, {at: .3, x: 10, turn: .052}, {at: .42, x: 10, turn: .052}, {at: .52, x: -6, turn: -.03}, {at: .74, x: 10, turn: .052}, {at: .84, x: 10, turn: .052}, {at: .92, turn: -.02}, {at: 1}]},
              {layers: ['moose-ear'], do: 'shake', amount: .16, at: 5.6, for: 1.2, pivot: [368,531]},
              ...birds.map((bird, i) => ({layers: [bird], do: 'hop', amount: 18, at: 3.5+i*.45, for: 1, pivot: perch[bird]})),
              ...birds.map((bird, i) => ({layers: [bird], do: 'squash', amount: .12, at: 7+i*.3, for: 1.2, pivot: perch[bird]}))]},
            above: [440,390], below: [420,860], says: []},
          {id: 'thinking-tortoise', name: 'Thinking tortoise', x: 832, y: 780, r: 138, face: [790,580,190,190], layers: tortoise, shadow: 'tortoise-shadow', tap: 'think',
            act: 'sway', pace: 1.15, feet: [828,948],
            // This move? No. That move? Hmm.
            habit: {every: 6.4, first: 2.6, steps: [{layers: tortoise, do: 'drift', at: 0, for: 4.6, pivot: [828,948], amount: [{at: 0}, {at: .2, x: 14, turn: .08}, {at: .4, x: 14, turn: .08}, {at: .6, x: -10, turn: -.06}, {at: .82, x: -10, turn: -.06}, {at: 1}]},
              {layers: ['playing-flipper'], do: 'lean', amount: -.2, at: .5, for: 1.7, pivot: [838,766]}, {layers: tortoise, do: 'nod', amount: 12, at: 4.7, for: 1.4, pivot: [828,948]}]},
            hold: [1085,755,64], above: [880,585], below: [828,960], says: ['Hmm. Hmm. Hmm.']}
        ],
        finds: [
          // It is put down on the board, not kept in the paws.
          {id: 'chess-horse', name: 'Chess horse', x: 640, y: 360, r: 90, size: 64, reaction: 'thinking-tortoise', glad: 'my-move', set: 'knight-on-board', watch: ['restless-hare'],
            cover: {name: 'egg in the nest', closed: 'nest-egg-closed', open: 'nest-egg-open'},
            riddle: 'I’m a horse. I jump in an L.', hint: 'Peek in the nest up high.', thanks: 'Your move. Take your time.'}
        ],
        toys: [
          {id: 'cuckoo-clock', x: 406, y: 160, width: 220, height: 250, move: 'cuckoo'},
          {id: 'cushion', x: 423, y: 919, width: 270, height: 126, move: 'burp'},
          scarf('west',1080,634,170,90,'wave-west'), scarf('turn',140,800,130,320,'wave-turn'),
          {id: 'painting', x: 758, y: 142, width: 196, height: 192, move: 'gallop'},
          {id: 'west-lamp', x: 219, y: 113, width: 120, height: 134, move: 'west-lamp'}
        ],
        moves: {
          ...waves['room-1'],
          // The birds hop round, one, two, three. The moose sleeps on.
          snore: {length: 2.8, steps: [{layers: moose, do: 'stretch', amount: .05, at: 0, for: 1.9, pivot: [397,850]}, {layers: ['moose-ear'], do: 'shake', amount: .2, at: .2, for: 1.3, pivot: [368,531]},
            ...birds.map((bird, i) => ({layers: [bird], do: 'hop', amount: 52, at: .5+i*.4, for: 1.3, pivot: perch[bird]}))]},
          // Nearly! But no.
          think: {length: 2.8, steps: [{layers: ['playing-flipper'], do: 'lean', amount: -.26, at: 0, for: 1.8, pivot: [838,766]}, {layers: tortoise, do: 'lean', amount: .09, at: 0, for: 1.8, pivot: [828,948]}, {layers: tortoise, do: 'shake', amount: .05, at: 1.7, for: 1.1, pivot: [828,948]}]},
          // One move since Tuesday, and what a move.
          'my-move': {length: 3, steps: [{layers: ['playing-flipper'], do: 'lean', amount: -.26, at: 0, for: 1.8, pivot: [838,766]}, {layers: tortoise, do: 'lean', amount: .1, at: 0, for: 1.9, pivot: [828,948]}, {layers: tortoise, do: 'nod', amount: 14, at: 1.9, for: 1, pivot: [828,948]}],
            then: [{at: 0, piece: 'room-2', move: 'l-jump'}, {at: 1.5, piece: 'room-2', move: 'tumble'}, {at: 2.6, piece: 'room-1', move: 'snore'}]},
          // Out it comes. What was it again? It looks here, it looks there, and goes in.
          cuckoo: {length: 4.4, steps: [{layers: ['forgetful-cuckoo'], do: 'drift', at: .2, for: 4, pivot: [406,122], amount: [{at: 0, y: -14, size: .3}, {at: .1, y: 20, size: 1.3}, {at: .16, y: 14, size: 1.2}, {at: .32, y: 14, size: 1.2}, {at: .4, y: 14, size: 1.2, turn: .34}, {at: .56, y: 14, size: 1.2, turn: .34}, {at: .64, y: 14, size: 1.2, turn: -.34}, {at: .8, y: 14, size: 1.2, turn: -.34}, {at: .9, y: 14, size: 1.2}, {at: 1, y: -14, size: .3}]},
            {layers: ['cuckoo-house'], do: 'squash', amount: .04, at: 0, for: 1, pivot: [406,48]}, {layers: ['acorn-pendulum'], do: 'shake', amount: .4, at: 0, for: 3, pivot: [406,206]}],
            show: [{layer: 'forgetful-cuckoo', at: .2, for: 4}]},
          // Pffft. Pardon.
          burp: {length: 4, steps: [{layers: ['gingham-cushion'], do: 'squash', amount: .24, at: 0, for: 1.3, pivot: [423,984]},
            ...[[-150,-190,-1.2],[20,-260,.9],[180,-170,1.4]].map(([x, y, turn], i) => ({layers: ['feather-'+(i+1)], do: 'drift', at: .25, for: 3.7, pivot: [438,900], amount: [
              {at: 0, size: .3}, {at: .16, x: x*.8, y, turn: turn*.5}, {at: .36, x: x*1.25, y: y*.8, turn}, {at: .56, x: x*.8, y: y*.5, turn: turn*.3}, {at: .78, x: x*1.2, y: y*.15+10, turn}, {at: .94, x, y: 50, turn: turn*.5}, {at: 1, x, y: 54, turn: turn*.5, size: .2}]}))],
            show: [1,2,3].map(i => ({layer: 'feather-'+i, at: .25, for: 3.7}))},
          gallop: once(['horse-painting'], 'shake', .12, 1.6, [758,56]),
          'west-lamp': once(['west-lamp'], 'shake', .35, 2.2, [219,50])
        }
      },
      {
        ...part(3),
        idle: [{layers: ['east-lamp'], sway: .03, every: 4.4, pivot: [2438,42]}],
        // The string always stays in the paw.
        bends: [
          {layer: 'knitting-left', pivot: [2040,304], joint: 18, swing: .085, every: 1.7},
          {layer: 'knitting-right', pivot: [2316,299], joint: 18, swing: .09, every: 1.8},
          {layer: 'skunk-plume', pivot: [1946,796], joint: 16, swing: .12, every: 3.1},
          {layer: 'lemur-tail', pivot: [2374,805], joint: 15, swing: .09, every: 2.2}
        ],
        characters: [
          {id: 'knitting-yak', name: 'Knitting yak', x: 2184, y: 200, r: 148, face: [2080,70,210,210], layers: yak, tap: 'knit',
            act: 'sway', pace: 1.05, spring: .6, feet: [2182,405],
            // Click, clack, click, clack, and a tug at the scarf.
            habit: {every: 5.2, first: .4, steps: [...again([0,1,2], {...left, do: 'lean', amount: -.1, for: .9}), ...again([.5,1.5,2.5], {...right, do: 'lean', amount: .1, for: .9}),
              {layers: yak, do: 'drift', at: 0, for: 3.4, pivot: [2182,405], amount: [{at: 0}, ...[1,2,3,4,5,6].map(i => ({at: i/7, x: i%2 ? -7 : 7, turn: i%2 ? -.035 : .035})), {at: 1}]},
              {layers: yak, do: 'nod', amount: 12, at: 3.6, for: 1.4, pivot: [2182,405]}, {layers: ['scarf-from-yak'], do: 'shake', amount: .03, at: 3.6, for: 1.5, pivot: [2190,330]}, {layers: ['yarn-ball'], do: 'shake', amount: .12, at: 3.6, for: 1.5, pivot: [2012,428]}]},
            above: [2184,50], below: [2184,420], says: []},
          {id: 'skunk-with-flowers', name: 'Skunk with flowers', x: 2027, y: 701, r: 128, face: [1935,570,210,210], layers: skunk, shadow: 'skunk-shadow', tap: 'smell',
            act: 'sway', pace: 1.3, feet: [2018,872],
            // Is that my friend? Up go the flowers.
            habit: {every: 6.9, first: 1.5, steps: [{layers: posy, do: 'drift', at: 0, for: 3, pivot: [1960,790], amount: [{at: 0}, {at: .25, y: -26, turn: -.1}, {at: .45, y: -20, turn: .08}, {at: .65, y: -26, turn: -.1}, {at: 1}]},
              {layers: skunk, do: 'stretch', amount: .07, at: 0, for: 2.8, pivot: [2018,872]}, {layers: skunk, do: 'lean', amount: -.07, at: 3.4, for: 2.2, pivot: [2018,872]}]},
            loves: [2002,703], above: [2030,560], below: [2018,884], says: ['My friend is coming today!']},
          {id: 'yo-yo-lemur', name: 'Yo-yo lemur', x: 2290, y: 676, r: 126, face: [2170,540,240,220], layers: lemur, hangs: ['spinning-yo-yo'], shadow: 'lemur-shadow', tap: 'trick',
            act: 'sway', pace: 1.7, spring: .9, feet: [2294,876],
            // Swing, swing, wheee. The rest of the string is another story.
            habit: {every: 4.9, first: 3.1, steps: [{layers: ['spinning-yo-yo'], do: 'shake', amount: .5, at: 0, for: 2.4, pivot: [2436,726]}, {layers: ['spinning-yo-yo'], do: 'spin', amount: -1, at: 2.5, for: 1.2, pivot: [2436,726]}, {layers: ['spinning-yo-yo'], do: 'shake', amount: .3, at: 3.7, for: 1.1, pivot: [2436,726]},
              {layers: lemur, do: 'nod', amount: 10, at: 0, for: 2.9, pivot: [2294,876]}]},
            above: [2290,530], below: [2294,888], says: []}
        ],
        toys: [
          scarf('yak',2110,520,120,150,'wave-yak'), scarf('floor',2100,950,400,80,'wave-low-east'), scarf('tassels',2510,970,110,100,'wave-tassels'),
          {id: 'yarn', x: 2010,y: 384, width: 104, height: 96, move: 'yarn'},
          {id: 'east-lamp', x: 2438, y: 114, width: 134, height: 154, move: 'east-lamp'}
        ],
        moves: {
          ...waves['room-3'],
          // Faster, faster! Everybody in the room can feel it.
          knit: {length: 2.6, steps: [...again([0,.5,1,1.5], {...left, do: 'lean', amount: -.13, for: .5}), ...again([.25,.75,1.25,1.75], {...right, do: 'lean', amount: .13, for: .5}), {layers: yak, do: 'shake', amount: .035, at: 0, for: 2.4, pivot: [2182,405]}],
            then: along.map(([piece, move], i) => ({at: .5+i*.13, piece, move}))},
          smell: {length: 2.4, steps: [{layers: posy, do: 'drift', at: 0, for: 2.4, pivot: [1960,790], amount: [{at: 0}, {at: .25, x: 16, y: -44, turn: .1}, {at: .6, x: 16, y: -44, turn: .1}, {at: 1}]}, {layers: ['skunk-plume'], do: 'shake', amount: .1, at: .4, for: 1.6, pivot: [1946,796]}]},
          // Twice round the world, and even more knots.
          trick: {length: 3.5, steps: [{layers: ['spinning-yo-yo'], do: 'spin', amount: -2, at: 0, for: 1.8, pivot: [2436,726]}, {layers: ['spinning-yo-yo'], do: 'shake', amount: .5, at: 1.8, for: 1.6, pivot: [2436,726]},
            {layers: lemur, do: 'shake', amount: .12, at: 1.8, for: 1.6, pivot: [2294,876]}]},
          flowers: {length: 8, steps: [{layers: skunk, do: 'stretch', amount: .1, at: 0, for: 2.6, pivot: [2018,872]}, {layers: skunk, do: 'hop', amount: 46, at: 1.1, for: 1.6, pivot: [2018,872]}, {layers: skunk, do: 'hop', amount: 34, at: 3.2, for: 1.6, pivot: [2018,872]},
            {layers: posy, do: 'drift', at: 0, for: 7.6, pivot: [1960,790], amount: [{at: 0}, {at: .06, y: 10}, {at: .15, y: -46, turn: -.12}, {at: .3, y: -40, turn: .1}, {at: .5, y: -46, turn: -.1}, {at: .8, y: -40, turn: .06}, {at: 1}]},
            {layers: lemur, do: 'hop', amount: 44, at: 1.7, for: 1.6, pivot: [2294,876]}, {layers: yak, do: 'nod', amount: 14, at: 1.9, for: 1.8, pivot: [2182,405]},
            ...petals.map(([x, y, turn], i) => ({layers: ['farewell-flowers-'+(i+1)], do: 'drift', at: 1+i*.07, for: 6.2, pivot: [1918,706], amount: [
              {at: 0, x: 86, y: -7, size: .3}, {at: .14, x: x*.9, y: y-40, turn: turn*2, size: 1.25}, {at: .3, x: x*1.05, y, turn: turn*2.6, size: 1.15}, {at: .5, x: x*.92, y: y*.55, turn: turn*2}, {at: .7, x: x*1.06, y: y*.1+20, turn: turn*2.7}, {at: .88, x, y: 190, turn: turn*2.2}, {at: 1, x, y: 200, turn: turn*2.2, size: .1}]}))],
            show: petals.map((_, i) => ({layer: 'farewell-flowers-'+(i+1), at: 1+i*.07, for: 6.2}))},
          yarn: {length: 2.2, steps: [{layers: ['yarn-ball'], do: 'hop', amount: 34, at: 0, for: 1.2, pivot: [2012,428]}, {layers: ['yarn-ball'], do: 'shake', amount: .2, at: .6, for: 1.6, pivot: [2012,428]}]},
          'east-lamp': once(['east-lamp'], 'shake', .35, 2.2, [2438,42])
        }
      },
      {
        ...part(2),
        idle: [{layers: ['reading-lamp'], sway: .03, every: 3.8, pivot: [1404,42]}, {layers: ['waving-fish','waving-fin'], rise: 5, sway: .05, every: 2.7, pivot: [1836,306]}, {layers: ['waving-fin'], sway: .16, every: 1.1, pivot: [1827,310]}],
        bends: [
          {layer: 'hare-far-foot', pivot: [1274,815], joint: 14, swing: .13, every: 1.45},
          {layer: 'hare-near-foot', pivot: [1373,819], joint: 16, swing: .16, every: .82},
          {layer: 'lookout-tail', pivot: [1584,390], joint: 14, swing: .16, every: 2.6}
        ],
        characters: [
          {id: 'shy-lion', name: 'Shy lion', x: 1103, y: 221, r: 146, face: [990,80,250,250], layers: lion, tap: 'hide',
            act: 'sway', pace: .95, spring: .5, feet: lap,
            // Nobody there? The paper comes down. Oh! Somebody. Up it goes.
            habit: {every: 7.8, first: 4.4, steps: [{layers: paper, do: 'drift', at: 0, for: 5, pivot: fold, amount: [{at: 0}, {at: .16, y: 10, size: 1.3, face: .84}, {at: .34, y: 10, size: 1.3, face: .84}, {at: .5, y: 34, turn: .03}, {at: .74, y: 34, turn: -.03}, {at: .84, y: 8, size: 1.14, face: .92}, {at: 1}]},
              {layers: cub, do: 'drift', at: 0, for: 5, pivot: lap, amount: [{at: 0}, {at: .16, size: .88, face: 1.1}, {at: .34, size: .88, face: 1.1}, {at: .5, turn: -.06}, {at: .62, turn: .06}, {at: .74, turn: .06}, {at: 1}]},
              {layers: lion, do: 'nod', amount: 8, at: 5.3, for: 1.6, pivot: lap}]},
            hold: [1172,92,34], above: [1110,40], below: [1110,430], says: ['Nobody look at my hair.']},
          {id: 'lookout-meerkat', name: 'Lookout meerkat', x: 1544, y: 288, r: 96, face: [1476,196,136,136], layers: meerkat, tap: 'lookout',
            act: 'sway', pace: 1.5, feet: [1544,405],
            // Up. Left? Right? Down.
            habit: {every: 5.7, first: 2.1, steps: [{layers: meerkat, do: 'stretch', amount: .34, at: 0, for: 3.2, pivot: [1544,405]},
              {layers: meerkat, do: 'drift', at: .5, for: 2.3, pivot: [1544,405], amount: [{at: 0}, {at: .25, turn: -.13}, {at: .45, turn: -.13}, {at: .65, turn: .13}, {at: .85, turn: .13}, {at: 1}]}, {layers: meerkat, do: 'hop', amount: 18, at: 3.7, for: 1.2, pivot: [1544,405]}]},
            hold: [1560,331,34], above: [1544,-6], below: [1544,418], says: ['Train? Train? No. Train?']},
          {id: 'restless-hare', name: 'Restless hare', x: 1337, y: 681, r: 130, face: [1200,500,200,200], layers: hare, tap: 'drum',
            act: 'sway', pace: 1.6, spring: .9, feet: [1336,829],
            // Tap, tap. One foot. Now both feet. Is it my turn yet?
            habit: {every: 4.3, steps: [...again([0,.45,.9], near), ...again([1.5,1.95,2.4], near), ...again([1.5,1.95,2.4], far), {layers: hare, do: 'hop', amount: 26, at: 1.5, for: 1.3, pivot: [1336,829]}, {layers: hare, do: 'lean', amount: -.13, at: 2.8, for: 1.4, pivot: [1336,829]}, {layers: hare, do: 'lean', amount: .07, at: 0, for: 1.4, pivot: [1336,829]}]},
            above: [1330,430], below: [1336,930], says: []}
        ],
        finds: [
          {id: 'pink-comb', name: 'Pink comb', x: 1640, y: 840, r: 72, size: 62, reaction: 'shy-lion', glad: 'comb', watch: ['shy-lion'],
            cover: {name: 'rib of the pink heater', closed: 'heater-fin-closed', open: 'heater-fin-open'},
            riddle: 'All teeth, no mouth.', hint: 'Look on the ribbed heater.', thanks: 'My hair is a hit!'}
        ],
        toys: [
          {id: 'valve', x: 1826, y: 768, width: 90, height: 84, move: 'valve'},
          {id: 'heater', x: 1640, y: 840, width: 352, height: 290, move: 'rattle'},
          {id: 'goldfish', x: 1836, y: 307, width: 210, height: 184, move: 'wave'},
          scarf('middle',1620,634,250,86,'wave-middle'),
          {id: 'reading-lamp', x: 1404, y: 110, width: 124, height: 146, move: 'reading-lamp'}
        ],
        moves: {
          ...waves['room-2'],
          // Behind the paper, quick!
          hide: {length: 3.2, steps: [{layers: paper, do: 'drift', at: 0, for: 3.2, pivot: fold, amount: [{at: 0}, {at: .1, y: 14, size: 1.46, face: .78}, {at: .3, y: 14, size: 1.42, face: .8, turn: .03}, {at: .5, y: 14, size: 1.42, face: .8, turn: -.03}, {at: .62, y: 14, size: 1.42, face: .8}, {at: .78, y: 8, size: 1.12, face: .94}, {at: .88, y: 8, size: 1.12, face: .94}, {at: 1}]},
            {layers: cub, do: 'drift', at: 0, for: 3.2, pivot: lap, amount: [{at: 0}, {at: .1, size: .82, face: 1.14}, {at: .62, size: .84, face: 1.12}, {at: .78}, {at: 1}]}]},
          // One stroke, and it is perfectly flat for a whole second. Then, poof: a little too big, and back.
          comb: {length: 4.6, pocket: {at: 0, for: 2.4}, steps: [
            {layers: paper, do: 'drift', at: 0, for: 4.6, pivot: fold, amount: [{at: 0}, {at: .15, y: 22}, {at: .85, y: 22}, {at: 1}]},
            {layers: ['comb-stroke'], do: 'drift', at: 0, for: 2.4, pivot: [1116,220], amount: [{at: 0, x: 56, y: -128, size: .55}, {at: .06, x: 60, y: -190, turn: -1.4}, {at: .16, x: -110, y: -110, turn: -2.3}, {at: .27, x: -110, y: -110, turn: -2.3}, {at: .39, x: -50, y: -134, turn: -1.9}, {at: .5, x: 36, y: -140, turn: -1.4}, {at: .62, x: 116, y: -104, turn: -.7}, {at: .8, x: 56, y: -112, size: .55}, {at: 1, x: 56, y: -112, size: .55}]},
            {layers: cub, do: 'drift', at: 1.1, for: 3.5, pivot: lap, amount: [{at: 0}, {at: .1, size: .96, face: 1.04}, {at: .37, size: .96, face: 1.04}, {at: .45, size: 1.17, face: .98}, {at: .54, size: 1.17, face: .98}, {at: .68, size: .97, face: 1.02}, {at: .82, size: 1.02}, {at: 1}]}],
            show: [{layer: 'comb-stroke', at: 0, for: 2.4}, {layer: 'lion-flat', at: 1.4, for: 1}], hide: [{layer: 'shy-lion', at: 1.4, for: 1}]},
          lookout: {length: 3, steps: [{layers: ['lookout-meerkat'], do: 'stretch', amount: .55, at: 0, for: 3, pivot: [1544,405]}, {layers: ['lookout-meerkat'], do: 'drift', at: .5, for: 2, pivot: [1544,405], amount: [{at: 0}, {at: .2, turn: -.18}, {at: .4, turn: -.18}, {at: .6, turn: .18}, {at: .8, turn: .18}, {at: 1}]}]},
          // Twice as tall! I can see farther!
          grow: {length: 4.4, steps: [{layers: ['lookout-meerkat'], do: 'drift', at: 0, for: 4.4, pivot: [1544,405], amount: [{at: 0}, {at: .06, size: .86, face: 1.2}, {at: .16, size: 2, face: .5}, {at: .2, size: 1.88, face: .53}, {at: .32, size: 1.9, face: .53, turn: -.04}, {at: .46, size: 1.9, face: .53, turn: -.04}, {at: .58, size: 1.9, face: .53, turn: .12}, {at: .72, size: 1.9, face: .53, turn: .12}, {at: .8, size: 1.9, face: .53}, {at: .9, size: .84, face: 1.25}, {at: 1}]},
            {layers: ['lookout-tail'], do: 'shake', amount: .14, at: .3, for: 3, pivot: [1584,390]}]},
          drum: {length: 2.2, steps: [...again([0,.32,.64], {...near, for: .32}), ...again([1,1.35,1.7], {...near, for: .34}), ...again([1,1.35,1.7], {...far, for: .34}), {layers: hare, do: 'shake', amount: .05, at: .9, for: 1.3, pivot: [1336,829]}]},
          // Two up and one to the side.
          'l-jump': {length: 1.3, steps: [{layers: ['knight-on-board'], do: 'ride', at: 0, for: 1.3, pivot: [1118,768], amount: [{at: 0, x: -33, y: 38}, {at: .2, x: -33, y: 38}, {at: .34, x: -33, y: -26}, {at: .5, x: -33}, {at: .62, x: -33}, {at: .78, x: -16, y: -40}, {at: .94}, {at: 1}]}]},
          // Check! The chair stays. The hare does not.
          tumble: {length: 4.2, steps: [{layers: hare, do: 'ride', at: 0, for: 4.2, pivot: [1370,780], amount: [{at: 0}, {at: .05, y: -46, turn: -.08}, {at: .1, y: -20, turn: .5}, {at: .17, x: -10, y: 96, turn: 1.5}, {at: .2, x: -10, y: 78, turn: 1.4}, {at: .23, x: -10, y: 96, turn: 1.5},
              {at: .62, x: -10, y: 96, turn: 1.5}, {at: .72, x: -6, y: -50, turn: .5}, {at: .8, turn: -.08}, {at: .86, y: -14}, {at: .92}, {at: 1}]},
            ...again([1.1,1.5,1.9,2.3], near), ...again([1.3,1.7,2.1], far), {layers: ['chess-chair'], do: 'shake', amount: .05, at: .3, for: 1.2, pivot: [1350,960]}, {layers: ['walnut-king','walnut-piece'], do: 'shake', amount: .16, at: .6, for: 1.4, pivot: [1190,772]}]},
          rattle: {length: 2.2, steps: [...ribs.flatMap((rib, i) => [0,.9].map(at => ({layers: [].concat(rib), do: 'hop', amount: 15, at: at+i*.09, for: .5, pivot: [1505+i*45,944]}))), {layers: ['valve'], do: 'spin', amount: 1, at: 0, for: 2, pivot: [1821,768]}]},
          valve: once(['valve'], 'spin', 2, 1.8, [1821,768]),
          wave: {length: 2.6, steps: [{layers: ['waving-fin'], do: 'shake', amount: .7, at: .3, for: 2, pivot: [1827,310]}, {layers: ['waving-fish','waving-fin'], do: 'slide', amount: -14, at: 0, for: 2.6, pivot: [1836,306]}, {layers: ['waving-fish','waving-fin'], do: 'lean', amount: .16, at: 0, for: 2.6, pivot: [1836,306]}]},
          'reading-lamp': once(['reading-lamp'], 'shake', .35, 2.2, [1404,42])
        }
      },
      {
        ...part(4),
        idle: [{layers: ['coat-rack-opossum'], sway: .09, every: 3.3, pivot: [2711,182]}, {layers: ['raincoat'], sway: .02, every: 4.6, pivot: [2580,84]}, {layers: ['railway-coat'], sway: .02, every: 5.1, pivot: [2878,84]}],
        characters: [
          {id: 'coat-rack-opossum', name: 'Coat-rack opossum', x: 2712, y: 289, r: 90, face: [2636,290,150,120], layers: ['opossum-tail','coat-rack-opossum'], tap: 'swing',
            // Hangs by the tail, so only the sleeper swings.
            habit: {every: 7.3, first: .8, steps: [{layers: ['coat-rack-opossum'], do: 'drift', at: 0, for: 4.2, pivot: [2711,182], amount: [{at: 0}, {at: .15, turn: .16}, {at: .35, turn: -.2}, {at: .55, turn: .18}, {at: .75, turn: -.12}, {at: 1}]}, {layers: ['coat-rack-opossum'], do: 'stretch', amount: .1, at: 4.4, for: 2.2, pivot: [2711,182]}]},
            feet: [2711,182], above: [2711,70], below: [2712,404], says: []}
        ],
        finds: [
          {id: 'candy-cane', name: 'Candy cane', x: 2740, y: 550, r: 100, size: 104, reaction: 'lookout-meerkat', glad: 'grow', watch: ['lookout-meerkat'],
            cover: {name: 'red umbrella handle', closed: 'umbrella-hook-closed', open: 'umbrella-hook-open'},
            riddle: 'I’m a hook you can eat.', hint: 'Check the umbrella stand.', thanks: 'Minty! I can see farther!'}
        ],
        toys: [
          {id: 'raincoat', x: 2580, y: 200, width: 130, height: 220, move: 'raincoat'},
          {id: 'railway-coat', x: 2878, y: 200, width: 170, height: 220, move: 'railway-coat'},
          {id: 'umbrella-stand', x: 2778, y: 800, width: 330, height: 330, move: 'umbrellas'},
          {id: 'mint-umbrella', x: 2920, y: 530, width: 130, height: 220, move: 'umbrellas'}
        ],
        moves: {
          // Out like a bell, and the coats swing along.
          swing: {length: 3, steps: [{layers: ['coat-rack-opossum'], do: 'shake', amount: .42, at: 0, for: 3, pivot: [2711,182]}, {layers: ['raincoat'], do: 'shake', amount: .16, at: .25, for: 2.6, pivot: [2580,84]}, {layers: ['railway-coat'], do: 'shake', amount: .16, at: .4, for: 2.5, pivot: [2878,84]}]},
          raincoat: once(['raincoat'], 'shake', .22, 2, [2580,84]),
          'railway-coat': once(['railway-coat'], 'shake', .22, 2, [2878,84]),
          umbrellas: {length: 1.8, steps: [['umbrella-blue',2700,880],['umbrella-mint',2860,900],['spare-hook',2852,690]].map(([layer, x, y], i) => ({layers: [layer], do: 'shake', amount: .06, at: i*.12, for: 1.4, pivot: [x,y]}))}
        }
      }
    ]
  };
})());
