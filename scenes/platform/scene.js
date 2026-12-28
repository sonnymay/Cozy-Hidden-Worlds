// Scene 3 · The Train Station. This is the platform, at its real place in the full
// 4608 x 3072 station, beside the tracks. Everything outside it is only the
// approved sketch for now. The room has a world of its own until the station's rooms
// are joined. Its pictures live in ../train-station/platform, described there.
addScene((() => {
  const part = number => ({id: 'platform-'+number, place: 'platform', layers: 'platform/platform-'+number, x: 0, y: 1590, scale: .5, sharp: 1.5});
  const once = (layers, act, amount, length, pivot) => ({length, steps: [{layers, do: act, amount, at: 0, for: length, pivot}]});
  // The same small thing several times in a row.
  const again = (times, step) => times.map(at => ({...step, at}));
  // A little path: [at, x, y, turn, size, face].
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at, x, y, turn, size, face}));

  const flags = ['flag-post','flag-row'], post = [208,668], tub = ['flower-tub'], soil = [560,800];
  const cheetah = ['scarf-tail','late-cheetah','scarf-collar'], runner = [...cheetah,'cheetah-shadow'], paws = [1020,790], knot = [1028,590], jet = ['fountain-jet'], tap = [1504,524];
  const slots = [[1831,525],[1949,525],[1831,603],[1949,603]];
  const goat = ['accordion-goat','accordion','goat-hoof-near','goat-hoof-far'], hooves = [2880,776], strap = [2882,645];
  const frog = ['tuba-frog','tuba','frog-hand-far','frog-hand-near'], full = [...frog,'whistle-peeking','bubble-left'], seat = [3300,780];
  const hen = ['drum-hen'], drum = ['hen-drum'], claws = [3676,652], floor = [3680,776];
  const mouse = ['triangle-mouse','silver-triangle','beater','mouse-paw-near','mouse-paw-far'], toes = [3990,766], paw = [4018,684], string = [4073,622];
  const lamps = [2692,760], lights = ['signal-post','red-light','green-light','yellow-light','lemon-light','dark-light'];
  const hippo = ['weepy-hippo','hanky','hippo-fingers'], feet = [4355,774], corner = [4392,647], eye = [4385,512], handle = [4223,515];
  const rolled = [['flag-green',[4918,785]],['umbrella-rolled',[4940,785]],['flag-small',[4942,785]],['flag-blue',[4978,785]],['flag-red',[5018,785]]];
  const bench = ['bench-seat'], hinge = [5590,707];
  // The accordion opens to the right, and the far hoof goes along with it.
  const squeeze = (at, length, wide) => [
    {layers: ['accordion'], do: 'drift', at, for: length, pivot: strap, amount: path([0],[.5,0,0,0,1,1+wide],[1])},
    {layers: ['goat-hoof-far'], do: 'drift', at, for: length, pivot: [3010,645], amount: path([0],[.5,128*wide],[1])}
  ];
  // Ting. Only the beater moves, and the triangle swings on its string.
  const ting = at => [{layers: ['beater'], do: 'drift', at, for: .5, pivot: paw, amount: path([0],[.35,0,0,.3],[.6,0,0,-.12],[1])}, {layers: ['silver-triangle'], do: 'shake', amount: .3, at: at+.3, for: 1.4, pivot: string}];
  const drops = [1,2,3,4].map(n => 'tear-'+n), from = [[4185,420],[4225,420],[4275,420],[4325,420]];

  return {
    id: 'platform',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/platform/whole.webp',
    small: 'platform/small',
    arrival: {x: 1720, y: 1800, across: 2100},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'The train is late…', start: 'Tap the frog.',
      instructions: 'The platform of the train station. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Wait for it…', allFound: 'All three found!', allThanks: 'All aboard! Any minute now.'
    },
    places: [{id: 'platform', name: 'Platform', x: 1520, y: 1800, width: 3040, height: 420, spots: [[430,1800],[950,1800],[1480,1800],[2010,1800],[2580,1800]]}],
    tasks: [
      {find: 'triangle-mouse', label: 'Find the one-note player', tag: ['One-note','player'], clue: 'Who waits to play one note?', tip: 'Look for the silver triangle.'}
    ],
    lookalikes: [
      {x: 1831, y: 525, width: 100, height: 64, guest: 'accordion-goat', line: 'That lemon is the sun!'}
    ].map(item => ({...item, x: item.x/2, y: 1590+item.y/2, width: item.width/2, height: item.height/2})),
    // The Late Band tries again, one step behind each other.
    relays: {band: {every: .9, alone: 17, moves: [['platform-4','play'],['platform-5','toot'],['platform-5','drum']]}},
    // Everybody plays, everybody stops, and then the one note.
    ending: {
      piece: 'platform-6', move: 'solo', duration: 9.2, hearts: [[4000,470]],
      then: [{at: .2, piece: 'platform-4', move: 'play'}, {at: .8, piece: 'platform-5', move: 'toot'}, {at: 1.4, piece: 'platform-5', move: 'drum'},
        {at: 5.9, piece: 'platform-4', move: 'go'}, {at: 6, piece: 'platform-4', move: 'cheer'}, {at: 6.1, piece: 'platform-5', move: 'cheer'}, {at: 6.4, piece: 'platform-6', move: 'sob'}],
      look: [{at: 0, x: 1650, y: 1810, near: 1}, {at: 2.4, x: 1650, y: 1810, near: 1}, {at: 3.8, x: 1990, y: 1830, near: 1.2}, {at: 6, x: 1990, y: 1830, near: 1.2}, {at: 7.8, x: 1800, y: 1810, near: 1}],
      cues: [{at: .3, chord: [55,59,62]}, {at: 5.1, chord: [86], always: true}]
    },
    party: {duration: 5, look: [{at: 0, x: 1720, y: 1800, near: 1}]},
    postcard: {
      image: 'scenes/platform/postcard.webp', alt: 'A mouse plays one note on a silver triangle beside a hen on a drum and a frog with a tuba.',
      headline: 'Ting!', text: 'One note. Perfect.', download: 'Platform.webp'
    },
    pieces: [
      {
        ...part(1),
        idle: [{layers: ['flag-row'], sway: .02, every: 2.9, pivot: [214,524]}],
        toys: [
          {id: 'flags', x: 480, y: 570, width: 520, height: 120, move: 'wave'},
          {id: 'flower-tub', x: 560, y: 712, width: 210, height: 180, move: 'bloom'}
        ],
        moves: {
          wave: {length: 2.6, steps: [{layers: ['flag-row'], do: 'drift', at: 0, for: 2.6, pivot: [214,524], amount: path([0],[.12,0,0,-.13],[.27,0,0,.1],[.42,0,0,-.08],[.58,0,0,.06],[.75,0,0,-.03],[1])}, {layers: flags, do: 'shake', amount: .015, at: 0, for: 1.2, pivot: post}]},
          bloom: {length: 2.2, steps: [{layers: tub, do: 'drift', at: 0, for: 2.2, pivot: soil, amount: path([0],[.15,0,0,0,.93,1.06],[.35,0,0,.03,1.16,.97],[.5,0,0,-.03,1.1],[.7,0,0,.02,1.04],[1])}]}
        }
      },
      {
        ...part(2),
        idle: [{layers: jet, sway: .035, every: 1.1, pivot: tap}],
        characters: [
          {id: 'late-cheetah', name: 'Late cheetah', x: 1030, y: 610, r: 165, face: [960,420,230,200], layers: cheetah, hangs: ['scarf-tail'], shadow: 'cheetah-shadow', tap: 'race',
            pace: 1.1, spring: .5, feet: paws,
            // Running on the spot. The train has not come yet.
            habit: {every: 4.7, first: .8, steps: [...again([0,.4,.8,1.2], {layers: cheetah, do: 'hop', amount: 20, for: .4, pivot: paws}), {layers: runner, do: 'drift', at: 0, for: 3.2, pivot: paws, amount: path([0],[.45,46],[.7,46],[1])}, {layers: ['scarf-tail'], do: 'shake', amount: .14, at: .2, for: 3, pivot: knot}]},
            above: [1050,405], below: [1020,808], says: []}
        ],
        toys: [{id: 'drinking-fountain', x: 1440, y: 590, width: 170, height: 220, move: 'squirt'}],
        moves: {
          // Whoosh! Past the board, back again, and still too early.
          race: {length: 4.6, steps: [{layers: runner, do: 'drift', at: 0, for: 4.6, pivot: paws, amount: path([0],[.1,-40],[.36,720],[.42,720,0,0,1,1],[.47,720,0,0,1,-1],[.82,-60,0,0,1,-1],[.88,-60],[1])},
            ...again([.5,.8,1.1,1.4,2.2,2.5,2.8,3.1,3.4], {layers: cheetah, do: 'hop', amount: 24, for: .3, pivot: paws}), {layers: ['scarf-tail'], do: 'shake', amount: .2, at: .3, for: 3.6, pivot: knot}]},
          // The water reaches a little too far.
          squirt: {length: 2.6, steps: [{layers: jet, do: 'drift', at: 0, for: 2.4, pivot: tap, amount: path([0],[.15,0,0,0,.4],[.3,0,0,.05,2.5],[.45,0,0,-.05,2.2],[.6,0,0,.05,2.6],[.8,0,0,0,.8],[1])}, {layers: cheetah, do: 'shake', amount: .04, at: .8, for: 1.6, pivot: paws}]},
          ready: {length: 1.6, steps: [{layers: cheetah, do: 'lean', amount: .09, at: 0, for: 1.6, pivot: paws}, ...again([.2,.5,.8,1.1], {layers: cheetah, do: 'hop', amount: 18, for: .3, pivot: paws})]}
        }
      },
      {
        ...part(3),
        toys: [{id: 'departure-board', x: 1890, y: 620, width: 300, height: 260, move: 'change'}],
        moves: {
          // Click, click, click, click. Everything is somewhere else.
          change: {length: 4.4,
            hide: slots.map((_, i) => ({layer: 'panel-'+(i+1), at: .25+i*.18, for: 3})), show: slots.map((_, i) => ({layer: 'next-'+(i+1), at: .25+i*.18, for: 3})),
            steps: slots.flatMap((pivot, i) => [
              {layers: ['panel-'+(i+1)], do: 'drift', at: i*.18, for: 3.5, pivot, amount: path([0],[.07,0,0,0,1,.05],[.93,0,0,0,1,.05],[1])},
              {layers: ['next-'+(i+1)], do: 'drift', at: .25+i*.18, for: 3, pivot, amount: path([0,0,0,0,1,.05],[.08],[.92],[1,0,0,0,1,.05])}])}
        }
      },
      {
        ...part(4),
        characters: [
          {id: 'accordion-goat', name: 'Accordion goat', x: 2870, y: 600, r: 150, face: [2765,405,210,180], layers: goat, shadow: 'goat-shadow', tap: 'play',
            act: 'sway', pace: .9, spring: .6, feet: hooves,
            habit: {every: 5.3, first: 1.9, steps: [...squeeze(0,1.3,.2), ...squeeze(1.3,1.3,.26), {layers: goat, do: 'lean', amount: -.06, at: 0, for: 1.3, pivot: hooves}, {layers: goat, do: 'lean', amount: .06, at: 1.3, for: 1.5, pivot: hooves}]},
            hold: [2968,530,50], above: [2870,400], below: [2880,794], says: ['We’re the Late Band. Sorry.']}
        ],
        finds: [
          {id: 'lemon-drop', name: 'Lemon drop', x: 2692, y: 553, r: 46, size: 52, reaction: 'accordion-goat', glad: 'sour', watch: ['accordion-goat'],
            cover: {name: 'yellow light', closed: 'lemon-light', open: 'dark-light'},
            riddle: 'I look sunny and taste sour.', hint: 'Check the signal’s yellow light.', thanks: 'Sweet! No, sour!'}
        ],
        toys: [{id: 'signal', x: 2692, y: 625, width: 120, height: 280, move: 'mind'}],
        moves: {
          // Go! No, stop! No, go!
          mind: {length: 3.6, then: [{at: .2, piece: 'platform-2', move: 'ready'}], show: [{layer: 'green-light', at: .1, for: .8}, {layer: 'red-light', at: 1, for: .8}, {layer: 'green-light', at: 1.9, for: .5}, {layer: 'red-light', at: 2.5, for: .9}],
            steps: [{layers: lights, do: 'shake', amount: .04, at: 0, for: 3.2, pivot: lamps}, ...again([.1,1.9], {layers: lights, do: 'stretch', amount: .07, for: .8, pivot: lamps}), ...again([1,2.5], {layers: lights, do: 'squash', amount: .08, for: .8, pivot: lamps})]},
          go: {length: 2.4, show: [{layer: 'green-light', at: 0, for: 2.4}], steps: [{layers: lights, do: 'stretch', amount: .08, at: 0, for: 1.4, pivot: lamps}]},
          play: {length: 3, steps: [...[0,.7,1.4].flatMap(at => squeeze(at,.7,.32)), {layers: goat, do: 'shake', amount: .045, at: 0, for: 2.4, pivot: hooves}, ...again([0,.7,1.4], {layers: goat, do: 'hop', amount: 14, for: .6, pivot: hooves})]},
          cheer: {length: 1.6, steps: again([0,.7], {layers: goat, do: 'hop', amount: 34, for: .7, pivot: hooves})},
          // Mmm… Oh! Everything squeezes shut.
          sour: {length: 4.4, pocket: {at: 0, for: 4}, steps: [{layers: goat, do: 'lean', amount: -.06, at: 0, for: 1.1, pivot: hooves},
            {layers: goat, do: 'drift', at: 1.1, for: 2.4, pivot: hooves, amount: path([0],[.12,0,0,0,1.02,.7],[.24,0,0,.04,1.02,.78],[.36,0,0,-.04,1.02,.7],[.55,0,0,.02,1.02,.74],[.72,0,0,0,1.02,1.12],[.86,0,0,0,1,.96],[1])}, {layers: goat, do: 'hop', amount: 26, at: 3.5, for: .8, pivot: hooves}]}
        }
      },
      {
        ...part(5),
        characters: [
          {id: 'tuba-frog', name: 'Tuba frog', x: 3330, y: 610, r: 170, face: [3180,380,240,180], layers: full, shadow: 'frog-shadow', tap: 'toot',
            spring: .3, feet: seat,
            // In goes the air. More air. And out.
            habit: {every: 6.1, first: 3.1, steps: [{layers: full, do: 'drift', at: 0, for: 4.2, pivot: seat, amount: path([0],[.2,0,0,0,1.05],[.28,0,0,0,1.045],[.5,0,0,0,1.1],[.62,0,0,0,1.1],[.72,0,0,-.03,.97],[.84,0,0,.02,1.01],[1])}]},
            above: [3320,385], below: [3300,800], says: []},
          {id: 'drum-hen', name: 'Drum hen', x: 3680, y: 580, r: 135, face: [3540,455,180,170], layers: ['hen-drum','surprise-egg','drum-hen'], hangs: ['hen-drum','surprise-egg'], shadow: 'drum-shadow', tap: 'look',
            spring: .5, feet: claws,
            // Peck, peck, peck. Sit. Nothing yet?
            habit: {every: 4.4, first: 2.3, steps: [...again([0,.35,.7], {layers: hen, do: 'lean', amount: -.12, for: .35, pivot: claws}), ...again([.12,.47,.82], {layers: drum, do: 'squash', amount: .04, for: .3, pivot: floor}), {layers: hen, do: 'hop', amount: 26, at: 1.6, for: .8, pivot: claws}, {layers: hen, do: 'lean', amount: .07, at: 2.5, for: 1.4, pivot: claws}]},
            hold: [3556,580,58], above: [3680,450], below: [3680,792], says: []}
        ],
        finds: [
          {id: 'gold-whistle', name: 'Gold whistle', x: 3140, y: 408, r: 58, size: 54, reaction: 'drum-hen', glad: 'peep', watch: ['drum-hen'],
            cover: {name: 'tuba', closed: 'whistle-peeking', open: 'bubble-left'},
            riddle: 'I peep but I’m not a chick.', hint: 'Look inside the big tuba.', thanks: 'Peep? Is that my chick?'}
        ],
        moves: {
          // Fffff… bigger than the tuba… TOOT!
          toot: {length: 3.4, steps: [{layers: full, do: 'drift', at: 0, for: 3.4, pivot: seat, amount: path([0],[.2,0,0,0,1.08],[.26,0,0,0,1.07],[.48,0,0,.02,1.2],[.56,0,0,.02,1.2],[.62,0,0,-.07,.93],[.72,0,0,.03,1.04],[.86,0,0,0,.99],[1])}]},
          drum: {length: 2.6, steps: [...again([0,.3,.6,.9,1.2,1.5], {layers: hen, do: 'lean', amount: -.16, for: .3, pivot: claws}), ...again([.1,.4,.7,1,1.3,1.6], {layers: drum, do: 'squash', amount: .06, for: .28, pivot: floor}), {layers: hen, do: 'hop', amount: 60, at: 1.85, for: .7, pivot: claws}]},
          // Up. Is that…? Sit down again, quickly.
          look: {length: 4, show: [{layer: 'surprise-egg', at: .35, for: 2.7}], steps: [{layers: hen, do: 'drift', at: 0, for: 3.6, pivot: claws, amount: path([0],[.06,0,4,0,.96,1.05],[.18,0,-128,.05],[.3,0,-118,-.16],[.5,0,-122,-.2],[.62,0,-124,.12],[.72,0,-128],[.82,0,0,0,1.03],[.88,0,0,0,.96,1.05],[1])}, {layers: ['surprise-egg'], do: 'shake', amount: .16, at: 1, for: 1.4, pivot: [3683,652]}]},
          // Peep! Everybody jumps. And she looks under herself at once.
          peep: {length: 4.8, show: [{layer: 'surprise-egg', at: 1.2, for: 2.9}], then: [{at: .5, piece: 'platform-4', move: 'cheer'}, {at: .7, piece: 'platform-6', move: 'jump'}],
            steps: [{layers: hen, do: 'stretch', amount: .1, at: 0, for: .9, pivot: claws}, {layers: full, do: 'hop', amount: 26, at: .4, for: .9, pivot: seat}, {layers: hen, do: 'drift', at: .9, for: 3.8, pivot: claws, amount: path([0],[.06,0,4,0,.96,1.05],[.18,0,-128,.05],[.3,0,-118,-.16],[.5,0,-122,-.2],[.62,0,-124,.12],[.74,0,-128],[.84,0,0,0,1.03],[.9,0,0,0,.96,1.05],[1])}, {layers: ['surprise-egg'], do: 'shake', amount: .2, at: 1.6, for: 1.9, pivot: [3683,652]}]},
          cheer: {length: 1.8, steps: [...again([0,.75], {layers: hen, do: 'hop', amount: 60, for: .75, pivot: claws}), {layers: full, do: 'hop', amount: 26, at: .1, for: .9, pivot: seat}]}
        }
      },
      {
        ...part(6),
        characters: [
          {id: 'triangle-mouse', name: 'Triangle mouse', x: 3985, y: 630, r: 130, face: [3890,480,200,180], layers: mouse, hangs: ['silver-triangle','beater'], shadow: 'mouse-shadow', tap: 'bow',
            pace: 1.2, spring: .6, feet: toes,
            // Is it now? No. Now? Not yet.
            habit: {every: 5.7, first: 4.1, steps: [{layers: mouse, do: 'drift', at: 0, for: 4, pivot: toes, amount: path([0],[.12,0,0,-.075],[.4,0,0,-.075],[.5,0,0,.085,1.03],[.75,0,0,.085,1.03],[1])}, {layers: ['silver-triangle'], do: 'shake', amount: .16, at: 1.6, for: 2, pivot: string}]},
            above: [3980,450], below: [3990,784], says: ['Shh. My note is coming.']},
          {id: 'weepy-hippo', name: 'Weepy hippo', x: 4355, y: 600, r: 165, face: [4215,410,270,190], layers: hippo, hangs: ['hanky'], shadow: 'hippo-shadow', tap: 'sob',
            pace: .85, spring: .4, feet,
            // Bye! Bye! Whoever that was.
            habit: {every: 6.7, first: 1.3, steps: [{layers: hippo, do: 'drift', at: 0, for: 4.2, pivot: feet, amount: path([0],[.15,0,0,-.06],[.3,0,0,.04],[.45,0,0,-.06],[.6,0,0,.04],[.75,0,0,-.05],[1])}, {layers: ['hanky'], do: 'shake', amount: .2, at: .4, for: 3.4, pivot: corner}]},
            hold: [4213,505,72], above: [4355,405], below: [4355,792], says: ['Goodbye, whoever you are!']}
        ],
        moves: {
          jump: {length: 1.2, steps: [{layers: mouse, do: 'hop', amount: 30, at: 0, for: .9, pivot: toes}, {layers: hippo, do: 'hop', amount: 30, at: .1, for: 1, pivot: feet}]},
          // Sniff. So happy. Two very big tears.
          sob: {length: 3.2, steps: [{layers: hippo, do: 'shake', amount: .035, at: 0, for: 2.4, pivot: feet}, {layers: ['hanky'], do: 'shake', amount: .3, at: 0, for: 2.8, pivot: corner}, ...drops.slice(0,2).map((id, i) => ({layers: [id], do: 'drift', at: .2+i*.5, for: 1.5, pivot: from[i], amount: path(...[[0,0,0,.3],[.3,10,30,1.5],[.85,26,220,1.4],[1,28,240,.1]].map(([at, x, y, size]) => [at,eye[0]-from[i][0]+x+i*14,eye[1]-from[i][1]+y,0,size]))}))],
            show: drops.slice(0,2).map((layer, i) => ({layer, at: .2+i*.5, for: 1.5}))},
          // Up it goes. It catches every tear. And then it tips.
          rain: {length: 6.4, pocket: {at: 0, for: 6}, show: [{layer: 'umbrella-up', at: .3, for: 5.6}, ...drops.map((layer, i) => ({layer, at: 3.7+i*.12, for: 1}))],
            steps: [{layers: ['umbrella-up'], do: 'drift', at: .3, for: 5.6, pivot: handle, amount: path([0,0,0,0,.2,.4],[.08,0,0,0,1.12],[.12],[.3,0,0,-.05],[.5,0,0,.05],[.58,0,0,-.12],[.66,20,-30,1.25],[.8,20,-30,1.25],[.92],[1,0,0,0,.2,.4])},
              {layers: hippo, do: 'stretch', amount: .04, at: .4, for: 2, pivot: feet}, ...drops.map((id, i) => ({layers: [id], do: 'drift', at: 3.7+i*.12, for: 1, pivot: from[i], amount: path(...[[0,-20,.5],[.3,-50,1.9],[.85,90+i*20,1.7],[1,110+i*20,.2]].map(([at, y, size]) => [at,4285+i*42-from[i][0],y,0,size]))})), {layers: hippo, do: 'shake', amount: .05, at: 4.4, for: 1.6, pivot: feet}]},
          // One small ting. Then a very big bow.
          bow: {length: 3.4, show: [{layer: 'ting', at: .5, for: .7}], steps: [...ting(.2), {layers: ['ting'], do: 'drift', at: .5, for: .7, pivot: [4095,690], amount: path([0,0,0,0,.4],[.5,0,0,.2,1],[1,0,0,.4,1.25])}, {layers: mouse, do: 'drift', at: 1.5, for: 1.8, pivot: toes, amount: path([0],[.3,0,0,.2,.98],[.6,0,0,.2,.98],[1])}]},
          // Wait. Wait… and… ting.
          solo: {length: 8, show: [{layer: 'ting', at: 5.1, for: 1.3}], steps: [{layers: mouse, do: 'drift', at: 0, for: 3.4, pivot: toes, amount: path([0],[.25,0,0,-.08],[.5,0,0,.05],[.75,0,0,-.08],[1])},
            {layers: mouse, do: 'stretch', amount: .09, at: 3.9, for: 1.6, pivot: toes}, ...ting(4.8), {layers: ['ting'], do: 'drift', at: 5.1, for: 1.3, pivot: [4095,690], amount: path([0,0,0,0,.3],[.3,0,0,.15,1.2],[1,0,0,.6,1.5])}, {layers: mouse, do: 'drift', at: 5.8, for: 2.1, pivot: toes, amount: path([0],[.3,0,0,.22,.98],[.65,0,0,.22,.98],[1])}]}
        }
      },
      {
        ...part(7),
        idle: rolled.map(([layer, pivot], i) => ({layers: [layer], sway: .018, every: 3.3+i*.4, pivot})),
        finds: [
          {id: 'tiny-umbrella', name: 'Tiny umbrella', x: 4934, y: 560, r: 52, size: 62, reaction: 'weepy-hippo', glad: 'rain', watch: ['weepy-hippo'],
            cover: {name: 'rolled-up flags', closed: 'umbrella-rolled', open: 'flag-small'},
            riddle: 'I open when the sky cries.', hint: 'Check the rolled-up flags.', thanks: 'For my happy tears!'}
        ],
        toys: [{id: 'rolled-flags', x: 4965, y: 735, width: 210, height: 120, move: 'rustle'}],
        moves: {
          rustle: {length: 1.8, steps: rolled.map(([layer, pivot], i) => ({layers: [layer], do: 'shake', amount: .12, at: i*.08, for: 1.4, pivot}))}
        }
      },
      {
        ...part(8),
        toys: [{id: 'seesaw-bench', x: 5590, y: 665, width: 460, height: 180, move: 'seesaw'}],
        moves: {
          // Up on this side. No, on this side.
          seesaw: {length: 3.4, steps: [{layers: bench, do: 'drift', at: 0, for: 3.4, pivot: hinge, amount: path([0],[.13,0,0,.13],[.32,0,0,-.13],[.5,0,0,.1],[.67,0,0,-.07],[.82,0,0,.03],[1])}]}
        }
      }
    ]
  };
})());
