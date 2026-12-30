// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 17 can be built and tested first.

addLayers('autumn-orchard-barn/floor', {width: 4608, height: 3072, layers: [
  {id: 'barn', file: 'scenes/autumn-orchard-barn/art/floor/barn.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('autumn-orchard-barn/apple-press-mill', {width: 4608, height: 3072, layers: [
  {id: 'press-bells', file: 'scenes/autumn-orchard-barn/art/mill/press-bells.webp', x: 760, y: 1740, width: 160, height: 240, detail: 1},
  {id: 'press-body', file: 'scenes/autumn-orchard-barn/art/mill/press-body.webp', x: 620, y: 1520, width: 440, height: 480, detail: 1},
  {id: 'press-shutters-closed', file: 'scenes/autumn-orchard-barn/art/mill/press-shutters-closed.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1},
  {id: 'press-shutters-open', file: 'scenes/autumn-orchard-barn/art/mill/press-shutters-open.webp', x: 710, y: 1660, width: 260, height: 200, detail: 1, visible: false},
  {id: 'press-wheel-spin', file: 'scenes/autumn-orchard-barn/art/mill/press-wheel-spin.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1, visible: false},
  {id: 'press-sparkles', file: 'scenes/autumn-orchard-barn/art/mill/press-sparkles.webp', x: 710, y: 1640, width: 260, height: 220, detail: 1, visible: false},
  {id: 'scene-bear-press', file: 'scenes/autumn-orchard-barn/art/mill/scene-bear-press.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-rabbit-pie', file: 'scenes/autumn-orchard-barn/art/mill/scene-rabbit-pie.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-hedgehog-apples', file: 'scenes/autumn-orchard-barn/art/mill/scene-hedgehog-apples.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-frog-cider', file: 'scenes/autumn-orchard-barn/art/mill/scene-frog-cider.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-owl-perch', file: 'scenes/autumn-orchard-barn/art/mill/scene-owl-perch.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-fox-cider-jug', file: 'scenes/autumn-orchard-barn/art/mill/scene-fox-cider-jug.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false}
]});

addLayers('autumn-orchard-barn/maple-canopy', {width: 4608, height: 3072, layers: [
  {id: 'maple-normal', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-normal.webp', x: 2120, y: 1350, width: 360, height: 300, detail: 1},
  {id: 'maple-glow', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-glow.webp', x: 2070, y: 1300, width: 460, height: 400, detail: 1, visible: false},
  {id: 'maple-sparkles', file: 'scenes/autumn-orchard-barn/art/maple-canopy/maple-sparkles.webp', x: 2150, y: 1150, width: 300, height: 350, detail: 1, visible: false}
]});

addLayers('autumn-orchard-barn/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/autumn-orchard-barn/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/autumn-orchard-barn/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/autumn-orchard-barn/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-cider-mug', file: 'scenes/autumn-orchard-barn/art/pip/pip-cider-mug.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-cider-mug', file: 'scenes/autumn-orchard-barn/art/pip/prop-cider-mug.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('autumn-orchard-barn/rusty-fox', {width: 4608, height: 3072, layers: [
  {id: 'rusty-blanket', file: 'scenes/autumn-orchard-barn/art/rusty/blanket.webp', x: 2200, y: 2250, width: 240, height: 120, detail: 1},
  {id: 'rusty-shadow', file: 'scenes/autumn-orchard-barn/art/rusty/shadow.webp', x: 2210, y: 2295, width: 220, height: 55, detail: 1},
  {id: 'rusty-fox', file: 'scenes/autumn-orchard-barn/art/rusty/rusty-fox.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'rusty-dance', file: 'scenes/autumn-orchard-barn/art/rusty/rusty-dance.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'prop-cider-jug', file: 'scenes/autumn-orchard-barn/art/rusty/prop-cider-jug.webp', x: 2275, y: 2180, width: 90, height: 90, detail: 1, visible: false}
]});

addLayers('autumn-orchard-barn/sleepy-field-cricket', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-field-cricket-shadow', file: 'scenes/autumn-orchard-barn/art/sleepy-cricket/shadow.webp', x: 1310, y: 1345, width: 100, height: 30, detail: 1},
  {id: 'sleepy-field-cricket', file: 'scenes/autumn-orchard-barn/art/sleepy-cricket/sleepy-field-cricket.webp', x: 1305, y: 1270, width: 110, height: 90, detail: 1}
]});

addLayers('autumn-orchard-barn/fuzzy-harvest-caterpillar', {width: 4608, height: 3072, layers: [
  {id: 'fuzzy-harvest-caterpillar-shadow', file: 'scenes/autumn-orchard-barn/art/fuzzy-caterpillar/shadow.webp', x: 3185, y: 1862, width: 110, height: 35, detail: 1},
  {id: 'fuzzy-harvest-caterpillar', file: 'scenes/autumn-orchard-barn/art/fuzzy-caterpillar/fuzzy-harvest-caterpillar.webp', x: 3180, y: 1780, width: 120, height: 100, detail: 1}
]});

addLayers('autumn-orchard-barn/finds', {width: 4608, height: 3072, layers: [
  {id: 'wooden-apple-scoop', file: 'scenes/autumn-orchard-barn/art/finds/wooden-apple-scoop.webp', x: 712, y: 992, width: 96, height: 96, detail: 1},
  {id: 'carved-branch-ladder', file: 'scenes/autumn-orchard-barn/art/finds/carved-branch-ladder.webp', x: 1074, y: 914, width: 92, height: 92, detail: 1},
  {id: 'enamel-fruit-picker', file: 'scenes/autumn-orchard-barn/art/finds/enamel-fruit-picker.webp', x: 394, y: 1194, width: 92, height: 92, detail: 1},
  {id: 'golden-orchard-key', file: 'scenes/autumn-orchard-barn/art/finds/golden-orchard-key.webp', x: 1732, y: 1632, width: 96, height: 96, detail: 1},
  {id: 'brass-barn-horseshoe', file: 'scenes/autumn-orchard-barn/art/finds/brass-barn-horseshoe.webp', x: 2194, y: 1674, width: 92, height: 92, detail: 1},
  {id: 'hand-knit-wool-mittens', file: 'scenes/autumn-orchard-barn/art/finds/hand-knit-wool-mittens.webp', x: 2634, y: 1794, width: 92, height: 92, detail: 1},
  {id: 'striped-cider-packet', file: 'scenes/autumn-orchard-barn/art/finds/striped-cider-packet.webp', x: 1732, y: 2312, width: 96, height: 96, detail: 1},
  {id: 'carved-oak-press-spigot', file: 'scenes/autumn-orchard-barn/art/finds/carved-oak-press-spigot.webp', x: 2194, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'copper-cider-mug', file: 'scenes/autumn-orchard-barn/art/finds/copper-cider-mug.webp', x: 2594, y: 2234, width: 92, height: 92, detail: 1},
  {id: 'painted-acorn-whistle', file: 'scenes/autumn-orchard-barn/art/finds/painted-acorn-whistle.webp', x: 3234, y: 514, width: 92, height: 92, detail: 1},
  {id: 'rustic-twine-spool', file: 'scenes/autumn-orchard-barn/art/finds/rustic-twine-spool.webp', x: 3674, y: 594, width: 92, height: 92, detail: 1},
  {id: 'miniature-wheelbarrow', file: 'scenes/autumn-orchard-barn/art/finds/miniature-wheelbarrow.webp', x: 4112, y: 472, width: 96, height: 96, detail: 1},
  {id: 'crescent-moon-hay-lantern', file: 'scenes/autumn-orchard-barn/art/finds/crescent-moon-hay-lantern.webp', x: 3230, y: 2270, width: 100, height: 100, detail: 1},
  {id: 'cinnamon-sugar-shaker', file: 'scenes/autumn-orchard-barn/art/finds/cinnamon-sugar-shaker.webp', x: 3714, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'checkered-harvest-basket', file: 'scenes/autumn-orchard-barn/art/finds/checkered-harvest-basket.webp', x: 4152, y: 2312, width: 96, height: 96, detail: 1}
]});

addLayers('autumn-orchard-barn/small', {width: 4608, height: 3072, layers: [
  {id: 'wooden-apple-scoop', file: 'scenes/autumn-orchard-barn/art/small/wooden-apple-scoop.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'carved-branch-ladder', file: 'scenes/autumn-orchard-barn/art/small/carved-branch-ladder.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'enamel-fruit-picker', file: 'scenes/autumn-orchard-barn/art/small/enamel-fruit-picker.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'golden-orchard-key', file: 'scenes/autumn-orchard-barn/art/small/golden-orchard-key.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'brass-barn-horseshoe', file: 'scenes/autumn-orchard-barn/art/small/brass-barn-horseshoe.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'hand-knit-wool-mittens', file: 'scenes/autumn-orchard-barn/art/small/hand-knit-wool-mittens.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'striped-cider-packet', file: 'scenes/autumn-orchard-barn/art/small/striped-cider-packet.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'carved-oak-press-spigot', file: 'scenes/autumn-orchard-barn/art/small/carved-oak-press-spigot.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'copper-cider-mug', file: 'scenes/autumn-orchard-barn/art/small/copper-cider-mug.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'painted-acorn-whistle', file: 'scenes/autumn-orchard-barn/art/small/painted-acorn-whistle.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'rustic-twine-spool', file: 'scenes/autumn-orchard-barn/art/small/rustic-twine-spool.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'miniature-wheelbarrow', file: 'scenes/autumn-orchard-barn/art/small/miniature-wheelbarrow.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'crescent-moon-hay-lantern', file: 'scenes/autumn-orchard-barn/art/small/crescent-moon-hay-lantern.webp', x: 0, y: 0, width: 100, height: 100, detail: 1},
  {id: 'cinnamon-sugar-shaker', file: 'scenes/autumn-orchard-barn/art/small/cinnamon-sugar-shaker.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'checkered-harvest-basket', file: 'scenes/autumn-orchard-barn/art/small/checkered-harvest-basket.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'apple-blossom-pin', file: 'scenes/autumn-orchard-barn/art/small/apple-blossom-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}
]});

addLayers('autumn-orchard-barn/bear-cub-apple-basket', {width: 4608, height: 3072, layers: [
  {id: 'bear-cub-apple-basket-shadow', file: 'scenes/autumn-orchard-barn/art/bear-cub-apple-basket/shadow.webp', x: 496, y: 916, width: 247, height: 49, detail: 1},
  {id: 'bear-cub-apple-basket', file: 'scenes/autumn-orchard-barn/art/bear-cub-apple-basket/bear-cub-apple-basket.webp', x: 490, y: 650, width: 260, height: 290, detail: 1}
]});

addLayers('autumn-orchard-barn/hedgehog-wooden-ladder', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-wooden-ladder-shadow', file: 'scenes/autumn-orchard-barn/art/hedgehog-wooden-ladder/shadow.webp', x: 316, y: 759, width: 209, height: 42, detail: 1},
  {id: 'hedgehog-wooden-ladder', file: 'scenes/autumn-orchard-barn/art/hedgehog-wooden-ladder/hedgehog-wooden-ladder.webp', x: 310, y: 530, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/bat-tiny-apple', {width: 4608, height: 3072, layers: [
  {id: 'bat-tiny-apple-shadow', file: 'scenes/autumn-orchard-barn/art/bat-tiny-apple/shadow.webp', x: 825, y: 841, width: 190, height: 38, detail: 1},
  {id: 'bat-tiny-apple', file: 'scenes/autumn-orchard-barn/art/bat-tiny-apple/bat-tiny-apple.webp', x: 820, y: 630, width: 200, height: 230, detail: 1}
]});

addLayers('autumn-orchard-barn/robin-apple-branch', {width: 4608, height: 3072, layers: [
  {id: 'robin-apple-branch-shadow', file: 'scenes/autumn-orchard-barn/art/robin-apple-branch/shadow.webp', x: 270, y: 1102, width: 180, height: 36, detail: 1},
  {id: 'robin-apple-branch', file: 'scenes/autumn-orchard-barn/art/robin-apple-branch/robin-apple-branch.webp', x: 265, y: 900, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/squirrel-acorn-pouch', {width: 4608, height: 3072, layers: [
  {id: 'squirrel-acorn-pouch-shadow', file: 'scenes/autumn-orchard-barn/art/squirrel-acorn-pouch/shadow.webp', x: 1060, y: 1020, width: 200, height: 40, detail: 1},
  {id: 'squirrel-acorn-pouch', file: 'scenes/autumn-orchard-barn/art/squirrel-acorn-pouch/squirrel-acorn-pouch.webp', x: 1055, y: 800, width: 210, height: 240, detail: 1}
]});

addLayers('autumn-orchard-barn/dormouse-cider-mug', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-cider-mug-shadow', file: 'scenes/autumn-orchard-barn/art/dormouse-cider-mug/shadow.webp', x: 694, y: 1203, width: 171, height: 34, detail: 1},
  {id: 'dormouse-cider-mug', file: 'scenes/autumn-orchard-barn/art/dormouse-cider-mug/dormouse-cider-mug.webp', x: 690, y: 1010, width: 180, height: 210, detail: 1}
]});

addLayers('autumn-orchard-barn/woodpecker-apple-sorter', {width: 4608, height: 3072, layers: [
  {id: 'woodpecker-apple-sorter-shadow', file: 'scenes/autumn-orchard-barn/art/woodpecker-apple-sorter/shadow.webp', x: 856, y: 1319, width: 209, height: 42, detail: 1},
  {id: 'woodpecker-apple-sorter', file: 'scenes/autumn-orchard-barn/art/woodpecker-apple-sorter/woodpecker-apple-sorter.webp', x: 850, y: 1090, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/chipmunk-apple-cheeks', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-apple-cheeks-shadow', file: 'scenes/autumn-orchard-barn/art/chipmunk-apple-cheeks/shadow.webp', x: 1140, y: 820, width: 200, height: 40, detail: 1},
  {id: 'chipmunk-apple-cheeks', file: 'scenes/autumn-orchard-barn/art/chipmunk-apple-cheeks/chipmunk-apple-cheeks.webp', x: 1135, y: 600, width: 210, height: 240, detail: 1}
]});

addLayers('autumn-orchard-barn/flying-squirrel-leaf-glider', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-leaf-glider-shadow', file: 'scenes/autumn-orchard-barn/art/flying-squirrel-leaf-glider/shadow.webp', x: 416, y: 1339, width: 209, height: 42, detail: 1},
  {id: 'flying-squirrel-leaf-glider', file: 'scenes/autumn-orchard-barn/art/flying-squirrel-leaf-glider/flying-squirrel-leaf-glider.webp', x: 410, y: 1110, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/badger-dried-corn', {width: 4608, height: 3072, layers: [
  {id: 'badger-dried-corn-shadow', file: 'scenes/autumn-orchard-barn/art/badger-dried-corn/shadow.webp', x: 1647, y: 654, width: 266, height: 53, detail: 1},
  {id: 'badger-dried-corn', file: 'scenes/autumn-orchard-barn/art/badger-dried-corn/badger-dried-corn.webp', x: 1640, y: 360, width: 280, height: 320, detail: 1}
]});

addLayers('autumn-orchard-barn/owl-apple-pie', {width: 4608, height: 3072, layers: [
  {id: 'owl-apple-pie-shadow', file: 'scenes/autumn-orchard-barn/art/owl-apple-pie/shadow.webp', x: 2112, y: 494, width: 256, height: 51, detail: 1},
  {id: 'owl-apple-pie', file: 'scenes/autumn-orchard-barn/art/owl-apple-pie/owl-apple-pie.webp', x: 2105, y: 210, width: 270, height: 310, detail: 1}
]});

addLayers('autumn-orchard-barn/grey-squirrel-hay-fork', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-hay-fork-shadow', file: 'scenes/autumn-orchard-barn/art/grey-squirrel-hay-fork/shadow.webp', x: 1851, y: 898, width: 218, height: 44, detail: 1},
  {id: 'grey-squirrel-hay-fork', file: 'scenes/autumn-orchard-barn/art/grey-squirrel-hay-fork/grey-squirrel-hay-fork.webp', x: 1845, y: 660, width: 230, height: 260, detail: 1}
]});

addLayers('autumn-orchard-barn/woodchuck-barn-broom', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-barn-broom-shadow', file: 'scenes/autumn-orchard-barn/art/woodchuck-barn-broom/shadow.webp', x: 2556, y: 596, width: 247, height: 49, detail: 1},
  {id: 'woodchuck-barn-broom', file: 'scenes/autumn-orchard-barn/art/woodchuck-barn-broom/woodchuck-barn-broom.webp', x: 2550, y: 330, width: 260, height: 290, detail: 1}
]});

addLayers('autumn-orchard-barn/shrew-weather-vane', {width: 4608, height: 3072, layers: [
  {id: 'shrew-weather-vane-shadow', file: 'scenes/autumn-orchard-barn/art/shrew-weather-vane/shadow.webp', x: 2334, y: 863, width: 171, height: 34, detail: 1},
  {id: 'shrew-weather-vane', file: 'scenes/autumn-orchard-barn/art/shrew-weather-vane/shrew-weather-vane.webp', x: 2330, y: 670, width: 180, height: 210, detail: 1}
]});

addLayers('autumn-orchard-barn/mouse-wheat-bundle', {width: 4608, height: 3072, layers: [
  {id: 'mouse-wheat-bundle-shadow', file: 'scenes/autumn-orchard-barn/art/mouse-wheat-bundle/shadow.webp', x: 1590, y: 1142, width: 180, height: 36, detail: 1},
  {id: 'mouse-wheat-bundle', file: 'scenes/autumn-orchard-barn/art/mouse-wheat-bundle/mouse-wheat-bundle.webp', x: 1585, y: 940, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/cat-hay-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'cat-hay-sleeper-shadow', file: 'scenes/autumn-orchard-barn/art/cat-hay-sleeper/shadow.webp', x: 2041, y: 1216, width: 238, height: 48, detail: 1},
  {id: 'cat-hay-sleeper', file: 'scenes/autumn-orchard-barn/art/cat-hay-sleeper/cat-hay-sleeper.webp', x: 2035, y: 960, width: 250, height: 280, detail: 1}
]});

addLayers('autumn-orchard-barn/swallow-barn-rafter', {width: 4608, height: 3072, layers: [
  {id: 'swallow-barn-rafter-shadow', file: 'scenes/autumn-orchard-barn/art/swallow-barn-rafter/shadow.webp', x: 2780, y: 1020, width: 200, height: 40, detail: 1},
  {id: 'swallow-barn-rafter', file: 'scenes/autumn-orchard-barn/art/swallow-barn-rafter/swallow-barn-rafter.webp', x: 2775, y: 800, width: 210, height: 240, detail: 1}
]});

addLayers('autumn-orchard-barn/mole-wooden-mallet', {width: 4608, height: 3072, layers: [
  {id: 'mole-wooden-mallet-shadow', file: 'scenes/autumn-orchard-barn/art/mole-wooden-mallet/shadow.webp', x: 2456, y: 1299, width: 209, height: 42, detail: 1},
  {id: 'mole-wooden-mallet', file: 'scenes/autumn-orchard-barn/art/mole-wooden-mallet/mole-wooden-mallet.webp', x: 2450, y: 1070, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/fox-cub-cider-jug', {width: 4608, height: 3072, layers: [
  {id: 'fox-cub-cider-jug-shadow', file: 'scenes/autumn-orchard-barn/art/fox-cub-cider-jug/shadow.webp', x: 1656, y: 1696, width: 247, height: 49, detail: 1},
  {id: 'fox-cub-cider-jug', file: 'scenes/autumn-orchard-barn/art/fox-cub-cider-jug/fox-cub-cider-jug.webp', x: 1650, y: 1430, width: 260, height: 290, detail: 1}
]});

addLayers('autumn-orchard-barn/beaver-cider-press-crank', {width: 4608, height: 3072, layers: [
  {id: 'beaver-cider-press-crank-shadow', file: 'scenes/autumn-orchard-barn/art/beaver-cider-press-crank/shadow.webp', x: 2112, y: 1654, width: 256, height: 51, detail: 1},
  {id: 'beaver-cider-press-crank', file: 'scenes/autumn-orchard-barn/art/beaver-cider-press-crank/beaver-cider-press-crank.webp', x: 2105, y: 1380, width: 270, height: 300, detail: 1}
]});

addLayers('autumn-orchard-barn/otter-cinnamon-stirrer', {width: 4608, height: 3072, layers: [
  {id: 'otter-cinnamon-stirrer-shadow', file: 'scenes/autumn-orchard-barn/art/otter-cinnamon-stirrer/shadow.webp', x: 2561, y: 1756, width: 238, height: 48, detail: 1},
  {id: 'otter-cinnamon-stirrer', file: 'scenes/autumn-orchard-barn/art/otter-cinnamon-stirrer/otter-cinnamon-stirrer.webp', x: 2555, y: 1500, width: 250, height: 280, detail: 1}
]});

addLayers('autumn-orchard-barn/raccoon-cider-tester', {width: 4608, height: 3072, layers: [
  {id: 'raccoon-cider-tester-shadow', file: 'scenes/autumn-orchard-barn/art/raccoon-cider-tester/shadow.webp', x: 1556, y: 2016, width: 247, height: 49, detail: 1},
  {id: 'raccoon-cider-tester', file: 'scenes/autumn-orchard-barn/art/raccoon-cider-tester/raccoon-cider-tester.webp', x: 1550, y: 1750, width: 260, height: 290, detail: 1}
]});

addLayers('autumn-orchard-barn/hedgehog-cider-funnel', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-cider-funnel-shadow', file: 'scenes/autumn-orchard-barn/art/hedgehog-cider-funnel/shadow.webp', x: 1956, y: 2099, width: 209, height: 42, detail: 1},
  {id: 'hedgehog-cider-funnel', file: 'scenes/autumn-orchard-barn/art/hedgehog-cider-funnel/hedgehog-cider-funnel.webp', x: 1950, y: 1870, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/tree-frog-drop-catcher', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-drop-catcher-shadow', file: 'scenes/autumn-orchard-barn/art/tree-frog-drop-catcher/shadow.webp', x: 2465, y: 2061, width: 190, height: 38, detail: 1},
  {id: 'tree-frog-drop-catcher', file: 'scenes/autumn-orchard-barn/art/tree-frog-drop-catcher/tree-frog-drop-catcher.webp', x: 2460, y: 1850, width: 200, height: 230, detail: 1}
]});

addLayers('autumn-orchard-barn/chipmunk-apple-peeler', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-apple-peeler-shadow', file: 'scenes/autumn-orchard-barn/art/chipmunk-apple-peeler/shadow.webp', x: 1720, y: 2500, width: 200, height: 40, detail: 1},
  {id: 'chipmunk-apple-peeler', file: 'scenes/autumn-orchard-barn/art/chipmunk-apple-peeler/chipmunk-apple-peeler.webp', x: 1715, y: 2280, width: 210, height: 240, detail: 1}
]});

addLayers('autumn-orchard-barn/woodmouse-sugar-jar', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-sugar-jar-shadow', file: 'scenes/autumn-orchard-barn/art/woodmouse-sugar-jar/shadow.webp', x: 2150, y: 2602, width: 180, height: 36, detail: 1},
  {id: 'woodmouse-sugar-jar', file: 'scenes/autumn-orchard-barn/art/woodmouse-sugar-jar/woodmouse-sugar-jar.webp', x: 2145, y: 2400, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/robin-press-perch', {width: 4608, height: 3072, layers: [
  {id: 'robin-press-perch-shadow', file: 'scenes/autumn-orchard-barn/art/robin-press-perch/shadow.webp', x: 2550, y: 2542, width: 180, height: 36, detail: 1},
  {id: 'robin-press-perch', file: 'scenes/autumn-orchard-barn/art/robin-press-perch/robin-press-perch.webp', x: 2545, y: 2340, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/rabbit-small-pumpkin', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-small-pumpkin-shadow', file: 'scenes/autumn-orchard-barn/art/rabbit-small-pumpkin/shadow.webp', x: 3161, y: 556, width: 238, height: 48, detail: 1},
  {id: 'rabbit-small-pumpkin', file: 'scenes/autumn-orchard-barn/art/rabbit-small-pumpkin/rabbit-small-pumpkin.webp', x: 3155, y: 300, width: 250, height: 280, detail: 1}
]});

addLayers('autumn-orchard-barn/frog-leaf-umbrella', {width: 4608, height: 3072, layers: [
  {id: 'frog-leaf-umbrella-shadow', file: 'scenes/autumn-orchard-barn/art/frog-leaf-umbrella/shadow.webp', x: 3576, y: 459, width: 209, height: 42, detail: 1},
  {id: 'frog-leaf-umbrella', file: 'scenes/autumn-orchard-barn/art/frog-leaf-umbrella/frog-leaf-umbrella.webp', x: 3570, y: 230, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/field-mouse-vine-climber', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-vine-climber-shadow', file: 'scenes/autumn-orchard-barn/art/field-mouse-vine-climber/shadow.webp', x: 4030, y: 502, width: 180, height: 36, detail: 1},
  {id: 'field-mouse-vine-climber', file: 'scenes/autumn-orchard-barn/art/field-mouse-vine-climber/field-mouse-vine-climber.webp', x: 4025, y: 300, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/hedgehog-gourd-roller', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-gourd-roller-shadow', file: 'scenes/autumn-orchard-barn/art/hedgehog-gourd-roller/shadow.webp', x: 3256, y: 899, width: 209, height: 42, detail: 1},
  {id: 'hedgehog-gourd-roller', file: 'scenes/autumn-orchard-barn/art/hedgehog-gourd-roller/hedgehog-gourd-roller.webp', x: 3250, y: 670, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/mole-pumpkin-trowel', {width: 4608, height: 3072, layers: [
  {id: 'mole-pumpkin-trowel-shadow', file: 'scenes/autumn-orchard-barn/art/mole-pumpkin-trowel/shadow.webp', x: 3656, y: 819, width: 209, height: 42, detail: 1},
  {id: 'mole-pumpkin-trowel', file: 'scenes/autumn-orchard-barn/art/mole-pumpkin-trowel/mole-pumpkin-trowel.webp', x: 3650, y: 590, width: 220, height: 250, detail: 1}
]});

addLayers('autumn-orchard-barn/canary-sunflower-stalk', {width: 4608, height: 3072, layers: [
  {id: 'canary-sunflower-stalk-shadow', file: 'scenes/autumn-orchard-barn/art/canary-sunflower-stalk/shadow.webp', x: 4150, y: 882, width: 180, height: 36, detail: 1},
  {id: 'canary-sunflower-stalk', file: 'scenes/autumn-orchard-barn/art/canary-sunflower-stalk/canary-sunflower-stalk.webp', x: 4145, y: 680, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/badger-giant-pumpkin', {width: 4608, height: 3072, layers: [
  {id: 'badger-giant-pumpkin-shadow', file: 'scenes/autumn-orchard-barn/art/badger-giant-pumpkin/shadow.webp', x: 3187, y: 1294, width: 266, height: 53, detail: 1},
  {id: 'badger-giant-pumpkin', file: 'scenes/autumn-orchard-barn/art/badger-giant-pumpkin/badger-giant-pumpkin.webp', x: 3180, y: 1000, width: 280, height: 320, detail: 1}
]});

addLayers('autumn-orchard-barn/dormouse-blossom-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-blossom-sleeper-shadow', file: 'scenes/autumn-orchard-barn/art/dormouse-blossom-sleeper/shadow.webp', x: 3634, y: 1343, width: 171, height: 34, detail: 1},
  {id: 'dormouse-blossom-sleeper', file: 'scenes/autumn-orchard-barn/art/dormouse-blossom-sleeper/dormouse-blossom-sleeper.webp', x: 3630, y: 1150, width: 180, height: 210, detail: 1}
]});

addLayers('autumn-orchard-barn/shrew-pumpkin-carver', {width: 4608, height: 3072, layers: [
  {id: 'shrew-pumpkin-carver-shadow', file: 'scenes/autumn-orchard-barn/art/shrew-pumpkin-carver/shadow.webp', x: 4074, y: 1263, width: 171, height: 34, detail: 1},
  {id: 'shrew-pumpkin-carver', file: 'scenes/autumn-orchard-barn/art/shrew-pumpkin-carver/shrew-pumpkin-carver.webp', x: 4070, y: 1070, width: 180, height: 210, detail: 1}
]});

addLayers('autumn-orchard-barn/field-mouse-pie-cart', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-pie-cart-shadow', file: 'scenes/autumn-orchard-barn/art/field-mouse-pie-cart/shadow.webp', x: 3190, y: 1762, width: 180, height: 36, detail: 1},
  {id: 'field-mouse-pie-cart', file: 'scenes/autumn-orchard-barn/art/field-mouse-pie-cart/field-mouse-pie-cart.webp', x: 3185, y: 1560, width: 190, height: 220, detail: 1}
]});

addLayers('autumn-orchard-barn/hare-harvest-teapot', {width: 4608, height: 3072, layers: [
  {id: 'hare-harvest-teapot-shadow', file: 'scenes/autumn-orchard-barn/art/hare-harvest-teapot/shadow.webp', x: 3552, y: 1654, width: 256, height: 51, detail: 1},
  {id: 'hare-harvest-teapot', file: 'scenes/autumn-orchard-barn/art/hare-harvest-teapot/hare-harvest-teapot.webp', x: 3545, y: 1380, width: 270, height: 300, detail: 1}
]});

addLayers('autumn-orchard-barn/otter-pie-server', {width: 4608, height: 3072, layers: [
  {id: 'otter-pie-server-shadow', file: 'scenes/autumn-orchard-barn/art/otter-pie-server/shadow.webp', x: 4001, y: 1696, width: 238, height: 48, detail: 1},
  {id: 'otter-pie-server', file: 'scenes/autumn-orchard-barn/art/otter-pie-server/otter-pie-server.webp', x: 3995, y: 1440, width: 250, height: 280, detail: 1}
]});

addLayers('autumn-orchard-barn/skunk-flannel-apron', {width: 4608, height: 3072, layers: [
  {id: 'skunk-flannel-apron-shadow', file: 'scenes/autumn-orchard-barn/art/skunk-flannel-apron/shadow.webp', x: 3246, y: 2097, width: 228, height: 46, detail: 1},
  {id: 'skunk-flannel-apron', file: 'scenes/autumn-orchard-barn/art/skunk-flannel-apron/skunk-flannel-apron.webp', x: 3240, y: 1850, width: 240, height: 270, detail: 1}
]});

addLayers('autumn-orchard-barn/woodchuck-cider-toast', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-cider-toast-shadow', file: 'scenes/autumn-orchard-barn/art/woodchuck-cider-toast/shadow.webp', x: 3632, y: 2014, width: 256, height: 51, detail: 1},
  {id: 'woodchuck-cider-toast', file: 'scenes/autumn-orchard-barn/art/woodchuck-cider-toast/woodchuck-cider-toast.webp', x: 3625, y: 1740, width: 270, height: 300, detail: 1}
]});

addLayers('autumn-orchard-barn/chipmunk-napkin-stacker', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-napkin-stacker-shadow', file: 'scenes/autumn-orchard-barn/art/chipmunk-napkin-stacker/shadow.webp', x: 4140, y: 2080, width: 200, height: 40, detail: 1},
  {id: 'chipmunk-napkin-stacker', file: 'scenes/autumn-orchard-barn/art/chipmunk-napkin-stacker/chipmunk-napkin-stacker.webp', x: 4135, y: 1860, width: 210, height: 240, detail: 1}
]});

addLayers('autumn-orchard-barn/dormouse-pie-crust-nibbler', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-pie-crust-nibbler-shadow', file: 'scenes/autumn-orchard-barn/art/dormouse-pie-crust-nibbler/shadow.webp', x: 3234, y: 2503, width: 171, height: 34, detail: 1},
  {id: 'dormouse-pie-crust-nibbler', file: 'scenes/autumn-orchard-barn/art/dormouse-pie-crust-nibbler/dormouse-pie-crust-nibbler.webp', x: 3230, y: 2310, width: 180, height: 210, detail: 1}
]});

addLayers('autumn-orchard-barn/possum-hay-loft-hanger', {width: 4608, height: 3072, layers: [
  {id: 'possum-hay-loft-hanger-shadow', file: 'scenes/autumn-orchard-barn/art/possum-hay-loft-hanger/shadow.webp', x: 3611, y: 2538, width: 218, height: 44, detail: 1},
  {id: 'possum-hay-loft-hanger', file: 'scenes/autumn-orchard-barn/art/possum-hay-loft-hanger/possum-hay-loft-hanger.webp', x: 3605, y: 2300, width: 230, height: 260, detail: 1}
]});

addLayers('autumn-orchard-barn/robin-picnic-bench', {width: 4608, height: 3072, layers: [
  {id: 'robin-picnic-bench-shadow', file: 'scenes/autumn-orchard-barn/art/robin-picnic-bench/shadow.webp', x: 4070, y: 2462, width: 180, height: 36, detail: 1},
  {id: 'robin-picnic-bench', file: 'scenes/autumn-orchard-barn/art/robin-picnic-bench/robin-picnic-bench.webp', x: 4065, y: 2260, width: 190, height: 220, detail: 1}
]});
