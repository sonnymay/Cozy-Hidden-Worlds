// What the joined station adds to its ten rooms: the walrus, the suitcase, four trains
// and the whole footbridge. The rooms bring their own layers.
addLayers('station/stationmaster', {width: 700, height: 572, layers: [
  {id: 'walrus-shadow', file: 'scenes/train-station/station/stationmaster/walrus-shadow.webp', x: 245, y: 502, width: 352, height: 56, detail: 0.5},
  {id: 'brass-key', file: 'scenes/train-station/station/stationmaster/brass-key.webp', x: 613, y: 396, width: 60, height: 132, detail: 0.75},
  {id: 'station-walrus', file: 'scenes/train-station/station/stationmaster/station-walrus.webp', x: 192, y: 69, width: 476, height: 472, detail: 0.75}
]});
addLayers('station/suitcase', {width: 320, height: 280, layers: [
  {id: 'case-shadow', file: 'scenes/train-station/station/suitcase/case-shadow.webp', x: 20, y: 228, width: 280, height: 44, detail: 0.5},
  {id: 'case-asleep', file: 'scenes/train-station/station/suitcase/case-asleep.webp', x: 40, y: 46, width: 240, height: 204, detail: 0.75},
  {id: 'case-peeking', file: 'scenes/train-station/station/suitcase/case-peeking.webp', x: 40, y: 46, width: 240, height: 208, detail: 0.75, visible: false}
]});
addLayers('station/runaway', {width: 320, height: 280, layers: [
  {id: 'case-running', file: 'scenes/train-station/station/runaway/case-running.webp', x: 40, y: 20, width: 240, height: 232, detail: 0.75, visible: false}
]});
addLayers('station/milk-train', {width: 1976, height: 472, layers: [
  {id: 'milk-train', file: 'scenes/train-station/station/milk-train/milk-train.webp', x: 0, y: 0, width: 1976, height: 472, detail: 0.625}
]});
addLayers('station/sheep-train', {width: 1840, height: 472, layers: [
  {id: 'sheep-train', file: 'scenes/train-station/station/sheep-train/sheep-train.webp', x: 0, y: 0, width: 1840, height: 472, detail: 0.625}
]});
addLayers('station/snail-train', {width: 1424, height: 496, layers: [
  {id: 'snail-train', file: 'scenes/train-station/station/snail-train/snail-train.webp', x: 0, y: 0, width: 1424, height: 496, detail: 0.625}
]});
addLayers('station/last-train', {width: 1408, height: 476, layers: [
  {id: 'last-train', file: 'scenes/train-station/station/last-train/last-train.webp', x: 0, y: 0, width: 1352, height: 472, detail: 0.625},
  {id: 'pip-waving', file: 'scenes/train-station/station/last-train/pip-waving.webp', x: 1075, y: 16, width: 224, height: 216},
  {id: 'pip-glad', file: 'scenes/train-station/station/last-train/pip-glad.webp', x: 1075, y: 16, width: 224, height: 216, visible: false},
  {id: 'window-sill', file: 'scenes/train-station/station/last-train/window-sill.webp', x: 1086, y: 221, width: 204, height: 20},
  {id: 'case-caught', file: 'scenes/train-station/station/last-train/case-caught.webp', x: 1209, y: 184, width: 196, height: 192, detail: 0.75, visible: false}
]});
addLayers('station/departures', {width: 3000, height: 1720, layers: [
  {id: 'board-milk', file: 'scenes/train-station/station/departures/board-milk.webp', x: 1018, y: 758, width: 964, height: 220, detail: 0.5, visible: false},
  {id: 'board-sheep', file: 'scenes/train-station/station/departures/board-sheep.webp', x: 1018, y: 758, width: 964, height: 220, detail: 0.5, visible: false},
  {id: 'board-snail', file: 'scenes/train-station/station/departures/board-snail.webp', x: 1018, y: 758, width: 964, height: 220, detail: 0.5, visible: false}
]});
addLayers('station/crossing', {width: 572, height: 1152, layers: [
  {id: 'crossing', file: 'scenes/train-station/station/crossing/crossing.webp', x: 0, y: 0, width: 572, height: 1152, detail: 0.75}
]});
addLayers('station/own-small', {width: 320, height: 400, layers: [
  {id: 'station-walrus', file: 'scenes/train-station/station/small/station-walrus.webp', x: 0, y: 0, width: 152, height: 148},
  {id: 'quiet-suitcase', file: 'scenes/train-station/station/small/quiet-suitcase.webp', x: 0, y: 0, width: 140, height: 120}
]});
