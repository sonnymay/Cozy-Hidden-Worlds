// A stand-in for the Floating Market, made from the rough drawing, to try the
// camera at the real size. Delete this folder when the painted market arrives.
addScene({
  id: 'market-walk',
  preview: true,
  scene: 2,
  title: 'Floating Market sketch',
  size: {width: 2304, height: 1536},
  arrival: {x: 1640, y: 1180, across: 560},
  melody: 'scenes/breadbox-hotel/melody.mp3',
  words: {
    loading: 'Rowing over…',
    start: 'Drag to explore. Tap Pip.',
    instructions: 'Find Pip in the Floating Market. Drag to explore, pinch or scroll to zoom. H gives a hint. Tab through guests and press Enter to interact.',
    wholeView: 'See the whole market',
    ending: 'Kite time',
    allFound: 'All 5 found!',
    allThanks: 'The market thanks you.'
  },
  places: [
    {id: 'canal', name: 'Canal boats', x: 1640, y: 1080, width: 1100, height: 700},
    {id: 'stalls', name: 'Dock stalls', x: 300, y: 540, width: 620, height: 1000},
    {id: 'bridge', name: 'Kite bridge', x: 470, y: 1090, width: 620, height: 560},
    {id: 'rooms', name: 'Upstairs rooms', x: 1880, y: 330, width: 820, height: 560},
    {id: 'workshop', name: 'Kite workshop', x: 1100, y: 750, width: 860, height: 640}
  ],
  tasks: [
    {find: 'pip', label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who just arrived?', tip: 'Look for a strawberry hood.'},
    {find: 'raccoon', label: 'Find the kite', tag: ['Big','kite'], clue: 'Who is flying the fish?', tip: 'Follow the kite string.'}
  ],
  ending: {piece: 'noodle-boat', move: 'tug', duration: 3, hearts: [], cues: []},
  postcard: {
    image: 'scenes/floating-market/postcard.webp', alt: 'An otter cook and a goose sharing one very long noodle',
    headline: 'One long noodle', text: 'They shared it. Mostly.', download: 'Noodle-thief.webp'
  },
  pieces: [
    {id: 'market', place: 'canal', layers: 'market-walk/sketch', x: 0, y: 0, scale: 1.5, moves: {}, toys: [],
      characters: [
        {id: 'pip', name: 'Pip', x: 1100, y: 770, r: 62, face: [1035,690,130,140], layers: ['sketch'], above: [1100,700], below: [1100,850], says: ['I’m here!', 'So many boats!']},
        {id: 'bather', name: 'Bath otter', x: 590, y: 800, r: 95, face: [500,750,140,110], layers: ['sketch'], above: [560,755], below: [590,930], says: ['I took a wrong turn.', 'Is this the lobby?']},
        {id: 'raccoon', name: 'Kite flyer', x: 712, y: 355, r: 75, face: [620,300,90,80], layers: ['sketch'], above: [710,305], below: [710,415], says: ['Hold on tight!']},
        {id: 'kitten', name: 'Bridge walkers', x: 320, y: 690, r: 80, face: [195,690,80,80], layers: ['sketch'], above: [320,640], below: [300,790], says: ['Left. No, my left!']},
        {id: 'piglet', name: 'Mango seller', x: 110, y: 250, r: 62, face: [70,195,80,80], layers: ['sketch'], above: [110,190], below: [120,320], says: ['Sweet as me!']},
        {id: 'tailor', name: 'Tailor', x: 1235, y: 125, r: 55, face: [1195,90,80,80], layers: ['sketch'], above: [1235,90], below: [1235,180], says: ['Who wears this?']},
        {id: 'mouse', name: 'Tangled mouse', x: 780, y: 570, r: 48, face: [740,520,80,80], layers: ['sketch'], above: [780,520], below: [780,620], says: ['I meant to do this.']}
      ],
      finds: [
        {id: 'suitcase', place: 'canal', name: 'Yellow suitcase', x: 1045, y: 818, r: 30, layer: 'sketch', reaction: 'pip', cut: [1008,780,72,72], hint: 'Look beside Pip.', thanks: 'My pyjamas!'},
        {id: 'bird', place: 'stalls', name: 'Blue bird', x: 96, y: 422, r: 28, layer: 'sketch', reaction: 'piglet', cut: [68,396,58,50], hint: 'Look on a red umbrella.', thanks: 'My best customer.'},
        {id: 'lantern', place: 'bridge', name: 'Yellow lantern', x: 460, y: 722, r: 34, layer: 'sketch', reaction: 'kitten', cut: [432,672,56,106], hint: 'Look along the bridge.', thanks: 'Now I see!'},
        {id: 'sewing', place: 'rooms', name: 'Sewing machine', x: 1186, y: 142, r: 26, layer: 'sketch', reaction: 'tailor', cut: [1155,118,62,50], hint: 'Look by the tailor.', thanks: 'It hums to me.'},
        {id: 'spool', place: 'workshop', name: 'Red spool', x: 893, y: 548, r: 36, layer: 'sketch', reaction: 'mouse', cut: [846,506,92,86], hint: 'Look by the tangled mouse.', thanks: 'So that’s the end!'}
      ]},
    {id: 'noodle-boat', place: 'canal', layers: 'floating-market/noodle-boat', x: 372, y: 440, scale: .125, sharp: 2,
      hidden: ['water','surprise'],
      idle: [{except: [], sway: .014, rise: 14, every: 4.6, pivot: [1550,1500]}, {layers: ['steam'], sway: .05, rise: 10, every: 2.8, pivot: [1670,950]}],
      ties: [{layer: 'noodle', from: [1800,1046], to: [1985,492], start: 'pot', follow: 'goose-head'}],
      characters: [
        {id: 'otter', name: 'Otter cook', x: 1180, y: 700, r: 520, face: [890,170,680,520], layers: ['otter-body','otter-reach','otter-head','otter-ladle'], tap: 'wave', above: [1200,170], below: [1200,1300], says: ['Soup’s on!', ['My noodle!','goose','Our noodle.']]},
        {id: 'goose', name: 'Noodle thief', x: 2240, y: 700, r: 460, face: [1850,310,440,340], layers: ['goose-body','goose-head','goose-wing'], tap: 'tug', above: [2130,330], below: [2300,1130], says: ['Mmmf.', 'What noodle?']}
      ],
      toys: [], finds: [],
      moves: {
        wave: {length: 1.5, steps: [{layers: ['otter-reach'], do: 'shake', amount: .1, at: 0, for: 1.4, pivot: [1420,740]}], show: [{layer: 'otter-blink', at: .3, for: .35}]},
        tug: {length: 2.6, steps: [
          {layers: ['goose-body','goose-head','goose-wing'], do: 'lean', amount: .2, at: 0, for: 2.4, pivot: [2330,1130]},
          {layers: ['otter-reach'], do: 'shake', amount: .1, at: .5, for: 1.5, pivot: [1420,740]}], show: [{layer: 'surprise', at: .35, for: 1.7}]}
      }}
  ]
});
