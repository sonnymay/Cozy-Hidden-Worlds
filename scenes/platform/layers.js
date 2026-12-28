// The painted layers of the platform, from train-station/platform/placement.json,
// cut into the eight parts that load by themselves. Every part uses the room's own artboard.
addLayers('platform/platform-1', {width: 6080, height: 840, layers: [
  {id: 'ground-1', file: 'scenes/train-station/platform/scenery/ground-1.webp', x: 0, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'flag-post', file: 'scenes/train-station/platform/toys/flag-post.webp', x: 181, y: 503, width: 36, height: 168, detail: 0.75},
  {id: 'flag-row', file: 'scenes/train-station/platform/toys/flag-row.webp', x: 215, y: 508, width: 536, height: 160, detail: 0.75},
  {id: 'tub-shadow', file: 'scenes/train-station/platform/shadows/tub-shadow.webp', x: 436, y: 772, width: 248, height: 40, detail: 0.5},
  {id: 'flower-tub', file: 'scenes/train-station/platform/toys/flower-tub.webp', x: 452, y: 622, width: 220, height: 180, detail: 0.75}
]});
addLayers('platform/platform-2', {width: 6080, height: 840, layers: [
  {id: 'ground-2', file: 'scenes/train-station/platform/scenery/ground-2.webp', x: 760, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'fountain-shadow', file: 'scenes/train-station/platform/shadows/fountain-shadow.webp', x: 1356, y: 680, width: 168, height: 40, detail: 0.5},
  {id: 'drinking-fountain', file: 'scenes/train-station/platform/toys/drinking-fountain.webp', x: 1360, y: 507, width: 164, height: 204, detail: 0.75},
  {id: 'fountain-jet', file: 'scenes/train-station/platform/toys/fountain-jet.webp', x: 1417, y: 507, width: 68, height: 48, detail: 0.75},
  {id: 'cheetah-shadow', file: 'scenes/train-station/platform/shadows/cheetah-shadow.webp', x: 830, y: 754, width: 380, height: 64, detail: 0.5},
  {id: 'scarf-tail', file: 'scenes/train-station/platform/actors/scarf-tail.webp', x: 755, y: 495, width: 276, height: 108, detail: 0.75},
  {id: 'late-cheetah', file: 'scenes/train-station/platform/actors/late-cheetah.webp', x: 767, y: 428, width: 448, height: 368, detail: 0.75},
  {id: 'scarf-collar', file: 'scenes/train-station/platform/actors/scarf-collar.webp', x: 1005, y: 552, width: 148, height: 92, detail: 0.75}
]});
addLayers('platform/platform-3', {width: 6080, height: 840, layers: [
  {id: 'ground-3', file: 'scenes/train-station/platform/scenery/ground-3.webp', x: 1520, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'canopy-3', file: 'scenes/train-station/platform/scenery/canopy-3.webp', x: 2044, y: 0, width: 244, height: 368, detail: 0.5, ground: true},
  {id: 'board-shadow', file: 'scenes/train-station/platform/shadows/board-shadow.webp', x: 1700, y: 712, width: 380, height: 64, detail: 0.5},
  {id: 'board-frame', file: 'scenes/train-station/platform/board/board-frame.webp', x: 1712, y: 387, width: 356, height: 372, detail: 0.75},
  {id: 'panel-1', file: 'scenes/train-station/platform/board/panel-sun.webp', x: 1777, y: 491, width: 108, height: 68, detail: 0.75},
  {id: 'panel-2', file: 'scenes/train-station/platform/board/panel-moon.webp', x: 1896, y: 491, width: 108, height: 68, detail: 0.75},
  {id: 'panel-3', file: 'scenes/train-station/platform/board/panel-star.webp', x: 1777, y: 570, width: 108, height: 68, detail: 0.75},
  {id: 'panel-4', file: 'scenes/train-station/platform/board/panel-cloud.webp', x: 1896, y: 570, width: 108, height: 68, detail: 0.75},
  {id: 'next-1', file: 'scenes/train-station/platform/board/next-sun.webp', x: 1777, y: 491, width: 108, height: 68, detail: 0.75, visible: false},
  {id: 'next-2', file: 'scenes/train-station/platform/board/next-moon.webp', x: 1896, y: 491, width: 108, height: 68, detail: 0.75, visible: false},
  {id: 'next-3', file: 'scenes/train-station/platform/board/next-star.webp', x: 1777, y: 570, width: 108, height: 68, detail: 0.75, visible: false},
  {id: 'next-4', file: 'scenes/train-station/platform/board/next-cloud.webp', x: 1896, y: 570, width: 108, height: 68, detail: 0.75, visible: false}
]});
addLayers('platform/platform-4', {width: 6080, height: 840, layers: [
  {id: 'ground-4', file: 'scenes/train-station/platform/scenery/ground-4.webp', x: 2280, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'canopy-4', file: 'scenes/train-station/platform/scenery/canopy-4.webp', x: 2280, y: 0, width: 768, height: 368, detail: 0.5, ground: true},
  {id: 'footbridge', file: 'scenes/train-station/platform/scenery/footbridge.webp', x: 2149, y: 516, width: 444, height: 324, detail: 0.5},
  {id: 'signal-shadow', file: 'scenes/train-station/platform/shadows/signal-shadow.webp', x: 2608, y: 732, width: 168, height: 40, detail: 0.5},
  {id: 'signal-post', file: 'scenes/train-station/platform/scenery/signal-post.webp', x: 2645, y: 418, width: 96, height: 344, detail: 0.75},
  {id: 'red-light', file: 'scenes/train-station/platform/toys/red-light.webp', x: 2665, y: 460, width: 56, height: 56, detail: 0.75, visible: false},
  {id: 'green-light', file: 'scenes/train-station/platform/toys/green-light.webp', x: 2665, y: 593, width: 56, height: 56, detail: 0.75, visible: false},
  {id: 'lemon-light', file: 'scenes/train-station/platform/covers/lemon-light.webp', x: 2666, y: 532, width: 52, height: 44, detail: 0.75},
  {id: 'dark-light', file: 'scenes/train-station/platform/covers/dark-light.webp', x: 2665, y: 534, width: 56, height: 48, detail: 0.75, visible: false},
  {id: 'yellow-light', file: 'scenes/train-station/platform/toys/yellow-light.webp', x: 2665, y: 534, width: 56, height: 48, detail: 0.75, visible: false},
  {id: 'goat-shadow', file: 'scenes/train-station/platform/shadows/goat-shadow.webp', x: 2766, y: 752, width: 228, height: 40, detail: 0.5},
  {id: 'accordion-goat', file: 'scenes/train-station/platform/actors/accordion-goat.webp', x: 2771, y: 407, width: 204, height: 372, detail: 0.75},
  {id: 'accordion', file: 'scenes/train-station/platform/actors/accordion.webp', x: 2875, y: 587, width: 148, height: 112, detail: 0.75},
  {id: 'goat-hoof-near', file: 'scenes/train-station/platform/actors/goat-hoof-near.webp', x: 2873, y: 629, width: 32, height: 36, detail: 0.75},
  {id: 'goat-hoof-far', file: 'scenes/train-station/platform/actors/goat-hoof-far.webp', x: 3002, y: 631, width: 20, height: 32, detail: 0.75}
]});
addLayers('platform/platform-5', {width: 6080, height: 840, layers: [
  {id: 'ground-5', file: 'scenes/train-station/platform/scenery/ground-5.webp', x: 3040, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'canopy-5', file: 'scenes/train-station/platform/scenery/canopy-5.webp', x: 3040, y: 0, width: 768, height: 368, detail: 0.5, ground: true},
  {id: 'frog-shadow', file: 'scenes/train-station/platform/shadows/frog-shadow.webp', x: 3130, y: 748, width: 340, height: 56, detail: 0.5},
  {id: 'tuba-frog', file: 'scenes/train-station/platform/actors/tuba-frog.webp', x: 3113, y: 413, width: 388, height: 372, detail: 0.75},
  {id: 'tuba', file: 'scenes/train-station/platform/actors/tuba.webp', x: 3067, y: 396, width: 184, height: 308, detail: 0.75},
  {id: 'frog-hand-far', file: 'scenes/train-station/platform/actors/frog-hand-far.webp', x: 3113, y: 525, width: 72, height: 72, detail: 0.75},
  {id: 'frog-hand-near', file: 'scenes/train-station/platform/actors/frog-hand-near.webp', x: 3180, y: 567, width: 96, height: 56, detail: 0.75},
  {id: 'whistle-peeking', file: 'scenes/train-station/platform/covers/whistle-peeking.webp', x: 3126, y: 403, width: 48, height: 32, detail: 0.75},
  {id: 'bubble-left', file: 'scenes/train-station/platform/covers/bubble-left.webp', x: 3139, y: 366, width: 52, height: 48, detail: 0.75, visible: false},
  {id: 'drum-shadow', file: 'scenes/train-station/platform/shadows/drum-shadow.webp', x: 3530, y: 746, width: 300, height: 48, detail: 0.5},
  {id: 'hen-drum', file: 'scenes/train-station/platform/actors/hen-drum.webp', x: 3556, y: 604, width: 248, height: 176, detail: 0.75},
  {id: 'surprise-egg', file: 'scenes/train-station/platform/actors/surprise-egg.webp', x: 3652, y: 572, width: 64, height: 76, detail: 0.75, visible: false},
  {id: 'drum-hen', file: 'scenes/train-station/platform/actors/drum-hen.webp', x: 3554, y: 463, width: 248, height: 192, detail: 0.75}
]});
addLayers('platform/platform-6', {width: 6080, height: 840, layers: [
  {id: 'ground-6', file: 'scenes/train-station/platform/scenery/ground-6.webp', x: 3800, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'canopy-6', file: 'scenes/train-station/platform/scenery/canopy-6.webp', x: 3800, y: 0, width: 244, height: 368, detail: 0.5, ground: true},
  {id: 'mouse-shadow', file: 'scenes/train-station/platform/shadows/mouse-shadow.webp', x: 3896, y: 742, width: 188, height: 40, detail: 0.5},
  {id: 'triangle-mouse', file: 'scenes/train-station/platform/actors/triangle-mouse.webp', x: 3868, y: 499, width: 228, height: 272, detail: 0.75},
  {id: 'silver-triangle', file: 'scenes/train-station/platform/actors/silver-triangle.webp', x: 4055, y: 622, width: 60, height: 76, detail: 0.75},
  {id: 'beater', file: 'scenes/train-station/platform/actors/beater.webp', x: 4007, y: 664, width: 76, height: 28, detail: 0.75},
  {id: 'mouse-paw-near', file: 'scenes/train-station/platform/actors/mouse-paw-near.webp', x: 4007, y: 677, width: 32, height: 24, detail: 0.75},
  {id: 'mouse-paw-far', file: 'scenes/train-station/platform/actors/mouse-paw-far.webp', x: 4079, y: 621, width: 12, height: 16, detail: 0.75},
  {id: 'ting', file: 'scenes/train-station/platform/reactions/ting.webp', x: 4001, y: 596, width: 188, height: 188, detail: 0.75, visible: false},
  {id: 'hippo-shadow', file: 'scenes/train-station/platform/shadows/hippo-shadow.webp', x: 4201, y: 744, width: 308, height: 52, detail: 0.5},
  {id: 'weepy-hippo', file: 'scenes/train-station/platform/actors/weepy-hippo.webp', x: 4196, y: 413, width: 296, height: 364, detail: 0.75},
  {id: 'hanky', file: 'scenes/train-station/platform/actors/hanky.webp', x: 4355, y: 641, width: 60, height: 72, detail: 0.75},
  {id: 'hippo-fingers', file: 'scenes/train-station/platform/actors/hippo-fingers.webp', x: 4373, y: 641, width: 32, height: 36, detail: 0.75},
  {id: 'umbrella-up', file: 'scenes/train-station/platform/reactions/umbrella-up.webp', x: 4106, y: 330, width: 236, height: 208, detail: 0.75, visible: false},
  {id: 'tear-1', file: 'scenes/train-station/platform/reactions/tear.webp', x: 4175, y: 401, width: 20, height: 32, detail: 0.75, visible: false},
  {id: 'tear-2', file: 'scenes/train-station/platform/reactions/tear.webp', x: 4215, y: 401, width: 20, height: 32, detail: 0.75, visible: false},
  {id: 'tear-3', file: 'scenes/train-station/platform/reactions/tear.webp', x: 4265, y: 401, width: 20, height: 32, detail: 0.75, visible: false},
  {id: 'tear-4', file: 'scenes/train-station/platform/reactions/tear.webp', x: 4315, y: 401, width: 20, height: 32, detail: 0.75, visible: false}
]});
addLayers('platform/platform-7', {width: 6080, height: 840, layers: [
  {id: 'ground-7', file: 'scenes/train-station/platform/scenery/ground-7.webp', x: 4560, y: 0, width: 768, height: 840, detail: 0.5, ground: true},
  {id: 'flags-shadow', file: 'scenes/train-station/platform/shadows/flags-shadow.webp', x: 4830, y: 760, width: 260, height: 44, detail: 0.5},
  {id: 'flag-tub-inside', file: 'scenes/train-station/platform/scenery/flag-tub-inside.webp', x: 4864, y: 681, width: 196, height: 32, detail: 0.75},
  {id: 'flag-green', file: 'scenes/train-station/platform/scenery/flag-green.webp', x: 4815, y: 464, width: 96, height: 268, detail: 0.75},
  {id: 'flag-red', file: 'scenes/train-station/platform/scenery/flag-red.webp', x: 5012, y: 463, width: 92, height: 268, detail: 0.75},
  {id: 'flag-small', file: 'scenes/train-station/platform/covers/flag-small.webp', x: 4910, y: 532, width: 44, height: 200, detail: 0.75, visible: false},
  {id: 'umbrella-rolled', file: 'scenes/train-station/platform/covers/umbrella-rolled.webp', x: 4890, y: 450, width: 88, height: 260, detail: 0.75},
  {id: 'flag-blue', file: 'scenes/train-station/platform/scenery/flag-blue.webp', x: 4963, y: 454, width: 56, height: 276, detail: 0.75},
  {id: 'flag-tub', file: 'scenes/train-station/platform/scenery/flag-tub.webp', x: 4844, y: 693, width: 224, height: 100, detail: 0.75}
]});
addLayers('platform/platform-8', {width: 6080, height: 840, layers: [
  {id: 'ground-8', file: 'scenes/train-station/platform/scenery/ground-8.webp', x: 5320, y: 0, width: 760, height: 840, detail: 0.5, ground: true},
  {id: 'bench-shadow', file: 'scenes/train-station/platform/shadows/bench-shadow.webp', x: 5440, y: 720, width: 300, height: 48, detail: 0.5},
  {id: 'bench-seat', file: 'scenes/train-station/platform/toys/bench-seat.webp', x: 5360, y: 596, width: 460, height: 112, detail: 0.75},
  {id: 'bench-foot', file: 'scenes/train-station/platform/scenery/bench-foot.webp', x: 5539, y: 692, width: 104, height: 64, detail: 0.75}
]});
// Small pictures for the list, the clue tag and whatever is on its way home.
addLayers('platform/small', {width: 320, height: 400, layers: [
  {id: 'gold-whistle', file: 'scenes/train-station/platform/finds/gold-whistle.webp', x: 0, y: 0, width: 112, height: 72},
  {id: 'tiny-umbrella', file: 'scenes/train-station/platform/finds/tiny-umbrella.webp', x: 0, y: 0, width: 35, height: 112},
  {id: 'lemon-drop', file: 'scenes/train-station/platform/finds/lemon-drop.webp', x: 0, y: 0, width: 112, height: 69},
  {id: 'triangle-mouse', file: 'scenes/train-station/platform/actors/triangle-mouse.webp', x: 0, y: 0, width: 228, height: 272, detail: 0.75}
]});
