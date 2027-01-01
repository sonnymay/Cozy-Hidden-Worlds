// Real painted art swapped into Pumpkin Hollow: background, postcard, Pip, pie mice,
// pumpkin pie feast, giant Pop the Lid pumpkin + 12 mice (Task 118), Dragon Egg 7 +
// Pip props + picnic cloth/basket/jam jar (Task 119), all 45 guests, 15 finds, 5 lookalikes.

addLayers('pumpkin-hollow/floor', {width: 4608, height: 3072, layers: [
  {id: 'hollow', file: 'scenes/pumpkin-hollow/art/floor/hollow.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('pumpkin-hollow/big-pumpkin', {width: 4608, height: 3072, layers: [
  {id: 'pumpkin-body', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-body.webp', x: 2000, y: 2260, width: 560, height: 440, detail: 1},
  {id: 'pumpkin-lid-closed', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-lid-closed.webp', x: 2020, y: 2188, width: 520, height: 230, detail: 1},
  {id: 'pumpkin-lid-open', file: 'scenes/pumpkin-hollow/art/big-pumpkin/pumpkin-lid-open.webp', x: 2050, y: 2020, width: 460, height: 260, detail: 1, visible: false},
  {id: 'mice-sleepy', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-sleepy.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-sleepy-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-sleepy-bibs.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-kettle', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-kettle.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'kettle-steam', file: 'scenes/pumpkin-hollow/art/big-pumpkin/kettle-steam.webp', x: 2260, y: 2085, width: 160, height: 160, detail: 1, visible: false},
  {id: 'mice-kettle-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-kettle-bibs.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-megaphone', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-megaphone.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-megaphone-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-megaphone-bibs.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-juggle', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-juggle.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'flying-seeds', file: 'scenes/pumpkin-hollow/art/big-pumpkin/flying-seeds.webp', x: 2180, y: 2045, width: 200, height: 160, detail: 1, visible: false},
  {id: 'mice-juggle-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-juggle-bibs.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-banner', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-banner.webp', x: 2070, y: 2165, width: 420, height: 240, detail: 1, visible: false},
  {id: 'mice-banner-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-banner-bibs.webp', x: 2070, y: 2165, width: 420, height: 240, detail: 1, visible: false},
  {id: 'mice-nightcaps', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-nightcaps.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false},
  {id: 'mice-nightcaps-bibs', file: 'scenes/pumpkin-hollow/art/big-pumpkin/mice-nightcaps-bibs.webp', x: 2100, y: 2165, width: 360, height: 240, detail: 1, visible: false}
]});

addLayers('pumpkin-hollow/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/pumpkin-hollow/art/pip/pip-suitcase.webp', x: 1700, y: 2520, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/pumpkin-hollow/art/pip/shadow.webp', x: 1780, y: 2630, width: 260, height: 60, detail: 1},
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
  {id: 'wheelbarrow-mole-shadow', file: 'scenes/pumpkin-hollow/art/wheelbarrow-mole/shadow.webp', x: 354, y: 2728, width: 397, height: 64, detail: 1},
  {id: 'wheelbarrow-mole', file: 'scenes/pumpkin-hollow/art/wheelbarrow-mole/wheelbarrow-mole.webp', x: 311, y: 2468, width: 418, height: 292, detail: 1}
]});

addLayers('pumpkin-hollow/scarf-crow', {width: 4608, height: 3072, layers: [
  {id: 'scarf-crow-shadow', file: 'scenes/pumpkin-hollow/art/scarf-crow/shadow.webp', x: 919, y: 2120, width: 292, height: 80, detail: 1},
  {id: 'scarf-crow', file: 'scenes/pumpkin-hollow/art/scarf-crow/scarf-crow.webp', x: 886, y: 1796, width: 307, height: 364, detail: 1}
]});

addLayers('pumpkin-hollow/field-mouse', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-shadow', file: 'scenes/pumpkin-hollow/art/field-mouse/shadow.webp', x: 209, y: 2254, width: 218, height: 51, detail: 1},
  {id: 'field-mouse', file: 'scenes/pumpkin-hollow/art/field-mouse/field-mouse.webp', x: 185, y: 2047, width: 230, height: 233, detail: 1}
]});

addLayers('pumpkin-hollow/measuring-woodchuck', {width: 4608, height: 3072, layers: [
  {id: 'measuring-woodchuck-shadow', file: 'scenes/pumpkin-hollow/art/measuring-woodchuck/shadow.webp', x: 1270, y: 2604, width: 359, height: 71, detail: 1},
  {id: 'measuring-woodchuck', file: 'scenes/pumpkin-hollow/art/measuring-woodchuck/measuring-woodchuck.webp', x: 1231, y: 2316, width: 378, height: 324, detail: 1}
]});

addLayers('pumpkin-hollow/cream-bunny', {width: 4608, height: 3072, layers: [
  {id: 'cream-bunny-shadow', file: 'scenes/pumpkin-hollow/art/cream-bunny/shadow.webp', x: 643, y: 2811, width: 282, height: 58, detail: 1},
  {id: 'cream-bunny', file: 'scenes/pumpkin-hollow/art/cream-bunny/cream-bunny.webp', x: 612, y: 2578, width: 297, height: 262, detail: 1}
]});

addLayers('pumpkin-hollow/blue-jay', {width: 4608, height: 3072, layers: [
  {id: 'blue-jay-shadow', file: 'scenes/pumpkin-hollow/art/blue-jay/shadow.webp', x: 1148, y: 1820, width: 270, height: 40, detail: 1},
  {id: 'blue-jay', file: 'scenes/pumpkin-hollow/art/blue-jay/blue-jay.webp', x: 1118, y: 1656, width: 284, height: 184, detail: 1}
]});

addLayers('pumpkin-hollow/striped-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'striped-chipmunk-shadow', file: 'scenes/pumpkin-hollow/art/striped-chipmunk/shadow.webp', x: 758, y: 1934, width: 243, height: 51, detail: 1},
  {id: 'striped-chipmunk', file: 'scenes/pumpkin-hollow/art/striped-chipmunk/striped-chipmunk.webp', x: 732, y: 1728, width: 256, height: 232, detail: 1}
]});

addLayers('pumpkin-hollow/grey-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-shadow', file: 'scenes/pumpkin-hollow/art/grey-squirrel/shadow.webp', x: 246, y: 1748, width: 321, height: 63, detail: 1},
  {id: 'grey-squirrel', file: 'scenes/pumpkin-hollow/art/grey-squirrel/grey-squirrel.webp', x: 211, y: 1492, width: 338, height: 288, detail: 1}
]});

addLayers('pumpkin-hollow/mud-toad', {width: 4608, height: 3072, layers: [
  {id: 'mud-toad-shadow', file: 'scenes/pumpkin-hollow/art/mud-toad/shadow.webp', x: 1418, y: 2280, width: 243, height: 40, detail: 1},
  {id: 'mud-toad', file: 'scenes/pumpkin-hollow/art/mud-toad/mud-toad.webp', x: 1392, y: 2118, width: 256, height: 182, detail: 1}
]});

addLayers('pumpkin-hollow/umbrella-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'umbrella-squirrel-shadow', file: 'scenes/pumpkin-hollow/art/umbrella-squirrel/shadow.webp', x: 276, y: 1250, width: 346, height: 59, detail: 1},
  {id: 'umbrella-squirrel', file: 'scenes/pumpkin-hollow/art/umbrella-squirrel/umbrella-squirrel.webp', x: 238, y: 1011, width: 364, height: 269, detail: 1}
]});

addLayers('pumpkin-hollow/pinecone-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'pinecone-rabbit-shadow', file: 'scenes/pumpkin-hollow/art/pinecone-rabbit/shadow.webp', x: 832, y: 1011, width: 308, height: 58, detail: 1},
  {id: 'pinecone-rabbit', file: 'scenes/pumpkin-hollow/art/pinecone-rabbit/pinecone-rabbit.webp', x: 798, y: 775, width: 324, height: 265, detail: 1}
]});

addLayers('pumpkin-hollow/straw-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'straw-dormouse-shadow', file: 'scenes/pumpkin-hollow/art/straw-dormouse/shadow.webp', x: 174, y: 902, width: 205, height: 35, detail: 1},
  {id: 'straw-dormouse', file: 'scenes/pumpkin-hollow/art/straw-dormouse/straw-dormouse.webp', x: 152, y: 762, width: 216, height: 158, detail: 1}
]});

addLayers('pumpkin-hollow/barn-owl', {width: 4608, height: 3072, layers: [
  {id: 'barn-owl-shadow', file: 'scenes/pumpkin-hollow/art/barn-owl/shadow.webp', x: 1332, y: 459, width: 308, height: 42, detail: 1},
  {id: 'barn-owl', file: 'scenes/pumpkin-hollow/art/barn-owl/barn-owl.webp', x: 1298, y: 287, width: 324, height: 193, detail: 1}
]});

addLayers('pumpkin-hollow/broom-badger', {width: 4608, height: 3072, layers: [
  {id: 'broom-badger-shadow', file: 'scenes/pumpkin-hollow/art/broom-badger/shadow.webp', x: 576, y: 686, width: 346, height: 67, detail: 1},
  {id: 'broom-badger', file: 'scenes/pumpkin-hollow/art/broom-badger/broom-badger.webp', x: 538, y: 416, width: 364, height: 304, detail: 1}
]});

addLayers('pumpkin-hollow/sock-duckling', {width: 4608, height: 3072, layers: [
  {id: 'sock-duckling-shadow', file: 'scenes/pumpkin-hollow/art/sock-duckling/shadow.webp', x: 1150, y: 1332, width: 215, height: 56, detail: 1},
  {id: 'sock-duckling', file: 'scenes/pumpkin-hollow/art/sock-duckling/sock-duckling.webp', x: 1127, y: 1104, width: 226, height: 256, detail: 1}
]});

addLayers('pumpkin-hollow/leafy-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'leafy-hedgehog-shadow', file: 'scenes/pumpkin-hollow/art/leafy-hedgehog/shadow.webp', x: 208, y: 419, width: 270, height: 42, detail: 1},
  {id: 'leafy-hedgehog', file: 'scenes/pumpkin-hollow/art/leafy-hedgehog/leafy-hedgehog.webp', x: 178, y: 248, width: 284, height: 192, detail: 1}
]});

addLayers('pumpkin-hollow/grass-treefrog', {width: 4608, height: 3072, layers: [
  {id: 'grass-treefrog-shadow', file: 'scenes/pumpkin-hollow/art/grass-treefrog/shadow.webp', x: 1020, y: 301, width: 192, height: 38, detail: 1},
  {id: 'grass-treefrog', file: 'scenes/pumpkin-hollow/art/grass-treefrog/grass-treefrog.webp', x: 999, y: 148, width: 202, height: 172, detail: 1}
]});

addLayers('pumpkin-hollow/hay-ferret', {width: 4608, height: 3072, layers: [
  {id: 'hay-ferret-shadow', file: 'scenes/pumpkin-hollow/art/hay-ferret/shadow.webp', x: 666, y: 1344, width: 275, height: 71, detail: 1},
  {id: 'hay-ferret', file: 'scenes/pumpkin-hollow/art/hay-ferret/hay-ferret.webp', x: 636, y: 1056, width: 289, height: 324, detail: 1}
]});

addLayers('pumpkin-hollow/acorn-cup-mouse', {width: 4608, height: 3072, layers: [
  {id: 'acorn-cup-mouse-shadow', file: 'scenes/pumpkin-hollow/art/acorn-cup-mouse/shadow.webp', x: 1849, y: 2336, width: 218, height: 49, detail: 1},
  {id: 'acorn-cup-mouse', file: 'scenes/pumpkin-hollow/art/acorn-cup-mouse/acorn-cup-mouse.webp', x: 1825, y: 2136, width: 230, height: 224, detail: 1}
]});

addLayers('pumpkin-hollow/honeypot-fox', {width: 4608, height: 3072, layers: [
  {id: 'honeypot-fox-shadow', file: 'scenes/pumpkin-hollow/art/honeypot-fox/shadow.webp', x: 2586, y: 2404, width: 321, height: 72, detail: 1},
  {id: 'honeypot-fox', file: 'scenes/pumpkin-hollow/art/honeypot-fox/honeypot-fox.webp', x: 2551, y: 2112, width: 338, height: 328, detail: 1}
]});

addLayers('pumpkin-hollow/crank-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'crank-raccoon-shadow', file: 'scenes/pumpkin-hollow/art/crank-raccoon/shadow.webp', x: 1890, y: 1527, width: 359, height: 66, detail: 1},
  {id: 'crank-raccoon', file: 'scenes/pumpkin-hollow/art/crank-raccoon/crank-raccoon.webp', x: 1851, y: 1258, width: 378, height: 302, detail: 1}
]});

addLayers('pumpkin-hollow/basket-beaver', {width: 4608, height: 3072, layers: [
  {id: 'basket-beaver-shadow', file: 'scenes/pumpkin-hollow/art/basket-beaver/shadow.webp', x: 2376, y: 1750, width: 346, height: 60, detail: 1},
  {id: 'basket-beaver', file: 'scenes/pumpkin-hollow/art/basket-beaver/basket-beaver.webp', x: 2338, y: 1506, width: 364, height: 274, detail: 1}
]});

addLayers('pumpkin-hollow/hanging-possum', {width: 4608, height: 3072, layers: [
  {id: 'hanging-possum-shadow', file: 'scenes/pumpkin-hollow/art/hanging-possum/shadow.webp', x: 2183, y: 928, width: 282, height: 65, detail: 1},
  {id: 'hanging-possum', file: 'scenes/pumpkin-hollow/art/hanging-possum/hanging-possum.webp', x: 2152, y: 664, width: 297, height: 296, detail: 1}
]});

addLayers('pumpkin-hollow/straw-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'straw-chipmunk-shadow', file: 'scenes/pumpkin-hollow/art/straw-chipmunk/shadow.webp', x: 1678, y: 1894, width: 243, height: 52, detail: 1},
  {id: 'straw-chipmunk', file: 'scenes/pumpkin-hollow/art/straw-chipmunk/straw-chipmunk.webp', x: 1652, y: 1682, width: 256, height: 238, detail: 1}
]});

addLayers('pumpkin-hollow/slide-otter', {width: 4608, height: 3072, layers: [
  {id: 'slide-otter-shadow', file: 'scenes/pumpkin-hollow/art/slide-otter/shadow.webp', x: 2270, y: 2809, width: 410, height: 62, detail: 1},
  {id: 'slide-otter', file: 'scenes/pumpkin-hollow/art/slide-otter/slide-otter.webp', x: 2224, y: 2560, width: 432, height: 280, detail: 1}
]});

addLayers('pumpkin-hollow/cinnamon-cardinal', {width: 4608, height: 3072, layers: [
  {id: 'cinnamon-cardinal-shadow', file: 'scenes/pumpkin-hollow/art/cinnamon-cardinal/shadow.webp', x: 2678, y: 1102, width: 243, height: 36, detail: 1},
  {id: 'cinnamon-cardinal', file: 'scenes/pumpkin-hollow/art/cinnamon-cardinal/cinnamon-cardinal.webp', x: 2652, y: 958, width: 256, height: 162, detail: 1}
]});

addLayers('pumpkin-hollow/cup-marten', {width: 4608, height: 3072, layers: [
  {id: 'cup-marten-shadow', file: 'scenes/pumpkin-hollow/art/cup-marten/shadow.webp', x: 1712, y: 1154, width: 308, height: 51, detail: 1},
  {id: 'cup-marten', file: 'scenes/pumpkin-hollow/art/cup-marten/cup-marten.webp', x: 1678, y: 950, width: 324, height: 230, detail: 1}
]});

addLayers('pumpkin-hollow/lantern-owl', {width: 4608, height: 3072, layers: [
  {id: 'lantern-owl-shadow', file: 'scenes/pumpkin-hollow/art/lantern-owl/shadow.webp', x: 3222, y: 532, width: 333, height: 56, detail: 1},
  {id: 'lantern-owl', file: 'scenes/pumpkin-hollow/art/lantern-owl/lantern-owl.webp', x: 3184, y: 307, width: 351, height: 253, detail: 1}
]});

addLayers('pumpkin-hollow/patched-scarecrow', {width: 4608, height: 3072, layers: [
  {id: 'patched-scarecrow-shadow', file: 'scenes/pumpkin-hollow/art/patched-scarecrow/shadow.webp', x: 3560, y: 946, width: 385, height: 68, detail: 1},
  {id: 'patched-scarecrow', file: 'scenes/pumpkin-hollow/art/patched-scarecrow/patched-scarecrow.webp', x: 3518, y: 670, width: 405, height: 310, detail: 1}
]});

addLayers('pumpkin-hollow/wig-harvestmouse', {width: 4608, height: 3072, layers: [
  {id: 'wig-harvestmouse-shadow', file: 'scenes/pumpkin-hollow/art/wig-harvestmouse/shadow.webp', x: 2994, y: 1295, width: 205, height: 50, detail: 1},
  {id: 'wig-harvestmouse', file: 'scenes/pumpkin-hollow/art/wig-harvestmouse/wig-harvestmouse.webp', x: 2972, y: 1091, width: 216, height: 229, detail: 1}
]});

addLayers('pumpkin-hollow/button-blackbird', {width: 4608, height: 3072, layers: [
  {id: 'button-blackbird-shadow', file: 'scenes/pumpkin-hollow/art/button-blackbird/shadow.webp', x: 4168, y: 416, width: 270, height: 48, detail: 1},
  {id: 'button-blackbird', file: 'scenes/pumpkin-hollow/art/button-blackbird/button-blackbird.webp', x: 4138, y: 220, width: 284, height: 220, detail: 1}
]});

addLayers('pumpkin-hollow/corn-groundhog', {width: 4608, height: 3072, layers: [
  {id: 'corn-groundhog-shadow', file: 'scenes/pumpkin-hollow/art/corn-groundhog/shadow.webp', x: 3342, y: 1331, width: 333, height: 58, detail: 1},
  {id: 'corn-groundhog', file: 'scenes/pumpkin-hollow/art/corn-groundhog/corn-groundhog.webp', x: 3304, y: 1096, width: 351, height: 264, detail: 1}
]});

addLayers('pumpkin-hollow/scarf-robin', {width: 4608, height: 3072, layers: [
  {id: 'scarf-robin-shadow', file: 'scenes/pumpkin-hollow/art/scarf-robin/shadow.webp', x: 3864, y: 752, width: 230, height: 56, detail: 1},
  {id: 'scarf-robin', file: 'scenes/pumpkin-hollow/art/scarf-robin/scarf-robin.webp', x: 3839, y: 524, width: 242, height: 256, detail: 1}
]});

addLayers('pumpkin-hollow/lasso-weasel', {width: 4608, height: 3072, layers: [
  {id: 'lasso-weasel-shadow', file: 'scenes/pumpkin-hollow/art/lasso-weasel/shadow.webp', x: 4286, y: 1054, width: 321, height: 52, detail: 1},
  {id: 'lasso-weasel', file: 'scenes/pumpkin-hollow/art/lasso-weasel/lasso-weasel.webp', x: 4251, y: 843, width: 338, height: 237, detail: 1}
]});

addLayers('pumpkin-hollow/fiddle-grasshopper', {width: 4608, height: 3072, layers: [
  {id: 'fiddle-grasshopper-shadow', file: 'scenes/pumpkin-hollow/art/fiddle-grasshopper/shadow.webp', x: 2940, y: 757, width: 192, height: 46, detail: 1},
  {id: 'fiddle-grasshopper', file: 'scenes/pumpkin-hollow/art/fiddle-grasshopper/fiddle-grasshopper.webp', x: 2919, y: 571, width: 202, height: 209, detail: 1}
]});

addLayers('pumpkin-hollow/petal-ladybug', {width: 4608, height: 3072, layers: [
  {id: 'petal-ladybug-shadow', file: 'scenes/pumpkin-hollow/art/petal-ladybug/shadow.webp', x: 4025, y: 302, width: 180, height: 37, detail: 1},
  {id: 'petal-ladybug', file: 'scenes/pumpkin-hollow/art/petal-ladybug/petal-ladybug.webp', x: 4006, y: 151, width: 189, height: 169, detail: 1}
]});

addLayers('pumpkin-hollow/baker-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'baker-hedgehog-shadow', file: 'scenes/pumpkin-hollow/art/baker-hedgehog/shadow.webp', x: 3096, y: 2210, width: 346, height: 60, detail: 1},
  {id: 'baker-hedgehog', file: 'scenes/pumpkin-hollow/art/baker-hedgehog/baker-hedgehog.webp', x: 3058, y: 1969, width: 364, height: 271, detail: 1}
]});

addLayers('pumpkin-hollow/pie-bearcub', {width: 4608, height: 3072, layers: [
  {id: 'pie-bearcub-shadow', file: 'scenes/pumpkin-hollow/art/pie-bearcub/shadow.webp', x: 3885, y: 2488, width: 372, height: 63, detail: 1},
  {id: 'pie-bearcub', file: 'scenes/pumpkin-hollow/art/pie-bearcub/pie-bearcub.webp', x: 3844, y: 2234, width: 392, height: 286, detail: 1}
]});

addLayers('pumpkin-hollow/cream-kitten', {width: 4608, height: 3072, layers: [
  {id: 'cream-kitten-shadow', file: 'scenes/pumpkin-hollow/art/cream-kitten/shadow.webp', x: 3434, y: 1851, width: 256, height: 58, detail: 1},
  {id: 'cream-kitten', file: 'scenes/pumpkin-hollow/art/cream-kitten/cream-kitten.webp', x: 3405, y: 1618, width: 270, height: 262, detail: 1}
]});

addLayers('pumpkin-hollow/cookie-redsquirrel', {width: 4608, height: 3072, layers: [
  {id: 'cookie-redsquirrel-shadow', file: 'scenes/pumpkin-hollow/art/cookie-redsquirrel/shadow.webp', x: 2952, y: 2734, width: 308, height: 51, detail: 1},
  {id: 'cookie-redsquirrel', file: 'scenes/pumpkin-hollow/art/cookie-redsquirrel/cookie-redsquirrel.webp', x: 2918, y: 2526, width: 324, height: 234, detail: 1}
]});

addLayers('pumpkin-hollow/napkin-skunk', {width: 4608, height: 3072, layers: [
  {id: 'napkin-skunk-shadow', file: 'scenes/pumpkin-hollow/art/napkin-skunk/shadow.webp', x: 4236, y: 2046, width: 346, height: 68, detail: 1},
  {id: 'napkin-skunk', file: 'scenes/pumpkin-hollow/art/napkin-skunk/napkin-skunk.webp', x: 4198, y: 1773, width: 364, height: 307, detail: 1}
]});

addLayers('pumpkin-hollow/server-badgercub', {width: 4608, height: 3072, layers: [
  {id: 'server-badgercub-shadow', file: 'scenes/pumpkin-hollow/art/server-badgercub/shadow.webp', x: 3638, y: 2752, width: 294, height: 57, detail: 1},
  {id: 'server-badgercub', file: 'scenes/pumpkin-hollow/art/server-badgercub/server-badgercub.webp', x: 3605, y: 2521, width: 310, height: 259, detail: 1}
]});

addLayers('pumpkin-hollow/teapot-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'teapot-rabbit-shadow', file: 'scenes/pumpkin-hollow/art/teapot-rabbit/shadow.webp', x: 3252, y: 2888, width: 308, height: 65, detail: 1},
  {id: 'teapot-rabbit', file: 'scenes/pumpkin-hollow/art/teapot-rabbit/teapot-rabbit.webp', x: 3218, y: 2625, width: 324, height: 295, detail: 1}
]});

addLayers('pumpkin-hollow/fork-woodmouse', {width: 4608, height: 3072, layers: [
  {id: 'fork-woodmouse-shadow', file: 'scenes/pumpkin-hollow/art/fork-woodmouse/shadow.webp', x: 3774, y: 1759, width: 205, height: 42, detail: 1},
  {id: 'fork-woodmouse', file: 'scenes/pumpkin-hollow/art/fork-woodmouse/fork-woodmouse.webp', x: 3752, y: 1591, width: 216, height: 189, detail: 1}
]});

addLayers('pumpkin-hollow/berry-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'berry-bluebird-shadow', file: 'scenes/pumpkin-hollow/art/berry-bluebird/shadow.webp', x: 4144, y: 1662, width: 231, height: 35, detail: 1},
  {id: 'berry-bluebird', file: 'scenes/pumpkin-hollow/art/berry-bluebird/berry-bluebird.webp', x: 4118, y: 1519, width: 243, height: 161, detail: 1}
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
  {id: 'berry-jam-jar', file: 'scenes/pumpkin-hollow/art/finds/berry-jam-jar.webp', x: 4270, y: 2630, width: 100, height: 100, detail: 1},
  {id: 'orange-kettle', file: 'scenes/pumpkin-hollow/art/finds/orange-kettle.webp', x: 626, y: 1986, width: 108, height: 108, detail: 1},
  {id: 'kindling-bundle', file: 'scenes/pumpkin-hollow/art/finds/kindling-bundle.webp', x: 1068, y: 1228, width: 104, height: 104, detail: 1},
  {id: 'brass-funnel', file: 'scenes/pumpkin-hollow/art/finds/brass-funnel.webp', x: 2368, y: 1628, width: 104, height: 104, detail: 1},
  {id: 'carved-feather', file: 'scenes/pumpkin-hollow/art/finds/carved-feather.webp', x: 3788, y: 908, width: 104, height: 104, detail: 1},
  {id: 'leaf-napkin', file: 'scenes/pumpkin-hollow/art/finds/leaf-napkin.webp', x: 3588, y: 2068, width: 104, height: 104, detail: 1}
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

