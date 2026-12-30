// STAND-INS: clearly named stand-in shapes at the planned size,
// so Scene 15 (Mushroom Village) can be built and tested first.

addLayers('mushroom-village/floor', {width: 4608, height: 3072, layers: [
  {id: 'village', file: 'scenes/mushroom-village/art/floor/village.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('mushroom-village/post-chime', {width: 4608, height: 3072, layers: [
  {id: 'chime-weights', file: 'scenes/mushroom-village/art/post-chime/chime-weights.webp', x: 760, y: 1820, width: 160, height: 240, detail: 1},
  {id: 'chime-body', file: 'scenes/mushroom-village/art/post-chime/chime-body.webp', x: 620, y: 1600, width: 440, height: 480, detail: 1},
  {id: 'chime-doors-closed', file: 'scenes/mushroom-village/art/post-chime/chime-doors-closed.webp', x: 740, y: 1740, width: 200, height: 200, detail: 1},
  {id: 'chime-doors-open', file: 'scenes/mushroom-village/art/post-chime/chime-doors-open.webp', x: 710, y: 1740, width: 260, height: 200, detail: 1, visible: false},
  {id: 'chime-tick', file: 'scenes/mushroom-village/art/post-chime/chime-tick.webp', x: 740, y: 1740, width: 200, height: 200, detail: 1, visible: false},
  {id: 'chime-sparkles', file: 'scenes/mushroom-village/art/post-chime/chime-sparkles.webp', x: 710, y: 1720, width: 260, height: 220, detail: 1, visible: false},
  {id: 'scene-snail-parcel', file: 'scenes/mushroom-village/art/post-chime/scene-snail-parcel.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-frog-boat', file: 'scenes/mushroom-village/art/post-chime/scene-frog-boat.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-beetle-scroll', file: 'scenes/mushroom-village/art/post-chime/scene-beetle-scroll.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-mouse-glider', file: 'scenes/mushroom-village/art/post-chime/scene-mouse-glider.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-moth-horn', file: 'scenes/mushroom-village/art/post-chime/scene-moth-horn.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-hedgehog-buns', file: 'scenes/mushroom-village/art/post-chime/scene-hedgehog-buns.webp', x: 720, y: 1740, width: 240, height: 200, detail: 1, visible: false}
]});

addLayers('mushroom-village/spore-tower', {width: 4608, height: 3072, layers: [
  {id: 'spore-normal', file: 'scenes/mushroom-village/art/spore-tower/spore-normal.webp', x: 2120, y: 1350, width: 360, height: 300, detail: 1},
  {id: 'spore-glow', file: 'scenes/mushroom-village/art/spore-tower/spore-glow.webp', x: 2070, y: 1300, width: 460, height: 400, detail: 1, visible: false},
  {id: 'spore-sparkles', file: 'scenes/mushroom-village/art/spore-tower/spore-sparkles.webp', x: 2150, y: 1150, width: 300, height: 350, detail: 1, visible: false}
]});

addLayers('mushroom-village/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/mushroom-village/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/mushroom-village/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/mushroom-village/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-lamp', file: 'scenes/mushroom-village/art/pip/pip-lamp.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-lamp', file: 'scenes/mushroom-village/art/pip/prop-lamp.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('mushroom-village/sprout-mouse', {width: 4608, height: 3072, layers: [
  {id: 'sprout-patch', file: 'scenes/mushroom-village/art/sprout-mouse/patch.webp', x: 2200, y: 2250, width: 240, height: 120, detail: 1},
  {id: 'sprout-shadow', file: 'scenes/mushroom-village/art/sprout-mouse/shadow.webp', x: 2220, y: 2295, width: 200, height: 50, detail: 1},
  {id: 'sprout-mouse', file: 'scenes/mushroom-village/art/sprout-mouse/sprout-mouse.webp', x: 2210, y: 2070, width: 220, height: 250, detail: 1},
  {id: 'sprout-dance', file: 'scenes/mushroom-village/art/sprout-mouse/sprout-dance.webp', x: 2210, y: 2070, width: 220, height: 250, detail: 1, visible: false},
  {id: 'prop-can', file: 'scenes/mushroom-village/art/sprout-mouse/prop-can.webp', x: 2275, y: 2180, width: 90, height: 90, detail: 1, visible: false}
]});

addLayers('mushroom-village/sleepy-glow-worm', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-glow-worm-shadow', file: 'scenes/mushroom-village/art/sleepy-glow-worm/shadow.webp', x: 1305, y: 1342, width: 110, height: 35, detail: 1},
  {id: 'sleepy-glow-worm', file: 'scenes/mushroom-village/art/sleepy-glow-worm/sleepy-glow-worm.webp', x: 1300, y: 1260, width: 120, height: 100, detail: 1}
]});

addLayers('mushroom-village/velvet-caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'velvet-caterpillar-shadow', file: 'scenes/mushroom-village/art/velvet-caterpillar/shadow.webp', x: 3175, y: 1862, width: 130, height: 35, detail: 1},
  {id: 'velvet-caterpillar', file: 'scenes/mushroom-village/art/velvet-caterpillar/velvet-caterpillar.webp', x: 3170, y: 1770, width: 140, height: 110, detail: 1}
]});

addLayers('mushroom-village/finds', {width: 4608, height: 3072, layers: [
  {id: 'golden-mushroom-key', file: 'scenes/mushroom-village/art/finds/golden-mushroom-key.webp', x: 434, y: 994, width: 92, height: 92, detail: 1},
  {id: 'flour-dusted-whisk', file: 'scenes/mushroom-village/art/finds/flour-dusted-whisk.webp', x: 788, y: 1068, width: 104, height: 104, detail: 1},
  {id: 'clover-honey-dipper', file: 'scenes/mushroom-village/art/finds/clover-honey-dipper.webp', x: 1232, y: 912, width: 96, height: 96, detail: 1},
  {id: 'round-leaf-glasses', file: 'scenes/mushroom-village/art/finds/round-leaf-glasses.webp', x: 714, y: 1994, width: 92, height: 92, detail: 1},
  {id: 'wax-seal-stamp', file: 'scenes/mushroom-village/art/finds/wax-seal-stamp.webp', x: 374, y: 2074, width: 92, height: 92, detail: 1},
  {id: 'miniature-post-horn', file: 'scenes/mushroom-village/art/finds/miniature-post-horn.webp', x: 1172, y: 1932, width: 96, height: 96, detail: 1},
  {id: 'striped-seed-packet', file: 'scenes/mushroom-village/art/finds/striped-seed-packet.webp', x: 1872, y: 1792, width: 96, height: 96, detail: 1},
  {id: 'terracotta-pot-sprout', file: 'scenes/mushroom-village/art/finds/terracotta-pot-sprout.webp', x: 2368, y: 1768, width: 104, height: 104, detail: 1},
  {id: 'woven-market-basket', file: 'scenes/mushroom-village/art/finds/woven-market-basket.webp', x: 2108, y: 2228, width: 104, height: 104, detail: 1},
  {id: 'carved-driftwood-boat', file: 'scenes/mushroom-village/art/finds/carved-driftwood-boat.webp', x: 3426, y: 1866, width: 108, height: 108, detail: 1},
  {id: 'polished-river-pebble', file: 'scenes/mushroom-village/art/finds/polished-river-pebble.webp', x: 3834, y: 1914, width: 92, height: 92, detail: 1},
  {id: 'mother-of-pearl-shell', file: 'scenes/mushroom-village/art/finds/mother-of-pearl-shell.webp', x: 3512, y: 2312, width: 96, height: 96, detail: 1},
  {id: 'crescent-moon-lantern', file: 'scenes/mushroom-village/art/finds/crescent-moon-lantern.webp', x: 1990, y: 330, width: 100, height: 100, detail: 1},
  {id: 'brass-star-telescope', file: 'scenes/mushroom-village/art/finds/brass-star-telescope.webp', x: 3312, y: 572, width: 96, height: 96, detail: 1},
  {id: 'knitted-spore-cap', file: 'scenes/mushroom-village/art/finds/knitted-spore-cap.webp', x: 3832, y: 612, width: 96, height: 96, detail: 1},
  {id: 'carved-wooden-spatula', file: 'scenes/mushroom-village/art/finds/carved-wooden-spatula.webp', x: 636, y: 916, width: 88, height: 88, detail: 1},
  {id: 'curled-ribbon-spool', file: 'scenes/mushroom-village/art/finds/curled-ribbon-spool.webp', x: 978, y: 2198, width: 84, height: 84, detail: 1},
  {id: 'painted-clay-shingle', file: 'scenes/mushroom-village/art/finds/painted-clay-shingle.webp', x: 2434, y: 2194, width: 92, height: 92, detail: 1},
  {id: 'floating-willow-leaf', file: 'scenes/mushroom-village/art/finds/floating-willow-leaf.webp', x: 3672, y: 2312, width: 96, height: 96, detail: 1},
  {id: 'glowing-acorn-pendant', file: 'scenes/mushroom-village/art/finds/glowing-acorn-pendant.webp', x: 2874, y: 574, width: 92, height: 92, detail: 1}
]});

addLayers('mushroom-village/hedgehog-baker', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-baker-shadow', file: 'scenes/mushroom-village/art/hedgehog-baker/shadow.webp', x: 497, y: 914, width: 247, height: 52, detail: 1},
  {id: 'hedgehog-baker', file: 'scenes/mushroom-village/art/hedgehog-baker/hedgehog-baker.webp', x: 490, y: 650, width: 260, height: 290, detail: 1}
]});

addLayers('mushroom-village/badger-acorns', {width: 4608, height: 3072, layers: [
  {id: 'badger-acorns-shadow', file: 'scenes/mushroom-village/art/badger-acorns/shadow.webp', x: 287, y: 752, width: 266, height: 57, detail: 1},
  {id: 'badger-acorns', file: 'scenes/mushroom-village/art/badger-acorns/badger-acorns.webp', x: 280, y: 460, width: 280, height: 320, detail: 1}
]});

addLayers('mushroom-village/dormouse-pretzel-twister', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-pretzel-twister-shadow', file: 'scenes/mushroom-village/art/dormouse-pretzel-twister/shadow.webp', x: 835, y: 842, width: 171, height: 37, detail: 1},
  {id: 'dormouse-pretzel-twister', file: 'scenes/mushroom-village/art/dormouse-pretzel-twister/dormouse-pretzel-twister.webp', x: 830, y: 650, width: 180, height: 210, detail: 1}
]});

addLayers('mushroom-village/chipmunk-flour-sifter', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-flour-sifter-shadow', file: 'scenes/mushroom-village/art/chipmunk-flour-sifter/shadow.webp', x: 265, y: 1099, width: 190, height: 43, detail: 1},
  {id: 'chipmunk-flour-sifter', file: 'scenes/mushroom-village/art/chipmunk-flour-sifter/chipmunk-flour-sifter.webp', x: 260, y: 880, width: 200, height: 240, detail: 1}
]});

addLayers('mushroom-village/woodmouse-honey-pot', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-honey-pot-shadow', file: 'scenes/mushroom-village/art/woodmouse-honey-pot/shadow.webp', x: 1070, y: 1021, width: 180, height: 39, detail: 1},
  {id: 'woodmouse-honey-pot', file: 'scenes/mushroom-village/art/woodmouse-honey-pot/woodmouse-honey-pot.webp', x: 1065, y: 820, width: 190, height: 220, detail: 1}
]});

addLayers('mushroom-village/robin-pastry-pecker', {width: 4608, height: 3072, layers: [
  {id: 'robin-pastry-pecker-shadow', file: 'scenes/mushroom-village/art/robin-pastry-pecker/shadow.webp', x: 695, y: 1201, width: 171, height: 39, detail: 1},
  {id: 'robin-pastry-pecker', file: 'scenes/mushroom-village/art/robin-pastry-pecker/robin-pastry-pecker.webp', x: 690, y: 1000, width: 180, height: 220, detail: 1}
]});

addLayers('mushroom-village/otter-dough-kneader', {width: 4608, height: 3072, layers: [
  {id: 'otter-dough-kneader-shadow', file: 'scenes/mushroom-village/art/otter-dough-kneader/shadow.webp', x: 846, y: 1315, width: 228, height: 50, detail: 1},
  {id: 'otter-dough-kneader', file: 'scenes/mushroom-village/art/otter-dough-kneader/otter-dough-kneader.webp', x: 840, y: 1060, width: 240, height: 280, detail: 1}
]});

addLayers('mushroom-village/shrew-berry-tart-stacker', {width: 4608, height: 3072, layers: [
  {id: 'shrew-berry-tart-stacker-shadow', file: 'scenes/mushroom-village/art/shrew-berry-tart-stacker/shadow.webp', x: 1155, y: 822, width: 171, height: 37, detail: 1},
  {id: 'shrew-berry-tart-stacker', file: 'scenes/mushroom-village/art/shrew-berry-tart-stacker/shrew-berry-tart-stacker.webp', x: 1150, y: 630, width: 180, height: 210, detail: 1}
]});

addLayers('mushroom-village/skunk-baker-apron', {width: 4608, height: 3072, layers: [
  {id: 'skunk-baker-apron-shadow', file: 'scenes/mushroom-village/art/skunk-baker-apron/shadow.webp', x: 411, y: 1336, width: 218, height: 48, detail: 1},
  {id: 'skunk-baker-apron', file: 'scenes/mushroom-village/art/skunk-baker-apron/skunk-baker-apron.webp', x: 405, y: 1090, width: 230, height: 270, detail: 1}
]});

addLayers('mushroom-village/frog-postman', {width: 4608, height: 3072, layers: [
  {id: 'frog-postman-shadow', file: 'scenes/mushroom-village/art/frog-postman/shadow.webp', x: 576, y: 1757, width: 209, height: 46, detail: 1},
  {id: 'frog-postman', file: 'scenes/mushroom-village/art/frog-postman/frog-postman.webp', x: 570, y: 1520, width: 220, height: 260, detail: 1}
]});

addLayers('mushroom-village/snail-house-plant', {width: 4608, height: 3072, layers: [
  {id: 'snail-house-plant-shadow', file: 'scenes/mushroom-village/art/snail-house-plant/shadow.webp', x: 971, y: 1662, width: 218, height: 36, detail: 1},
  {id: 'snail-house-plant', file: 'scenes/mushroom-village/art/snail-house-plant/snail-house-plant.webp', x: 965, y: 1480, width: 230, height: 200, detail: 1}
]});

addLayers('mushroom-village/mole-stamp-canceler', {width: 4608, height: 3072, layers: [
  {id: 'mole-stamp-canceler-shadow', file: 'scenes/mushroom-village/art/mole-stamp-canceler/shadow.webp', x: 381, y: 1938, width: 199, height: 45, detail: 1},
  {id: 'mole-stamp-canceler', file: 'scenes/mushroom-village/art/mole-stamp-canceler/mole-stamp-canceler.webp', x: 375, y: 1710, width: 210, height: 250, detail: 1}
]});

addLayers('mushroom-village/chipmunk-letter-sorter', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-letter-sorter-shadow', file: 'scenes/mushroom-village/art/chipmunk-letter-sorter/shadow.webp', x: 825, y: 2059, width: 190, height: 43, detail: 1},
  {id: 'chipmunk-letter-sorter', file: 'scenes/mushroom-village/art/chipmunk-letter-sorter/chipmunk-letter-sorter.webp', x: 820, y: 1840, width: 200, height: 240, detail: 1}
]});

addLayers('mushroom-village/woodchuck-parcel-tier', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-parcel-tier-shadow', file: 'scenes/mushroom-village/art/woodchuck-parcel-tier/shadow.webp', x: 242, y: 2213, width: 237, height: 54, detail: 1},
  {id: 'woodchuck-parcel-tier', file: 'scenes/mushroom-village/art/woodchuck-parcel-tier/woodchuck-parcel-tier.webp', x: 235, y: 1940, width: 250, height: 300, detail: 1}
]});

addLayers('mushroom-village/grey-squirrel-pouch', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-pouch-shadow', file: 'scenes/mushroom-village/art/grey-squirrel-pouch/shadow.webp', x: 1136, y: 2137, width: 209, height: 46, detail: 1},
  {id: 'grey-squirrel-pouch', file: 'scenes/mushroom-village/art/grey-squirrel-pouch/grey-squirrel-pouch.webp', x: 1130, y: 1900, width: 220, height: 260, detail: 1}
]});

addLayers('mushroom-village/dormouse-mail-scale', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-mail-scale-shadow', file: 'scenes/mushroom-village/art/dormouse-mail-scale/shadow.webp', x: 535, y: 2422, width: 171, height: 37, detail: 1},
  {id: 'dormouse-mail-scale', file: 'scenes/mushroom-village/art/dormouse-mail-scale/dormouse-mail-scale.webp', x: 530, y: 2230, width: 180, height: 210, detail: 1}
]});

addLayers('mushroom-village/fieldmouse-wax-melter', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-wax-melter-shadow', file: 'scenes/mushroom-village/art/fieldmouse-wax-melter/shadow.webp', x: 930, y: 2541, width: 180, height: 39, detail: 1},
  {id: 'fieldmouse-wax-melter', file: 'scenes/mushroom-village/art/fieldmouse-wax-melter/fieldmouse-wax-melter.webp', x: 925, y: 2340, width: 190, height: 220, detail: 1}
]});

addLayers('mushroom-village/pigeon-post-perch', {width: 4608, height: 3072, layers: [
  {id: 'pigeon-post-perch-shadow', file: 'scenes/mushroom-village/art/pigeon-post-perch/shadow.webp', x: 1261, y: 1859, width: 199, height: 43, detail: 1},
  {id: 'pigeon-post-perch', file: 'scenes/mushroom-village/art/pigeon-post-perch/pigeon-post-perch.webp', x: 1255, y: 1640, width: 210, height: 240, detail: 1}
]});

addLayers('mushroom-village/mole-gardener', {width: 4608, height: 3072, layers: [
  {id: 'mole-gardener-shadow', file: 'scenes/mushroom-village/art/mole-gardener/shadow.webp', x: 1676, y: 1698, width: 209, height: 45, detail: 1},
  {id: 'mole-gardener', file: 'scenes/mushroom-village/art/mole-gardener/mole-gardener.webp', x: 1670, y: 1470, width: 220, height: 250, detail: 1}
]});

addLayers('mushroom-village/rabbit-berries', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-berries-shadow', file: 'scenes/mushroom-village/art/rabbit-berries/shadow.webp', x: 2131, y: 1655, width: 218, height: 50, detail: 1},
  {id: 'rabbit-berries', file: 'scenes/mushroom-village/art/rabbit-berries/rabbit-berries.webp', x: 2125, y: 1400, width: 230, height: 280, detail: 1}
]});

addLayers('mushroom-village/fieldmouse-pumpkin-cart', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-pumpkin-cart-shadow', file: 'scenes/mushroom-village/art/fieldmouse-pumpkin-cart/shadow.webp', x: 2566, y: 1761, width: 228, height: 39, detail: 1},
  {id: 'fieldmouse-pumpkin-cart', file: 'scenes/mushroom-village/art/fieldmouse-pumpkin-cart/fieldmouse-pumpkin-cart.webp', x: 2560, y: 1560, width: 240, height: 220, detail: 1}
]});

addLayers('mushroom-village/raccoon-lantern-lighter', {width: 4608, height: 3072, layers: [
  {id: 'raccoon-lantern-lighter-shadow', file: 'scenes/mushroom-village/art/raccoon-lantern-lighter/shadow.webp', x: 1562, y: 2014, width: 237, height: 52, detail: 1},
  {id: 'raccoon-lantern-lighter', file: 'scenes/mushroom-village/art/raccoon-lantern-lighter/raccoon-lantern-lighter.webp', x: 1555, y: 1750, width: 250, height: 290, detail: 1}
]});

addLayers('mushroom-village/hedgehog-spore-spice', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-spore-spice-shadow', file: 'scenes/mushroom-village/art/hedgehog-spore-spice/shadow.webp', x: 1956, y: 2098, width: 209, height: 45, detail: 1},
  {id: 'hedgehog-spore-spice', file: 'scenes/mushroom-village/art/hedgehog-spore-spice/hedgehog-spore-spice.webp', x: 1950, y: 1870, width: 220, height: 250, detail: 1}
]});

addLayers('mushroom-village/beaver-mushroom-carver', {width: 4608, height: 3072, layers: [
  {id: 'beaver-mushroom-carver-shadow', file: 'scenes/mushroom-village/art/beaver-mushroom-carver/shadow.webp', x: 2437, y: 2053, width: 247, height: 54, detail: 1},
  {id: 'beaver-mushroom-carver', file: 'scenes/mushroom-village/art/beaver-mushroom-carver/beaver-mushroom-carver.webp', x: 2430, y: 1780, width: 260, height: 300, detail: 1}
]});

addLayers('mushroom-village/toad-market-inspector', {width: 4608, height: 3072, layers: [
  {id: 'toad-market-inspector-shadow', file: 'scenes/mushroom-village/art/toad-market-inspector/shadow.webp', x: 1702, y: 2497, width: 237, height: 46, detail: 1},
  {id: 'toad-market-inspector', file: 'scenes/mushroom-village/art/toad-market-inspector/toad-market-inspector.webp', x: 1695, y: 2260, width: 250, height: 260, detail: 1}
]});

addLayers('mushroom-village/ferret-ribbon-merchant', {width: 4608, height: 3072, layers: [
  {id: 'ferret-ribbon-merchant-shadow', file: 'scenes/mushroom-village/art/ferret-ribbon-merchant/shadow.webp', x: 2131, y: 2594, width: 218, height: 52, detail: 1},
  {id: 'ferret-ribbon-merchant', file: 'scenes/mushroom-village/art/ferret-ribbon-merchant/ferret-ribbon-merchant.webp', x: 2125, y: 2330, width: 230, height: 290, detail: 1}
]});

addLayers('mushroom-village/harvestmouse-thimble-merchant', {width: 4608, height: 3072, layers: [
  {id: 'harvestmouse-thimble-merchant-shadow', file: 'scenes/mushroom-village/art/harvestmouse-thimble-merchant/shadow.webp', x: 2555, y: 2542, width: 171, height: 37, detail: 1},
  {id: 'harvestmouse-thimble-merchant', file: 'scenes/mushroom-village/art/harvestmouse-thimble-merchant/harvestmouse-thimble-merchant.webp', x: 2550, y: 2350, width: 180, height: 210, detail: 1}
]});

addLayers('mushroom-village/bullfrog-pad-sitter', {width: 4608, height: 3072, layers: [
  {id: 'bullfrog-pad-sitter-shadow', file: 'scenes/mushroom-village/art/bullfrog-pad-sitter/shadow.webp', x: 3152, y: 1755, width: 256, height: 50, detail: 1},
  {id: 'bullfrog-pad-sitter', file: 'scenes/mushroom-village/art/bullfrog-pad-sitter/bullfrog-pad-sitter.webp', x: 3145, y: 1500, width: 270, height: 280, detail: 1}
]});

addLayers('mushroom-village/newt-reed-painter', {width: 4608, height: 3072, layers: [
  {id: 'newt-reed-painter-shadow', file: 'scenes/mushroom-village/art/newt-reed-painter/shadow.webp', x: 3585, y: 1660, width: 190, height: 41, detail: 1},
  {id: 'newt-reed-painter', file: 'scenes/mushroom-village/art/newt-reed-painter/newt-reed-painter.webp', x: 3580, y: 1450, width: 200, height: 230, detail: 1}
]});

addLayers('mushroom-village/dragonfly-dew-sipper', {width: 4608, height: 3072, layers: [
  {id: 'dragonfly-dew-sipper-shadow', file: 'scenes/mushroom-village/art/dragonfly-dew-sipper/shadow.webp', x: 4011, y: 1701, width: 218, height: 39, detail: 1},
  {id: 'dragonfly-dew-sipper', file: 'scenes/mushroom-village/art/dragonfly-dew-sipper/dragonfly-dew-sipper.webp', x: 4005, y: 1500, width: 230, height: 220, detail: 1}
]});

addLayers('mushroom-village/turtle-sunbather', {width: 4608, height: 3072, layers: [
  {id: 'turtle-sunbather-shadow', file: 'scenes/mushroom-village/art/turtle-sunbather/shadow.webp', x: 3237, y: 2099, width: 247, height: 43, detail: 1},
  {id: 'turtle-sunbather', file: 'scenes/mushroom-village/art/turtle-sunbather/turtle-sunbather.webp', x: 3230, y: 1880, width: 260, height: 240, detail: 1}
]});

addLayers('mushroom-village/water-shrew-diver', {width: 4608, height: 3072, layers: [
  {id: 'water-shrew-diver-shadow', file: 'scenes/mushroom-village/art/water-shrew-diver/shadow.webp', x: 3670, y: 2021, width: 180, height: 39, detail: 1},
  {id: 'water-shrew-diver', file: 'scenes/mushroom-village/art/water-shrew-diver/water-shrew-diver.webp', x: 3665, y: 1820, width: 190, height: 220, detail: 1}
]});

addLayers('mushroom-village/tree-frog-flute', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-flute-shadow', file: 'scenes/mushroom-village/art/tree-frog-flute/shadow.webp', x: 4150, y: 2080, width: 180, height: 41, detail: 1},
  {id: 'tree-frog-flute', file: 'scenes/mushroom-village/art/tree-frog-flute/tree-frog-flute.webp', x: 4145, y: 1870, width: 190, height: 230, detail: 1}
]});

addLayers('mushroom-village/duckling-waterlily-ride', {width: 4608, height: 3072, layers: [
  {id: 'duckling-waterlily-ride-shadow', file: 'scenes/mushroom-village/art/duckling-waterlily-ride/shadow.webp', x: 3221, y: 2501, width: 199, height: 39, detail: 1},
  {id: 'duckling-waterlily-ride', file: 'scenes/mushroom-village/art/duckling-waterlily-ride/duckling-waterlily-ride.webp', x: 3215, y: 2300, width: 210, height: 220, detail: 1}
]});

addLayers('mushroom-village/crayfish-pebble-collector', {width: 4608, height: 3072, layers: [
  {id: 'crayfish-pebble-collector-shadow', file: 'scenes/mushroom-village/art/crayfish-pebble-collector/shadow.webp', x: 3616, y: 2543, width: 209, height: 34, detail: 1},
  {id: 'crayfish-pebble-collector', file: 'scenes/mushroom-village/art/crayfish-pebble-collector/crayfish-pebble-collector.webp', x: 3610, y: 2370, width: 220, height: 190, detail: 1}
]});

addLayers('mushroom-village/kingfisher-reeds', {width: 4608, height: 3072, layers: [
  {id: 'kingfisher-reeds-shadow', file: 'scenes/mushroom-village/art/kingfisher-reeds/shadow.webp', x: 4061, y: 2456, width: 199, height: 48, detail: 1},
  {id: 'kingfisher-reeds', file: 'scenes/mushroom-village/art/kingfisher-reeds/kingfisher-reeds.webp', x: 4055, y: 2210, width: 210, height: 270, detail: 1}
]});

addLayers('mushroom-village/owl-lantern', {width: 4608, height: 3072, layers: [
  {id: 'owl-lantern-shadow', file: 'scenes/mushroom-village/art/owl-lantern/shadow.webp', x: 1657, y: 453, width: 247, height: 55, detail: 1},
  {id: 'owl-lantern', file: 'scenes/mushroom-village/art/owl-lantern/owl-lantern.webp', x: 1650, y: 170, width: 260, height: 310, detail: 1}
]});

addLayers('mushroom-village/bat-tiny-lantern', {width: 4608, height: 3072, layers: [
  {id: 'bat-tiny-lantern-shadow', file: 'scenes/mushroom-village/art/bat-tiny-lantern/shadow.webp', x: 2145, y: 500, width: 190, height: 41, detail: 1},
  {id: 'bat-tiny-lantern', file: 'scenes/mushroom-village/art/bat-tiny-lantern/bat-tiny-lantern.webp', x: 2140, y: 290, width: 200, height: 230, detail: 1}
]});

addLayers('mushroom-village/flying-squirrel-glider', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-glider-shadow', file: 'scenes/mushroom-village/art/flying-squirrel-glider/shadow.webp', x: 2611, y: 418, width: 218, height: 45, detail: 1},
  {id: 'flying-squirrel-glider', file: 'scenes/mushroom-village/art/flying-squirrel-glider/flying-squirrel-glider.webp', x: 2605, y: 190, width: 230, height: 250, detail: 1}
]});

addLayers('mushroom-village/grey-squirrel-chimney-sweep', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-chimney-sweep-shadow', file: 'scenes/mushroom-village/art/grey-squirrel-chimney-sweep/shadow.webp', x: 3136, y: 397, width: 209, height: 46, detail: 1},
  {id: 'grey-squirrel-chimney-sweep', file: 'scenes/mushroom-village/art/grey-squirrel-chimney-sweep/grey-squirrel-chimney-sweep.webp', x: 3130, y: 160, width: 220, height: 260, detail: 1}
]});

addLayers('mushroom-village/woodmouse-weather-vane', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-weather-vane-shadow', file: 'scenes/mushroom-village/art/woodmouse-weather-vane/shadow.webp', x: 3550, y: 481, width: 180, height: 39, detail: 1},
  {id: 'woodmouse-weather-vane', file: 'scenes/mushroom-village/art/woodmouse-weather-vane/woodmouse-weather-vane.webp', x: 3545, y: 280, width: 190, height: 220, detail: 1}
]});

addLayers('mushroom-village/dormouse-hammock-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-hammock-sleeper-shadow', file: 'scenes/mushroom-village/art/dormouse-hammock-sleeper/shadow.webp', x: 3966, y: 442, width: 228, height: 36, detail: 1},
  {id: 'dormouse-hammock-sleeper', file: 'scenes/mushroom-village/art/dormouse-hammock-sleeper/dormouse-hammock-sleeper.webp', x: 3960, y: 260, width: 240, height: 200, detail: 1}
]});

addLayers('mushroom-village/chipmunk-stargazer', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-stargazer-shadow', file: 'scenes/mushroom-village/art/chipmunk-stargazer/shadow.webp', x: 2985, y: 799, width: 190, height: 43, detail: 1},
  {id: 'chipmunk-stargazer', file: 'scenes/mushroom-village/art/chipmunk-stargazer/chipmunk-stargazer.webp', x: 2980, y: 580, width: 200, height: 240, detail: 1}
]});

addLayers('mushroom-village/possum-cap-climber', {width: 4608, height: 3072, layers: [
  {id: 'possum-cap-climber-shadow', file: 'scenes/mushroom-village/art/possum-cap-climber/shadow.webp', x: 3451, y: 857, width: 218, height: 46, detail: 1},
  {id: 'possum-cap-climber', file: 'scenes/mushroom-village/art/possum-cap-climber/possum-cap-climber.webp', x: 3445, y: 620, width: 230, height: 260, detail: 1}
]});

addLayers('mushroom-village/canary-dormer-singer', {width: 4608, height: 3072, layers: [
  {id: 'canary-dormer-singer-shadow', file: 'scenes/mushroom-village/art/canary-dormer-singer/shadow.webp', x: 3935, y: 841, width: 171, height: 39, detail: 1},
  {id: 'canary-dormer-singer', file: 'scenes/mushroom-village/art/canary-dormer-singer/canary-dormer-singer.webp', x: 3930, y: 640, width: 180, height: 220, detail: 1}
]});

addLayers('mushroom-village/small', {width: 4608, height: 3072, layers: [
  {id: 'golden-mushroom-key', file: 'scenes/mushroom-village/art/small/golden-mushroom-key.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'flour-dusted-whisk', file: 'scenes/mushroom-village/art/small/flour-dusted-whisk.webp', x: 0, y: 0, width: 104, height: 104, detail: 1},
  {id: 'clover-honey-dipper', file: 'scenes/mushroom-village/art/small/clover-honey-dipper.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'round-leaf-glasses', file: 'scenes/mushroom-village/art/small/round-leaf-glasses.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'wax-seal-stamp', file: 'scenes/mushroom-village/art/small/wax-seal-stamp.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'miniature-post-horn', file: 'scenes/mushroom-village/art/small/miniature-post-horn.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'striped-seed-packet', file: 'scenes/mushroom-village/art/small/striped-seed-packet.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'terracotta-pot-sprout', file: 'scenes/mushroom-village/art/small/terracotta-pot-sprout.webp', x: 0, y: 0, width: 104, height: 104, detail: 1},
  {id: 'woven-market-basket', file: 'scenes/mushroom-village/art/small/woven-market-basket.webp', x: 0, y: 0, width: 104, height: 104, detail: 1},
  {id: 'carved-driftwood-boat', file: 'scenes/mushroom-village/art/small/carved-driftwood-boat.webp', x: 0, y: 0, width: 108, height: 108, detail: 1},
  {id: 'polished-river-pebble', file: 'scenes/mushroom-village/art/small/polished-river-pebble.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'mother-of-pearl-shell', file: 'scenes/mushroom-village/art/small/mother-of-pearl-shell.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'crescent-moon-lantern', file: 'scenes/mushroom-village/art/small/crescent-moon-lantern.webp', x: 0, y: 0, width: 100, height: 100, detail: 1},
  {id: 'brass-star-telescope', file: 'scenes/mushroom-village/art/small/brass-star-telescope.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'knitted-spore-cap', file: 'scenes/mushroom-village/art/small/knitted-spore-cap.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'spore-pin', file: 'scenes/mushroom-village/art/small/spore-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}
]});
