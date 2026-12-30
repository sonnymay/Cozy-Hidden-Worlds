// STAND-INS: clearly named stand-in shapes at the planned size,
// so Scene 14 (Snowy Hearth Lodge) can be built and tested first.

addLayers('snowy-hearth-lodge/floor', {width: 4608, height: 3072, layers: [
  {id: 'lodge', file: 'scenes/snowy-hearth-lodge/art/floor/lodge.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('snowy-hearth-lodge/cuckoo-clock', {width: 4608, height: 3072, layers: [
  {id: 'clock-weights', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-weights.webp', x: 1560, y: 1400, width: 160, height: 240, detail: 1},
  {id: 'clock-body', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-body.webp', x: 1440, y: 1200, width: 400, height: 440, detail: 1},
  {id: 'clock-doors-closed', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-doors-closed.webp', x: 1540, y: 1320, width: 200, height: 200, detail: 1},
  {id: 'clock-doors-open', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-doors-open.webp', x: 1510, y: 1320, width: 260, height: 200, detail: 1, visible: false},
  {id: 'clock-tick', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-tick.webp', x: 1540, y: 1320, width: 200, height: 200, detail: 1, visible: false},
  {id: 'clock-sparks', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/clock-sparks.webp', x: 1510, y: 1300, width: 260, height: 220, detail: 1, visible: false},
  {id: 'scene-toast', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-toast.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-angel', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-angel.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-sled', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-sled.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-accordion', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-accordion.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-roost', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-roost.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-marshmallow', file: 'scenes/snowy-hearth-lodge/art/cuckoo-clock/scene-marshmallow.webp', x: 1520, y: 1320, width: 240, height: 200, detail: 1, visible: false}
]});

addLayers('snowy-hearth-lodge/fireplace', {width: 4608, height: 3072, layers: [
  {id: 'fire-normal', file: 'scenes/snowy-hearth-lodge/art/fireplace/fire-normal.webp', x: 2120, y: 1850, width: 360, height: 300, detail: 1},
  {id: 'fire-blaze', file: 'scenes/snowy-hearth-lodge/art/fireplace/fire-blaze.webp', x: 2070, y: 1800, width: 460, height: 400, detail: 1, visible: false},
  {id: 'fire-sparks', file: 'scenes/snowy-hearth-lodge/art/fireplace/fire-sparks.webp', x: 2150, y: 1650, width: 300, height: 350, detail: 1, visible: false}
]});

addLayers('snowy-hearth-lodge/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/snowy-hearth-lodge/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/snowy-hearth-lodge/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/snowy-hearth-lodge/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-ring', file: 'scenes/snowy-hearth-lodge/art/pip/pip-ring.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-bell', file: 'scenes/snowy-hearth-lodge/art/pip/prop-bell.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('snowy-hearth-lodge/barnaby-bear', {width: 4608, height: 3072, layers: [
  {id: 'barnaby-rug', file: 'scenes/snowy-hearth-lodge/art/barnaby-bear/rug.webp', x: 2100, y: 2250, width: 280, height: 140, detail: 1},
  {id: 'barnaby-shadow', file: 'scenes/snowy-hearth-lodge/art/barnaby-bear/shadow.webp', x: 2130, y: 2295, width: 220, height: 50, detail: 1},
  {id: 'barnaby-bear', file: 'scenes/snowy-hearth-lodge/art/barnaby-bear/barnaby.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'barnaby-dance', file: 'scenes/snowy-hearth-lodge/art/barnaby-bear/barnaby-dance.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'prop-cocoa', file: 'scenes/snowy-hearth-lodge/art/barnaby-bear/prop-cocoa.webp', x: 2190, y: 2180, width: 100, height: 100, detail: 1, visible: false}
]});

addLayers('snowy-hearth-lodge/sleepy-ermine', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-ermine-shadow', file: 'scenes/snowy-hearth-lodge/art/sleepy-ermine/shadow.webp', x: 3185, y: 2602, width: 110, height: 35, detail: 1},
  {id: 'sleepy-ermine', file: 'scenes/snowy-hearth-lodge/art/sleepy-ermine/sleepy-ermine.webp', x: 3180, y: 2470, width: 120, height: 150, detail: 1}
]});

addLayers('snowy-hearth-lodge/cocoa-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'cocoa-dormouse-shadow', file: 'scenes/snowy-hearth-lodge/art/cocoa-dormouse/shadow.webp', x: 1685, y: 2818, width: 150, height: 45, detail: 1},
  {id: 'cocoa-dormouse', file: 'scenes/snowy-hearth-lodge/art/cocoa-dormouse/cocoa-dormouse.webp', x: 1675, y: 2660, width: 170, height: 180, detail: 1}
]});

addLayers('snowy-hearth-lodge/finds', {width: 4608, height: 3072, layers: [
  {id: 'brass-hearth-poker', file: 'scenes/snowy-hearth-lodge/art/finds/brass-hearth-poker.webp', x: 1928, y: 1608, width: 104, height: 104, detail: 1},
  {id: 'golden-fireplace-key', file: 'scenes/snowy-hearth-lodge/art/finds/golden-fireplace-key.webp', x: 2374, y: 1774, width: 92, height: 92, detail: 1},
  {id: 'carved-birch-log-basket', file: 'scenes/snowy-hearth-lodge/art/finds/carved-birch-log-basket.webp', x: 2586, y: 2246, width: 108, height: 108, detail: 1},
  {id: 'striped-cocoa-packet', file: 'scenes/snowy-hearth-lodge/art/finds/striped-cocoa-packet.webp', x: 932, y: 1012, width: 96, height: 96, detail: 1},
  {id: 'copper-milk-frother', file: 'scenes/snowy-hearth-lodge/art/finds/copper-milk-frother.webp', x: 434, y: 1194, width: 92, height: 92, detail: 1},
  {id: 'cinnamon-stick-bundle', file: 'scenes/snowy-hearth-lodge/art/finds/cinnamon-stick-bundle.webp', x: 1192, y: 772, width: 96, height: 96, detail: 1},
  {id: 'round-snow-glasses', file: 'scenes/snowy-hearth-lodge/art/finds/round-snow-glasses.webp', x: 1174, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'knitted-wool-muffler', file: 'scenes/snowy-hearth-lodge/art/finds/knitted-wool-muffler.webp', x: 708, y: 2148, width: 104, height: 104, detail: 1},
  {id: 'cast-iron-boot-scraper', file: 'scenes/snowy-hearth-lodge/art/finds/cast-iron-boot-scraper.webp', x: 450, y: 2470, width: 100, height: 100, detail: 1},
  {id: 'crescent-moon-snow-lantern', file: 'scenes/snowy-hearth-lodge/art/finds/crescent-moon-snow-lantern.webp', x: 3390, y: 730, width: 100, height: 100, detail: 1},
  {id: 'plaid-fleece-blanket', file: 'scenes/snowy-hearth-lodge/art/finds/plaid-fleece-blanket.webp', x: 3068, y: 568, width: 104, height: 104, detail: 1},
  {id: 'brass-bed-warming-pan', file: 'scenes/snowy-hearth-lodge/art/finds/brass-bed-warming-pan.webp', x: 2432, y: 372, width: 96, height: 96, detail: 1},
  {id: 'small-wooden-sled', file: 'scenes/snowy-hearth-lodge/art/finds/small-wooden-sled.webp', x: 3526, y: 2266, width: 108, height: 108, detail: 1},
  {id: 'glazed-ceramic-cider-mug', file: 'scenes/snowy-hearth-lodge/art/finds/glazed-ceramic-cider-mug.webp', x: 3814, y: 1874, width: 92, height: 92, detail: 1},
  {id: 'silver-sleigh-bell', file: 'scenes/snowy-hearth-lodge/art/finds/silver-sleigh-bell.webp', x: 4074, y: 1974, width: 92, height: 92, detail: 1},
  {id: 'folded-paper-napkin', file: 'scenes/snowy-hearth-lodge/art/finds/folded-paper-napkin.webp', x: 572, y: 1312, width: 96, height: 96, detail: 1},
  {id: 'woolen-patch-square', file: 'scenes/snowy-hearth-lodge/art/finds/woolen-patch-square.webp', x: 998, y: 2638, width: 84, height: 84, detail: 1},
  {id: 'cast-iron-ash-shovel', file: 'scenes/snowy-hearth-lodge/art/finds/cast-iron-ash-shovel.webp', x: 2194, y: 1674, width: 92, height: 92, detail: 1},
  {id: 'carved-pine-cone-tassel', file: 'scenes/snowy-hearth-lodge/art/finds/carved-pine-cone-tassel.webp', x: 4254, y: 2334, width: 92, height: 92, detail: 1},
  {id: 'smooth-driftwood-skid', file: 'scenes/snowy-hearth-lodge/art/finds/smooth-driftwood-skid.webp', x: 3232, y: 432, width: 96, height: 96, detail: 1}
]});

addLayers('snowy-hearth-lodge/small', {width: 144, height: 144, layers: [
  {id: 'brass-hearth-poker', file: 'scenes/snowy-hearth-lodge/art/small/brass-hearth-poker.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'golden-fireplace-key', file: 'scenes/snowy-hearth-lodge/art/small/golden-fireplace-key.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'carved-birch-log-basket', file: 'scenes/snowy-hearth-lodge/art/small/carved-birch-log-basket.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'striped-cocoa-packet', file: 'scenes/snowy-hearth-lodge/art/small/striped-cocoa-packet.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'copper-milk-frother', file: 'scenes/snowy-hearth-lodge/art/small/copper-milk-frother.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cinnamon-stick-bundle', file: 'scenes/snowy-hearth-lodge/art/small/cinnamon-stick-bundle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'round-snow-glasses', file: 'scenes/snowy-hearth-lodge/art/small/round-snow-glasses.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'knitted-wool-muffler', file: 'scenes/snowy-hearth-lodge/art/small/knitted-wool-muffler.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cast-iron-boot-scraper', file: 'scenes/snowy-hearth-lodge/art/small/cast-iron-boot-scraper.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'crescent-moon-snow-lantern', file: 'scenes/snowy-hearth-lodge/art/small/crescent-moon-snow-lantern.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'plaid-fleece-blanket', file: 'scenes/snowy-hearth-lodge/art/small/plaid-fleece-blanket.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'brass-bed-warming-pan', file: 'scenes/snowy-hearth-lodge/art/small/brass-bed-warming-pan.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'small-wooden-sled', file: 'scenes/snowy-hearth-lodge/art/small/small-wooden-sled.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'glazed-ceramic-cider-mug', file: 'scenes/snowy-hearth-lodge/art/small/glazed-ceramic-cider-mug.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'silver-sleigh-bell', file: 'scenes/snowy-hearth-lodge/art/small/silver-sleigh-bell.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'holly-pin', file: 'scenes/snowy-hearth-lodge/art/small/holly-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}
]});

addLayers('snowy-hearth-lodge/fox-knitted-scarf', {width: 4608, height: 3072, layers: [
  {id: 'fox-knitted-scarf-shadow', file: 'scenes/snowy-hearth-lodge/art/fox-knitted-scarf/shadow.webp', x: 1771, y: 1693, width: 218, height: 54, detail: 1},
  {id: 'fox-knitted-scarf', file: 'scenes/snowy-hearth-lodge/art/fox-knitted-scarf/fox-knitted-scarf.webp', x: 1765, y: 1420, width: 230, height: 300, detail: 1}
]});

addLayers('snowy-hearth-lodge/badger-firewood-logs', {width: 4608, height: 3072, layers: [
  {id: 'badger-firewood-logs-shadow', file: 'scenes/snowy-hearth-lodge/art/badger-firewood-logs/shadow.webp', x: 2381, y: 1651, width: 238, height: 58, detail: 1},
  {id: 'badger-firewood-logs', file: 'scenes/snowy-hearth-lodge/art/badger-firewood-logs/badger-firewood-logs.webp', x: 2375, y: 1360, width: 250, height: 320, detail: 1}
]});

addLayers('snowy-hearth-lodge/raccoon-hearth-sweeper', {width: 4608, height: 3072, layers: [
  {id: 'raccoon-hearth-sweeper-shadow', file: 'scenes/snowy-hearth-lodge/art/raccoon-hearth-sweeper/shadow.webp', x: 1656, y: 1955, width: 209, height: 50, detail: 1},
  {id: 'raccoon-hearth-sweeper', file: 'scenes/snowy-hearth-lodge/art/raccoon-hearth-sweeper/raccoon-hearth-sweeper.webp', x: 1650, y: 1700, width: 220, height: 280, detail: 1}
]});

addLayers('snowy-hearth-lodge/chipmunk-chestnut-roaster', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-chestnut-roaster-shadow', file: 'scenes/snowy-hearth-lodge/art/chipmunk-chestnut-roaster/shadow.webp', x: 2050, y: 1538, width: 180, height: 43, detail: 1},
  {id: 'chipmunk-chestnut-roaster', file: 'scenes/snowy-hearth-lodge/art/chipmunk-chestnut-roaster/chipmunk-chestnut-roaster.webp', x: 2045, y: 1320, width: 190, height: 240, detail: 1}
]});

addLayers('snowy-hearth-lodge/dormouse-slippers', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-slippers-shadow', file: 'scenes/snowy-hearth-lodge/art/dormouse-slippers/shadow.webp', x: 2684, y: 1841, width: 152, height: 38, detail: 1},
  {id: 'dormouse-slippers', file: 'scenes/snowy-hearth-lodge/art/dormouse-slippers/dormouse-slippers.webp', x: 2680, y: 1650, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/grey-hare-rocking-chair', {width: 4608, height: 3072, layers: [
  {id: 'grey-hare-rocking-chair-shadow', file: 'scenes/snowy-hearth-lodge/art/grey-hare-rocking-chair/shadow.webp', x: 1911, y: 2132, width: 218, height: 56, detail: 1},
  {id: 'grey-hare-rocking-chair', file: 'scenes/snowy-hearth-lodge/art/grey-hare-rocking-chair/grey-hare-rocking-chair.webp', x: 1905, y: 1850, width: 230, height: 310, detail: 1}
]});

addLayers('snowy-hearth-lodge/robin-mantel-perch', {width: 4608, height: 3072, layers: [
  {id: 'robin-mantel-perch-shadow', file: 'scenes/snowy-hearth-lodge/art/robin-mantel-perch/shadow.webp', x: 1704, y: 1220, width: 152, height: 40, detail: 1},
  {id: 'robin-mantel-perch', file: 'scenes/snowy-hearth-lodge/art/robin-mantel-perch/robin-mantel-perch.webp', x: 1700, y: 1020, width: 160, height: 220, detail: 1}
]});

addLayers('snowy-hearth-lodge/woodmouse-kindling-sorter', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-kindling-sorter-shadow', file: 'scenes/snowy-hearth-lodge/art/woodmouse-kindling-sorter/shadow.webp', x: 2299, y: 2060, width: 162, height: 40, detail: 1},
  {id: 'woodmouse-kindling-sorter', file: 'scenes/snowy-hearth-lodge/art/woodmouse-kindling-sorter/woodmouse-kindling-sorter.webp', x: 2295, y: 1860, width: 170, height: 220, detail: 1}
]});

addLayers('snowy-hearth-lodge/skunk-flannel-quilt', {width: 4608, height: 3072, layers: [
  {id: 'skunk-flannel-quilt-shadow', file: 'scenes/snowy-hearth-lodge/art/skunk-flannel-quilt/shadow.webp', x: 2540, y: 2496, width: 200, height: 49, detail: 1},
  {id: 'skunk-flannel-quilt', file: 'scenes/snowy-hearth-lodge/art/skunk-flannel-quilt/skunk-flannel-quilt.webp', x: 2535, y: 2250, width: 210, height: 270, detail: 1}
]});

addLayers('snowy-hearth-lodge/bear-cub-cocoa', {width: 4608, height: 3072, layers: [
  {id: 'bear-cub-cocoa-shadow', file: 'scenes/snowy-hearth-lodge/art/bear-cub-cocoa/shadow.webp', x: 511, y: 914, width: 218, height: 52, detail: 1},
  {id: 'bear-cub-cocoa', file: 'scenes/snowy-hearth-lodge/art/bear-cub-cocoa/bear-cub-cocoa.webp', x: 505, y: 650, width: 230, height: 290, detail: 1}
]});

addLayers('snowy-hearth-lodge/otter-cream-whipper', {width: 4608, height: 3072, layers: [
  {id: 'otter-cream-whipper-shadow', file: 'scenes/snowy-hearth-lodge/art/otter-cream-whipper/shadow.webp', x: 316, y: 755, width: 209, height: 50, detail: 1},
  {id: 'otter-cream-whipper', file: 'scenes/snowy-hearth-lodge/art/otter-cream-whipper/otter-cream-whipper.webp', x: 310, y: 500, width: 220, height: 280, detail: 1}
]});

addLayers('snowy-hearth-lodge/fieldmouse-marshmallow-stacker', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-marshmallow-stacker-shadow', file: 'scenes/snowy-hearth-lodge/art/fieldmouse-marshmallow-stacker/shadow.webp', x: 839, y: 840, width: 162, height: 40, detail: 1},
  {id: 'fieldmouse-marshmallow-stacker', file: 'scenes/snowy-hearth-lodge/art/fieldmouse-marshmallow-stacker/fieldmouse-marshmallow-stacker.webp', x: 835, y: 640, width: 170, height: 220, detail: 1}
]});

addLayers('snowy-hearth-lodge/hedgehog-cinnamon-grater', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-cinnamon-grater-shadow', file: 'scenes/snowy-hearth-lodge/art/hedgehog-cinnamon-grater/shadow.webp', x: 270, y: 1098, width: 180, height: 45, detail: 1},
  {id: 'hedgehog-cinnamon-grater', file: 'scenes/snowy-hearth-lodge/art/hedgehog-cinnamon-grater/hedgehog-cinnamon-grater.webp', x: 265, y: 870, width: 190, height: 250, detail: 1}
]});

addLayers('snowy-hearth-lodge/shrew-copper-kettle', {width: 4608, height: 3072, layers: [
  {id: 'shrew-copper-kettle-shadow', file: 'scenes/snowy-hearth-lodge/art/shrew-copper-kettle/shadow.webp', x: 1084, y: 1021, width: 152, height: 38, detail: 1},
  {id: 'shrew-copper-kettle', file: 'scenes/snowy-hearth-lodge/art/shrew-copper-kettle/shrew-copper-kettle.webp', x: 1080, y: 830, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/chipmunk-cookie-tin', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-cookie-tin-shadow', file: 'scenes/snowy-hearth-lodge/art/chipmunk-cookie-tin/shadow.webp', x: 690, y: 1198, width: 180, height: 43, detail: 1},
  {id: 'chipmunk-cookie-tin', file: 'scenes/snowy-hearth-lodge/art/chipmunk-cookie-tin/chipmunk-cookie-tin.webp', x: 685, y: 980, width: 190, height: 240, detail: 1}
]});

addLayers('snowy-hearth-lodge/squirrel-nutmeg-basket', {width: 4608, height: 3072, layers: [
  {id: 'squirrel-nutmeg-basket-shadow', file: 'scenes/snowy-hearth-lodge/art/squirrel-nutmeg-basket/shadow.webp', x: 1225, y: 656, width: 190, height: 47, detail: 1},
  {id: 'squirrel-nutmeg-basket', file: 'scenes/snowy-hearth-lodge/art/squirrel-nutmeg-basket/squirrel-nutmeg-basket.webp', x: 1220, y: 420, width: 200, height: 260, detail: 1}
]});

addLayers('snowy-hearth-lodge/woodchuck-mug-warmer', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-mug-warmer-shadow', file: 'scenes/snowy-hearth-lodge/art/woodchuck-mug-warmer/shadow.webp', x: 371, y: 453, width: 218, height: 54, detail: 1},
  {id: 'woodchuck-mug-warmer', file: 'scenes/snowy-hearth-lodge/art/woodchuck-mug-warmer/woodchuck-mug-warmer.webp', x: 365, y: 180, width: 230, height: 300, detail: 1}
]});

addLayers('snowy-hearth-lodge/sparrow-sugar-bowl', {width: 4608, height: 3072, layers: [
  {id: 'sparrow-sugar-bowl-shadow', file: 'scenes/snowy-hearth-lodge/art/sparrow-sugar-bowl/shadow.webp', x: 964, y: 501, width: 152, height: 38, detail: 1},
  {id: 'sparrow-sugar-bowl', file: 'scenes/snowy-hearth-lodge/art/sparrow-sugar-bowl/sparrow-sugar-bowl.webp', x: 960, y: 310, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/hedgehog-firewood', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-firewood-shadow', file: 'scenes/snowy-hearth-lodge/art/hedgehog-firewood/shadow.webp', x: 550, y: 1698, width: 180, height: 45, detail: 1},
  {id: 'hedgehog-firewood', file: 'scenes/snowy-hearth-lodge/art/hedgehog-firewood/hedgehog-firewood.webp', x: 545, y: 1470, width: 190, height: 250, detail: 1}
]});

addLayers('snowy-hearth-lodge/fieldmouse-snow-cart', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-snow-cart-shadow', file: 'scenes/snowy-hearth-lodge/art/fieldmouse-snow-cart/shadow.webp', x: 299, y: 1940, width: 162, height: 41, detail: 1},
  {id: 'fieldmouse-snow-cart', file: 'scenes/snowy-hearth-lodge/art/fieldmouse-snow-cart/fieldmouse-snow-cart.webp', x: 295, y: 1730, width: 170, height: 230, detail: 1}
]});

addLayers('snowy-hearth-lodge/beaver-snowshoe-waxer', {width: 4608, height: 3072, layers: [
  {id: 'beaver-snowshoe-waxer-shadow', file: 'scenes/snowy-hearth-lodge/art/beaver-snowshoe-waxer/shadow.webp', x: 811, y: 1833, width: 218, height: 54, detail: 1},
  {id: 'beaver-snowshoe-waxer', file: 'scenes/snowy-hearth-lodge/art/beaver-snowshoe-waxer/beaver-snowshoe-waxer.webp', x: 805, y: 1560, width: 230, height: 300, detail: 1}
]});

addLayers('snowy-hearth-lodge/badger-boot-puller', {width: 4608, height: 3072, layers: [
  {id: 'badger-boot-puller-shadow', file: 'scenes/snowy-hearth-lodge/art/badger-boot-puller/shadow.webp', x: 1041, y: 1611, width: 238, height: 58, detail: 1},
  {id: 'badger-boot-puller', file: 'scenes/snowy-hearth-lodge/art/badger-boot-puller/badger-boot-puller.webp', x: 1035, y: 1320, width: 250, height: 320, detail: 1}
]});

addLayers('snowy-hearth-lodge/shrew-mitten-dryer', {width: 4608, height: 3072, layers: [
  {id: 'shrew-mitten-dryer-shadow', file: 'scenes/snowy-hearth-lodge/art/shrew-mitten-dryer/shadow.webp', x: 424, y: 2261, width: 152, height: 38, detail: 1},
  {id: 'shrew-mitten-dryer', file: 'scenes/snowy-hearth-lodge/art/shrew-mitten-dryer/shrew-mitten-dryer.webp', x: 420, y: 2070, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/woodmouse-peg-climber', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-peg-climber-shadow', file: 'scenes/snowy-hearth-lodge/art/woodmouse-peg-climber/shadow.webp', x: 679, y: 2500, width: 162, height: 40, detail: 1},
  {id: 'woodmouse-peg-climber', file: 'scenes/snowy-hearth-lodge/art/woodmouse-peg-climber/woodmouse-peg-climber.webp', x: 675, y: 2300, width: 170, height: 220, detail: 1}
]});

addLayers('snowy-hearth-lodge/toad-stove-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'toad-stove-sleeper-shadow', file: 'scenes/snowy-hearth-lodge/art/toad-stove-sleeper/shadow.webp', x: 145, y: 2598, width: 190, height: 43, detail: 1},
  {id: 'toad-stove-sleeper', file: 'scenes/snowy-hearth-lodge/art/toad-stove-sleeper/toad-stove-sleeper.webp', x: 140, y: 2380, width: 200, height: 240, detail: 1}
]});

addLayers('snowy-hearth-lodge/ferret-scarf-weaver', {width: 4608, height: 3072, layers: [
  {id: 'ferret-scarf-weaver-shadow', file: 'scenes/snowy-hearth-lodge/art/ferret-scarf-weaver/shadow.webp', x: 1140, y: 2394, width: 200, height: 52, detail: 1},
  {id: 'ferret-scarf-weaver', file: 'scenes/snowy-hearth-lodge/art/ferret-scarf-weaver/ferret-scarf-weaver.webp', x: 1135, y: 2130, width: 210, height: 290, detail: 1}
]});

addLayers('snowy-hearth-lodge/rabbit-earmuff-trimmer', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-earmuff-trimmer-shadow', file: 'scenes/snowy-hearth-lodge/art/rabbit-earmuff-trimmer/shadow.webp', x: 860, y: 2815, width: 200, height: 50, detail: 1},
  {id: 'rabbit-earmuff-trimmer', file: 'scenes/snowy-hearth-lodge/art/rabbit-earmuff-trimmer/rabbit-earmuff-trimmer.webp', x: 855, y: 2560, width: 210, height: 280, detail: 1}
]});

addLayers('snowy-hearth-lodge/owl-warm-lantern', {width: 4608, height: 3072, layers: [
  {id: 'owl-warm-lantern-shadow', file: 'scenes/snowy-hearth-lodge/art/owl-warm-lantern/shadow.webp', x: 1926, y: 452, width: 228, height: 56, detail: 1},
  {id: 'owl-warm-lantern', file: 'scenes/snowy-hearth-lodge/art/owl-warm-lantern/owl-warm-lantern.webp', x: 1920, y: 170, width: 240, height: 310, detail: 1}
]});

addLayers('snowy-hearth-lodge/bat-tiny-stocking', {width: 4608, height: 3072, layers: [
  {id: 'bat-tiny-stocking-shadow', file: 'scenes/snowy-hearth-lodge/art/bat-tiny-stocking/shadow.webp', x: 2325, y: 336, width: 190, height: 47, detail: 1},
  {id: 'bat-tiny-stocking', file: 'scenes/snowy-hearth-lodge/art/bat-tiny-stocking/bat-tiny-stocking.webp', x: 2320, y: 100, width: 200, height: 260, detail: 1}
]});

addLayers('snowy-hearth-lodge/dormouse-quilt-nest', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-quilt-nest-shadow', file: 'scenes/snowy-hearth-lodge/art/dormouse-quilt-nest/shadow.webp', x: 2804, y: 422, width: 152, height: 36, detail: 1},
  {id: 'dormouse-quilt-nest', file: 'scenes/snowy-hearth-lodge/art/dormouse-quilt-nest/dormouse-quilt-nest.webp', x: 2800, y: 240, width: 160, height: 200, detail: 1}
]});

addLayers('snowy-hearth-lodge/grey-squirrel-book-reader', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-book-reader-shadow', file: 'scenes/snowy-hearth-lodge/art/grey-squirrel-book-reader/shadow.webp', x: 3125, y: 296, width: 190, height: 47, detail: 1},
  {id: 'grey-squirrel-book-reader', file: 'scenes/snowy-hearth-lodge/art/grey-squirrel-book-reader/grey-squirrel-book-reader.webp', x: 3120, y: 60, width: 200, height: 260, detail: 1}
]});

addLayers('snowy-hearth-lodge/harvestmouse-cushion-peak', {width: 4608, height: 3072, layers: [
  {id: 'harvestmouse-cushion-peak-shadow', file: 'scenes/snowy-hearth-lodge/art/harvestmouse-cushion-peak/shadow.webp', x: 3504, y: 461, width: 152, height: 38, detail: 1},
  {id: 'harvestmouse-cushion-peak', file: 'scenes/snowy-hearth-lodge/art/harvestmouse-cushion-peak/harvestmouse-cushion-peak.webp', x: 3500, y: 270, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/flying-squirrel-rafter-glide', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-rafter-glide-shadow', file: 'scenes/snowy-hearth-lodge/art/flying-squirrel-rafter-glide/shadow.webp', x: 3830, y: 358, width: 180, height: 45, detail: 1},
  {id: 'flying-squirrel-rafter-glide', file: 'scenes/snowy-hearth-lodge/art/flying-squirrel-rafter-glide/flying-squirrel-rafter-glide.webp', x: 3825, y: 130, width: 190, height: 250, detail: 1}
]});

addLayers('snowy-hearth-lodge/chipmunk-stained-glass', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-stained-glass-shadow', file: 'scenes/snowy-hearth-lodge/art/chipmunk-stained-glass/shadow.webp', x: 4210, y: 438, width: 180, height: 43, detail: 1},
  {id: 'chipmunk-stained-glass', file: 'scenes/snowy-hearth-lodge/art/chipmunk-stained-glass/chipmunk-stained-glass.webp', x: 4205, y: 220, width: 190, height: 240, detail: 1}
]});

addLayers('snowy-hearth-lodge/mole-candle-snuffer', {width: 4608, height: 3072, layers: [
  {id: 'mole-candle-snuffer-shadow', file: 'scenes/snowy-hearth-lodge/art/mole-candle-snuffer/shadow.webp', x: 2590, y: 698, width: 180, height: 45, detail: 1},
  {id: 'mole-candle-snuffer', file: 'scenes/snowy-hearth-lodge/art/mole-candle-snuffer/mole-candle-snuffer.webp', x: 2585, y: 470, width: 190, height: 250, detail: 1}
]});

addLayers('snowy-hearth-lodge/kestrel-dormer-lookout', {width: 4608, height: 3072, layers: [
  {id: 'kestrel-dormer-lookout-shadow', file: 'scenes/snowy-hearth-lodge/art/kestrel-dormer-lookout/shadow.webp', x: 3614, y: 718, width: 171, height: 45, detail: 1},
  {id: 'kestrel-dormer-lookout', file: 'scenes/snowy-hearth-lodge/art/kestrel-dormer-lookout/kestrel-dormer-lookout.webp', x: 3610, y: 490, width: 180, height: 250, detail: 1}
]});

addLayers('snowy-hearth-lodge/penguin-tiny-sled', {width: 4608, height: 3072, layers: [
  {id: 'penguin-tiny-sled-shadow', file: 'scenes/snowy-hearth-lodge/art/penguin-tiny-sled/shadow.webp', x: 3320, y: 1656, width: 200, height: 49, detail: 1},
  {id: 'penguin-tiny-sled', file: 'scenes/snowy-hearth-lodge/art/penguin-tiny-sled/penguin-tiny-sled.webp', x: 3315, y: 1410, width: 210, height: 270, detail: 1}
]});

addLayers('snowy-hearth-lodge/rabbit-pinecone-basket', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-pinecone-basket-shadow', file: 'scenes/snowy-hearth-lodge/art/rabbit-pinecone-basket/shadow.webp', x: 3580, y: 1495, width: 200, height: 50, detail: 1},
  {id: 'rabbit-pinecone-basket', file: 'scenes/snowy-hearth-lodge/art/rabbit-pinecone-basket/rabbit-pinecone-basket.webp', x: 3575, y: 1240, width: 210, height: 280, detail: 1}
]});

addLayers('snowy-hearth-lodge/deer-fawn-snow-bench', {width: 4608, height: 3072, layers: [
  {id: 'deer-fawn-snow-bench-shadow', file: 'scenes/snowy-hearth-lodge/art/deer-fawn-snow-bench/shadow.webp', x: 3866, y: 1751, width: 228, height: 58, detail: 1},
  {id: 'deer-fawn-snow-bench', file: 'scenes/snowy-hearth-lodge/art/deer-fawn-snow-bench/deer-fawn-snow-bench.webp', x: 3860, y: 1460, width: 240, height: 320, detail: 1}
]});

addLayers('snowy-hearth-lodge/racoon-cider-ladler', {width: 4608, height: 3072, layers: [
  {id: 'racoon-cider-ladler-shadow', file: 'scenes/snowy-hearth-lodge/art/racoon-cider-ladler/shadow.webp', x: 3176, y: 1934, width: 209, height: 52, detail: 1},
  {id: 'racoon-cider-ladler', file: 'scenes/snowy-hearth-lodge/art/racoon-cider-ladler/racoon-cider-ladler.webp', x: 3170, y: 1670, width: 220, height: 290, detail: 1}
]});

addLayers('snowy-hearth-lodge/woodchuck-sled-polisher', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-sled-polisher-shadow', file: 'scenes/snowy-hearth-lodge/art/woodchuck-sled-polisher/shadow.webp', x: 4171, y: 1853, width: 218, height: 54, detail: 1},
  {id: 'woodchuck-sled-polisher', file: 'scenes/snowy-hearth-lodge/art/woodchuck-sled-polisher/woodchuck-sled-polisher.webp', x: 4165, y: 1580, width: 230, height: 300, detail: 1}
]});

addLayers('snowy-hearth-lodge/possum-garland-hanger', {width: 4608, height: 3072, layers: [
  {id: 'possum-garland-hanger-shadow', file: 'scenes/snowy-hearth-lodge/art/possum-garland-hanger/shadow.webp', x: 3470, y: 2216, width: 180, height: 47, detail: 1},
  {id: 'possum-garland-hanger', file: 'scenes/snowy-hearth-lodge/art/possum-garland-hanger/possum-garland-hanger.webp', x: 3465, y: 1980, width: 190, height: 260, detail: 1}
]});

addLayers('snowy-hearth-lodge/tree-frog-icicle-watcher', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-icicle-watcher-shadow', file: 'scenes/snowy-hearth-lodge/art/tree-frog-icicle-watcher/shadow.webp', x: 3764, y: 2361, width: 152, height: 38, detail: 1},
  {id: 'tree-frog-icicle-watcher', file: 'scenes/snowy-hearth-lodge/art/tree-frog-icicle-watcher/tree-frog-icicle-watcher.webp', x: 3760, y: 2170, width: 160, height: 210, detail: 1}
]});

addLayers('snowy-hearth-lodge/ermine-snow-drifter', {width: 4608, height: 3072, layers: [
  {id: 'ermine-snow-drifter-shadow', file: 'scenes/snowy-hearth-lodge/art/ermine-snow-drifter/shadow.webp', x: 4079, y: 2500, width: 162, height: 41, detail: 1},
  {id: 'ermine-snow-drifter', file: 'scenes/snowy-hearth-lodge/art/ermine-snow-drifter/ermine-snow-drifter.webp', x: 4075, y: 2290, width: 170, height: 230, detail: 1}
]});

addLayers('snowy-hearth-lodge/canary-porch-singer', {width: 4608, height: 3072, layers: [
  {id: 'canary-porch-singer-shadow', file: 'scenes/snowy-hearth-lodge/art/canary-porch-singer/shadow.webp', x: 3244, y: 2660, width: 152, height: 40, detail: 1},
  {id: 'canary-porch-singer', file: 'scenes/snowy-hearth-lodge/art/canary-porch-singer/canary-porch-singer.webp', x: 3240, y: 2460, width: 160, height: 220, detail: 1}
]});
