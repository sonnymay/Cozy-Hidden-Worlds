// STAND-INS: clearly named stand-in shapes at the planned size,
// so Scene 16 (Honeybee Meadow) can be built and tested first.

addLayers('honeybee-meadow/floor', {width: 4608, height: 3072, layers: [
  {id: 'meadow', file: 'scenes/honeybee-meadow/art/floor/meadow.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('honeybee-meadow/honeycomb-carousel', {width: 4608, height: 3072, layers: [
  {id: 'carousel-pendant', file: 'scenes/honeybee-meadow/art/carousel/carousel-pendant.webp', x: 760, y: 1740, width: 160, height: 240, detail: 1},
  {id: 'carousel-body', file: 'scenes/honeybee-meadow/art/carousel/carousel-body.webp', x: 620, y: 1520, width: 440, height: 480, detail: 1},
  {id: 'carousel-shutters-closed', file: 'scenes/honeybee-meadow/art/carousel/carousel-shutters-closed.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1},
  {id: 'carousel-shutters-open', file: 'scenes/honeybee-meadow/art/carousel/carousel-shutters-open.webp', x: 710, y: 1660, width: 260, height: 200, detail: 1, visible: false},
  {id: 'carousel-wheel-spin', file: 'scenes/honeybee-meadow/art/carousel/carousel-wheel-spin.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1, visible: false},
  {id: 'carousel-sparkles', file: 'scenes/honeybee-meadow/art/carousel/carousel-sparkles.webp', x: 710, y: 1640, width: 260, height: 220, detail: 1, visible: false},
  {id: 'scene-bee-waggle', file: 'scenes/honeybee-meadow/art/carousel/scene-bee-waggle.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-bear-honey', file: 'scenes/honeybee-meadow/art/carousel/scene-bear-honey.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-frog-parasol', file: 'scenes/honeybee-meadow/art/carousel/scene-frog-parasol.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-mouse-cake', file: 'scenes/honeybee-meadow/art/carousel/scene-mouse-cake.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-owl-tea', file: 'scenes/honeybee-meadow/art/carousel/scene-owl-tea.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-sunflower-bloom', file: 'scenes/honeybee-meadow/art/carousel/scene-sunflower-bloom.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false}
]});

addLayers('honeybee-meadow/pollen-canopy', {width: 4608, height: 3072, layers: [
  {id: 'pollen-normal', file: 'scenes/honeybee-meadow/art/pollen-canopy/pollen-normal.webp', x: 2120, y: 1350, width: 360, height: 300, detail: 1},
  {id: 'pollen-glow', file: 'scenes/honeybee-meadow/art/pollen-canopy/pollen-glow.webp', x: 2070, y: 1300, width: 460, height: 400, detail: 1, visible: false},
  {id: 'pollen-sparkles', file: 'scenes/honeybee-meadow/art/pollen-canopy/pollen-sparkles.webp', x: 2150, y: 1150, width: 300, height: 350, detail: 1, visible: false}
]});

addLayers('honeybee-meadow/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/honeybee-meadow/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/honeybee-meadow/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/honeybee-meadow/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-mason-jar', file: 'scenes/honeybee-meadow/art/pip/pip-mason-jar.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-mason-jar', file: 'scenes/honeybee-meadow/art/pip/prop-mason-jar.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('honeybee-meadow/bramble-bear', {width: 4608, height: 3072, layers: [
  {id: 'bramble-blanket', file: 'scenes/honeybee-meadow/art/bramble-bear/blanket.webp', x: 2200, y: 2250, width: 240, height: 120, detail: 1},
  {id: 'bramble-shadow', file: 'scenes/honeybee-meadow/art/bramble-bear/shadow.webp', x: 2210, y: 2295, width: 220, height: 55, detail: 1},
  {id: 'bramble-bear', file: 'scenes/honeybee-meadow/art/bramble-bear/bramble-bear.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'bramble-dance', file: 'scenes/honeybee-meadow/art/bramble-bear/bramble-dance.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'prop-honey-pot', file: 'scenes/honeybee-meadow/art/bramble-bear/prop-honey-pot.webp', x: 2275, y: 2180, width: 90, height: 90, detail: 1, visible: false}
]});

addLayers('honeybee-meadow/sleepy-ladybug', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-ladybug-shadow', file: 'scenes/honeybee-meadow/art/sleepy-ladybug/shadow.webp', x: 1310, y: 1345, width: 100, height: 30, detail: 1},
  {id: 'sleepy-ladybug', file: 'scenes/honeybee-meadow/art/sleepy-ladybug/sleepy-ladybug.webp', x: 1305, y: 1270, width: 110, height: 90, detail: 1}
]});

addLayers('honeybee-meadow/fuzzy-honeybee', {width: 4608, height: 3072, layers: [
  {id: 'fuzzy-honeybee-shadow', file: 'scenes/honeybee-meadow/art/fuzzy-honeybee/shadow.webp', x: 3185, y: 1862, width: 110, height: 35, detail: 1},
  {id: 'fuzzy-honeybee', file: 'scenes/honeybee-meadow/art/fuzzy-honeybee/fuzzy-honeybee.webp', x: 3180, y: 1780, width: 120, height: 100, detail: 1}
]});

addLayers('honeybee-meadow/finds', {width: 4608, height: 3072, layers: [
  {id: 'golden-honey-dipper', file: 'scenes/honeybee-meadow/art/finds/golden-honey-dipper.webp', x: 712, y: 992, width: 96, height: 96, detail: 1},
  {id: 'carved-honeycomb-tile', file: 'scenes/honeybee-meadow/art/finds/carved-honeycomb-tile.webp', x: 1074, y: 914, width: 92, height: 92, detail: 1},
  {id: 'beeswax-candle-taper', file: 'scenes/honeybee-meadow/art/finds/beeswax-candle-taper.webp', x: 394, y: 1194, width: 92, height: 92, detail: 1},
  {id: 'sunflower-glasses', file: 'scenes/honeybee-meadow/art/finds/sunflower-glasses.webp', x: 1734, y: 1634, width: 92, height: 92, detail: 1},
  {id: 'wooden-seed-scoop', file: 'scenes/honeybee-meadow/art/finds/wooden-seed-scoop.webp', x: 2192, y: 1672, width: 96, height: 96, detail: 1},
  {id: 'striped-garden-twine', file: 'scenes/honeybee-meadow/art/finds/striped-garden-twine.webp', x: 2634, y: 1794, width: 92, height: 92, detail: 1},
  {id: 'gingham-picnic-cloth', file: 'scenes/honeybee-meadow/art/finds/gingham-picnic-cloth.webp', x: 1728, y: 2308, width: 104, height: 104, detail: 1},
  {id: 'carved-wooden-plate', file: 'scenes/honeybee-meadow/art/finds/carved-wooden-plate.webp', x: 2192, y: 2392, width: 96, height: 96, detail: 1},
  {id: 'painted-ceramic-teacup', file: 'scenes/honeybee-meadow/art/finds/painted-ceramic-teacup.webp', x: 2594, y: 2234, width: 92, height: 92, detail: 1},
  {id: 'crescent-moon-garden-lantern', file: 'scenes/honeybee-meadow/art/finds/crescent-moon-garden-lantern.webp', x: 3230, y: 510, width: 100, height: 100, detail: 1},
  {id: 'copper-sprinkler-nozzle', file: 'scenes/honeybee-meadow/art/finds/copper-sprinkler-nozzle.webp', x: 3674, y: 594, width: 92, height: 92, detail: 1},
  {id: 'embroidered-herb-pouch', file: 'scenes/honeybee-meadow/art/finds/embroidered-herb-pouch.webp', x: 4112, y: 472, width: 96, height: 96, detail: 1},
  {id: 'striped-lemonade-packet', file: 'scenes/honeybee-meadow/art/finds/striped-lemonade-packet.webp', x: 3232, y: 2272, width: 96, height: 96, detail: 1},
  {id: 'wooden-citrus-reamer', file: 'scenes/honeybee-meadow/art/finds/wooden-citrus-reamer.webp', x: 3714, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'brass-service-bell', file: 'scenes/honeybee-meadow/art/finds/brass-service-bell.webp', x: 4154, y: 2314, width: 92, height: 92, detail: 1}
]});

addLayers('honeybee-meadow/bear-cub-honey-pot', {width: 4608, height: 3072, layers: [
  {id: 'bear-cub-honey-pot-shadow', file: 'scenes/honeybee-meadow/art/bear-cub-honey-pot/shadow.webp', x: 504, y: 917, width: 233, height: 46, detail: 1},
  {id: 'bear-cub-honey-pot', file: 'scenes/honeybee-meadow/art/bear-cub-honey-pot/bear-cub-honey-pot.webp', x: 497, y: 650, width: 246, height: 290, detail: 1}
]});

addLayers('honeybee-meadow/field-mouse-honey-cake', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-honey-cake-shadow', file: 'scenes/honeybee-meadow/art/field-mouse-honey-cake/shadow.webp', x: 332, y: 763, width: 176, height: 35, detail: 1},
  {id: 'field-mouse-honey-cake', file: 'scenes/honeybee-meadow/art/field-mouse-honey-cake/field-mouse-honey-cake.webp', x: 327, y: 560, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/woodpecker-hive-trimmer', {width: 4608, height: 3072, layers: [
  {id: 'woodpecker-hive-trimmer-shadow', file: 'scenes/honeybee-meadow/art/woodpecker-hive-trimmer/shadow.webp', x: 820, y: 840, width: 201, height: 40, detail: 1},
  {id: 'woodpecker-hive-trimmer', file: 'scenes/honeybee-meadow/art/woodpecker-hive-trimmer/woodpecker-hive-trimmer.webp', x: 814, y: 610, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/chipmunk-honeycomb-stacker', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-honeycomb-stacker-shadow', file: 'scenes/honeybee-meadow/art/chipmunk-honeycomb-stacker/shadow.webp', x: 264, y: 1101, width: 193, height: 38, detail: 1},
  {id: 'chipmunk-honeycomb-stacker', file: 'scenes/honeybee-meadow/art/chipmunk-honeycomb-stacker/chipmunk-honeycomb-stacker.webp', x: 258, y: 880, width: 204, height: 240, detail: 1}
]});

addLayers('honeybee-meadow/robin-blossom-scout', {width: 4608, height: 3072, layers: [
  {id: 'robin-blossom-scout-shadow', file: 'scenes/honeybee-meadow/art/robin-blossom-scout/shadow.webp', x: 1072, y: 1023, width: 176, height: 35, detail: 1},
  {id: 'robin-blossom-scout', file: 'scenes/honeybee-meadow/art/robin-blossom-scout/robin-blossom-scout.webp', x: 1067, y: 820, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/tree-frog-honey-dipper', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-honey-dipper-shadow', file: 'scenes/honeybee-meadow/art/tree-frog-honey-dipper/shadow.webp', x: 688, y: 1202, width: 184, height: 36, detail: 1},
  {id: 'tree-frog-honey-dipper', file: 'scenes/honeybee-meadow/art/tree-frog-honey-dipper/tree-frog-honey-dipper.webp', x: 683, y: 990, width: 194, height: 230, detail: 1}
]});

addLayers('honeybee-meadow/dormouse-wax-candle', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-wax-candle-shadow', file: 'scenes/honeybee-meadow/art/dormouse-wax-candle/shadow.webp', x: 876, y: 1324, width: 169, height: 33, detail: 1},
  {id: 'dormouse-wax-candle', file: 'scenes/honeybee-meadow/art/dormouse-wax-candle/dormouse-wax-candle.webp', x: 871, y: 1130, width: 178, height: 210, detail: 1}
]});

addLayers('honeybee-meadow/squirrel-pollen-sifter', {width: 4608, height: 3072, layers: [
  {id: 'squirrel-pollen-sifter-shadow', file: 'scenes/honeybee-meadow/art/squirrel-pollen-sifter/shadow.webp', x: 1136, y: 820, width: 209, height: 41, detail: 1},
  {id: 'squirrel-pollen-sifter', file: 'scenes/honeybee-meadow/art/squirrel-pollen-sifter/squirrel-pollen-sifter.webp', x: 1130, y: 580, width: 220, height: 260, detail: 1}
]});

addLayers('honeybee-meadow/flying-squirrel-honey-glider', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-honey-glider-shadow', file: 'scenes/honeybee-meadow/art/flying-squirrel-honey-glider/shadow.webp', x: 420, y: 1340, width: 201, height: 40, detail: 1},
  {id: 'flying-squirrel-honey-glider', file: 'scenes/honeybee-meadow/art/flying-squirrel-honey-glider/flying-squirrel-honey-glider.webp', x: 414, y: 1110, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/rabbit-sunflower', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-sunflower-shadow', file: 'scenes/honeybee-meadow/art/rabbit-sunflower/shadow.webp', x: 1667, y: 658, width: 226, height: 44, detail: 1},
  {id: 'rabbit-sunflower', file: 'scenes/honeybee-meadow/art/rabbit-sunflower/rabbit-sunflower.webp', x: 1661, y: 400, width: 238, height: 280, detail: 1}
]});

addLayers('honeybee-meadow/bat-sunflower', {width: 4608, height: 3072, layers: [
  {id: 'bat-sunflower-shadow', file: 'scenes/honeybee-meadow/art/bat-sunflower/shadow.webp', x: 2148, y: 502, width: 184, height: 36, detail: 1},
  {id: 'bat-sunflower', file: 'scenes/honeybee-meadow/art/bat-sunflower/bat-sunflower.webp', x: 2143, y: 290, width: 194, height: 230, detail: 1}
]});

addLayers('honeybee-meadow/mole-sunflower-trowel', {width: 4608, height: 3072, layers: [
  {id: 'mole-sunflower-trowel-shadow', file: 'scenes/honeybee-meadow/art/mole-sunflower-trowel/shadow.webp', x: 1860, y: 900, width: 201, height: 40, detail: 1},
  {id: 'mole-sunflower-trowel', file: 'scenes/honeybee-meadow/art/mole-sunflower-trowel/mole-sunflower-trowel.webp', x: 1854, y: 670, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/hedgehog-seed-pecker', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-seed-pecker-shadow', file: 'scenes/honeybee-meadow/art/hedgehog-seed-pecker/shadow.webp', x: 2580, y: 600, width: 201, height: 40, detail: 1},
  {id: 'hedgehog-seed-pecker', file: 'scenes/honeybee-meadow/art/hedgehog-seed-pecker/hedgehog-seed-pecker.webp', x: 2574, y: 370, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/chipmunk-cheek-seeds', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-cheek-seeds-shadow', file: 'scenes/honeybee-meadow/art/chipmunk-cheek-seeds/shadow.webp', x: 2324, y: 861, width: 193, height: 38, detail: 1},
  {id: 'chipmunk-cheek-seeds', file: 'scenes/honeybee-meadow/art/chipmunk-cheek-seeds/chipmunk-cheek-seeds.webp', x: 2318, y: 640, width: 204, height: 240, detail: 1}
]});

addLayers('honeybee-meadow/goldfinch-sunflower-perch', {width: 4608, height: 3072, layers: [
  {id: 'goldfinch-sunflower-perch-shadow', file: 'scenes/honeybee-meadow/art/goldfinch-sunflower-perch/shadow.webp', x: 1592, y: 1143, width: 176, height: 35, detail: 1},
  {id: 'goldfinch-sunflower-perch', file: 'scenes/honeybee-meadow/art/goldfinch-sunflower-perch/goldfinch-sunflower-perch.webp', x: 1587, y: 940, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/field-mouse-leaf-ladder', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-leaf-ladder-shadow', file: 'scenes/honeybee-meadow/art/field-mouse-leaf-ladder/shadow.webp', x: 2072, y: 1223, width: 176, height: 35, detail: 1},
  {id: 'field-mouse-leaf-ladder', file: 'scenes/honeybee-meadow/art/field-mouse-leaf-ladder/field-mouse-leaf-ladder.webp', x: 2067, y: 1020, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/shrew-sunflower-parasol', {width: 4608, height: 3072, layers: [
  {id: 'shrew-sunflower-parasol-shadow', file: 'scenes/honeybee-meadow/art/shrew-sunflower-parasol/shadow.webp', x: 2796, y: 1024, width: 169, height: 33, detail: 1},
  {id: 'shrew-sunflower-parasol', file: 'scenes/honeybee-meadow/art/shrew-sunflower-parasol/shrew-sunflower-parasol.webp', x: 2791, y: 830, width: 178, height: 210, detail: 1}
]});

addLayers('honeybee-meadow/caterpillar-leaf-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'caterpillar-leaf-sleeper-shadow', file: 'scenes/honeybee-meadow/art/caterpillar-leaf-sleeper/shadow.webp', x: 2484, y: 1305, width: 152, height: 30, detail: 1},
  {id: 'caterpillar-leaf-sleeper', file: 'scenes/honeybee-meadow/art/caterpillar-leaf-sleeper/caterpillar-leaf-sleeper.webp', x: 2480, y: 1130, width: 160, height: 190, detail: 1}
]});

addLayers('honeybee-meadow/owl-picnic-basket', {width: 4608, height: 3072, layers: [
  {id: 'owl-picnic-basket-shadow', file: 'scenes/honeybee-meadow/art/owl-picnic-basket/shadow.webp', x: 1656, y: 1696, width: 248, height: 49, detail: 1},
  {id: 'owl-picnic-basket', file: 'scenes/honeybee-meadow/art/owl-picnic-basket/owl-picnic-basket.webp', x: 1649, y: 1410, width: 262, height: 310, detail: 1}
]});

addLayers('honeybee-meadow/frog-leaf-parasol', {width: 4608, height: 3072, layers: [
  {id: 'frog-leaf-parasol-shadow', file: 'scenes/honeybee-meadow/art/frog-leaf-parasol/shadow.webp', x: 2140, y: 1660, width: 201, height: 40, detail: 1},
  {id: 'frog-leaf-parasol', file: 'scenes/honeybee-meadow/art/frog-leaf-parasol/frog-leaf-parasol.webp', x: 2134, y: 1430, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/grey-hare-teapot', {width: 4608, height: 3072, layers: [
  {id: 'grey-hare-teapot-shadow', file: 'scenes/honeybee-meadow/art/grey-hare-teapot/shadow.webp', x: 2560, y: 1756, width: 241, height: 48, detail: 1},
  {id: 'grey-hare-teapot', file: 'scenes/honeybee-meadow/art/grey-hare-teapot/grey-hare-teapot.webp', x: 2553, y: 1480, width: 254, height: 300, detail: 1}
]});

addLayers('honeybee-meadow/woodchuck-sandwich-cutter', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-sandwich-cutter-shadow', file: 'scenes/honeybee-meadow/art/woodchuck-sandwich-cutter/shadow.webp', x: 1564, y: 2017, width: 233, height: 46, detail: 1},
  {id: 'woodchuck-sandwich-cutter', file: 'scenes/honeybee-meadow/art/woodchuck-sandwich-cutter/woodchuck-sandwich-cutter.webp', x: 1557, y: 1750, width: 246, height: 290, detail: 1}
]});

addLayers('honeybee-meadow/otter-berry-tosser', {width: 4608, height: 3072, layers: [
  {id: 'otter-berry-tosser-shadow', file: 'scenes/honeybee-meadow/art/otter-berry-tosser/shadow.webp', x: 1947, y: 2098, width: 226, height: 44, detail: 1},
  {id: 'otter-berry-tosser', file: 'scenes/honeybee-meadow/art/otter-berry-tosser/otter-berry-tosser.webp', x: 1941, y: 1840, width: 238, height: 280, detail: 1}
]});

addLayers('honeybee-meadow/dormouse-napkin-folder', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-napkin-folder-shadow', file: 'scenes/honeybee-meadow/art/dormouse-napkin-folder/shadow.webp', x: 2476, y: 2064, width: 169, height: 33, detail: 1},
  {id: 'dormouse-napkin-folder', file: 'scenes/honeybee-meadow/art/dormouse-napkin-folder/dormouse-napkin-folder.webp', x: 2471, y: 1870, width: 178, height: 210, detail: 1}
]});

addLayers('honeybee-meadow/ferret-picnic-blanket', {width: 4608, height: 3072, layers: [
  {id: 'ferret-picnic-blanket-shadow', file: 'scenes/honeybee-meadow/art/ferret-picnic-blanket/shadow.webp', x: 1704, y: 2497, width: 233, height: 46, detail: 1},
  {id: 'ferret-picnic-blanket', file: 'scenes/honeybee-meadow/art/ferret-picnic-blanket/ferret-picnic-blanket.webp', x: 1697, y: 2230, width: 246, height: 290, detail: 1}
]});

addLayers('honeybee-meadow/badger-strawberry-bowl', {width: 4608, height: 3072, layers: [
  {id: 'badger-strawberry-bowl-shadow', file: 'scenes/honeybee-meadow/art/badger-strawberry-bowl/shadow.webp', x: 2111, y: 2595, width: 258, height: 51, detail: 1},
  {id: 'badger-strawberry-bowl', file: 'scenes/honeybee-meadow/art/badger-strawberry-bowl/badger-strawberry-bowl.webp', x: 2104, y: 2300, width: 272, height: 320, detail: 1}
]});

addLayers('honeybee-meadow/robin-crumb-catcher', {width: 4608, height: 3072, layers: [
  {id: 'robin-crumb-catcher-shadow', file: 'scenes/honeybee-meadow/art/robin-crumb-catcher/shadow.webp', x: 2552, y: 2543, width: 176, height: 35, detail: 1},
  {id: 'robin-crumb-catcher', file: 'scenes/honeybee-meadow/art/robin-crumb-catcher/robin-crumb-catcher.webp', x: 2547, y: 2340, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/badger-lavender', {width: 4608, height: 3072, layers: [
  {id: 'badger-lavender-shadow', file: 'scenes/honeybee-meadow/art/badger-lavender/shadow.webp', x: 3151, y: 555, width: 258, height: 51, detail: 1},
  {id: 'badger-lavender', file: 'scenes/honeybee-meadow/art/badger-lavender/badger-lavender.webp', x: 3144, y: 260, width: 272, height: 320, detail: 1}
]});

addLayers('honeybee-meadow/hedgehog-watering-can', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-watering-can-shadow', file: 'scenes/honeybee-meadow/art/hedgehog-watering-can/shadow.webp', x: 3580, y: 460, width: 201, height: 40, detail: 1},
  {id: 'hedgehog-watering-can', file: 'scenes/honeybee-meadow/art/hedgehog-watering-can/hedgehog-watering-can.webp', x: 3574, y: 230, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/bumblebee-lavender-dozer', {width: 4608, height: 3072, layers: [
  {id: 'bumblebee-lavender-dozer-shadow', file: 'scenes/honeybee-meadow/art/bumblebee-lavender-dozer/shadow.webp', x: 4032, y: 503, width: 176, height: 35, detail: 1},
  {id: 'bumblebee-lavender-dozer', file: 'scenes/honeybee-meadow/art/bumblebee-lavender-dozer/bumblebee-lavender-dozer.webp', x: 4027, y: 300, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/wood-mouse-lavender-sachet', {width: 4608, height: 3072, layers: [
  {id: 'wood-mouse-lavender-sachet-shadow', file: 'scenes/honeybee-meadow/art/wood-mouse-lavender-sachet/shadow.webp', x: 3272, y: 903, width: 176, height: 35, detail: 1},
  {id: 'wood-mouse-lavender-sachet', file: 'scenes/honeybee-meadow/art/wood-mouse-lavender-sachet/wood-mouse-lavender-sachet.webp', x: 3267, y: 700, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/shrew-flower-snipper', {width: 4608, height: 3072, layers: [
  {id: 'shrew-flower-snipper-shadow', file: 'scenes/honeybee-meadow/art/shrew-flower-snipper/shadow.webp', x: 3676, y: 824, width: 169, height: 33, detail: 1},
  {id: 'shrew-flower-snipper', file: 'scenes/honeybee-meadow/art/shrew-flower-snipper/shrew-flower-snipper.webp', x: 3671, y: 630, width: 178, height: 210, detail: 1}
]});

addLayers('honeybee-meadow/tree-frog-dew-collector', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-dew-collector-shadow', file: 'scenes/honeybee-meadow/art/tree-frog-dew-collector/shadow.webp', x: 4148, y: 882, width: 184, height: 36, detail: 1},
  {id: 'tree-frog-dew-collector', file: 'scenes/honeybee-meadow/art/tree-frog-dew-collector/tree-frog-dew-collector.webp', x: 4143, y: 670, width: 194, height: 230, detail: 1}
]});

addLayers('honeybee-meadow/chipmunk-lavender-ribbon', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-lavender-ribbon-shadow', file: 'scenes/honeybee-meadow/art/chipmunk-lavender-ribbon/shadow.webp', x: 3224, y: 1301, width: 193, height: 38, detail: 1},
  {id: 'chipmunk-lavender-ribbon', file: 'scenes/honeybee-meadow/art/chipmunk-lavender-ribbon/chipmunk-lavender-ribbon.webp', x: 3218, y: 1080, width: 204, height: 240, detail: 1}
]});

addLayers('honeybee-meadow/mole-flowerbed-weeder', {width: 4608, height: 3072, layers: [
  {id: 'mole-flowerbed-weeder-shadow', file: 'scenes/honeybee-meadow/art/mole-flowerbed-weeder/shadow.webp', x: 3620, y: 1340, width: 201, height: 40, detail: 1},
  {id: 'mole-flowerbed-weeder', file: 'scenes/honeybee-meadow/art/mole-flowerbed-weeder/mole-flowerbed-weeder.webp', x: 3614, y: 1110, width: 212, height: 250, detail: 1}
]});

addLayers('honeybee-meadow/swallow-lavender-skimmer', {width: 4608, height: 3072, layers: [
  {id: 'swallow-lavender-skimmer-shadow', file: 'scenes/honeybee-meadow/art/swallow-lavender-skimmer/shadow.webp', x: 4064, y: 1261, width: 193, height: 38, detail: 1},
  {id: 'swallow-lavender-skimmer', file: 'scenes/honeybee-meadow/art/swallow-lavender-skimmer/swallow-lavender-skimmer.webp', x: 4058, y: 1040, width: 204, height: 240, detail: 1}
]});

addLayers('honeybee-meadow/fox-cub-lemonade-jar', {width: 4608, height: 3072, layers: [
  {id: 'fox-cub-lemonade-jar-shadow', file: 'scenes/honeybee-meadow/art/fox-cub-lemonade-jar/shadow.webp', x: 3164, y: 1757, width: 233, height: 46, detail: 1},
  {id: 'fox-cub-lemonade-jar', file: 'scenes/honeybee-meadow/art/fox-cub-lemonade-jar/fox-cub-lemonade-jar.webp', x: 3157, y: 1490, width: 246, height: 290, detail: 1}
]});

addLayers('honeybee-meadow/raccoon-lemon-squeezer', {width: 4608, height: 3072, layers: [
  {id: 'raccoon-lemon-squeezer-shadow', file: 'scenes/honeybee-meadow/art/raccoon-lemon-squeezer/shadow.webp', x: 3564, y: 1657, width: 233, height: 46, detail: 1},
  {id: 'raccoon-lemon-squeezer', file: 'scenes/honeybee-meadow/art/raccoon-lemon-squeezer/raccoon-lemon-squeezer.webp', x: 3557, y: 1390, width: 246, height: 290, detail: 1}
]});

addLayers('honeybee-meadow/beaver-counter-builder', {width: 4608, height: 3072, layers: [
  {id: 'beaver-counter-builder-shadow', file: 'scenes/honeybee-meadow/art/beaver-counter-builder/shadow.webp', x: 4000, y: 1696, width: 241, height: 48, detail: 1},
  {id: 'beaver-counter-builder', file: 'scenes/honeybee-meadow/art/beaver-counter-builder/beaver-counter-builder.webp', x: 3993, y: 1420, width: 254, height: 300, detail: 1}
]});

addLayers('honeybee-meadow/field-mouse-mint-sprig', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-mint-sprig-shadow', file: 'scenes/honeybee-meadow/art/field-mouse-mint-sprig/shadow.webp', x: 3272, y: 2103, width: 176, height: 35, detail: 1},
  {id: 'field-mouse-mint-sprig', file: 'scenes/honeybee-meadow/art/field-mouse-mint-sprig/field-mouse-mint-sprig.webp', x: 3267, y: 1900, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/woodchuck-ice-bucket', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-ice-bucket-shadow', file: 'scenes/honeybee-meadow/art/woodchuck-ice-bucket/shadow.webp', x: 3640, y: 2016, width: 241, height: 48, detail: 1},
  {id: 'woodchuck-ice-bucket', file: 'scenes/honeybee-meadow/art/woodchuck-ice-bucket/woodchuck-ice-bucket.webp', x: 3633, y: 1740, width: 254, height: 300, detail: 1}
]});

addLayers('honeybee-meadow/chipmunk-straw-dispenser', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-straw-dispenser-shadow', file: 'scenes/honeybee-meadow/art/chipmunk-straw-dispenser/shadow.webp', x: 4144, y: 2081, width: 193, height: 38, detail: 1},
  {id: 'chipmunk-straw-dispenser', file: 'scenes/honeybee-meadow/art/chipmunk-straw-dispenser/chipmunk-straw-dispenser.webp', x: 4138, y: 1860, width: 204, height: 240, detail: 1}
]});

addLayers('honeybee-meadow/dormouse-lemonade-bell', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-lemonade-bell-shadow', file: 'scenes/honeybee-meadow/art/dormouse-lemonade-bell/shadow.webp', x: 3236, y: 2504, width: 169, height: 33, detail: 1},
  {id: 'dormouse-lemonade-bell', file: 'scenes/honeybee-meadow/art/dormouse-lemonade-bell/dormouse-lemonade-bell.webp', x: 3231, y: 2310, width: 178, height: 210, detail: 1}
]});

addLayers('honeybee-meadow/possum-awning-hanger', {width: 4608, height: 3072, layers: [
  {id: 'possum-awning-hanger-shadow', file: 'scenes/honeybee-meadow/art/possum-awning-hanger/shadow.webp', x: 3616, y: 2540, width: 209, height: 41, detail: 1},
  {id: 'possum-awning-hanger', file: 'scenes/honeybee-meadow/art/possum-awning-hanger/possum-awning-hanger.webp', x: 3610, y: 2300, width: 220, height: 260, detail: 1}
]});

addLayers('honeybee-meadow/canary-stand-perch', {width: 4608, height: 3072, layers: [
  {id: 'canary-stand-perch-shadow', file: 'scenes/honeybee-meadow/art/canary-stand-perch/shadow.webp', x: 4072, y: 2463, width: 176, height: 35, detail: 1},
  {id: 'canary-stand-perch', file: 'scenes/honeybee-meadow/art/canary-stand-perch/canary-stand-perch.webp', x: 4067, y: 2260, width: 186, height: 220, detail: 1}
]});

addLayers('honeybee-meadow/small', {width: 4608, height: 3072, layers: [
  {id: 'golden-honey-dipper', file: 'scenes/honeybee-meadow/art/small/golden-honey-dipper.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'carved-honeycomb-tile', file: 'scenes/honeybee-meadow/art/small/carved-honeycomb-tile.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'beeswax-candle-taper', file: 'scenes/honeybee-meadow/art/small/beeswax-candle-taper.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'sunflower-glasses', file: 'scenes/honeybee-meadow/art/small/sunflower-glasses.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'wooden-seed-scoop', file: 'scenes/honeybee-meadow/art/small/wooden-seed-scoop.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'striped-garden-twine', file: 'scenes/honeybee-meadow/art/small/striped-garden-twine.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'gingham-picnic-cloth', file: 'scenes/honeybee-meadow/art/small/gingham-picnic-cloth.webp', x: 0, y: 0, width: 104, height: 104, detail: 1},
  {id: 'carved-wooden-plate', file: 'scenes/honeybee-meadow/art/small/carved-wooden-plate.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'painted-ceramic-teacup', file: 'scenes/honeybee-meadow/art/small/painted-ceramic-teacup.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'crescent-moon-garden-lantern', file: 'scenes/honeybee-meadow/art/small/crescent-moon-garden-lantern.webp', x: 0, y: 0, width: 100, height: 100, detail: 1},
  {id: 'copper-sprinkler-nozzle', file: 'scenes/honeybee-meadow/art/small/copper-sprinkler-nozzle.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'embroidered-herb-pouch', file: 'scenes/honeybee-meadow/art/small/embroidered-herb-pouch.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'striped-lemonade-packet', file: 'scenes/honeybee-meadow/art/small/striped-lemonade-packet.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'wooden-citrus-reamer', file: 'scenes/honeybee-meadow/art/small/wooden-citrus-reamer.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'brass-service-bell', file: 'scenes/honeybee-meadow/art/small/brass-service-bell.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'sunflower-pin', file: 'scenes/honeybee-meadow/art/small/sunflower-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}
]});
