// Scene 3, all of it: ten rooms joined into one station. Every room is still its
// own test world and brings its own guests, finds, toys and jokes. Here are only
// the walrus, the surprise trains, the ending and the lines for the whole place.
addScene((() => {
  const path = (...stops) => stops.map(([at, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at,x,y,turn,size,face}));
  const chef = ['brass-key','station-walrus'], boots = [420,536], ring = [642,406], nap = [160,248], card = [1500,868];
  // The three painted trains roll in on the lower track, stop to be looked at, and
  // leave again. They only come when the picture board calls them.
  const visit = (id, y, stop) => ({
    id, place: 'platform', layers: 'station/'+id, scale: .5, sharp: 1.5, before: 'crossing',
    travels: {path: [{at: 0, x: 4900, y}, {at: 3.4, x: 4640, y}, {at: 7.6, x: stop, y}, {at: 11, x: stop, y}, {at: 16, x: -1060, y}]},
    idle: [{layers: [id], sway: .0035, rise: 1.6, every: .62, pivot: [600,470]}],
    steam: [{x: id==='snail-train' ? 172 : 176, y: 24, size: 40, high: 190, wide: 60, every: 2}]
  });
  const trains = ['milk','sheep','snail'], show = n => 'show-'+n;

  // The ending in seconds. The suitcase is late by exactly as much as it takes to
  // be funny, and lands in the window of the coach that is already rolling.
  const wake = 5.1, leap = 8.5, caught = 9.2;
  const hops = n => Array.from({length: n}, (_, i) => i/n);
  const from = 2530, reach = 1838-from, length = caught-wake;
  // Two surprised little jumps, then a gallop, then one very big leap.
  const run = path([0],[.07,0,-46,.1],[.14],[.2,8,-34,-.12],[.26],...hops(10).flatMap(u => {
    const at = .28+u*.53, x = u*(reach+170);
    return [[at,x*2,14,-.1],[at+.026,(x-26)*2,-36,.1]];
  }),[.83,(reach+170)*2,14,-.14],[.92,(reach+62)*2,-210,.2],[1,reach*2,-40,.04]);

  return {
    id: 'station',
    preview: true,
    scene: 3,
    title: 'The Train Station',
    size: {width: 4608, height: 3072},
    whole: 'scenes/train-station/station/whole.webp',
    small: 'station/own-small',
    // The order of the little finds, three to a room.
    rooms: ['platform','ticket-hall','train-station','cafe-corner','flower-arcade','station-waiting-room','station-post-office','station-clock-roof','station-far-platform','station-sleeper'],
    arrival: {x: 2300, y: 1800, across: 1200},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'The train is late…', start: 'Tap the walrus.',
      instructions: 'The whole train station, with ten rooms. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole station', ending: 'Room for one more?', allFound: 'All thirty found!', allThanks: 'All aboard!'
    },
    tasks: [
      {find: 'station-walrus', talks: true, label: 'Find the stationmaster', tag: ['Station','master'], clue: 'Who runs this station?', tip: 'Look for a big moustache.'},
      {find: 'mole-ticket-seller', talks: true, label: 'Find the ticket seller', tag: ['Ticket','seller'], clue: 'Who stamps all the tickets?', tip: 'Go up to the big clock hall.'},
      {find: 'shrew-porter', label: 'Find the tiny porter', tag: ['Tiny','porter'], clue: 'Who carries too much?', tip: 'Look by the suitcases.'},
      {find: 'quiet-suitcase', all: true, label: 'Find all the little things', tag: ['Little','finds'], clue: 'Now find all 30 little things!', tip: 'Tap a picture for a clue.'}
    ],
    // Lines from the station words pack, for the guests they fit.
    says: {
      'weepy-hippo': ['I packed six pillows just in case.'],
      'tuba-frog': ['Want to hear my cozy low note?'],
      'drum-hen': ['One, two, six… oh, stay close!'],
      'late-cheetah': ['Whoa, maybe I can walk instead.'],
      'soup-warthog': ['Do my tusks look nice today?'],
      'photo-crab': ['Hold still, that light is lovely.'],
      'lost-emu': ['I can see right over the train.'],
      'tent-camel': ['Home is wherever I pitch camp.'],
      'stork-postie': ['Special delivery, handle gently.'],
      'present-wolf': ['I brought extra jam for sharing.'],
      'licking-calf': ['One neat stamp for your ticket.'],
      'proud-guinea': ['Care for a warm cup of clover tea?'],
      'box-cat': ['Oops, I tangled up my own paws.'],
      'shy-lion': ['Only good news in today’s paper.'],
      'skunk-with-flowers': ['Fresh daisies, sweetest on board.']
    },
    // The suitcase that never moved gives up pretending, grows feet and runs.
    ending: {
      call: 'last-train', piece: 'suitcase', move: 'wake', duration: 14.6, hearts: [[-1160,60,9.3],[-1330,20,9.7]],
      then: [
        {at: .2, piece: 'platform-4', move: 'play'}, {at: .8, piece: 'platform-5', move: 'toot'}, {at: 1.4, piece: 'platform-5', move: 'drum'},
        {at: 2.6, piece: 'stationmaster', move: 'salute'}, {at: 5.1, piece: 'runaway', move: 'run'}, {at: caught, piece: 'last-train', move: 'catch'},
        {at: 9.4, piece: 'stationmaster', move: 'salute'}, {at: 9.5, piece: 'platform-4', move: 'cheer'}, {at: 9.6, piece: 'platform-5', move: 'cheer'}, {at: 9.7, piece: 'platform-6', move: 'jump'}
      ],
      look: [{at: 0, x: 2420, y: 1880, near: 1}, {at: 5.4, x: 2420, y: 1880, near: 1}, {at: 8.6, x: 1960, y: 1890, near: 1}, {at: 9.6, x: 1740, y: 1900, near: 1.1}, {at: 11.6, x: 1330, y: 1900, near: 1}, {at: 13.4, x: 2304, y: 1536}],
      cues: [{at: 0, chord: [55,59,62]}, {at: 3.2, notes: [[74,.5,.05]]}, {at: 5.1, chord: [72,76]}, {at: 9.2, chord: [67,71,74,79], always: true}]
    },
    postcard: {
      image: 'scenes/train-station/station/postcard.webp', alt: 'Pip in a strawberry hood and an old suitcase, asleep together under one blanket at a train window.',
      headline: 'Warm steam rises on the tracks.', text: 'Every bench holds a quiet friend.\nA whistle hums in the golden air.\nRoom for one more.', download: 'Train-Station.webp'
    },
    pieces: [
      // The board in the hall calls a surprise train, a different one every time.
      {
        id: 'departures', place: 'ticket-hall', layers: 'station/departures', x: 1420, y: 680, scale: .5, sharp: 1.5, after: 'hall-2', instead: ['ticket-hall/picture-board'],
        toys: [{id: 'surprise-board', x: 1500, y: 870, width: 1040, height: 340, move: show('milk'), turns: trains.map(show), calls: trains.map(n => n+'-train'), busy: 'rattle',
          look: [{at: 0, x: 2170, y: 1110, near: 1}, {at: 2, x: 2170, y: 1110, near: 1}, {at: 4, x: 2500, y: 2130, near: 1}, {at: 7, x: 1830, y: 2130, near: 1}, {at: 10.6, x: 2180, y: 2130, near: 1}, {at: 13, x: 1850, y: 2130, near: 1}]}],
        moves: {
          ...Object.fromEntries(trains.map(n => [show(n), {length: 16.4, show: [{layer: 'board-'+n, at: 0, for: 16.4}], steps: [{layers: ['board-'+n], do: 'flip', amount: 3, at: 0, for: 1, pivot: card}]}])),
          rattle: {length: .9, steps: [{layers: trains.map(n => 'board-'+n), do: 'flip', amount: 2, at: 0, for: .9, pivot: card}]}
        }
      },
      {
        id: 'stationmaster', place: 'platform', layers: 'station/stationmaster', x: 2130, y: 1730, scale: .5, sharp: 1.5, after: 'platform-8',
        // The key hangs from his paw. It may swing 8 degrees each way, no more.
        idle: [{layers: ['brass-key'], sway: .13, every: 1.7, pivot: ring}],
        characters: [{id: 'station-walrus', name: 'Walrus stationmaster', x: 420, y: 310, r: 200, layers: chef, hangs: ['brass-key'], shadow: 'walrus-shadow', act: 'sway', pace: .8, feet: boots, above: [440,60], below: [420,546], face: [240,60,310,310], tap: 'salute',
          says: ['Welcome in, little Pip.','Take your time looking around.','Every train waits for friends.','Mind the puddles by the door.','There is tea in the café.','Glad to see your bright eyes.'],
          habit: {every: 7.4, first: 1.2, steps: [{layers: chef, do: 'drift', at: 0, for: 2.2, pivot: boots, amount: path([0],[.25,0,0,-.09],[.5,0,0,.09],[.75,0,0,-.06],[1])}]}}],
        moves: {salute: {length: 2, steps: [{layers: chef, do: 'drift', at: 0, for: 2, pivot: boots, amount: path([0],[.16,0,0,.13,1.03],[.34,0,-26,-.11,1.05],[.52,0,0,.1,.97],[.7,0,-14,-.06,1.02],[1])}]}}
      },
      // Only a suitcase. Nothing to see here.
      {
        id: 'suitcase', place: 'platform', layers: 'station/suitcase', x: 2530, y: 1879, scale: .5, sharp: 2, after: 'stationmaster', always: true,
        characters: [{id: 'quiet-suitcase', name: 'Quiet suitcase', x: 160, y: 150, r: 125, layers: ['case-asleep','case-peeking'], shadow: 'case-shadow', act: 'doze', pace: .7, feet: nap, above: [160,40], below: [160,262], face: [40,46,240,202], tap: 'peek', says: []}],
        moves: {
          peek: {length: 1.7, show: [{layer: 'case-peeking', at: .15, for: 1.2}], hide: [{layer: 'case-asleep', at: .15, for: 1.2}], steps: [{layers: ['case-asleep','case-peeking'], do: 'squash', amount: .12, at: 0, for: 1.7, pivot: nap}]},
          // One eye when the train comes in, one more look when it goes, and off.
          wake: {length: 15.4, show: [{layer: 'case-peeking', at: 2.9, for: .8}, {layer: 'case-peeking', at: 4.3, for: wake-4.3}], hide: [{layer: 'case-asleep', at: 2.9, for: .8}, {layer: 'case-asleep', at: 4.3, for: 11.1}, {layer: 'case-shadow', at: wake, for: 15.4-wake}],
            steps: [{layers: ['case-asleep','case-peeking'], do: 'squash', amount: .1, at: 2.9, for: 1, pivot: nap}, {layers: ['case-asleep','case-peeking'], do: 'shake', amount: .09, at: 4.3, for: .8, pivot: nap}]}
        }
      },
      // The last train of the day, with Pip at the last window.
      {
        id: 'last-train', place: 'platform', layers: 'station/last-train', scale: .5, sharp: 1.5, after: 'suitcase',
        travels: {path: [{at: 0, x: 4640, y: 1932}, {at: .3, x: 4500, y: 1932}, {at: 3.6, x: 1760, y: 1932}, {at: 5.2, x: 1760, y: 1932}, {at: 9.2, x: 1262, y: 1932}, {at: 13, x: -760, y: 1932}]},
        idle: [{layers: ['last-train','pip-waving','pip-glad','window-sill','case-caught'], sway: .003, rise: 1.6, every: .62, pivot: [670,470]}, {layers: ['pip-waving'], sway: .07, every: .9, pivot: [1187,236]}, {layers: ['pip-glad','case-caught'], sway: .04, every: 1.1, pivot: [1187,236]}],
        steam: [{x: 192, y: 10, size: 40, high: 190, wide: 60, every: 2}],
        moves: {catch: {length: 6, show: [{layer: 'pip-glad', at: 0, for: 6}, {layer: 'case-caught', at: 0, for: 6}], hide: [{layer: 'pip-waving', at: 0, for: 6}], steps: [{layers: ['pip-glad','case-caught'], do: 'squash', amount: .14, at: 0, for: 1.2, pivot: [1187,236]}]}}
      },
      {
        id: 'runaway', place: 'platform', layers: 'station/runaway', x: 2530, y: 1892, scale: .5, sharp: 2, always: true,
        moves: {run: {length, show: [{layer: 'case-running', at: 0, for: length}], steps: [{layers: ['case-running'], do: 'ride', at: 0, for: length, pivot: [160,220], amount: run}]}}
      },
      {id: 'crossing', place: 'platform', layers: 'station/crossing', x: 1025, y: 1832, scale: .5, sharp: 1.5},
      visit('milk-train',2086,1500), visit('sheep-train',2086,1540), visit('snail-train',2076,1660)
    ]
  };
})());
