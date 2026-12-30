// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 10 can be built and tested first.

addLayers('starwatch-hill/floor', {width: 4608, height: 3072, layers: [
  {id: 'starwatch', file: 'scenes/starwatch-hill/art/floor/starwatch.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('starwatch-hill/grand-telescope', {width: 4608, height: 3072, layers: [
  {id: 'tripod-base', file: 'scenes/starwatch-hill/art/grand-telescope/tripod-base.webp', x: 810, y: 840, width: 300, height: 300, detail: 1},
  {id: 'telescope-barrel', file: 'scenes/starwatch-hill/art/grand-telescope/telescope-barrel.webp', x: 740, y: 740, width: 440, height: 300, detail: 1},
  {id: 'const-teapot', file: 'scenes/starwatch-hill/art/grand-telescope/const-teapot.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-teapot-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-teapot-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-bunny', file: 'scenes/starwatch-hill/art/grand-telescope/const-bunny.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-bunny-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-bunny-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-whale', file: 'scenes/starwatch-hill/art/grand-telescope/const-whale.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-whale-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-whale-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-moon', file: 'scenes/starwatch-hill/art/grand-telescope/const-moon.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-moon-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-moon-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-bear', file: 'scenes/starwatch-hill/art/grand-telescope/const-bear.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-bear-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-bear-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-train', file: 'scenes/starwatch-hill/art/grand-telescope/const-train.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false},
  {id: 'const-train-pendant', file: 'scenes/starwatch-hill/art/grand-telescope/const-train-pendant.webp', x: 2120, y: 460, width: 360, height: 240, detail: 1, visible: false}
]});

addLayers('starwatch-hill/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/starwatch-hill/art/pip/pip-suitcase.webp', x: 1810, y: 2300, width: 180, height: 140, detail: 1},
  {id: 'pip', file: 'scenes/starwatch-hill/art/pip/pip.webp', x: 1890, y: 1990, width: 300, height: 450, detail: 1},
  {id: 'pip-hug-cub', file: 'scenes/starwatch-hill/art/pip/pip-hug-cub.webp', x: 1890, y: 1990, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-scroll', file: 'scenes/starwatch-hill/art/pip/prop-scroll.webp', x: 2050, y: 2130, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-prism', file: 'scenes/starwatch-hill/art/pip/prop-prism.webp', x: 2050, y: 2130, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-musicbox', file: 'scenes/starwatch-hill/art/pip/prop-musicbox.webp', x: 2050, y: 2130, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('starwatch-hill/star-cub', {width: 4608, height: 3072, layers: [
  {id: 'star-cub', file: 'scenes/starwatch-hill/art/star-cub/star-cub.webp', x: 2240, y: 2090, width: 240, height: 270, detail: 1},
  {id: 'cub-reach', file: 'scenes/starwatch-hill/art/star-cub/cub-reach.webp', x: 2240, y: 2090, width: 240, height: 270, detail: 1, visible: false},
  {id: 'cub-pendant', file: 'scenes/starwatch-hill/art/star-cub/cub-pendant.webp', x: 2240, y: 2090, width: 240, height: 270, detail: 1, visible: false}
]});

addLayers('starwatch-hill/star-sprite', {width: 4608, height: 3072, layers: [
  {id: 'star-sprite', file: 'scenes/starwatch-hill/art/star-sprite/star-sprite.webp', x: 1180, y: 810, width: 120, height: 150, detail: 1}
]});

addLayers('starwatch-hill/astro-badger', {width: 4608, height: 3072, layers: [
  {id: 'astro-badger', file: 'scenes/starwatch-hill/art/astro-badger/astro-badger.webp', x: 3450, y: 2580, width: 220, height: 260, detail: 1}
]});

addLayers('starwatch-hill/meteors', {width: 4608, height: 3072, layers: [
  {id: 'meteors', file: 'scenes/starwatch-hill/art/meteors/meteors.webp', x: 2000, y: 200, width: 600, height: 400, detail: 1, visible: false}
]});

addLayers('starwatch-hill/astrolabe-owl', {width: 4608, height: 3072, layers: [
  {id: 'astrolabe-owl', file: 'scenes/starwatch-hill/art/astrolabe-owl/astrolabe-owl.webp', x: 430, y: 280, width: 260, height: 340, detail: 1}
]});

addLayers('starwatch-hill/binoculars-hare', {width: 4608, height: 3072, layers: [
  {id: 'binoculars-hare', file: 'scenes/starwatch-hill/art/binoculars-hare/binoculars-hare.webp', x: 205, y: 680, width: 230, height: 300, detail: 1}
]});

addLayers('starwatch-hill/atlas-marmot', {width: 4608, height: 3072, layers: [
  {id: 'atlas-marmot', file: 'scenes/starwatch-hill/art/atlas-marmot/atlas-marmot.webp', x: 1125, y: 270, width: 230, height: 250, detail: 1}
]});

addLayers('starwatch-hill/finder-robin', {width: 4608, height: 3072, layers: [
  {id: 'finder-robin', file: 'scenes/starwatch-hill/art/finder-robin/finder-robin.webp', x: 900, y: 540, width: 160, height: 180, detail: 1}
]});

addLayers('starwatch-hill/loupe-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'loupe-dormouse', file: 'scenes/starwatch-hill/art/loupe-dormouse/loupe-dormouse.webp', x: 645, y: 1110, width: 150, height: 170, detail: 1}
]});

addLayers('starwatch-hill/professor-fox', {width: 4608, height: 3072, layers: [
  {id: 'professor-fox', file: 'scenes/starwatch-hill/art/professor-fox/professor-fox.webp', x: 1285, y: 630, width: 270, height: 330, detail: 1}
]});

addLayers('starwatch-hill/ledger-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'ledger-chipmunk', file: 'scenes/starwatch-hill/art/ledger-chipmunk/ledger-chipmunk.webp', x: 365, y: 1140, width: 190, height: 220, detail: 1}
]});

addLayers('starwatch-hill/sundial-toad', {width: 4608, height: 3072, layers: [
  {id: 'sundial-toad', file: 'scenes/starwatch-hill/art/sundial-toad/sundial-toad.webp', x: 975, y: 1130, width: 210, height: 190, detail: 1}
]});

addLayers('starwatch-hill/timekeeper-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'timekeeper-woodpecker', file: 'scenes/starwatch-hill/art/timekeeper-woodpecker/timekeeper-woodpecker.webp', x: 1365, y: 1080, width: 190, height: 240, detail: 1}
]});

addLayers('starwatch-hill/quilt-deer', {width: 4608, height: 3072, layers: [
  {id: 'quilt-deer', file: 'scenes/starwatch-hill/art/quilt-deer/quilt-deer.webp', x: 210, y: 1420, width: 340, height: 360, detail: 1}
]});

addLayers('starwatch-hill/sleeping-bag-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'sleeping-bag-hedgehog', file: 'scenes/starwatch-hill/art/sleeping-bag-hedgehog/sleeping-bag-hedgehog.webp', x: 600, y: 1540, width: 240, height: 220, detail: 1}
]});

addLayers('starwatch-hill/hammock-possums', {width: 4608, height: 3072, layers: [
  {id: 'hammock-possums', file: 'scenes/starwatch-hill/art/hammock-possums/hammock-possums.webp', x: 975, y: 1440, width: 290, height: 300, detail: 1}
]});

addLayers('starwatch-hill/hot-water-badger', {width: 4608, height: 3072, layers: [
  {id: 'hot-water-badger', file: 'scenes/starwatch-hill/art/hot-water-badger/hot-water-badger.webp', x: 1280, y: 1530, width: 280, height: 310, detail: 1}
]});

addLayers('starwatch-hill/thermos-mouse', {width: 4608, height: 3072, layers: [
  {id: 'thermos-mouse', file: 'scenes/starwatch-hill/art/thermos-mouse/thermos-mouse.webp', x: 240, y: 2090, width: 160, height: 190, detail: 1}
]});

addLayers('starwatch-hill/plaid-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'plaid-tortoise', file: 'scenes/starwatch-hill/art/plaid-tortoise/plaid-tortoise.webp', x: 545, y: 2110, width: 270, height: 210, detail: 1}
]});

addLayers('starwatch-hill/pillow-bunny', {width: 4608, height: 3072, layers: [
  {id: 'pillow-bunny', file: 'scenes/starwatch-hill/art/pillow-bunny/pillow-bunny.webp', x: 905, y: 2090, width: 230, height: 270, detail: 1}
]});

addLayers('starwatch-hill/mittens-skunk', {width: 4608, height: 3072, layers: [
  {id: 'mittens-skunk', file: 'scenes/starwatch-hill/art/mittens-skunk/mittens-skunk.webp', x: 1235, y: 2060, width: 250, height: 280, detail: 1}
]});

addLayers('starwatch-hill/pyjamas-mole', {width: 4608, height: 3072, layers: [
  {id: 'pyjamas-mole', file: 'scenes/starwatch-hill/art/pyjamas-mole/pyjamas-mole.webp', x: 735, y: 2610, width: 210, height: 230, detail: 1}
]});

addLayers('starwatch-hill/crier-raven-dial', {width: 4608, height: 3072, layers: [
  {id: 'crier-raven-dial', file: 'scenes/starwatch-hill/art/crier-raven-dial/crier-raven-dial.webp', x: 1795, y: 620, width: 250, height: 300, detail: 1}
]});

addLayers('starwatch-hill/chart-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'chart-squirrel', file: 'scenes/starwatch-hill/art/chart-squirrel/chart-squirrel.webp', x: 2165, y: 700, width: 230, height: 260, detail: 1}
]});

addLayers('starwatch-hill/duck-pram', {width: 4608, height: 3072, layers: [
  {id: 'duck-pram', file: 'scenes/starwatch-hill/art/duck-pram/duck-pram.webp', x: 2520, y: 620, width: 280, height: 320, detail: 1}
]});

addLayers('starwatch-hill/candle-mouse', {width: 4608, height: 3072, layers: [
  {id: 'candle-mouse', file: 'scenes/starwatch-hill/art/candle-mouse/candle-mouse.webp', x: 1795, y: 1350, width: 170, height: 210, detail: 1}
]});

addLayers('starwatch-hill/sextant-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'sextant-raccoon', file: 'scenes/starwatch-hill/art/sextant-raccoon/sextant-raccoon.webp', x: 2570, y: 1290, width: 260, height: 290, detail: 1}
]});

addLayers('starwatch-hill/mirror-otter', {width: 4608, height: 3072, layers: [
  {id: 'mirror-otter', file: 'scenes/starwatch-hill/art/mirror-otter/mirror-otter.webp', x: 1690, y: 1800, width: 300, height: 280, detail: 1}
]});

addLayers('starwatch-hill/chime-finches', {width: 4608, height: 3072, layers: [
  {id: 'chime-finches', file: 'scenes/starwatch-hill/art/chime-finches/chime-finches.webp', x: 2600, y: 1910, width: 240, height: 190, detail: 1}
]});

addLayers('starwatch-hill/dial-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'dial-pigeon', file: 'scenes/starwatch-hill/art/dial-pigeon/dial-pigeon.webp', x: 1870, y: 2590, width: 220, height: 250, detail: 1}
]});

addLayers('starwatch-hill/storyteller-badger', {width: 4608, height: 3072, layers: [
  {id: 'storyteller-badger', file: 'scenes/starwatch-hill/art/storyteller-badger/storyteller-badger.webp', x: 2495, y: 2480, width: 290, height: 320, detail: 1}
]});

addLayers('starwatch-hill/marshmallow-bear', {width: 4608, height: 3072, layers: [
  {id: 'marshmallow-bear', file: 'scenes/starwatch-hill/art/marshmallow-bear/marshmallow-bear.webp', x: 3105, y: 330, width: 270, height: 290, detail: 1}
]});

addLayers('starwatch-hill/guitar-fox', {width: 4608, height: 3072, layers: [
  {id: 'guitar-fox', file: 'scenes/starwatch-hill/art/guitar-fox/guitar-fox.webp', x: 3490, y: 220, width: 260, height: 300, detail: 1}
]});

addLayers('starwatch-hill/cider-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'cider-hedgehog', file: 'scenes/starwatch-hill/art/cider-hedgehog/cider-hedgehog.webp', x: 3910, y: 320, width: 220, height: 240, detail: 1}
]});

addLayers('starwatch-hill/smore-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'smore-chipmunk', file: 'scenes/starwatch-hill/art/smore-chipmunk/smore-chipmunk.webp', x: 4285, y: 420, width: 190, height: 220, detail: 1}
]});

addLayers('starwatch-hill/chestnut-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'chestnut-squirrel', file: 'scenes/starwatch-hill/art/chestnut-squirrel/chestnut-squirrel.webp', x: 3165, y: 860, width: 230, height: 260, detail: 1}
]});

addLayers('starwatch-hill/soup-mouse', {width: 4608, height: 3072, layers: [
  {id: 'soup-mouse', file: 'scenes/starwatch-hill/art/soup-mouse/soup-mouse.webp', x: 3595, y: 850, width: 170, height: 190, detail: 1}
]});

addLayers('starwatch-hill/wood-woodchuck', {width: 4608, height: 3072, layers: [
  {id: 'wood-woodchuck', file: 'scenes/starwatch-hill/art/wood-woodchuck/wood-woodchuck.webp', x: 3935, y: 800, width: 250, height: 280, detail: 1}
]});

addLayers('starwatch-hill/harmonica-weasel', {width: 4608, height: 3072, layers: [
  {id: 'harmonica-weasel', file: 'scenes/starwatch-hill/art/harmonica-weasel/harmonica-weasel.webp', x: 4315, y: 850, width: 210, height: 270, detail: 1}
]});

addLayers('starwatch-hill/roast-bat', {width: 4608, height: 3072, layers: [
  {id: 'roast-bat', file: 'scenes/starwatch-hill/art/roast-bat/roast-bat.webp', x: 3775, y: 30, width: 170, height: 190, detail: 1}
]});

addLayers('starwatch-hill/canary-host', {width: 4608, height: 3072, layers: [
  {id: 'canary-host', file: 'scenes/starwatch-hill/art/canary-host/canary-host.webp', x: 3155, y: 1690, width: 170, height: 190, detail: 1}
]});

addLayers('starwatch-hill/globe-goldfinch', {width: 4608, height: 3072, layers: [
  {id: 'globe-goldfinch', file: 'scenes/starwatch-hill/art/globe-goldfinch/globe-goldfinch.webp', x: 3540, y: 1640, width: 160, height: 180, detail: 1}
]});

addLayers('starwatch-hill/pinwheel-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'pinwheel-bluebird', file: 'scenes/starwatch-hill/art/pinwheel-bluebird/pinwheel-bluebird.webp', x: 3925, y: 1630, width: 190, height: 210, detail: 1}
]});

addLayers('starwatch-hill/viewfinder-robin', {width: 4608, height: 3072, layers: [
  {id: 'viewfinder-robin', file: 'scenes/starwatch-hill/art/viewfinder-robin/viewfinder-robin.webp', x: 4295, y: 1690, width: 210, height: 230, detail: 1}
]});

addLayers('starwatch-hill/tripod-thrush', {width: 4608, height: 3072, layers: [
  {id: 'tripod-thrush', file: 'scenes/starwatch-hill/art/tripod-thrush/tripod-thrush.webp', x: 3185, y: 2300, width: 190, height: 220, detail: 1}
]});

addLayers('starwatch-hill/glow-worm-frog', {width: 4608, height: 3072, layers: [
  {id: 'glow-worm-frog', file: 'scenes/starwatch-hill/art/glow-worm-frog/glow-worm-frog.webp', x: 3555, y: 2390, width: 210, height: 170, detail: 1}
]});

addLayers('starwatch-hill/harness-moth', {width: 4608, height: 3072, layers: [
  {id: 'harness-moth', file: 'scenes/starwatch-hill/art/harness-moth/harness-moth.webp', x: 3965, y: 2300, width: 190, height: 180, detail: 1}
]});

addLayers('starwatch-hill/guide-chickadee', {width: 4608, height: 3072, layers: [
  {id: 'guide-chickadee', file: 'scenes/starwatch-hill/art/guide-chickadee/guide-chickadee.webp', x: 4315, y: 2370, width: 170, height: 190, detail: 1}
]});

addLayers('starwatch-hill/goggles-caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'goggles-caterpillar', file: 'scenes/starwatch-hill/art/goggles-caterpillar/goggles-caterpillar.webp', x: 3745, y: 2830, width: 190, height: 130, detail: 1}
]});

addLayers('starwatch-hill/finds', {width: 4608, height: 3072, layers: [
  {id: 'brass-astrolabe', file: 'scenes/starwatch-hill/art/finds/brass-astrolabe.webp', x: 966, y: 426, width: 108, height: 108, detail: 1},
  {id: 'star-scroll', file: 'scenes/starwatch-hill/art/finds/star-scroll.webp', x: 422, y: 1022, width: 116, height: 116, detail: 1},
  {id: 'moonstone-bear', file: 'scenes/starwatch-hill/art/finds/moonstone-bear.webp', x: 810, y: 1310, width: 100, height: 100, detail: 1},
  {id: 'crystal-prism', file: 'scenes/starwatch-hill/art/finds/crystal-prism.webp', x: 628, y: 1828, width: 104, height: 104, detail: 1},
  {id: 'star-beanie', file: 'scenes/starwatch-hill/art/finds/star-beanie.webp', x: 1070, y: 1990, width: 100, height: 100, detail: 1},
  {id: 'constellation-pin', file: 'scenes/starwatch-hill/art/finds/constellation-pin.webp', x: 314, y: 2474, width: 92, height: 92, detail: 1},
  {id: 'starry-musicbox', file: 'scenes/starwatch-hill/art/finds/starry-musicbox.webp', x: 2028, y: 1188, width: 104, height: 104, detail: 1},
  {id: 'telescope-clamp', file: 'scenes/starwatch-hill/art/finds/telescope-clamp.webp', x: 2472, y: 1312, width: 96, height: 96, detail: 1},
  {id: 'comet-pendant', file: 'scenes/starwatch-hill/art/finds/comet-pendant.webp', x: 2132, y: 2632, width: 96, height: 96, detail: 1},
  {id: 'toasting-fork', file: 'scenes/starwatch-hill/art/finds/toasting-fork.webp', x: 3424, y: 664, width: 112, height: 112, detail: 1},
  {id: 'cider-mug', file: 'scenes/starwatch-hill/art/finds/cider-mug.webp', x: 4168, y: 628, width: 104, height: 104, detail: 1},
  {id: 'wooden-harmonica', file: 'scenes/starwatch-hill/art/finds/wooden-harmonica.webp', x: 3510, y: 1230, width: 100, height: 100, detail: 1},
  {id: 'star-catcher', file: 'scenes/starwatch-hill/art/finds/star-catcher.webp', x: 3382, y: 1622, width: 116, height: 116, detail: 1},
  {id: 'star-globe', file: 'scenes/starwatch-hill/art/finds/star-globe.webp', x: 4168, y: 1668, width: 104, height: 104, detail: 1},
  {id: 'comet-ribbon', file: 'scenes/starwatch-hill/art/finds/comet-ribbon.webp', x: 3826, y: 2226, width: 108, height: 108, detail: 1}
]});

addLayers('starwatch-hill/small', {width: 144, height: 144, layers: [
  {id: 'brass-astrolabe', file: 'scenes/starwatch-hill/art/small/brass-astrolabe.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-scroll', file: 'scenes/starwatch-hill/art/small/star-scroll.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'moonstone-bear', file: 'scenes/starwatch-hill/art/small/moonstone-bear.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'crystal-prism', file: 'scenes/starwatch-hill/art/small/crystal-prism.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-beanie', file: 'scenes/starwatch-hill/art/small/star-beanie.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'constellation-pin', file: 'scenes/starwatch-hill/art/small/constellation-pin.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'starry-musicbox', file: 'scenes/starwatch-hill/art/small/starry-musicbox.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'telescope-clamp', file: 'scenes/starwatch-hill/art/small/telescope-clamp.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'comet-pendant', file: 'scenes/starwatch-hill/art/small/comet-pendant.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'toasting-fork', file: 'scenes/starwatch-hill/art/small/toasting-fork.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cider-mug', file: 'scenes/starwatch-hill/art/small/cider-mug.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-harmonica', file: 'scenes/starwatch-hill/art/small/wooden-harmonica.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-catcher', file: 'scenes/starwatch-hill/art/small/star-catcher.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-globe', file: 'scenes/starwatch-hill/art/small/star-globe.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'comet-ribbon', file: 'scenes/starwatch-hill/art/small/comet-ribbon.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-pendant', file: 'scenes/starwatch-hill/art/small/star-pendant.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-lantern', file: 'scenes/starwatch-hill/art/small/star-lantern.webp', x: 0, y: 0, width: 56, height: 96, detail: 1},
  {id: 'stardust-mote', file: 'scenes/starwatch-hill/art/small/stardust-mote.webp', x: 0, y: 0, width: 72, height: 72, detail: 1}
]});
