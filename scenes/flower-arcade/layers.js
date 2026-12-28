// The painted layers of the flower arcade, from train-station/flower-arcade/placement.json,
// cut into the five parts that load by themselves. Every part uses the room's own artboard.
addLayers('flower-arcade/arcade-1', {width: 2960, height: 840, layers: [
  {id: 'ground-1', file: 'scenes/train-station/flower-arcade/scenery/ground-1.webp', x: 0, y: 0, width: 600, height: 840, detail: 0.625, ground: true},
  {id: 'tub-shadow', file: 'scenes/train-station/flower-arcade/shadows/tub-shadow.webp', x: 0, y: 791, width: 248, height: 40, detail: 0.5},
  {id: 'tulip-tub', file: 'scenes/train-station/flower-arcade/scenery/tulip-tub.webp', x: 6, y: 629, width: 232, height: 192, detail: 0.75},
  {id: 'tulip-closed', file: 'scenes/train-station/flower-arcade/covers/tulip-closed.webp', x: 120, y: 638, width: 60, height: 96, detail: 0.75},
  {id: 'tulip-open', file: 'scenes/train-station/flower-arcade/covers/tulip-open.webp', x: 118, y: 635, width: 64, height: 100, detail: 0.75, visible: false},
  {id: 'alpaca-shadow', file: 'scenes/train-station/flower-arcade/shadows/alpaca-shadow.webp', x: 236, y: 784, width: 328, height: 56, detail: 0.5},
  {id: 'grazing-alpaca', file: 'scenes/train-station/flower-arcade/actors/grazing-alpaca.webp', x: 275, y: 494, width: 248, height: 328, detail: 0.75},
  {id: 'alpaca-flower', file: 'scenes/train-station/flower-arcade/actors/alpaca-flower.webp', x: 171, y: 535, width: 128, height: 76, detail: 0.75}
]});
addLayers('flower-arcade/arcade-2', {width: 2960, height: 840, layers: [
  {id: 'ground-2', file: 'scenes/train-station/flower-arcade/scenery/ground-2.webp', x: 592, y: 0, width: 600, height: 840, detail: 0.625, ground: true},
  {id: 'pot-1', file: 'scenes/train-station/flower-arcade/covers/hanging-pot.webp', x: 910, y: 399, width: 76, height: 116, detail: 0.75},
  {id: 'pot-closed', file: 'scenes/train-station/flower-arcade/covers/hanging-pot.webp', x: 992, y: 399, width: 76, height: 116, detail: 0.75},
  {id: 'pot-open', file: 'scenes/train-station/flower-arcade/covers/pot-open.webp', x: 994, y: 399, width: 76, height: 112, detail: 0.75, visible: false},
  {id: 'pot-3', file: 'scenes/train-station/flower-arcade/covers/hanging-pot.webp', x: 1074, y: 399, width: 76, height: 116, detail: 0.75},
  {id: 'bull-shadow', file: 'scenes/train-station/flower-arcade/shadows/bull-shadow.webp', x: 544, y: 791, width: 248, height: 40, detail: 0.5},
  {id: 'nervous-bull', file: 'scenes/train-station/flower-arcade/actors/nervous-bull.webp', x: 526, y: 495, width: 260, height: 324, detail: 0.75},
  {id: 'teacup', file: 'scenes/train-station/flower-arcade/actors/teacup.webp', x: 734, y: 633, width: 56, height: 44, detail: 0.75},
  {id: 'poodle-shadow', file: 'scenes/train-station/flower-arcade/shadows/poodle-shadow.webp', x: 801, y: 795, width: 248, height: 40, detail: 0.5},
  {id: 'perfume-bottle', file: 'scenes/train-station/flower-arcade/actors/perfume-bottle.webp', x: 1006, y: 576, width: 68, height: 72, detail: 0.75},
  {id: 'perfume-puff', file: 'scenes/train-station/flower-arcade/actors/perfume-puff.webp', x: 988, y: 571, width: 36, height: 28, detail: 0.75, visible: false},
  {id: 'perfume-poodle', file: 'scenes/train-station/flower-arcade/actors/perfume-poodle.webp', x: 814, y: 499, width: 236, height: 324, detail: 0.75},
  {id: 'counter-bell', file: 'scenes/train-station/flower-arcade/toys/counter-bell.webp', x: 1052, y: 505, width: 88, height: 76, detail: 0.75},
  {id: 'butterfly-coral', file: 'scenes/train-station/flower-arcade/toys/butterfly-coral.webp', x: 1073, y: 477, width: 32, height: 24, detail: 0.75},
  {id: 'butterfly-sky', file: 'scenes/train-station/flower-arcade/toys/butterfly-sky.webp', x: 1044, y: 486, width: 32, height: 28, detail: 0.75},
  {id: 'butterfly-lemon', file: 'scenes/train-station/flower-arcade/toys/butterfly-lemon.webp', x: 1102, y: 488, width: 28, height: 28, detail: 0.75}
]});
addLayers('flower-arcade/arcade-3', {width: 2960, height: 840, layers: [
  {id: 'ground-3', file: 'scenes/train-station/flower-arcade/scenery/ground-3.webp', x: 1184, y: 0, width: 600, height: 840, detail: 0.625, ground: true},
  {id: 'hamster-shadow', file: 'scenes/train-station/flower-arcade/shadows/hamster-shadow.webp', x: 1111, y: 795, width: 248, height: 40, detail: 0.5},
  {id: 'hamster-pot', file: 'scenes/train-station/flower-arcade/actors/hamster-pot.webp', x: 1140, y: 647, width: 192, height: 176, detail: 0.75},
  {id: 'flower-pot-hamster', file: 'scenes/train-station/flower-arcade/actors/flower-pot-hamster.webp', x: 1102, y: 512, width: 264, height: 268, detail: 0.75},
  {id: 'hamster-pot-front', file: 'scenes/train-station/flower-arcade/actors/hamster-pot-front.webp', x: 1140, y: 669, width: 192, height: 152, detail: 0.75},
  {id: 'petal-basket', file: 'scenes/train-station/flower-arcade/toys/petal-basket.webp', x: 1381, y: 659, width: 136, height: 140, detail: 0.75},
  {id: 'petal-1', file: 'scenes/train-station/flower-arcade/toys/petal-1.webp', x: 1496, y: 776, width: 40, height: 28, detail: 0.75},
  {id: 'petal-2', file: 'scenes/train-station/flower-arcade/toys/petal-2.webp', x: 1460, y: 792, width: 64, height: 40, detail: 0.75},
  {id: 'petal-3', file: 'scenes/train-station/flower-arcade/toys/petal-3.webp', x: 1515, y: 800, width: 36, height: 28, detail: 0.75},
  {id: 'can-water', file: 'scenes/train-station/flower-arcade/toys/can-water.webp', x: 1166, y: 637, width: 40, height: 56, detail: 0.75, visible: false},
  {id: 'splash-1', file: 'scenes/train-station/flower-arcade/toys/splash.webp', x: 1410, y: 641, width: 20, height: 32, detail: 0.75, visible: false},
  {id: 'splash-2', file: 'scenes/train-station/flower-arcade/toys/splash.webp', x: 1474, y: 641, width: 20, height: 32, detail: 0.75, visible: false},
  {id: 'splash-3', file: 'scenes/train-station/flower-arcade/toys/splash.webp', x: 1538, y: 641, width: 20, height: 32, detail: 0.75, visible: false}
]});
addLayers('flower-arcade/arcade-4', {width: 2960, height: 840, layers: [
  {id: 'ground-4', file: 'scenes/train-station/flower-arcade/scenery/ground-4.webp', x: 1776, y: 0, width: 600, height: 840, detail: 0.625, ground: true},
  {id: 'bike-shadow', file: 'scenes/train-station/flower-arcade/shadows/bike-shadow.webp', x: 1930, y: 715, width: 600, height: 100, detail: 0.5},
  {id: 'bicycle-bulldog', file: 'scenes/train-station/flower-arcade/actors/bicycle-bulldog.webp', x: 1942, y: 245, width: 580, height: 532, detail: 0.75},
  {id: 'bike-bell', file: 'scenes/train-station/flower-arcade/actors/bike-bell.webp', x: 2303, y: 380, width: 68, height: 48, detail: 0.75},
  {id: 'donkey-shadow', file: 'scenes/train-station/flower-arcade/shadows/donkey-shadow.webp', x: 1672, y: 787, width: 300, height: 48, detail: 0.5},
  {id: 'butterfly-donkey', file: 'scenes/train-station/flower-arcade/actors/butterfly-donkey.webp', x: 1668, y: 519, width: 276, height: 300, detail: 0.75},
  {id: 'big-butterfly', file: 'scenes/train-station/flower-arcade/actors/big-butterfly.webp', x: 1659, y: 506, width: 84, height: 92, detail: 0.75},
  {id: 'blue-butterfly', file: 'scenes/train-station/flower-arcade/actors/blue-butterfly.webp', x: 1760, y: 495, width: 28, height: 28, detail: 0.75},
  {id: 'pink-butterfly', file: 'scenes/train-station/flower-arcade/actors/pink-butterfly.webp', x: 1829, y: 529, width: 20, height: 24, detail: 0.75}
]});
addLayers('flower-arcade/arcade-5', {width: 2960, height: 840, layers: [
  {id: 'ground-5', file: 'scenes/train-station/flower-arcade/scenery/ground-5.webp', x: 2368, y: 0, width: 592, height: 840, detail: 0.625, ground: true},
  {id: 'cactus-big', file: 'scenes/train-station/flower-arcade/toys/cactus-big.webp', x: 2824, y: 411, width: 132, height: 192, detail: 0.75},
  {id: 'cactus-middle', file: 'scenes/train-station/flower-arcade/toys/cactus-middle.webp', x: 2747, y: 444, width: 108, height: 152, detail: 0.75},
  {id: 'cactus-closed', file: 'scenes/train-station/flower-arcade/covers/cactus-closed.webp', x: 2697, y: 482, width: 76, height: 108, detail: 0.75},
  {id: 'cactus-open', file: 'scenes/train-station/flower-arcade/covers/cactus-open.webp', x: 2722, y: 483, width: 80, height: 104, detail: 0.75, visible: false},
  {id: 'aardvark-shadow', file: 'scenes/train-station/flower-arcade/shadows/aardvark-shadow.webp', x: 2406, y: 788, width: 308, height: 52, detail: 0.5},
  {id: 'sneezing-aardvark', file: 'scenes/train-station/flower-arcade/actors/sneezing-aardvark.webp', x: 2414, y: 495, width: 296, height: 336, detail: 0.75},
  {id: 'checked-hanky', file: 'scenes/train-station/flower-arcade/actors/checked-hanky.webp', x: 2355, y: 614, width: 108, height: 144, detail: 0.75},
  {id: 'hedgehog-shadow', file: 'scenes/train-station/flower-arcade/shadows/hedgehog-shadow.webp', x: 2690, y: 800, width: 220, height: 40, detail: 0.5},
  {id: 'hedgehog-pot', file: 'scenes/train-station/flower-arcade/actors/hedgehog-pot.webp', x: 2693, y: 668, width: 196, height: 164, detail: 0.75, visible: false},
  {id: 'hedgehog-out', file: 'scenes/train-station/flower-arcade/actors/hedgehog-out.webp', x: 2672, y: 536, width: 232, height: 264, detail: 0.75, visible: false},
  {id: 'cactus-hedgehog', file: 'scenes/train-station/flower-arcade/actors/cactus-hedgehog.webp', x: 2675, y: 536, width: 228, height: 296, detail: 0.75},
  {id: 'hug-cactus', file: 'scenes/train-station/flower-arcade/covers/cactus-closed.webp', x: 2831, y: 645, width: 76, height: 108, detail: 0.75, visible: false},
  {id: 'storm-1', file: 'scenes/train-station/flower-arcade/toys/petal-1.webp', x: 2385, y: 615, width: 40, height: 28, detail: 0.75, visible: false},
  {id: 'storm-2', file: 'scenes/train-station/flower-arcade/toys/petal-2.webp', x: 2373, y: 610, width: 64, height: 40, detail: 0.75, visible: false},
  {id: 'storm-3', file: 'scenes/train-station/flower-arcade/toys/petal-3.webp', x: 2386, y: 616, width: 36, height: 28, detail: 0.75, visible: false},
  {id: 'storm-4', file: 'scenes/train-station/flower-arcade/toys/petal-1.webp', x: 2385, y: 615, width: 40, height: 28, detail: 0.75, visible: false},
  {id: 'storm-5', file: 'scenes/train-station/flower-arcade/toys/petal-2.webp', x: 2373, y: 610, width: 64, height: 40, detail: 0.75, visible: false},
  {id: 'storm-6', file: 'scenes/train-station/flower-arcade/toys/petal-3.webp', x: 2386, y: 616, width: 36, height: 28, detail: 0.75, visible: false},
  {id: 'storm-7', file: 'scenes/train-station/flower-arcade/toys/petal-1.webp', x: 2385, y: 615, width: 40, height: 28, detail: 0.75, visible: false},
  {id: 'storm-8', file: 'scenes/train-station/flower-arcade/toys/petal-2.webp', x: 2373, y: 610, width: 64, height: 40, detail: 0.75, visible: false}
]});
// Small pictures for the list, the clue tag and whatever is on its way home.
addLayers('flower-arcade/small', {width: 320, height: 400, layers: [
  {id: 'little-can', file: 'scenes/train-station/flower-arcade/finds/little-can.webp', x: 0, y: 0, width: 112, height: 79},
  {id: 'strawberry', file: 'scenes/train-station/flower-arcade/finds/strawberry.webp', x: 0, y: 0, width: 91, height: 112},
  {id: 'garden-glove', file: 'scenes/train-station/flower-arcade/finds/garden-glove.webp', x: 0, y: 0, width: 92, height: 112},
  {id: 'sneezing-aardvark', file: 'scenes/train-station/flower-arcade/actors/sneezing-aardvark.webp', x: 0, y: 0, width: 296, height: 336, detail: 0.75}
]});
