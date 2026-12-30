// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 8 can be built and tested first.

addLayers('pumpkin-hollow/floor', {width: 4608, height: 3072, layers: [
  {id: 'hollow', file: 'scenes/pumpkin-hollow/art/floor/hollow.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('pumpkin-hollow/big-pumpkin', {width: 4608, height: 3072, layers: [
  {id: 'pumpkin-body', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-body.webp', x: 2020, y: 2260, width: 520, height: 420, detail: 1},
  {id: 'pumpkin-lid-closed', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-lid-closed.webp', x: 2050, y: 2260, width: 460, height: 220, detail: 1},
  {id: 'pumpkin-lid-open', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-lid-open.webp', x: 2050, y: 2060, width: 460, height: 240, detail: 1, visible: false},
  {id: 'mice-sleepy', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-sleepy.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-sleepy-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-sleepy-bibs.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-kettle', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-kettle.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'kettle-steam', file: 'scenes/pumpkin-hollow/art/big-pumpkin/kettle-steam.webp', x: 2260, y: 2100, width: 160, height: 160, detail: 1, visible: false},
  {id: 'mice-kettle-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-kettle-bibs.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-megaphone', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-megaphone.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-megaphone-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-megaphone-bibs.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-juggle', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-juggle.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'flying-seeds', file: 'scenes/pumpkin-hollow/art/big-pumpkin/flying-seeds.webp', x: 2180, y: 2060, width: 200, height: 160, detail: 1, visible: false},
  {id: 'mice-juggle-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-juggle-bibs.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-banner', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-banner.webp', x: 2070, y: 2180, width: 420, height: 240, detail: 1, visible: false},
  {id: 'mice-banner-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-banner-bibs.webp', x: 2070, y: 2180, width: 420, height: 240, detail: 1, visible: false},
  {id: 'mice-nightcaps', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-nightcaps.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-nightcaps-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-nightcaps-bibs.webp', x: 2100, y: 2180, width: 360, height: 240, detail: 1, visible: false}
]});

addLayers('pumpkin-hollow/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/pumpkin-hollow/art/pip/pip-suitcase.webp', x: 1700, y: 2520, width: 180, height: 140, detail: 1},
  {id: 'pip', file: 'scenes/pumpkin-hollow/art/pip/pip.webp', x: 1730, y: 2210, width: 300, height: 450, detail: 1},
  {id: 'pip-bake', file: 'scenes/pumpkin-hollow/art/pip/pip-bake.webp', x: 1730, y: 2210, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-bell', file: 'scenes/pumpkin-hollow/art/pip/prop-bell.webp', x: 1950, y: 2430, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-spoon', file: 'scenes/pumpkin-hollow/art/pip/prop-spoon.webp', x: 1950, y: 2430, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('pumpkin-hollow/picnic', {width: 4608, height: 3072, layers: [
  {id: 'picnic-blanket', file: 'scenes/pumpkin-hollow/art/picnic/picnic-blanket.webp', x: 1940, y: 2560, width: 360, height: 200, detail: 1, visible: false},
  {id: 'picnic-feast', file: 'scenes/pumpkin-hollow/art/picnic/picnic-feast.webp', x: 1980, y: 2580, width: 320, height: 180, detail: 1, visible: false},
  {id: 'mice-picnic', file: 'scenes/pumpkin-hollow/art/picnic/mice-picnic.webp', x: 2020, y: 2540, width: 280, height: 200, detail: 1, visible: false}
]});

addLayers('pumpkin-hollow/egg', {width: 4608, height: 3072, layers: [
  {id: 'egg-stem-cap', file: 'scenes/pumpkin-hollow/art/egg/egg-stem-cap.webp', x: 682, y: 2176, width: 156, height: 184, detail: 1},
  {id: 'egg-peek', file: 'scenes/pumpkin-hollow/art/egg/egg-peek.webp', x: 682, y: 2176, width: 156, height: 184, detail: 1, visible: false},
  {id: 'egg-seven', file: 'scenes/pumpkin-hollow/art/egg/egg-seven.webp', x: 682, y: 2176, width: 156, height: 184, detail: 1, visible: false}
]});

addLayers('pumpkin-hollow/wheelbarrow-mole', {width: 4608, height: 3072, layers: [
  {id: 'wheelbarrow-mole', file: 'scenes/pumpkin-hollow/art/wheelbarrow-mole/wheelbarrow-mole.webp', x: 365, y: 2470, width: 310, height: 290, detail: 1}
]});

addLayers('pumpkin-hollow/scarf-crow', {width: 4608, height: 3072, layers: [
  {id: 'scarf-crow', file: 'scenes/pumpkin-hollow/art/scarf-crow/scarf-crow.webp', x: 920, y: 1890, width: 240, height: 270, detail: 1}
]});

addLayers('pumpkin-hollow/field-mouse', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse', file: 'scenes/pumpkin-hollow/art/field-mouse/field-mouse.webp', x: 215, y: 2100, width: 170, height: 180, detail: 1}
]});

addLayers('pumpkin-hollow/measuring-woodchuck', {width: 4608, height: 3072, layers: [
  {id: 'measuring-woodchuck', file: 'scenes/pumpkin-hollow/art/measuring-woodchuck/measuring-woodchuck.webp', x: 1280, y: 2330, width: 280, height: 310, detail: 1}
]});

addLayers('pumpkin-hollow/cream-bunny', {width: 4608, height: 3072, layers: [
  {id: 'cream-bunny', file: 'scenes/pumpkin-hollow/art/cream-bunny/cream-bunny.webp', x: 650, y: 2560, width: 220, height: 280, detail: 1}
]});

addLayers('pumpkin-hollow/blue-jay', {width: 4608, height: 3072, layers: [
  {id: 'blue-jay', file: 'scenes/pumpkin-hollow/art/blue-jay/blue-jay.webp', x: 1155, y: 1620, width: 210, height: 220, detail: 1}
]});

addLayers('pumpkin-hollow/striped-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'striped-chipmunk', file: 'scenes/pumpkin-hollow/art/striped-chipmunk/striped-chipmunk.webp', x: 765, y: 1750, width: 190, height: 210, detail: 1}
]});

addLayers('pumpkin-hollow/grey-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel', file: 'scenes/pumpkin-hollow/art/grey-squirrel/grey-squirrel.webp', x: 255, y: 1520, width: 250, height: 260, detail: 1}
]});

addLayers('pumpkin-hollow/mud-toad', {width: 4608, height: 3072, layers: [
  {id: 'mud-toad', file: 'scenes/pumpkin-hollow/art/mud-toad/mud-toad.webp', x: 1425, y: 2130, width: 190, height: 170, detail: 1}
]});

addLayers('pumpkin-hollow/umbrella-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'umbrella-squirrel', file: 'scenes/pumpkin-hollow/art/umbrella-squirrel/umbrella-squirrel.webp', x: 285, y: 990, width: 270, height: 290, detail: 1}
]});

addLayers('pumpkin-hollow/pinecone-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'pinecone-rabbit', file: 'scenes/pumpkin-hollow/art/pinecone-rabbit/pinecone-rabbit.webp', x: 840, y: 730, width: 240, height: 310, detail: 1}
]});

addLayers('pumpkin-hollow/straw-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'straw-dormouse', file: 'scenes/pumpkin-hollow/art/straw-dormouse/straw-dormouse.webp', x: 180, y: 760, width: 160, height: 160, detail: 1}
]});

addLayers('pumpkin-hollow/barn-owl', {width: 4608, height: 3072, layers: [
  {id: 'barn-owl', file: 'scenes/pumpkin-hollow/art/barn-owl/barn-owl.webp', x: 1340, y: 180, width: 240, height: 300, detail: 1}
]});

addLayers('pumpkin-hollow/broom-badger', {width: 4608, height: 3072, layers: [
  {id: 'broom-badger', file: 'scenes/pumpkin-hollow/art/broom-badger/broom-badger.webp', x: 585, y: 400, width: 270, height: 320, detail: 1}
]});

addLayers('pumpkin-hollow/sock-duckling', {width: 4608, height: 3072, layers: [
  {id: 'sock-duckling', file: 'scenes/pumpkin-hollow/art/sock-duckling/sock-duckling.webp', x: 1150, y: 1170, width: 180, height: 190, detail: 1}
]});

addLayers('pumpkin-hollow/leafy-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'leafy-hedgehog', file: 'scenes/pumpkin-hollow/art/leafy-hedgehog/leafy-hedgehog.webp', x: 215, y: 240, width: 210, height: 200, detail: 1}
]});

addLayers('pumpkin-hollow/grass-treefrog', {width: 4608, height: 3072, layers: [
  {id: 'grass-treefrog', file: 'scenes/pumpkin-hollow/art/grass-treefrog/grass-treefrog.webp', x: 1025, y: 150, width: 150, height: 170, detail: 1}
]});

addLayers('pumpkin-hollow/hay-ferret', {width: 4608, height: 3072, layers: [
  {id: 'hay-ferret', file: 'scenes/pumpkin-hollow/art/hay-ferret/hay-ferret.webp', x: 650, y: 1140, width: 260, height: 240, detail: 1}
]});

addLayers('pumpkin-hollow/acorn-cup-mouse', {width: 4608, height: 3072, layers: [
  {id: 'acorn-cup-mouse', file: 'scenes/pumpkin-hollow/art/acorn-cup-mouse/acorn-cup-mouse.webp', x: 1855, y: 2160, width: 170, height: 200, detail: 1}
]});

addLayers('pumpkin-hollow/honeypot-fox', {width: 4608, height: 3072, layers: [
  {id: 'honeypot-fox', file: 'scenes/pumpkin-hollow/art/honeypot-fox/honeypot-fox.webp', x: 2595, y: 2160, width: 250, height: 280, detail: 1}
]});

addLayers('pumpkin-hollow/crank-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'crank-raccoon', file: 'scenes/pumpkin-hollow/art/crank-raccoon/crank-raccoon.webp', x: 1900, y: 1260, width: 280, height: 300, detail: 1}
]});

addLayers('pumpkin-hollow/basket-beaver', {width: 4608, height: 3072, layers: [
  {id: 'basket-beaver', file: 'scenes/pumpkin-hollow/art/basket-beaver/basket-beaver.webp', x: 2385, y: 1480, width: 270, height: 300, detail: 1}
]});

addLayers('pumpkin-hollow/hanging-possum', {width: 4608, height: 3072, layers: [
  {id: 'hanging-possum', file: 'scenes/pumpkin-hollow/art/hanging-possum/hanging-possum.webp', x: 2190, y: 700, width: 220, height: 260, detail: 1}
]});

addLayers('pumpkin-hollow/straw-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'straw-chipmunk', file: 'scenes/pumpkin-hollow/art/straw-chipmunk/straw-chipmunk.webp', x: 1685, y: 1710, width: 190, height: 210, detail: 1}
]});

addLayers('pumpkin-hollow/slide-otter', {width: 4608, height: 3072, layers: [
  {id: 'slide-otter', file: 'scenes/pumpkin-hollow/art/slide-otter/slide-otter.webp', x: 2280, y: 2620, width: 320, height: 220, detail: 1}
]});

addLayers('pumpkin-hollow/cinnamon-cardinal', {width: 4608, height: 3072, layers: [
  {id: 'cinnamon-cardinal', file: 'scenes/pumpkin-hollow/art/cinnamon-cardinal/cinnamon-cardinal.webp', x: 2685, y: 920, width: 190, height: 200, detail: 1}
]});

addLayers('pumpkin-hollow/cup-marten', {width: 4608, height: 3072, layers: [
  {id: 'cup-marten', file: 'scenes/pumpkin-hollow/art/cup-marten/cup-marten.webp', x: 1720, y: 890, width: 240, height: 290, detail: 1}
]});

addLayers('pumpkin-hollow/lantern-owl', {width: 4608, height: 3072, layers: [
  {id: 'lantern-owl', file: 'scenes/pumpkin-hollow/art/lantern-owl/lantern-owl.webp', x: 3230, y: 250, width: 260, height: 310, detail: 1}
]});

addLayers('pumpkin-hollow/patched-scarecrow', {width: 4608, height: 3072, layers: [
  {id: 'patched-scarecrow', file: 'scenes/pumpkin-hollow/art/patched-scarecrow/patched-scarecrow.webp', x: 3570, y: 610, width: 300, height: 370, detail: 1}
]});

addLayers('pumpkin-hollow/wig-harvestmouse', {width: 4608, height: 3072, layers: [
  {id: 'wig-harvestmouse', file: 'scenes/pumpkin-hollow/art/wig-harvestmouse/wig-harvestmouse.webp', x: 3000, y: 1140, width: 160, height: 180, detail: 1}
]});

addLayers('pumpkin-hollow/button-blackbird', {width: 4608, height: 3072, layers: [
  {id: 'button-blackbird', file: 'scenes/pumpkin-hollow/art/button-blackbird/button-blackbird.webp', x: 4175, y: 210, width: 210, height: 230, detail: 1}
]});

addLayers('pumpkin-hollow/corn-groundhog', {width: 4608, height: 3072, layers: [
  {id: 'corn-groundhog', file: 'scenes/pumpkin-hollow/art/corn-groundhog/corn-groundhog.webp', x: 3350, y: 1080, width: 260, height: 280, detail: 1}
]});

addLayers('pumpkin-hollow/scarf-robin', {width: 4608, height: 3072, layers: [
  {id: 'scarf-robin', file: 'scenes/pumpkin-hollow/art/scarf-robin/scarf-robin.webp', x: 3870, y: 590, width: 180, height: 190, detail: 1}
]});

addLayers('pumpkin-hollow/lasso-weasel', {width: 4608, height: 3072, layers: [
  {id: 'lasso-weasel', file: 'scenes/pumpkin-hollow/art/lasso-weasel/lasso-weasel.webp', x: 4295, y: 810, width: 250, height: 270, detail: 1}
]});

addLayers('pumpkin-hollow/fiddle-grasshopper', {width: 4608, height: 3072, layers: [
  {id: 'fiddle-grasshopper', file: 'scenes/pumpkin-hollow/art/fiddle-grasshopper/fiddle-grasshopper.webp', x: 2945, y: 620, width: 150, height: 160, detail: 1}
]});

addLayers('pumpkin-hollow/petal-ladybug', {width: 4608, height: 3072, layers: [
  {id: 'petal-ladybug', file: 'scenes/pumpkin-hollow/art/petal-ladybug/petal-ladybug.webp', x: 4030, y: 190, width: 140, height: 130, detail: 1}
]});

addLayers('pumpkin-hollow/baker-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'baker-hedgehog', file: 'scenes/pumpkin-hollow/art/baker-hedgehog/baker-hedgehog.webp', x: 3105, y: 1950, width: 270, height: 290, detail: 1}
]});

addLayers('pumpkin-hollow/pie-bearcub', {width: 4608, height: 3072, layers: [
  {id: 'pie-bearcub', file: 'scenes/pumpkin-hollow/art/pie-bearcub/pie-bearcub.webp', x: 3895, y: 2190, width: 290, height: 330, detail: 1}
]});

addLayers('pumpkin-hollow/cream-kitten', {width: 4608, height: 3072, layers: [
  {id: 'cream-kitten', file: 'scenes/pumpkin-hollow/art/cream-kitten/cream-kitten.webp', x: 3440, y: 1660, width: 200, height: 220, detail: 1}
]});

addLayers('pumpkin-hollow/cookie-redsquirrel', {width: 4608, height: 3072, layers: [
  {id: 'cookie-redsquirrel', file: 'scenes/pumpkin-hollow/art/cookie-redsquirrel/cookie-redsquirrel.webp', x: 2960, y: 2500, width: 240, height: 260, detail: 1}
]});

addLayers('pumpkin-hollow/napkin-skunk', {width: 4608, height: 3072, layers: [
  {id: 'napkin-skunk', file: 'scenes/pumpkin-hollow/art/napkin-skunk/napkin-skunk.webp', x: 4245, y: 1800, width: 270, height: 280, detail: 1}
]});

addLayers('pumpkin-hollow/server-badgercub', {width: 4608, height: 3072, layers: [
  {id: 'server-badgercub', file: 'scenes/pumpkin-hollow/art/server-badgercub/server-badgercub.webp', x: 3645, y: 2530, width: 230, height: 250, detail: 1}
]});

addLayers('pumpkin-hollow/teapot-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'teapot-rabbit', file: 'scenes/pumpkin-hollow/art/teapot-rabbit/teapot-rabbit.webp', x: 3260, y: 2620, width: 240, height: 300, detail: 1}
]});

addLayers('pumpkin-hollow/fork-woodmouse', {width: 4608, height: 3072, layers: [
  {id: 'fork-woodmouse', file: 'scenes/pumpkin-hollow/art/fork-woodmouse/fork-woodmouse.webp', x: 3780, y: 1600, width: 160, height: 180, detail: 1}
]});

addLayers('pumpkin-hollow/berry-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'berry-bluebird', file: 'scenes/pumpkin-hollow/art/berry-bluebird/berry-bluebird.webp', x: 4150, y: 1490, width: 180, height: 190, detail: 1}
]});

addLayers('pumpkin-hollow/finds', {width: 4608, height: 3072, layers: [
  {id: 'orange-watering-can', file: 'scenes/pumpkin-hollow/art/finds/orange-watering-can.webp', x: 386, y: 2466, width: 108, height: 108, detail: 1},
  {id: 'carved-gourd-rattle', file: 'scenes/pumpkin-hollow/art/finds/carved-gourd-rattle.webp', x: 1170, y: 2730, width: 100, height: 100, detail: 1},
  {id: 'seed-packet-envelope', file: 'scenes/pumpkin-hollow/art/finds/seed-packet-envelope.webp', x: 930, y: 1850, width: 100, height: 100, detail: 1},
  {id: 'cinnamon-bundle', file: 'scenes/pumpkin-hollow/art/finds/cinnamon-bundle.webp', x: 508, y: 1108, width: 104, height: 104, detail: 1},
  {id: 'golden-wheat-sheaf', file: 'scenes/pumpkin-hollow/art/finds/golden-wheat-sheaf.webp', x: 1284, y: 784, width: 112, height: 112, detail: 1},
  {id: 'burlap-patch-badge', file: 'scenes/pumpkin-hollow/art/finds/burlap-patch-badge.webp', x: 830, y: 470, width: 100, height: 100, detail: 1},
  {id: 'brass-bell', file: 'scenes/pumpkin-hollow/art/finds/brass-bell.webp', x: 2028, y: 1728, width: 104, height: 104, detail: 1},
  {id: 'glass-apple-bottle', file: 'scenes/pumpkin-hollow/art/finds/glass-apple-bottle.webp', x: 2630, y: 2190, width: 100, height: 100, detail: 1},
  {id: 'wooden-barrel-tap', file: 'scenes/pumpkin-hollow/art/finds/wooden-barrel-tap.webp', x: 1770, y: 2230, width: 100, height: 100, detail: 1},
  {id: 'leaf-spoon', file: 'scenes/pumpkin-hollow/art/finds/leaf-spoon.webp', x: 3506, y: 666, width: 108, height: 108, detail: 1},
  {id: 'cornhusk-dragonfly', file: 'scenes/pumpkin-hollow/art/finds/cornhusk-dragonfly.webp', x: 3128, y: 1108, width: 104, height: 104, detail: 1},
  {id: 'felt-patch-pumpkin', file: 'scenes/pumpkin-hollow/art/finds/felt-patch-pumpkin.webp', x: 4070, y: 530, width: 100, height: 100, detail: 1},
  {id: 'picnic-basket', file: 'scenes/pumpkin-hollow/art/finds/picnic-basket.webp', x: 3302, y: 2502, width: 116, height: 116, detail: 1},
  {id: 'leaf-plate', file: 'scenes/pumpkin-hollow/art/finds/leaf-plate.webp', x: 3826, y: 2246, width: 108, height: 108, detail: 1},
  {id: 'berry-jam-jar', file: 'scenes/pumpkin-hollow/art/finds/berry-jam-jar.webp', x: 4270, y: 2630, width: 100, height: 100, detail: 1}
]});

addLayers('pumpkin-hollow/small', {width: 144, height: 144, layers: [
  {id: 'orange-watering-can', file: 'scenes/pumpkin-hollow/art/small/orange-watering-can.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'carved-gourd-rattle', file: 'scenes/pumpkin-hollow/art/small/carved-gourd-rattle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'seed-packet-envelope', file: 'scenes/pumpkin-hollow/art/small/seed-packet-envelope.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cinnamon-bundle', file: 'scenes/pumpkin-hollow/art/small/cinnamon-bundle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'golden-wheat-sheaf', file: 'scenes/pumpkin-hollow/art/small/golden-wheat-sheaf.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'burlap-patch-badge', file: 'scenes/pumpkin-hollow/art/small/burlap-patch-badge.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'brass-bell', file: 'scenes/pumpkin-hollow/art/small/brass-bell.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'glass-apple-bottle', file: 'scenes/pumpkin-hollow/art/small/glass-apple-bottle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-barrel-tap', file: 'scenes/pumpkin-hollow/art/small/wooden-barrel-tap.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'leaf-spoon', file: 'scenes/pumpkin-hollow/art/small/leaf-spoon.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cornhusk-dragonfly', file: 'scenes/pumpkin-hollow/art/small/cornhusk-dragonfly.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'felt-patch-pumpkin', file: 'scenes/pumpkin-hollow/art/small/felt-patch-pumpkin.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'picnic-basket', file: 'scenes/pumpkin-hollow/art/small/picnic-basket.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'leaf-plate', file: 'scenes/pumpkin-hollow/art/small/leaf-plate.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'berry-jam-jar', file: 'scenes/pumpkin-hollow/art/small/berry-jam-jar.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'dragon-egg-7', file: 'scenes/pumpkin-hollow/art/small/dragon-egg-7.webp', x: 0, y: 0, width: 120, height: 144, detail: 1},
  {id: 'pumpkin-lantern', file: 'scenes/pumpkin-hollow/art/small/pumpkin-lantern.webp', x: 0, y: 0, width: 56, height: 96, detail: 1},
  {id: 'pie-slice', file: 'scenes/pumpkin-hollow/art/small/pie-slice.webp', x: 0, y: 0, width: 88, height: 88, detail: 1}
]});

