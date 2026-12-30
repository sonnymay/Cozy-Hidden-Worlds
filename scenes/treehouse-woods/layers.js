// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 9 can be built and tested first.

addLayers('treehouse-woods/floor', {width: 4608, height: 3072, layers: [
  {id: 'canopy', file: 'scenes/treehouse-woods/art/floor/canopy.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('treehouse-woods/pulley-lift', {width: 4608, height: 3072, layers: [
  {id: 'pulley-wheel', file: 'scenes/treehouse-woods/art/pulley-lift/pulley-wheel.webp', x: 2220, y: 1300, width: 200, height: 200, detail: 1},
  {id: 'hemp-rope', file: 'scenes/treehouse-woods/art/pulley-lift/hemp-rope.webp', x: 2280, y: 1450, width: 80, height: 400, detail: 1},
  {id: 'lift-basket', file: 'scenes/treehouse-woods/art/pulley-lift/lift-basket.webp', x: 2110, y: 1550, width: 420, height: 300, detail: 1},
  {id: 'pass-bluebirds', file: 'scenes/treehouse-woods/art/pulley-lift/pass-bluebirds.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
  {id: 'pass-bluebirds-cape', file: 'scenes/treehouse-woods/art/pulley-lift/pass-bluebirds-cape.webp', x: 2140, y: 1570, width: 360, height: 240, detail: 1, visible: false},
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
  {id: 'pip', file: 'scenes/treehouse-woods/art/pip/pip.webp', x: 1890, y: 1910, width: 300, height: 450, detail: 1},
  {id: 'pip-tie-cape', file: 'scenes/treehouse-woods/art/pip/pip-tie-cape.webp', x: 1890, y: 1910, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-glider', file: 'scenes/treehouse-woods/art/pip/prop-glider.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-whistle', file: 'scenes/treehouse-woods/art/pip/prop-whistle.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-flask', file: 'scenes/treehouse-woods/art/pip/prop-flask.webp', x: 2050, y: 2050, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('treehouse-woods/flying-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'squirrel', file: 'scenes/treehouse-woods/art/squirrel/squirrel.webp', x: 2310, y: 2040, width: 220, height: 260, detail: 1},
  {id: 'squirrel-cape', file: 'scenes/treehouse-woods/art/squirrel/squirrel-cape.webp', x: 2310, y: 2040, width: 220, height: 260, detail: 1, visible: false},
  {id: 'squirrel-flight', file: 'scenes/treehouse-woods/art/squirrel/squirrel-flight.webp', x: 2290, y: 2070, width: 260, height: 200, detail: 1, visible: false}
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
  {id: 'watchtower-owl', file: 'scenes/treehouse-woods/art/watchtower-owl/watchtower-owl.webp', x: 490, y: 290, width: 260, height: 350, detail: 1}
]});

addLayers('treehouse-woods/lookout-robin', {width: 4608, height: 3072, layers: [
  {id: 'lookout-robin', file: 'scenes/treehouse-woods/art/lookout-robin/lookout-robin.webp', x: 215, y: 770, width: 170, height: 190, detail: 1}
]});

addLayers('treehouse-woods/bark-nuthatch', {width: 4608, height: 3072, layers: [
  {id: 'bark-nuthatch', file: 'scenes/treehouse-woods/art/bark-nuthatch/bark-nuthatch.webp', x: 1165, y: 310, width: 150, height: 170, detail: 1}
]});

addLayers('treehouse-woods/signal-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'signal-squirrel', file: 'scenes/treehouse-woods/art/signal-squirrel/signal-squirrel.webp', x: 840, y: 650, width: 240, height: 270, detail: 1}
]});

addLayers('treehouse-woods/lookout-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'lookout-pigeon', file: 'scenes/treehouse-woods/art/lookout-pigeon/lookout-pigeon.webp', x: 410, y: 970, width: 220, height: 250, detail: 1}
]});

addLayers('treehouse-woods/compass-frog', {width: 4608, height: 3072, layers: [
  {id: 'compass-frog', file: 'scenes/treehouse-woods/art/compass-frog/compass-frog.webp', x: 1345, y: 880, width: 190, height: 160, detail: 1}
]});

addLayers('treehouse-woods/weather-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'weather-chipmunk', file: 'scenes/treehouse-woods/art/weather-chipmunk/weather-chipmunk.webp', x: 720, y: 1050, width: 200, height: 230, detail: 1}
]});

addLayers('treehouse-woods/megaphone-jay', {width: 4608, height: 3072, layers: [
  {id: 'megaphone-jay', file: 'scenes/treehouse-woods/art/megaphone-jay/megaphone-jay.webp', x: 1275, y: 500, width: 210, height: 260, detail: 1}
]});

addLayers('treehouse-woods/tea-mouse', {width: 4608, height: 3072, layers: [
  {id: 'tea-mouse', file: 'scenes/treehouse-woods/art/tea-mouse/tea-mouse.webp', x: 1020, y: 1180, width: 160, height: 180, detail: 1}
]});

addLayers('treehouse-woods/hiking-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'hiking-hedgehog', file: 'scenes/treehouse-woods/art/hiking-hedgehog/hiking-hedgehog.webp', x: 205, y: 1590, width: 230, height: 250, detail: 1}
]});

addLayers('treehouse-woods/basket-possum', {width: 4608, height: 3072, layers: [
  {id: 'basket-possum', file: 'scenes/treehouse-woods/art/basket-possum/basket-possum.webp', x: 540, y: 1450, width: 280, height: 310, detail: 1}
]});

addLayers('treehouse-woods/rope-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'rope-chipmunk', file: 'scenes/treehouse-woods/art/rope-chipmunk/rope-chipmunk.webp', x: 925, y: 1460, width: 190, height: 220, detail: 1}
]});

addLayers('treehouse-woods/map-badger', {width: 4608, height: 3072, layers: [
  {id: 'map-badger', file: 'scenes/treehouse-woods/art/map-badger/map-badger.webp', x: 1210, y: 1460, width: 300, height: 320, detail: 1}
]});

addLayers('treehouse-woods/garland-sparrow', {width: 4608, height: 3072, layers: [
  {id: 'garland-sparrow', file: 'scenes/treehouse-woods/art/garland-sparrow/garland-sparrow.webp', x: 380, y: 2070, width: 160, height: 170, detail: 1}
]});

addLayers('treehouse-woods/pack-toad', {width: 4608, height: 3072, layers: [
  {id: 'pack-toad', file: 'scenes/treehouse-woods/art/pack-toad/pack-toad.webp', x: 730, y: 2170, width: 220, height: 190, detail: 1}
]});

addLayers('treehouse-woods/scarf-marten', {width: 4608, height: 3072, layers: [
  {id: 'scarf-marten', file: 'scenes/treehouse-woods/art/scarf-marten/scarf-marten.webp', x: 1080, y: 2000, width: 240, height: 280, detail: 1}
]});

addLayers('treehouse-woods/runner-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'runner-squirrel', file: 'scenes/treehouse-woods/art/runner-squirrel/runner-squirrel.webp', x: 455, y: 2520, width: 210, height: 240, detail: 1}
]});

addLayers('treehouse-woods/inspector-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'inspector-woodpecker', file: 'scenes/treehouse-woods/art/inspector-woodpecker/inspector-woodpecker.webp', x: 1320, y: 2460, width: 200, height: 260, detail: 1}
]});

addLayers('treehouse-woods/crier-raven', {width: 4608, height: 3072, layers: [
  {id: 'crier-raven', file: 'scenes/treehouse-woods/art/crier-raven/crier-raven.webp', x: 1795, y: 660, width: 250, height: 300, detail: 1}
]});

addLayers('treehouse-woods/porridge-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'porridge-dormouse', file: 'scenes/treehouse-woods/art/porridge-dormouse/porridge-dormouse.webp', x: 2150, y: 850, width: 180, height: 190, detail: 1}
]});

addLayers('treehouse-woods/pram-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'pram-rabbit', file: 'scenes/treehouse-woods/art/pram-rabbit/pram-rabbit.webp', x: 2495, y: 650, width: 290, height: 330, detail: 1}
]});

addLayers('treehouse-woods/scroll-mouse', {width: 4608, height: 3072, layers: [
  {id: 'scroll-mouse', file: 'scenes/treehouse-woods/art/scroll-mouse/scroll-mouse.webp', x: 1810, y: 1330, width: 180, height: 230, detail: 1}
]});

addLayers('treehouse-woods/mechanic-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'mechanic-raccoon', file: 'scenes/treehouse-woods/art/mechanic-raccoon/mechanic-raccoon.webp', x: 2550, y: 1290, width: 260, height: 290, detail: 1}
]});

addLayers('treehouse-woods/sunglasses-mole', {width: 4608, height: 3072, layers: [
  {id: 'sunglasses-mole', file: 'scenes/treehouse-woods/art/sunglasses-mole/sunglasses-mole.webp', x: 1715, y: 1800, width: 210, height: 240, detail: 1}
]});

addLayers('treehouse-woods/choir-finches', {width: 4608, height: 3072, layers: [
  {id: 'choir-finches', file: 'scenes/treehouse-woods/art/choir-finches/choir-finches.webp', x: 2600, y: 1860, width: 240, height: 200, detail: 1}
]});

addLayers('treehouse-woods/water-otter', {width: 4608, height: 3072, layers: [
  {id: 'water-otter', file: 'scenes/treehouse-woods/art/water-otter/water-otter.webp', x: 1800, y: 2540, width: 320, height: 300, detail: 1}
]});

addLayers('treehouse-woods/elder-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'elder-tortoise', file: 'scenes/treehouse-woods/art/elder-tortoise/elder-tortoise.webp', x: 2480, y: 2580, width: 280, height: 220, detail: 1}
]});

addLayers('treehouse-woods/head-baker-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'head-baker-squirrel', file: 'scenes/treehouse-woods/art/head-baker-squirrel/head-baker-squirrel.webp', x: 3105, y: 330, width: 270, height: 290, detail: 1}
]});

addLayers('treehouse-woods/apprentice-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'apprentice-squirrel', file: 'scenes/treehouse-woods/art/apprentice-squirrel/apprentice-squirrel.webp', x: 3505, y: 260, width: 230, height: 260, detail: 1}
]});

addLayers('treehouse-woods/pastry-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'pastry-chipmunk', file: 'scenes/treehouse-woods/art/pastry-chipmunk/pastry-chipmunk.webp', x: 3930, y: 320, width: 220, height: 240, detail: 1}
]});

addLayers('treehouse-woods/spice-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'spice-dormouse', file: 'scenes/treehouse-woods/art/spice-dormouse/spice-dormouse.webp', x: 4320, y: 460, width: 160, height: 180, detail: 1}
]});

addLayers('treehouse-woods/roll-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'roll-hedgehog', file: 'scenes/treehouse-woods/art/roll-hedgehog/roll-hedgehog.webp', x: 3165, y: 870, width: 230, height: 250, detail: 1}
]});

addLayers('treehouse-woods/tasting-mouse', {width: 4608, height: 3072, layers: [
  {id: 'tasting-mouse', file: 'scenes/treehouse-woods/art/tasting-mouse/tasting-mouse.webp', x: 3595, y: 850, width: 170, height: 190, detail: 1}
]});

addLayers('treehouse-woods/customer-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'customer-pigeon', file: 'scenes/treehouse-woods/art/customer-pigeon/customer-pigeon.webp', x: 3945, y: 820, width: 230, height: 260, detail: 1}
]});

addLayers('treehouse-woods/trimmer-weasel', {width: 4608, height: 3072, layers: [
  {id: 'trimmer-weasel', file: 'scenes/treehouse-woods/art/trimmer-weasel/trimmer-weasel.webp', x: 4315, y: 840, width: 210, height: 280, detail: 1}
]});

addLayers('treehouse-woods/eaves-bat', {width: 4608, height: 3072, layers: [
  {id: 'eaves-bat', file: 'scenes/treehouse-woods/art/eaves-bat/eaves-bat.webp', x: 3780, y: 30, width: 160, height: 190, detail: 1}
]});

addLayers('treehouse-woods/conductor-canary', {width: 4608, height: 3072, layers: [
  {id: 'conductor-canary', file: 'scenes/treehouse-woods/art/conductor-canary/conductor-canary.webp', x: 3155, y: 1690, width: 170, height: 190, detail: 1}
]});

addLayers('treehouse-woods/soloist-goldfinch', {width: 4608, height: 3072, layers: [
  {id: 'soloist-goldfinch', file: 'scenes/treehouse-woods/art/soloist-goldfinch/soloist-goldfinch.webp', x: 3540, y: 1640, width: 160, height: 180, detail: 1}
]});

addLayers('treehouse-woods/flutist-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'flutist-bluebird', file: 'scenes/treehouse-woods/art/flutist-bluebird/flutist-bluebird.webp', x: 3925, y: 1630, width: 190, height: 210, detail: 1}
]});

addLayers('treehouse-woods/basket-robin', {width: 4608, height: 3072, layers: [
  {id: 'basket-robin', file: 'scenes/treehouse-woods/art/basket-robin/basket-robin.webp', x: 4295, y: 1690, width: 210, height: 230, detail: 1}
]});

addLayers('treehouse-woods/percussion-thrush', {width: 4608, height: 3072, layers: [
  {id: 'percussion-thrush', file: 'scenes/treehouse-woods/art/percussion-thrush/percussion-thrush.webp', x: 3185, y: 2300, width: 190, height: 220, detail: 1}
]});

addLayers('treehouse-woods/listener-frog', {width: 4608, height: 3072, layers: [
  {id: 'listener-frog', file: 'scenes/treehouse-woods/art/listener-frog/listener-frog.webp', x: 3555, y: 2390, width: 210, height: 170, detail: 1}
]});

addLayers('treehouse-woods/dancer-moth', {width: 4608, height: 3072, layers: [
  {id: 'dancer-moth', file: 'scenes/treehouse-woods/art/dancer-moth/dancer-moth.webp', x: 3965, y: 2300, width: 190, height: 180, detail: 1}
]});

addLayers('treehouse-woods/host-chickadee', {width: 4608, height: 3072, layers: [
  {id: 'host-chickadee', file: 'scenes/treehouse-woods/art/host-chickadee/host-chickadee.webp', x: 4315, y: 2370, width: 170, height: 190, detail: 1}
]});

addLayers('treehouse-woods/muffler-caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'muffler-caterpillar', file: 'scenes/treehouse-woods/art/muffler-caterpillar/muffler-caterpillar.webp', x: 3745, y: 2830, width: 190, height: 130, detail: 1}
]});

addLayers('treehouse-woods/finds', {width: 4608, height: 3072, layers: [
  {id: 'brass-compass', file: 'scenes/treehouse-woods/art/finds/brass-compass.webp', x: 968, y: 388, width: 104, height: 104, detail: 1},
  {id: 'wooden-owl', file: 'scenes/treehouse-woods/art/finds/wooden-owl.webp', x: 386, y: 1006, width: 108, height: 108, detail: 1},
  {id: 'paper-glider', file: 'scenes/treehouse-woods/art/finds/paper-glider.webp', x: 822, y: 1102, width: 116, height: 116, detail: 1},
  {id: 'feather-chime', file: 'scenes/treehouse-woods/art/finds/feather-chime.webp', x: 664, y: 1864, width: 112, height: 112, detail: 1},
  {id: 'pinecone-whistle', file: 'scenes/treehouse-woods/art/finds/pinecone-whistle.webp', x: 1030, y: 1990, width: 100, height: 100, detail: 1},
  {id: 'vine-bracelet', file: 'scenes/treehouse-woods/art/finds/vine-bracelet.webp', x: 312, y: 2472, width: 96, height: 96, detail: 1},
  {id: 'berry-flask', file: 'scenes/treehouse-woods/art/finds/berry-flask.webp', x: 2028, y: 1188, width: 104, height: 104, detail: 1},
  {id: 'clothes-peg', file: 'scenes/treehouse-woods/art/finds/clothes-peg.webp', x: 2434, y: 1314, width: 92, height: 92, detail: 1},
  {id: 'feather-quill', file: 'scenes/treehouse-woods/art/finds/feather-quill.webp', x: 2102, y: 2622, width: 116, height: 116, detail: 1},
  {id: 'walnut-bowl', file: 'scenes/treehouse-woods/art/finds/walnut-bowl.webp', x: 3428, y: 668, width: 104, height: 104, detail: 1},
  {id: 'flour-sifter', file: 'scenes/treehouse-woods/art/finds/flour-sifter.webp', x: 4164, y: 624, width: 112, height: 112, detail: 1},
  {id: 'acorn-scoop', file: 'scenes/treehouse-woods/art/finds/acorn-scoop.webp', x: 3472, y: 1232, width: 96, height: 96, detail: 1},
  {id: 'ribbon-cape', file: 'scenes/treehouse-woods/art/finds/ribbon-cape.webp', x: 3384, y: 1624, width: 112, height: 112, detail: 1},
  {id: 'bird-flute', file: 'scenes/treehouse-woods/art/finds/bird-flute.webp', x: 4170, y: 1670, width: 100, height: 100, detail: 1},
  {id: 'suet-ball', file: 'scenes/treehouse-woods/art/finds/suet-ball.webp', x: 3826, y: 2226, width: 108, height: 108, detail: 1}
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
