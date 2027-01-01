// Real painted art swapped into Treehouse Woods: background, postcard, Pip,
// the flying squirrel, lift bluebirds, all 45 guests, 15 finds, and secret pinecone.

addLayers('treehouse-woods/floor', {width: 4608, height: 3072, layers: [
  {id: 'canopy', file: 'scenes/treehouse-woods/art/floor/canopy.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('treehouse-woods/pulley-lift', {width: 4608, height: 3072, layers: [
  {id: 'pulley-wheel', file: 'scenes/treehouse-woods/art/pulley-lift/pulley-wheel.webp', x: 2220, y: 1300, width: 200, height: 200, detail: 1},
  {id: 'hemp-rope', file: 'scenes/treehouse-woods/art/pulley-lift/hemp-rope.webp', x: 2280, y: 1450, width: 80, height: 400, detail: 1},
  {id: 'lift-basket', file: 'scenes/treehouse-woods/art/pulley-lift/lift-basket.webp', x: 2110, y: 1550, width: 420, height: 300, detail: 1},
  {id: 'pass-bluebirds', file: 'scenes/treehouse-woods/art/pulley-lift/pass-bluebirds.webp', x: 2218, y: 1570, width: 204, height: 240, detail: 1, visible: false},
  {id: 'pass-bluebirds-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-bluebirds-cape.webp', x: 2218, y: 1570, width: 204, height: 240, detail: 1, visible: false},
  {id: 'pass-badger', file: 'scenes/treehouse-woods/art/pulley-lift/pass-badger.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-badger-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-badger-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-pinecones', file: 'scenes/treehouse-woods/art/pulley-lift/pass-pinecones.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-pinecones-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-pinecones-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-postman', file: 'scenes/treehouse-woods/art/pulley-lift/pass-postman.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-postman-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-postman-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-hedgehogs', file: 'scenes/treehouse-woods/art/pulley-lift/pass-hedgehogs.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-hedgehogs-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-hedgehogs-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-chipmunks', file: 'scenes/treehouse-woods/art/pulley-lift/pass-chipmunks.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-chipmunks-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-chipmunks-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false}
]});

addLayers('treehouse-woods/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/treehouse-woods/art/pip/pip-suitcase.webp', x: 1810, y: 2220, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/treehouse-woods/art/pip/shadow.webp', x: 1910, y: 2330, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/treehouse-woods/art/pip/pip.webp', x: 1909, y: 1910, width: 263, height: 450, detail: 1},
  {id: 'pip-tie-cape', file: 'scenes/treehouse-woods/art/pip/pip-tie-cape.webp', x: 1791, y: 1910, width: 499, height: 450, detail: 1, visible: false},
  {id: 'prop-glider', file: 'scenes/treehouse-woods/art/pip/prop-glider.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-whistle', file: 'scenes/treehouse-woods/art/pip/prop-whistle.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-flask', file: 'scenes/treehouse-woods/art/pip/prop-flask.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('treehouse-woods/flying-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'squirrel-shadow', file: 'scenes/treehouse-woods/art/squirrel/shadow.webp', x: 2325, y: 2275, width: 190, height: 50, detail: 1},
  {id: 'squirrel', file: 'scenes/treehouse-woods/art/squirrel/squirrel.webp', x: 2303, y: 2040, width: 235, height: 260, detail: 1},
  {id: 'squirrel-cape', file: 'scenes/treehouse-woods/art/squirrel/squirrel-cape.webp', x: 2242, y: 2040, width: 357, height: 260, detail: 1, visible: false},
  {id: 'squirrel-flight', file: 'scenes/treehouse-woods/art/squirrel/squirrel-flight.webp', x: 2283, y: 2100, width: 275, height: 200, detail: 1, visible: false}
]});

addLayers('treehouse-woods/egg', {width: 4608, height: 3072, layers: [
  {id: 'egg-pinecone', file: 'scenes/treehouse-woods/art/egg/egg-pinecone.webp', x: 682, y: 2336, width: 156, height: 184, detail: 1},
  {id: 'egg-peek', file: 'scenes/treehouse-woods/art/egg/egg-peek.webp', x: 682, y: 2336, width: 156, height: 184, detail: 1, visible: false},
  {id: 'egg-seven', file: 'scenes/treehouse-woods/art/egg/egg-seven.webp', x: 682, y: 2336, width: 156, height: 184, detail: 1, visible: false}
]});

addLayers('treehouse-woods/caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'caterpillar', file: 'scenes/treehouse-woods/art/caterpillar/caterpillar.webp', x: 3440, y: 2710, width: 240, height: 130, detail: 1}
]});

addLayers('treehouse-woods/watchtower-owl', {width: 4608, height: 3072, layers: [
  {id: 'watchtower-owl-shadow', file: 'scenes/treehouse-woods/art/watchtower-owl/shadow.webp', x: 481, y: 601, width: 302, height: 102, detail: 1},
  {id: 'watchtower-owl', file: 'scenes/treehouse-woods/art/watchtower-owl/watchtower-owl.webp', x: 452, y: 178, width: 336, height: 462, detail: 1}
]});
addLayers('treehouse-woods/lookout-robin', {width: 4608, height: 3072, layers: [
  {id: 'lookout-robin-shadow', file: 'scenes/treehouse-woods/art/lookout-robin/shadow.webp', x: 202, y: 939, width: 212, height: 55, detail: 1},
  {id: 'lookout-robin', file: 'scenes/treehouse-woods/art/lookout-robin/lookout-robin.webp', x: 182, y: 709, width: 235, height: 251, detail: 1}
]});
addLayers('treehouse-woods/bark-nuthatch', {width: 4608, height: 3072, layers: [
  {id: 'bark-nuthatch-shadow', file: 'scenes/treehouse-woods/art/bark-nuthatch/shadow.webp', x: 1157, y: 461, width: 181, height: 49, detail: 1},
  {id: 'bark-nuthatch', file: 'scenes/treehouse-woods/art/bark-nuthatch/bark-nuthatch.webp', x: 1140, y: 256, width: 201, height: 224, detail: 1}
]});
addLayers('treehouse-woods/signal-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'signal-squirrel-shadow', file: 'scenes/treehouse-woods/art/signal-squirrel/shadow.webp', x: 786, y: 892, width: 378, height: 74, detail: 1},
  {id: 'signal-squirrel', file: 'scenes/treehouse-woods/art/signal-squirrel/signal-squirrel.webp', x: 750, y: 585, width: 420, height: 335, detail: 1}
]});
addLayers('treehouse-woods/lookout-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'lookout-pigeon-shadow', file: 'scenes/treehouse-woods/art/lookout-pigeon/shadow.webp', x: 402, y: 1192, width: 256, height: 73, detail: 1},
  {id: 'lookout-pigeon', file: 'scenes/treehouse-woods/art/lookout-pigeon/lookout-pigeon.webp', x: 378, y: 890, width: 284, height: 330, detail: 1}
]});
addLayers('treehouse-woods/compass-frog', {width: 4608, height: 3072, layers: [
  {id: 'compass-frog-shadow', file: 'scenes/treehouse-woods/art/compass-frog/shadow.webp', x: 1308, y: 1023, width: 288, height: 46, detail: 1},
  {id: 'compass-frog', file: 'scenes/treehouse-woods/art/compass-frog/compass-frog.webp', x: 1280, y: 829, width: 320, height: 211, detail: 1}
]});
addLayers('treehouse-woods/weather-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'weather-chipmunk-shadow', file: 'scenes/treehouse-woods/art/weather-chipmunk/shadow.webp', x: 679, y: 1255, width: 307, height: 67, detail: 1},
  {id: 'weather-chipmunk', file: 'scenes/treehouse-woods/art/weather-chipmunk/weather-chipmunk.webp', x: 650, y: 976, width: 341, height: 304, detail: 1}
]});
addLayers('treehouse-woods/megaphone-jay', {width: 4608, height: 3072, layers: [
  {id: 'megaphone-jay-shadow', file: 'scenes/treehouse-woods/art/megaphone-jay/shadow.webp', x: 1223, y: 732, width: 342, height: 75, detail: 1},
  {id: 'megaphone-jay', file: 'scenes/treehouse-woods/art/megaphone-jay/megaphone-jay.webp', x: 1190, y: 417, width: 380, height: 343, detail: 1}
]});
addLayers('treehouse-woods/tea-mouse', {width: 4608, height: 3072, layers: [
  {id: 'tea-mouse-shadow', file: 'scenes/treehouse-woods/art/tea-mouse/shadow.webp', x: 1041, y: 1340, width: 128, height: 52, detail: 1},
  {id: 'tea-mouse', file: 'scenes/treehouse-woods/art/tea-mouse/tea-mouse.webp', x: 1029, y: 1122, width: 142, height: 238, detail: 1}
]});
addLayers('treehouse-woods/hiking-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'hiking-hedgehog-shadow', file: 'scenes/treehouse-woods/art/hiking-hedgehog/shadow.webp', x: 227, y: 1812, width: 203, height: 73, detail: 1},
  {id: 'hiking-hedgehog', file: 'scenes/treehouse-woods/art/hiking-hedgehog/hiking-hedgehog.webp', x: 207, y: 1510, width: 226, height: 330, detail: 1}
]});
addLayers('treehouse-woods/basket-possum', {width: 4608, height: 3072, layers: [
  {id: 'basket-possum-shadow', file: 'scenes/treehouse-woods/art/basket-possum/shadow.webp', x: 506, y: 1732, width: 378, height: 74, detail: 1},
  {id: 'basket-possum', file: 'scenes/treehouse-woods/art/basket-possum/basket-possum.webp', x: 470, y: 1425, width: 420, height: 335, detail: 1}
]});
addLayers('treehouse-woods/rope-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'rope-chipmunk-shadow', file: 'scenes/treehouse-woods/art/rope-chipmunk/shadow.webp', x: 919, y: 1656, width: 219, height: 64, detail: 1},
  {id: 'rope-chipmunk', file: 'scenes/treehouse-woods/art/rope-chipmunk/rope-chipmunk.webp', x: 898, y: 1390, width: 243, height: 290, detail: 1}
]});
addLayers('treehouse-woods/map-badger', {width: 4608, height: 3072, layers: [
  {id: 'map-badger-shadow', file: 'scenes/treehouse-woods/art/map-badger/shadow.webp', x: 1248, y: 1745, width: 243, height: 93, detail: 1},
  {id: 'map-badger', file: 'scenes/treehouse-woods/art/map-badger/map-badger.webp', x: 1225, y: 1358, width: 270, height: 422, detail: 1}
]});
addLayers('treehouse-woods/garland-sparrow', {width: 4608, height: 3072, layers: [
  {id: 'garland-sparrow-shadow', file: 'scenes/treehouse-woods/art/garland-sparrow/shadow.webp', x: 372, y: 2221, width: 192, height: 49, detail: 1},
  {id: 'garland-sparrow', file: 'scenes/treehouse-woods/art/garland-sparrow/garland-sparrow.webp', x: 354, y: 2016, width: 213, height: 224, detail: 1}
]});
addLayers('treehouse-woods/pack-toad', {width: 4608, height: 3072, layers: [
  {id: 'pack-toad-shadow', file: 'scenes/treehouse-woods/art/pack-toad/shadow.webp', x: 752, y: 2339, width: 192, height: 55, detail: 1},
  {id: 'pack-toad', file: 'scenes/treehouse-woods/art/pack-toad/pack-toad.webp', x: 734, y: 2109, width: 213, height: 251, detail: 1}
]});
addLayers('treehouse-woods/scarf-marten', {width: 4608, height: 3072, layers: [
  {id: 'scarf-marten-shadow', file: 'scenes/treehouse-woods/art/scarf-marten/shadow.webp', x: 1105, y: 2249, width: 207, height: 81, detail: 1},
  {id: 'scarf-marten', file: 'scenes/treehouse-woods/art/scarf-marten/scarf-marten.webp', x: 1085, y: 1910, width: 230, height: 370, detail: 1}
]});
addLayers('treehouse-woods/runner-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'runner-squirrel-shadow', file: 'scenes/treehouse-woods/art/runner-squirrel/shadow.webp', x: 386, y: 2735, width: 378, height: 66, detail: 1},
  {id: 'runner-squirrel', file: 'scenes/treehouse-woods/art/runner-squirrel/runner-squirrel.webp', x: 350, y: 2461, width: 420, height: 299, detail: 1}
]});
addLayers('treehouse-woods/inspector-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'inspector-woodpecker-shadow', file: 'scenes/treehouse-woods/art/inspector-woodpecker/shadow.webp', x: 1281, y: 2692, width: 302, height: 75, detail: 1},
  {id: 'inspector-woodpecker', file: 'scenes/treehouse-woods/art/inspector-woodpecker/inspector-woodpecker.webp', x: 1252, y: 2377, width: 335, height: 343, detail: 1}
]});
addLayers('treehouse-woods/crier-raven', {width: 4608, height: 3072, layers: [
  {id: 'crier-raven-shadow', file: 'scenes/treehouse-woods/art/crier-raven/shadow.webp', x: 1756, y: 927, width: 356, height: 87, detail: 1},
  {id: 'crier-raven', file: 'scenes/treehouse-woods/art/crier-raven/crier-raven.webp', x: 1722, y: 564, width: 396, height: 396, detail: 1}
]});
addLayers('treehouse-woods/porridge-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'porridge-dormouse-shadow', file: 'scenes/treehouse-woods/art/porridge-dormouse/shadow.webp', x: 2156, y: 1019, width: 182, height: 55, detail: 1},
  {id: 'porridge-dormouse', file: 'scenes/treehouse-woods/art/porridge-dormouse/porridge-dormouse.webp', x: 2139, y: 789, width: 202, height: 251, detail: 1}
]});
addLayers('treehouse-woods/pram-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'pram-rabbit-shadow', file: 'scenes/treehouse-woods/art/pram-rabbit/shadow.webp', x: 2468, y: 944, width: 374, height: 96, detail: 1},
  {id: 'pram-rabbit', file: 'scenes/treehouse-woods/art/pram-rabbit/pram-rabbit.webp', x: 2432, y: 544, width: 416, height: 436, detail: 1}
]});
addLayers('treehouse-woods/scroll-mouse', {width: 4608, height: 3072, layers: [
  {id: 'scroll-mouse-shadow', file: 'scenes/treehouse-woods/art/scroll-mouse/shadow.webp', x: 1810, y: 1535, width: 196, height: 67, detail: 1},
  {id: 'scroll-mouse', file: 'scenes/treehouse-woods/art/scroll-mouse/scroll-mouse.webp', x: 1791, y: 1256, width: 218, height: 304, detail: 1}
]});
addLayers('treehouse-woods/mechanic-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'mechanic-raccoon-shadow', file: 'scenes/treehouse-woods/art/mechanic-raccoon/shadow.webp', x: 2537, y: 1548, width: 310, height: 84, detail: 1},
  {id: 'mechanic-raccoon', file: 'scenes/treehouse-woods/art/mechanic-raccoon/mechanic-raccoon.webp', x: 2508, y: 1197, width: 345, height: 383, detail: 1}
]});
addLayers('treehouse-woods/sunglasses-mole', {width: 4608, height: 3072, layers: [
  {id: 'sunglasses-mole-shadow', file: 'scenes/treehouse-woods/art/sunglasses-mole/shadow.webp', x: 1732, y: 2013, width: 192, height: 70, detail: 1},
  {id: 'sunglasses-mole', file: 'scenes/treehouse-woods/art/sunglasses-mole/sunglasses-mole.webp', x: 1714, y: 1723, width: 213, height: 317, detail: 1}
]});
addLayers('treehouse-woods/choir-finches', {width: 4608, height: 3072, layers: [
  {id: 'choir-finches-shadow', file: 'scenes/treehouse-woods/art/choir-finches/shadow.webp', x: 2546, y: 2042, width: 378, height: 48, detail: 1},
  {id: 'choir-finches', file: 'scenes/treehouse-woods/art/choir-finches/choir-finches.webp', x: 2510, y: 1840, width: 420, height: 220, detail: 1}
]});
addLayers('treehouse-woods/water-otter', {width: 4608, height: 3072, layers: [
  {id: 'water-otter-shadow', file: 'scenes/treehouse-woods/art/water-otter/shadow.webp', x: 1839, y: 2807, width: 263, height: 87, detail: 1},
  {id: 'water-otter', file: 'scenes/treehouse-woods/art/water-otter/water-otter.webp', x: 1814, y: 2444, width: 292, height: 396, detail: 1}
]});
addLayers('treehouse-woods/elder-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'elder-tortoise-shadow', file: 'scenes/treehouse-woods/art/elder-tortoise/shadow.webp', x: 2536, y: 2776, width: 183, height: 64, detail: 1},
  {id: 'elder-tortoise', file: 'scenes/treehouse-woods/art/elder-tortoise/elder-tortoise.webp', x: 2518, y: 2510, width: 203, height: 290, detail: 1}
]});
addLayers('treehouse-woods/head-baker-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'head-baker-squirrel-shadow', file: 'scenes/treehouse-woods/art/head-baker-squirrel/shadow.webp', x: 3104, y: 588, width: 296, height: 84, detail: 1},
  {id: 'head-baker-squirrel', file: 'scenes/treehouse-woods/art/head-baker-squirrel/head-baker-squirrel.webp', x: 3076, y: 237, width: 329, height: 383, detail: 1}
]});
addLayers('treehouse-woods/apprentice-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'apprentice-squirrel-shadow', file: 'scenes/treehouse-woods/art/apprentice-squirrel/shadow.webp', x: 3511, y: 492, width: 238, height: 75, detail: 1},
  {id: 'apprentice-squirrel', file: 'scenes/treehouse-woods/art/apprentice-squirrel/apprentice-squirrel.webp', x: 3488, y: 177, width: 265, height: 343, detail: 1}
]});
addLayers('treehouse-woods/pastry-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'pastry-chipmunk-shadow', file: 'scenes/treehouse-woods/art/pastry-chipmunk/shadow.webp', x: 3934, y: 533, width: 231, height: 70, detail: 1},
  {id: 'pastry-chipmunk', file: 'scenes/treehouse-woods/art/pastry-chipmunk/pastry-chipmunk.webp', x: 3912, y: 243, width: 257, height: 317, detail: 1}
]});
addLayers('treehouse-woods/spice-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'spice-dormouse-shadow', file: 'scenes/treehouse-woods/art/spice-dormouse/shadow.webp', x: 4307, y: 620, width: 202, height: 52, detail: 1},
  {id: 'spice-dormouse', file: 'scenes/treehouse-woods/art/spice-dormouse/spice-dormouse.webp', x: 4288, y: 402, width: 225, height: 238, detail: 1}
]});
addLayers('treehouse-woods/roll-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'roll-hedgehog-shadow', file: 'scenes/treehouse-woods/art/roll-hedgehog/shadow.webp', x: 3167, y: 1092, width: 245, height: 73, detail: 1},
  {id: 'roll-hedgehog', file: 'scenes/treehouse-woods/art/roll-hedgehog/roll-hedgehog.webp', x: 3144, y: 790, width: 272, height: 330, detail: 1}
]});
addLayers('treehouse-woods/tasting-mouse', {width: 4608, height: 3072, layers: [
  {id: 'tasting-mouse-shadow', file: 'scenes/treehouse-woods/art/tasting-mouse/shadow.webp', x: 3606, y: 1019, width: 160, height: 55, detail: 1},
  {id: 'tasting-mouse', file: 'scenes/treehouse-woods/art/tasting-mouse/tasting-mouse.webp', x: 3591, y: 789, width: 178, height: 251, detail: 1}
]});
addLayers('treehouse-woods/customer-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'customer-pigeon-shadow', file: 'scenes/treehouse-woods/art/customer-pigeon/shadow.webp', x: 3905, y: 1052, width: 338, height: 75, detail: 1},
  {id: 'customer-pigeon', file: 'scenes/treehouse-woods/art/customer-pigeon/customer-pigeon.webp', x: 3872, y: 737, width: 375, height: 343, detail: 1}
]});
addLayers('treehouse-woods/trimmer-weasel', {width: 4608, height: 3072, layers: [
  {id: 'trimmer-weasel-shadow', file: 'scenes/treehouse-woods/art/trimmer-weasel/shadow.webp', x: 4300, y: 1089, width: 260, height: 81, detail: 1},
  {id: 'trimmer-weasel', file: 'scenes/treehouse-woods/art/trimmer-weasel/trimmer-weasel.webp', x: 4276, y: 750, width: 289, height: 370, detail: 1}
]});
addLayers('treehouse-woods/eaves-bat', {width: 4608, height: 3072, layers: [
  {id: 'eaves-bat-shadow', file: 'scenes/treehouse-woods/art/eaves-bat/shadow.webp', x: 3818, y: 10, width: 83, height: 42, detail: 1},
  {id: 'eaves-bat', file: 'scenes/treehouse-woods/art/eaves-bat/eaves-bat.webp', x: 3814, y: 20, width: 92, height: 190, detail: 1}
]});
addLayers('treehouse-woods/conductor-canary', {width: 4608, height: 3072, layers: [
  {id: 'conductor-canary-shadow', file: 'scenes/treehouse-woods/art/conductor-canary/shadow.webp', x: 3142, y: 1859, width: 213, height: 55, detail: 1},
  {id: 'conductor-canary', file: 'scenes/treehouse-woods/art/conductor-canary/conductor-canary.webp', x: 3122, y: 1629, width: 237, height: 251, detail: 1}
]});
addLayers('treehouse-woods/soloist-goldfinch', {width: 4608, height: 3072, layers: [
  {id: 'soloist-goldfinch-shadow', file: 'scenes/treehouse-woods/art/soloist-goldfinch/shadow.webp', x: 3537, y: 1800, width: 181, height: 52, detail: 1},
  {id: 'soloist-goldfinch', file: 'scenes/treehouse-woods/art/soloist-goldfinch/soloist-goldfinch.webp', x: 3520, y: 1582, width: 201, height: 238, detail: 1}
]});
addLayers('treehouse-woods/flutist-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'flutist-bluebird-shadow', file: 'scenes/treehouse-woods/art/flutist-bluebird/shadow.webp', x: 3895, y: 1817, width: 271, height: 61, detail: 1},
  {id: 'flutist-bluebird', file: 'scenes/treehouse-woods/art/flutist-bluebird/flutist-bluebird.webp', x: 3870, y: 1563, width: 301, height: 277, detail: 1}
]});
addLayers('treehouse-woods/basket-robin', {width: 4608, height: 3072, layers: [
  {id: 'basket-robin-shadow', file: 'scenes/treehouse-woods/art/basket-robin/shadow.webp', x: 4226, y: 1897, width: 378, height: 61, detail: 1},
  {id: 'basket-robin', file: 'scenes/treehouse-woods/art/basket-robin/basket-robin.webp', x: 4188, y: 1644, width: 420, height: 276, detail: 1}
]});
addLayers('treehouse-woods/percussion-thrush', {width: 4608, height: 3072, layers: [
  {id: 'percussion-thrush-shadow', file: 'scenes/treehouse-woods/art/percussion-thrush/shadow.webp', x: 3174, y: 2496, width: 231, height: 64, detail: 1},
  {id: 'percussion-thrush', file: 'scenes/treehouse-woods/art/percussion-thrush/percussion-thrush.webp', x: 3152, y: 2230, width: 257, height: 290, detail: 1}
]});
addLayers('treehouse-woods/listener-frog', {width: 4608, height: 3072, layers: [
  {id: 'listener-frog-shadow', file: 'scenes/treehouse-woods/art/listener-frog/shadow.webp', x: 3584, y: 2541, width: 166, height: 49, detail: 1},
  {id: 'listener-frog', file: 'scenes/treehouse-woods/art/listener-frog/listener-frog.webp', x: 3568, y: 2336, width: 185, height: 224, detail: 1}
]});
addLayers('treehouse-woods/dancer-moth', {width: 4608, height: 3072, layers: [
  {id: 'dancer-moth-shadow', file: 'scenes/treehouse-woods/art/dancer-moth/shadow.webp', x: 3909, y: 2460, width: 329, height: 52, detail: 1},
  {id: 'dancer-moth', file: 'scenes/treehouse-woods/art/dancer-moth/dancer-moth.webp', x: 3877, y: 2242, width: 366, height: 238, detail: 1}
]});
addLayers('treehouse-woods/host-chickadee', {width: 4608, height: 3072, layers: [
  {id: 'host-chickadee-shadow', file: 'scenes/treehouse-woods/art/host-chickadee/shadow.webp', x: 4293, y: 2539, width: 233, height: 55, detail: 1},
  {id: 'host-chickadee', file: 'scenes/treehouse-woods/art/host-chickadee/host-chickadee.webp', x: 4270, y: 2309, width: 259, height: 251, detail: 1}
]});
addLayers('treehouse-woods/muffler-caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'muffler-caterpillar-shadow', file: 'scenes/treehouse-woods/art/muffler-caterpillar/shadow.webp', x: 3788, y: 2946, width: 112, height: 38, detail: 1},
  {id: 'muffler-caterpillar', file: 'scenes/treehouse-woods/art/muffler-caterpillar/muffler-caterpillar.webp', x: 3778, y: 2788, width: 125, height: 172, detail: 1}
]});

addLayers('treehouse-woods/finds', {width: 4608, height: 3072, layers: [
  {id: 'brass-compass', file: 'scenes/treehouse-woods/art/finds/brass-compass.webp', x: 968, y: 407, width: 104, height: 67, detail: 1},
  {id: 'wooden-owl', file: 'scenes/treehouse-woods/art/finds/wooden-owl.webp', x: 399, y: 1006, width: 83, height: 108, detail: 1},
  {id: 'paper-glider', file: 'scenes/treehouse-woods/art/finds/paper-glider.webp', x: 822, y: 1126, width: 116, height: 68, detail: 1},
  {id: 'feather-chime', file: 'scenes/treehouse-woods/art/finds/feather-chime.webp', x: 699, y: 1864, width: 43, height: 112, detail: 1},
  {id: 'pinecone-whistle', file: 'scenes/treehouse-woods/art/finds/pinecone-whistle.webp', x: 1030, y: 2004, width: 100, height: 73, detail: 1},
  {id: 'vine-bracelet', file: 'scenes/treehouse-woods/art/finds/vine-bracelet.webp', x: 312, y: 2489, width: 96, height: 63, detail: 1},
  {id: 'berry-flask', file: 'scenes/treehouse-woods/art/finds/berry-flask.webp', x: 2041, y: 1188, width: 79, height: 104, detail: 1},
  {id: 'clothes-peg', file: 'scenes/treehouse-woods/art/finds/clothes-peg.webp', x: 2434, y: 1317, width: 92, height: 86, detail: 1},
  {id: 'feather-quill', file: 'scenes/treehouse-woods/art/finds/feather-quill.webp', x: 2108, y: 2622, width: 105, height: 116, detail: 1},
  {id: 'walnut-bowl', file: 'scenes/treehouse-woods/art/finds/walnut-bowl.webp', x: 3428, y: 681, width: 104, height: 78, detail: 1},
  {id: 'flour-sifter', file: 'scenes/treehouse-woods/art/finds/flour-sifter.webp', x: 4164, y: 632, width: 112, height: 96, detail: 1},
  {id: 'acorn-scoop', file: 'scenes/treehouse-woods/art/finds/acorn-scoop.webp', x: 3472, y: 1246, width: 96, height: 69, detail: 1},
  {id: 'ribbon-cape', file: 'scenes/treehouse-woods/art/finds/ribbon-cape.webp', x: 3384, y: 1635, width: 112, height: 91, detail: 1},
  {id: 'bird-flute', file: 'scenes/treehouse-woods/art/finds/bird-flute.webp', x: 4170, y: 1683, width: 100, height: 74, detail: 1},
  {id: 'suet-ball', file: 'scenes/treehouse-woods/art/finds/suet-ball.webp', x: 3847, y: 2226, width: 66, height: 108, detail: 1}
]});

addLayers('treehouse-woods/small', {width: 144, height: 144, layers: [
  {id: 'brass-compass', file: 'scenes/treehouse-woods/art/small/brass-compass.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-owl', file: 'scenes/treehouse-woods/art/small/wooden-owl.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'paper-glider', file: 'scenes/treehouse-woods/art/small/paper-glider.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'feather-chime', file: 'scenes/treehouse-woods/art/small/feather-chime.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'pinecone-whistle', file: 'scenes/treehouse-woods/art/small/pinecone-whistle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'vine-bracelet', file: 'scenes/treehouse-woods/art/small/vine-bracelet.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'berry-flask', file: 'scenes/treehouse-woods/art/small/berry-flask.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'clothes-peg', file: 'scenes/treehouse-woods/art/small/clothes-peg.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'feather-quill', file: 'scenes/treehouse-woods/art/small/feather-quill.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'walnut-bowl', file: 'scenes/treehouse-woods/art/small/walnut-bowl.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'flour-sifter', file: 'scenes/treehouse-woods/art/small/flour-sifter.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'acorn-scoop', file: 'scenes/treehouse-woods/art/small/acorn-scoop.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'ribbon-cape', file: 'scenes/treehouse-woods/art/small/ribbon-cape.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'bird-flute', file: 'scenes/treehouse-woods/art/small/bird-flute.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'suet-ball', file: 'scenes/treehouse-woods/art/small/suet-ball.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'dragon-egg-7', file: 'scenes/treehouse-woods/art/small/dragon-egg-7.webp', x: 0, y: 0, width: 120, height: 144, detail: 1},
  {id: 'acorn-lantern', file: 'scenes/treehouse-woods/art/small/acorn-lantern.webp', x: 0, y: 0, width: 56, height: 96, detail: 1},
  {id: 'leaf-confetti', file: 'scenes/treehouse-woods/art/small/leaf-confetti.webp', x: 0, y: 0, width: 72, height: 72, detail: 1}
]});
