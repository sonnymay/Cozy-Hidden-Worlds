// Scene 2, one test corner. Only data belongs here. See docs/SCENES.md.
addScene({
  id: 'floating-market',
  preview: true, // Never linked from the game. Open it with ?world=floating-market
  scene: 2,
  title: 'Floating Market',
  size: {width: 1536, height: 1024},
  melody: 'scenes/breadbox-hotel/melody.mp3',
  words: {
    loading: 'Heating the soup…',
    start: 'Drag to explore. Tap the cook.',
    startWhole: 'Tap the cook to begin.',
    instructions: 'Find the cook on the noodle boat. Drag to explore, pinch or scroll to zoom. H gives a hint. Tab through guests and press Enter to interact.',
    wholeView: 'See the whole boat',
    ending: 'One long noodle',
    allFound: 'All 3 found!',
    allThanks: 'Soup is ready.'
  },
  places: [{id: 'canal', name: 'Canal boats', x: 768, y: 512, width: 1536, height: 1024}],
  tasks: [
    {find: 'otter', label: 'Find the cook', tag: ['Find','cook'], clue: 'Who is making soup?', tip: 'Look for an apron.'},
    {find: 'goose', label: 'Find the thief', tag: ['Noodle','thief'], clue: 'Hey! Who has my noodle?', tip: 'Follow the long noodle.'}
  ],
  ending: {
    piece: 'noodle-boat', move: 'share', duration: 3.6, hearts: [[1200,150],[2060,300]],
    cues: [{at: .2, chord: [67,71]}, {at: 1.3, chord: [69,72]}, {at: 2.4, chord: [67,71,74,79], always: true}]
  },
  postcard: {
    image: 'scenes/floating-market/postcard.webp',
    alt: 'An otter cook and a goose sharing one very long noodle on a boat',
    headline: 'One long noodle',
    text: 'They shared it. Mostly.',
    download: 'Noodle-thief.webp'
  },
  pieces: [{
    id: 'noodle-boat',
    place: 'canal',
    layers: 'floating-market/noodle-boat',
    x: 0, y: 0, scale: .5,
    hidden: ['surprise'], // Only shown when somebody is surprised.
    idle: [
      // Everything but the water rocks with the boat.
      {except: ['water'], sway: .009, rise: 7, every: 4.6, pivot: [1550,1500]},
      {layers: ['steam'], sway: .05, rise: 10, every: 2.8, pivot: [1670,950]}
    ],
    ties: [{layer: 'noodle', from: [1800,1046], to: [1985,492], start: 'pot', follow: 'goose-head'}],
    characters: [
      {id: 'otter', name: 'Otter cook', x: 1180, y: 640, r: 470, face: [890,170,680,520],
        layers: ['otter-body','otter-reach','otter-head','otter-ladle'], tap: 'wave',
        above: [1200,170], below: [1200,900],
        says: ['Soup’s on!', ['My noodle!','goose','Our noodle.'], 'One bowl or nine?'],
        after: ['Next time, bring a bowl.', 'Soup’s on!']},
      {id: 'goose', name: 'Noodle thief', x: 2240, y: 690, r: 390, face: [1850,310,440,340],
        layers: ['goose-body','goose-head','goose-wing'], tap: 'tug',
        above: [2130,330], below: [2300,1130],
        says: ['Mmmf.', 'What noodle?', ['Honk.','otter','Honk is not sorry.']],
        after: ['Best soup I ever stole.', 'Mmmf.']}
    ],
    toys: [
      {id: 'pot', x: 1720, y: 1160, width: 760, height: 480, move: 'boil'},
      {id: 'snacks', x: 850, y: 1240, width: 840, height: 420, move: 'jiggle'}
    ],
    finds: [
      {id: 'egg', name: 'Sunny egg', x: 1870, y: 1096, r: 74, layer: 'pot', reaction: 'otter',
        cut: [1802,1044,136,104], fill: [1712,998,58,48],
        shape: [[1804,1120],[1820,1080],[1856,1054],[1900,1046],[1934,1060],[1936,1096],[1912,1128],[1870,1146],[1826,1144]], hint: 'Look in the gold pot.', thanks: 'Sunny side soup!'},
      {id: 'shrimp', name: 'Pink shrimp', x: 1066, y: 1276, r: 66, layer: 'snacks', reaction: 'goose',
        cut: [1012,1230,108,92], fill: [935,1236,66,56], hint: 'Look in the flower bowl.', thanks: 'I was saving that.'},
      {id: 'chili', name: 'Red chili', x: 666, y: 1188, r: 66, layer: 'snacks', reaction: 'otter',
        cut: [602,1118,138,136], fill: [690,1092,60,44],
        shape: [[604,1242],[638,1188],[670,1146],[694,1119],[702,1140],[694,1168],[718,1150],[738,1148],[734,1190],[704,1228],[664,1252],[622,1252]], hint: 'Look in the herb basket.', thanks: 'Careful. It bites!'}
    ],
    moves: {
      wave: {length: 1.5, steps: [
        {layers: ['otter-reach'], do: 'shake', amount: .1, at: 0, for: 1.4, pivot: [1420,740]},
        {layers: ['otter-head','otter-blink'], do: 'nod', amount: 12, at: .1, for: 1, pivot: [1190,640]}],
        show: [{layer: 'otter-blink', at: .3, for: .35}]},
      tug: {length: 2.6, steps: [
        {layers: ['goose-body','goose-head','goose-wing'], do: 'lean', amount: .17, at: 0, for: 2.4, pivot: [2330,1130]},
        {layers: ['goose-body','goose-head','goose-wing'], do: 'shake', amount: .025, at: .5, for: 1.4, pivot: [2330,1130]},
        {layers: ['otter-reach'], do: 'shake', amount: .1, at: .5, for: 1.5, pivot: [1420,740]}],
        show: [{layer: 'surprise', at: .35, for: 1.7}]},
      boil: {length: 1.6, steps: [
        {layers: ['pot'], do: 'shake', amount: .03, at: 0, for: 1.5, pivot: [1720,1390]},
        {layers: ['steam'], do: 'stretch', amount: .9, at: .1, for: 1.5, pivot: [1670,950]}]},
      jiggle: {length: 1.2, steps: [
        {layers: ['snacks'], do: 'hop', amount: 46, at: 0, for: 1.1, pivot: [850,1450]}]},
      share: {length: 3.4, steps: [
        {layers: ['goose-body','goose-head','goose-wing'], do: 'lean', amount: .2, at: 0, for: 1.7, pivot: [2330,1130]},
        {layers: ['goose-body','goose-head','goose-wing'], do: 'hop', amount: 60, at: 1.8, for: 1.4, pivot: [2330,1130]},
        {layers: ['otter-body','otter-reach','otter-head','otter-blink','otter-ladle'], do: 'hop', amount: 60, at: 2, for: 1.3, pivot: [1190,1330]}],
        show: [{layer: 'surprise', at: .2, for: 1.3},{layer: 'otter-blink', at: 2, for: 1.3}]}
    }
  }]
});
