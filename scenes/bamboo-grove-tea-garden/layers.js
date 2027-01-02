// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size with warm grounded contact shadows,
// so Scene 18 (Bamboo Grove Tea Garden) can be built and tested first.

addLayers('bamboo-grove-tea-garden/floor', {width: 4608, height: 3072, layers: [
  {id: 'garden', file: 'scenes/bamboo-grove-tea-garden/art/floor/garden.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('bamboo-grove-tea-garden/bamboo-water-fountain', {width: 4608, height: 3072, layers: [
  {id: 'fountain-bells', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-bells.webp', x: 760, y: 1740, width: 160, height: 240, detail: 1},
  {id: 'fountain-body', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-body.webp', x: 620, y: 1520, width: 440, height: 480, detail: 1},
  {id: 'fountain-shutters-closed', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-shutters-closed.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1},
  {id: 'fountain-shutters-open', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-shutters-open.webp', x: 710, y: 1660, width: 260, height: 200, detail: 1, visible: false},
  {id: 'fountain-rocker-tilt', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-rocker-tilt.webp', x: 740, y: 1660, width: 200, height: 200, detail: 1, visible: false},
  {id: 'fountain-sparkles', file: 'scenes/bamboo-grove-tea-garden/art/fountain/fountain-sparkles.webp', x: 710, y: 1640, width: 260, height: 220, detail: 1, visible: false},
  {id: 'scene-panda-whisk', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-panda-whisk.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-badger-tray', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-badger-tray.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-frog-flute', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-frog-flute.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-rabbit-dango', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-rabbit-dango.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-owl-lantern', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-owl-lantern.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false},
  {id: 'scene-fox-tea-toast', file: 'scenes/bamboo-grove-tea-garden/art/fountain/scene-fox-tea-toast.webp', x: 720, y: 1660, width: 240, height: 200, detail: 1, visible: false}
]});

addLayers('bamboo-grove-tea-garden/bamboo-canopy', {width: 4608, height: 3072, layers: [
  {id: 'bamboo-normal', file: 'scenes/bamboo-grove-tea-garden/art/bamboo-canopy/bamboo-normal.webp', x: 2120, y: 1350, width: 360, height: 300, detail: 1},
  {id: 'bamboo-glow', file: 'scenes/bamboo-grove-tea-garden/art/bamboo-canopy/bamboo-glow.webp', x: 2070, y: 1300, width: 460, height: 400, detail: 1, visible: false},
  {id: 'bamboo-sparkles', file: 'scenes/bamboo-grove-tea-garden/art/bamboo-canopy/bamboo-sparkles.webp', x: 2150, y: 1150, width: 300, height: 350, detail: 1, visible: false}
]});

addLayers('bamboo-grove-tea-garden/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/bamboo-grove-tea-garden/art/pip/pip-suitcase.webp', x: 1720, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip-shadow', file: 'scenes/bamboo-grove-tea-garden/art/pip/shadow.webp', x: 1830, y: 2350, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/bamboo-grove-tea-garden/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-tea-bowl', file: 'scenes/bamboo-grove-tea-garden/art/pip/pip-tea-bowl.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-tea-bowl', file: 'scenes/bamboo-grove-tea-garden/art/pip/prop-tea-bowl.webp', x: 2030, y: 2120, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('bamboo-grove-tea-garden/mei-red-panda', {width: 4608, height: 3072, layers: [
  {id: 'mei-mat', file: 'scenes/bamboo-grove-tea-garden/art/mei/mat.webp', x: 2200, y: 2250, width: 240, height: 120, detail: 1},
  {id: 'mei-shadow', file: 'scenes/bamboo-grove-tea-garden/art/mei/shadow.webp', x: 2210, y: 2295, width: 220, height: 55, detail: 1},
  {id: 'mei-red-panda', file: 'scenes/bamboo-grove-tea-garden/art/mei/mei-red-panda.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'mei-dance', file: 'scenes/bamboo-grove-tea-garden/art/mei/mei-dance.webp', x: 2200, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'prop-tea-kettle', file: 'scenes/bamboo-grove-tea-garden/art/mei/prop-tea-kettle.webp', x: 2275, y: 2180, width: 90, height: 90, detail: 1, visible: false}
]});

addLayers('bamboo-grove-tea-garden/sleepy-garden-snail', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-garden-snail-shadow', file: 'scenes/bamboo-grove-tea-garden/art/sleepy-garden-snail/shadow.webp', x: 1312, y: 1346, width: 95, height: 28, detail: 1},
  {id: 'sleepy-garden-snail', file: 'scenes/bamboo-grove-tea-garden/art/sleepy-garden-snail/sleepy-garden-snail.webp', x: 1310, y: 1280, width: 100, height: 80, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/golden-spotted-koi', {width: 4608, height: 3072, layers: [
  {id: 'golden-spotted-koi-shadow', file: 'scenes/bamboo-grove-tea-garden/art/golden-spotted-koi/shadow.webp', x: 3180, y: 1864, width: 120, height: 32, detail: 1},
  {id: 'golden-spotted-koi', file: 'scenes/bamboo-grove-tea-garden/art/golden-spotted-koi/golden-spotted-koi.webp', x: 3175, y: 1790, width: 130, height: 90, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/finds', {width: 4608, height: 3072, layers: [
  {id: 'golden-tea-garden-key', file: 'scenes/bamboo-grove-tea-garden/art/finds/golden-tea-garden-key.webp', x: 712, y: 992, width: 96, height: 96, detail: 1},
  {id: 'carved-bamboo-whisk', file: 'scenes/bamboo-grove-tea-garden/art/finds/carved-bamboo-whisk.webp', x: 1074, y: 914, width: 92, height: 92, detail: 1},
  {id: 'painted-ceramic-tea-caddy', file: 'scenes/bamboo-grove-tea-garden/art/finds/painted-ceramic-tea-caddy.webp', x: 394, y: 1194, width: 92, height: 92, detail: 1},
  {id: 'round-bamboo-glasses', file: 'scenes/bamboo-grove-tea-garden/art/finds/round-bamboo-glasses.webp', x: 1734, y: 754, width: 92, height: 92, detail: 1},
  {id: 'carved-bamboo-flute', file: 'scenes/bamboo-grove-tea-garden/art/finds/carved-bamboo-flute.webp', x: 2194, y: 874, width: 92, height: 92, detail: 1},
  {id: 'woven-bamboo-hat', file: 'scenes/bamboo-grove-tea-garden/art/finds/woven-bamboo-hat.webp', x: 2632, y: 1072, width: 96, height: 96, detail: 1},
  {id: 'wooden-tea-scoop', file: 'scenes/bamboo-grove-tea-garden/art/finds/wooden-tea-scoop.webp', x: 1732, y: 2312, width: 96, height: 96, detail: 1},
  {id: 'carved-koi-stepping-stone', file: 'scenes/bamboo-grove-tea-garden/art/finds/carved-koi-stepping-stone.webp', x: 2194, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'porcelain-floating-lotus', file: 'scenes/bamboo-grove-tea-garden/art/finds/porcelain-floating-lotus.webp', x: 2594, y: 2234, width: 92, height: 92, detail: 1},
  {id: 'crescent-moon-stone-lantern', file: 'scenes/bamboo-grove-tea-garden/art/finds/crescent-moon-stone-lantern.webp', x: 3230, y: 510, width: 100, height: 100, detail: 1},
  {id: 'mossy-tea-garden-bell', file: 'scenes/bamboo-grove-tea-garden/art/finds/mossy-tea-garden-bell.webp', x: 3674, y: 594, width: 92, height: 92, detail: 1},
  {id: 'brass-bamboo-incense-burner', file: 'scenes/bamboo-grove-tea-garden/art/finds/brass-bamboo-incense-burner.webp', x: 4112, y: 472, width: 96, height: 96, detail: 1},
  {id: 'striped-tea-packet', file: 'scenes/bamboo-grove-tea-garden/art/finds/striped-tea-packet.webp', x: 3232, y: 2272, width: 96, height: 96, detail: 1},
  {id: 'glazed-ceramic-tea-plate', file: 'scenes/bamboo-grove-tea-garden/art/finds/glazed-ceramic-tea-plate.webp', x: 3714, y: 2394, width: 92, height: 92, detail: 1},
  {id: 'embroidered-silk-napkin', file: 'scenes/bamboo-grove-tea-garden/art/finds/embroidered-silk-napkin.webp', x: 4152, y: 2312, width: 96, height: 96, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/small', {width: 4608, height: 3072, layers: [
  {id: 'golden-tea-garden-key', file: 'scenes/bamboo-grove-tea-garden/art/small/golden-tea-garden-key.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'carved-bamboo-whisk', file: 'scenes/bamboo-grove-tea-garden/art/small/carved-bamboo-whisk.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'painted-ceramic-tea-caddy', file: 'scenes/bamboo-grove-tea-garden/art/small/painted-ceramic-tea-caddy.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'round-bamboo-glasses', file: 'scenes/bamboo-grove-tea-garden/art/small/round-bamboo-glasses.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'carved-bamboo-flute', file: 'scenes/bamboo-grove-tea-garden/art/small/carved-bamboo-flute.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'woven-bamboo-hat', file: 'scenes/bamboo-grove-tea-garden/art/small/woven-bamboo-hat.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'wooden-tea-scoop', file: 'scenes/bamboo-grove-tea-garden/art/small/wooden-tea-scoop.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'carved-koi-stepping-stone', file: 'scenes/bamboo-grove-tea-garden/art/small/carved-koi-stepping-stone.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'porcelain-floating-lotus', file: 'scenes/bamboo-grove-tea-garden/art/small/porcelain-floating-lotus.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'crescent-moon-stone-lantern', file: 'scenes/bamboo-grove-tea-garden/art/small/crescent-moon-stone-lantern.webp', x: 0, y: 0, width: 100, height: 100, detail: 1},
  {id: 'mossy-tea-garden-bell', file: 'scenes/bamboo-grove-tea-garden/art/small/mossy-tea-garden-bell.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'brass-bamboo-incense-burner', file: 'scenes/bamboo-grove-tea-garden/art/small/brass-bamboo-incense-burner.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'striped-tea-packet', file: 'scenes/bamboo-grove-tea-garden/art/small/striped-tea-packet.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'glazed-ceramic-tea-plate', file: 'scenes/bamboo-grove-tea-garden/art/small/glazed-ceramic-tea-plate.webp', x: 0, y: 0, width: 92, height: 92, detail: 1},
  {id: 'embroidered-silk-napkin', file: 'scenes/bamboo-grove-tea-garden/art/small/embroidered-silk-napkin.webp', x: 0, y: 0, width: 96, height: 96, detail: 1},
  {id: 'bamboo-sprout-pin', file: 'scenes/bamboo-grove-tea-garden/art/small/bamboo-sprout-pin.webp', x: 0, y: 0, width: 80, height: 80, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/panda-cub-teapot', {width: 4608, height: 3072, layers: [
  {id: 'panda-cub-teapot-shadow', file: 'scenes/bamboo-grove-tea-garden/art/panda-cub-teapot/shadow.webp', x: 500, y: 914, width: 239, height: 53, detail: 1},
  {id: 'panda-cub-teapot', file: 'scenes/bamboo-grove-tea-garden/art/panda-cub-teapot/panda-cub-teapot.webp', x: 490, y: 650, width: 260, height: 290, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/badger-tea-tray', {width: 4608, height: 3072, layers: [
  {id: 'badger-tea-tray-shadow', file: 'scenes/bamboo-grove-tea-garden/art/badger-tea-tray/shadow.webp', x: 291, y: 752, width: 258, height: 57, detail: 1},
  {id: 'badger-tea-tray', file: 'scenes/bamboo-grove-tea-garden/art/badger-tea-tray/badger-tea-tray.webp', x: 280, y: 460, width: 280, height: 320, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/owl-tea-bowl', {width: 4608, height: 3072, layers: [
  {id: 'owl-tea-bowl-shadow', file: 'scenes/bamboo-grove-tea-garden/art/owl-tea-bowl/shadow.webp', x: 796, y: 832, width: 248, height: 55, detail: 1},
  {id: 'owl-tea-bowl', file: 'scenes/bamboo-grove-tea-garden/art/owl-tea-bowl/owl-tea-bowl.webp', x: 785, y: 550, width: 270, height: 310, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/grey-squirrel-matcha-whisk', {width: 4608, height: 3072, layers: [
  {id: 'grey-squirrel-matcha-whisk-shadow', file: 'scenes/bamboo-grove-tea-garden/art/grey-squirrel-matcha-whisk/shadow.webp', x: 259, y: 1098, width: 202, height: 44, detail: 1},
  {id: 'grey-squirrel-matcha-whisk', file: 'scenes/bamboo-grove-tea-garden/art/grey-squirrel-matcha-whisk/grey-squirrel-matcha-whisk.webp', x: 250, y: 870, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/dormouse-tea-napkin', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-tea-napkin-shadow', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-tea-napkin/shadow.webp', x: 1077, y: 1022, width: 166, height: 37, detail: 1},
  {id: 'dormouse-tea-napkin', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-tea-napkin/dormouse-tea-napkin.webp', x: 1070, y: 830, width: 180, height: 210, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/tree-frog-kettle-tender', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-kettle-tender-shadow', file: 'scenes/bamboo-grove-tea-garden/art/tree-frog-kettle-tender/shadow.webp', x: 688, y: 1200, width: 184, height: 40, detail: 1},
  {id: 'tree-frog-kettle-tender', file: 'scenes/bamboo-grove-tea-garden/art/tree-frog-kettle-tender/tree-frog-kettle-tender.webp', x: 680, y: 990, width: 200, height: 230, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/chipmunk-sweet-beans', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-sweet-beans-shadow', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-sweet-beans/shadow.webp', x: 864, y: 1319, width: 193, height: 42, detail: 1},
  {id: 'chipmunk-sweet-beans', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-sweet-beans/chipmunk-sweet-beans.webp', x: 855, y: 1100, width: 210, height: 240, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/cat-tatami-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'cat-tatami-sleeper-shadow', file: 'scenes/bamboo-grove-tea-garden/art/cat-tatami-sleeper/shadow.webp', x: 1130, y: 816, width: 221, height: 49, detail: 1},
  {id: 'cat-tatami-sleeper', file: 'scenes/bamboo-grove-tea-garden/art/cat-tatami-sleeper/cat-tatami-sleeper.webp', x: 1120, y: 570, width: 240, height: 270, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/wood-mouse-teacup-stacker', {width: 4608, height: 3072, layers: [
  {id: 'wood-mouse-teacup-stacker-shadow', file: 'scenes/bamboo-grove-tea-garden/art/wood-mouse-teacup-stacker/shadow.webp', x: 432, y: 1341, width: 175, height: 38, detail: 1},
  {id: 'wood-mouse-teacup-stacker', file: 'scenes/bamboo-grove-tea-garden/art/wood-mouse-teacup-stacker/wood-mouse-teacup-stacker.webp', x: 425, y: 1140, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/rabbit-paper-umbrella', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-paper-umbrella-shadow', file: 'scenes/bamboo-grove-tea-garden/art/rabbit-paper-umbrella/shadow.webp', x: 1665, y: 654, width: 230, height: 51, detail: 1},
  {id: 'rabbit-paper-umbrella', file: 'scenes/bamboo-grove-tea-garden/art/rabbit-paper-umbrella/rabbit-paper-umbrella.webp', x: 1655, y: 400, width: 250, height: 280, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/bat-paper-lantern', {width: 4608, height: 3072, layers: [
  {id: 'bat-paper-lantern-shadow', file: 'scenes/bamboo-grove-tea-garden/art/bat-paper-lantern/shadow.webp', x: 2148, y: 500, width: 184, height: 40, detail: 1},
  {id: 'bat-paper-lantern', file: 'scenes/bamboo-grove-tea-garden/art/bat-paper-lantern/bat-paper-lantern.webp', x: 2140, y: 290, width: 200, height: 230, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/fox-cub-small-lantern', {width: 4608, height: 3072, layers: [
  {id: 'fox-cub-small-lantern-shadow', file: 'scenes/bamboo-grove-tea-garden/art/fox-cub-small-lantern/shadow.webp', x: 1850, y: 896, width: 221, height: 49, detail: 1},
  {id: 'fox-cub-small-lantern', file: 'scenes/bamboo-grove-tea-garden/art/fox-cub-small-lantern/fox-cub-small-lantern.webp', x: 1840, y: 650, width: 240, height: 270, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/woodpecker-bamboo-flute', {width: 4608, height: 3072, layers: [
  {id: 'woodpecker-bamboo-flute-shadow', file: 'scenes/bamboo-grove-tea-garden/art/woodpecker-bamboo-flute/shadow.webp', x: 2579, y: 598, width: 202, height: 44, detail: 1},
  {id: 'woodpecker-bamboo-flute', file: 'scenes/bamboo-grove-tea-garden/art/woodpecker-bamboo-flute/woodpecker-bamboo-flute.webp', x: 2570, y: 370, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/shrew-walking-staff', {width: 4608, height: 3072, layers: [
  {id: 'shrew-walking-staff-shadow', file: 'scenes/bamboo-grove-tea-garden/art/shrew-walking-staff/shadow.webp', x: 2337, y: 862, width: 166, height: 37, detail: 1},
  {id: 'shrew-walking-staff', file: 'scenes/bamboo-grove-tea-garden/art/shrew-walking-staff/shrew-walking-staff.webp', x: 2330, y: 670, width: 180, height: 210, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/swallow-bamboo-bough', {width: 4608, height: 3072, layers: [
  {id: 'swallow-bamboo-bough-shadow', file: 'scenes/bamboo-grove-tea-garden/art/swallow-bamboo-bough/shadow.webp', x: 1588, y: 1140, width: 184, height: 40, detail: 1},
  {id: 'swallow-bamboo-bough', file: 'scenes/bamboo-grove-tea-garden/art/swallow-bamboo-bough/swallow-bamboo-bough.webp', x: 1580, y: 930, width: 200, height: 230, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/mole-bamboo-sprout', {width: 4608, height: 3072, layers: [
  {id: 'mole-bamboo-sprout-shadow', file: 'scenes/bamboo-grove-tea-garden/art/mole-bamboo-sprout/shadow.webp', x: 2059, y: 1218, width: 202, height: 44, detail: 1},
  {id: 'mole-bamboo-sprout', file: 'scenes/bamboo-grove-tea-garden/art/mole-bamboo-sprout/mole-bamboo-sprout.webp', x: 2050, y: 990, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/flying-squirrel-canopy', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-canopy-shadow', file: 'scenes/bamboo-grove-tea-garden/art/flying-squirrel-canopy/shadow.webp', x: 2779, y: 1018, width: 202, height: 44, detail: 1},
  {id: 'flying-squirrel-canopy', file: 'scenes/bamboo-grove-tea-garden/art/flying-squirrel-canopy/flying-squirrel-canopy.webp', x: 2770, y: 790, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/hedgehog-leaf-parasol', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-leaf-parasol-shadow', file: 'scenes/bamboo-grove-tea-garden/art/hedgehog-leaf-parasol/shadow.webp', x: 2459, y: 1298, width: 202, height: 44, detail: 1},
  {id: 'hedgehog-leaf-parasol', file: 'scenes/bamboo-grove-tea-garden/art/hedgehog-leaf-parasol/hedgehog-leaf-parasol.webp', x: 2450, y: 1070, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/otter-wooden-dipper', {width: 4608, height: 3072, layers: [
  {id: 'otter-wooden-dipper-shadow', file: 'scenes/bamboo-grove-tea-garden/art/otter-wooden-dipper/shadow.webp', x: 1665, y: 1694, width: 230, height: 51, detail: 1},
  {id: 'otter-wooden-dipper', file: 'scenes/bamboo-grove-tea-garden/art/otter-wooden-dipper/otter-wooden-dipper.webp', x: 1655, y: 1440, width: 250, height: 280, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/frog-leaf-fan', {width: 4608, height: 3072, layers: [
  {id: 'frog-leaf-fan-shadow', file: 'scenes/bamboo-grove-tea-garden/art/frog-leaf-fan/shadow.webp', x: 2139, y: 1658, width: 202, height: 44, detail: 1},
  {id: 'frog-leaf-fan', file: 'scenes/bamboo-grove-tea-garden/art/frog-leaf-fan/frog-leaf-fan.webp', x: 2130, y: 1430, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/kingfisher-bridge-rail', {width: 4608, height: 3072, layers: [
  {id: 'kingfisher-bridge-rail-shadow', file: 'scenes/bamboo-grove-tea-garden/art/kingfisher-bridge-rail/shadow.webp', x: 2588, y: 1760, width: 184, height: 40, detail: 1},
  {id: 'kingfisher-bridge-rail', file: 'scenes/bamboo-grove-tea-garden/art/kingfisher-bridge-rail/kingfisher-bridge-rail.webp', x: 2580, y: 1550, width: 200, height: 230, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/beaver-stone-bridge-mason', {width: 4608, height: 3072, layers: [
  {id: 'beaver-stone-bridge-mason-shadow', file: 'scenes/bamboo-grove-tea-garden/art/beaver-stone-bridge-mason/shadow.webp', x: 1556, y: 2012, width: 248, height: 55, detail: 1},
  {id: 'beaver-stone-bridge-mason', file: 'scenes/bamboo-grove-tea-garden/art/beaver-stone-bridge-mason/beaver-stone-bridge-mason.webp', x: 1545, y: 1740, width: 270, height: 300, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/field-mouse-lotus-boat', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-lotus-boat-shadow', file: 'scenes/bamboo-grove-tea-garden/art/field-mouse-lotus-boat/shadow.webp', x: 1972, y: 2101, width: 175, height: 38, detail: 1},
  {id: 'field-mouse-lotus-boat', file: 'scenes/bamboo-grove-tea-garden/art/field-mouse-lotus-boat/field-mouse-lotus-boat.webp', x: 1965, y: 1900, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/raccoon-koi-food-bowl', {width: 4608, height: 3072, layers: [
  {id: 'raccoon-koi-food-bowl-shadow', file: 'scenes/bamboo-grove-tea-garden/art/raccoon-koi-food-bowl/shadow.webp', x: 2440, y: 2054, width: 239, height: 53, detail: 1},
  {id: 'raccoon-koi-food-bowl', file: 'scenes/bamboo-grove-tea-garden/art/raccoon-koi-food-bowl/raccoon-koi-food-bowl.webp', x: 2430, y: 1790, width: 260, height: 290, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/woodchuck-stepping-stone', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-stepping-stone-shadow', file: 'scenes/bamboo-grove-tea-garden/art/woodchuck-stepping-stone/shadow.webp', x: 1700, y: 2494, width: 239, height: 53, detail: 1},
  {id: 'woodchuck-stepping-stone', file: 'scenes/bamboo-grove-tea-garden/art/woodchuck-stepping-stone/woodchuck-stepping-stone.webp', x: 1690, y: 2230, width: 260, height: 290, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/chipmunk-water-dropper', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-water-dropper-shadow', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-water-dropper/shadow.webp', x: 2144, y: 2599, width: 193, height: 42, detail: 1},
  {id: 'chipmunk-water-dropper', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-water-dropper/chipmunk-water-dropper.webp', x: 2135, y: 2380, width: 210, height: 240, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/robin-pond-willow', {width: 4608, height: 3072, layers: [
  {id: 'robin-pond-willow-shadow', file: 'scenes/bamboo-grove-tea-garden/art/robin-pond-willow/shadow.webp', x: 2552, y: 2541, width: 175, height: 38, detail: 1},
  {id: 'robin-pond-willow', file: 'scenes/bamboo-grove-tea-garden/art/robin-pond-willow/robin-pond-willow.webp', x: 2545, y: 2340, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/hedgehog-bamboo-cup', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-bamboo-cup-shadow', file: 'scenes/bamboo-grove-tea-garden/art/hedgehog-bamboo-cup/shadow.webp', x: 3179, y: 558, width: 202, height: 44, detail: 1},
  {id: 'hedgehog-bamboo-cup', file: 'scenes/bamboo-grove-tea-garden/art/hedgehog-bamboo-cup/hedgehog-bamboo-cup.webp', x: 3170, y: 330, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/badger-lantern-lighter', {width: 4608, height: 3072, layers: [
  {id: 'badger-lantern-lighter-shadow', file: 'scenes/bamboo-grove-tea-garden/art/badger-lantern-lighter/shadow.webp', x: 3551, y: 452, width: 258, height: 57, detail: 1},
  {id: 'badger-lantern-lighter', file: 'scenes/bamboo-grove-tea-garden/art/badger-lantern-lighter/badger-lantern-lighter.webp', x: 3540, y: 160, width: 280, height: 320, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/hare-spiced-plum', {width: 4608, height: 3072, layers: [
  {id: 'hare-spiced-plum-shadow', file: 'scenes/bamboo-grove-tea-garden/art/hare-spiced-plum/shadow.webp', x: 4000, y: 494, width: 239, height: 53, detail: 1},
  {id: 'hare-spiced-plum', file: 'scenes/bamboo-grove-tea-garden/art/hare-spiced-plum/hare-spiced-plum.webp', x: 3990, y: 220, width: 260, height: 300, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/mole-moss-gardener', {width: 4608, height: 3072, layers: [
  {id: 'mole-moss-gardener-shadow', file: 'scenes/bamboo-grove-tea-garden/art/mole-moss-gardener/shadow.webp', x: 3259, y: 898, width: 202, height: 44, detail: 1},
  {id: 'mole-moss-gardener', file: 'scenes/bamboo-grove-tea-garden/art/mole-moss-gardener/mole-moss-gardener.webp', x: 3250, y: 670, width: 220, height: 250, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/possum-rafter-dozer', {width: 4608, height: 3072, layers: [
  {id: 'possum-rafter-dozer-shadow', file: 'scenes/bamboo-grove-tea-garden/art/possum-rafter-dozer/shadow.webp', x: 3654, y: 816, width: 212, height: 47, detail: 1},
  {id: 'possum-rafter-dozer', file: 'scenes/bamboo-grove-tea-garden/art/possum-rafter-dozer/possum-rafter-dozer.webp', x: 3645, y: 580, width: 230, height: 260, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/dormouse-lantern-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-lantern-sleeper-shadow', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-lantern-sleeper/shadow.webp', x: 4157, y: 882, width: 166, height: 37, detail: 1},
  {id: 'dormouse-lantern-sleeper', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-lantern-sleeper/dormouse-lantern-sleeper.webp', x: 4150, y: 690, width: 180, height: 210, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/goldfinch-stone-pagoda', {width: 4608, height: 3072, layers: [
  {id: 'goldfinch-stone-pagoda-shadow', file: 'scenes/bamboo-grove-tea-garden/art/goldfinch-stone-pagoda/shadow.webp', x: 3232, y: 1301, width: 175, height: 38, detail: 1},
  {id: 'goldfinch-stone-pagoda', file: 'scenes/bamboo-grove-tea-garden/art/goldfinch-stone-pagoda/goldfinch-stone-pagoda.webp', x: 3225, y: 1100, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/shrew-incense-burner', {width: 4608, height: 3072, layers: [
  {id: 'shrew-incense-burner-shadow', file: 'scenes/bamboo-grove-tea-garden/art/shrew-incense-burner/shadow.webp', x: 3637, y: 1342, width: 166, height: 37, detail: 1},
  {id: 'shrew-incense-burner', file: 'scenes/bamboo-grove-tea-garden/art/shrew-incense-burner/shrew-incense-burner.webp', x: 3630, y: 1150, width: 180, height: 210, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/canary-moss-rock', {width: 4608, height: 3072, layers: [
  {id: 'canary-moss-rock-shadow', file: 'scenes/bamboo-grove-tea-garden/art/canary-moss-rock/shadow.webp', x: 4072, y: 1261, width: 175, height: 38, detail: 1},
  {id: 'canary-moss-rock', file: 'scenes/bamboo-grove-tea-garden/art/canary-moss-rock/canary-moss-rock.webp', x: 4065, y: 1060, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/field-mouse-tea-cake-cart', {width: 4608, height: 3072, layers: [
  {id: 'field-mouse-tea-cake-cart-shadow', file: 'scenes/bamboo-grove-tea-garden/art/field-mouse-tea-cake-cart/shadow.webp', x: 3192, y: 1761, width: 175, height: 38, detail: 1},
  {id: 'field-mouse-tea-cake-cart', file: 'scenes/bamboo-grove-tea-garden/art/field-mouse-tea-cake-cart/field-mouse-tea-cake-cart.webp', x: 3185, y: 1560, width: 190, height: 220, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/skunk-bamboo-steamer', {width: 4608, height: 3072, layers: [
  {id: 'skunk-bamboo-steamer-shadow', file: 'scenes/bamboo-grove-tea-garden/art/skunk-bamboo-steamer/shadow.webp', x: 3570, y: 1656, width: 221, height: 49, detail: 1},
  {id: 'skunk-bamboo-steamer', file: 'scenes/bamboo-grove-tea-garden/art/skunk-bamboo-steamer/skunk-bamboo-steamer.webp', x: 3560, y: 1410, width: 240, height: 270, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/river-otter-dango-plate', {width: 4608, height: 3072, layers: [
  {id: 'river-otter-dango-plate-shadow', file: 'scenes/bamboo-grove-tea-garden/art/river-otter-dango-plate/shadow.webp', x: 4005, y: 1694, width: 230, height: 51, detail: 1},
  {id: 'river-otter-dango-plate', file: 'scenes/bamboo-grove-tea-garden/art/river-otter-dango-plate/river-otter-dango-plate.webp', x: 3995, y: 1440, width: 250, height: 280, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/woodchuck-mochi-mallet', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-mochi-mallet-shadow', file: 'scenes/bamboo-grove-tea-garden/art/woodchuck-mochi-mallet/shadow.webp', x: 3240, y: 2094, width: 239, height: 53, detail: 1},
  {id: 'woodchuck-mochi-mallet', file: 'scenes/bamboo-grove-tea-garden/art/woodchuck-mochi-mallet/woodchuck-mochi-mallet.webp', x: 3230, y: 1830, width: 260, height: 290, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/chipmunk-sugar-box', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-sugar-box-shadow', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-sugar-box/shadow.webp', x: 3664, y: 2019, width: 193, height: 42, detail: 1},
  {id: 'chipmunk-sugar-box', file: 'scenes/bamboo-grove-tea-garden/art/chipmunk-sugar-box/chipmunk-sugar-box.webp', x: 3655, y: 1800, width: 210, height: 240, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/hare-sesame-brittle', {width: 4608, height: 3072, layers: [
  {id: 'hare-sesame-brittle-shadow', file: 'scenes/bamboo-grove-tea-garden/art/hare-sesame-brittle/shadow.webp', x: 4120, y: 2074, width: 239, height: 53, detail: 1},
  {id: 'hare-sesame-brittle', file: 'scenes/bamboo-grove-tea-garden/art/hare-sesame-brittle/hare-sesame-brittle.webp', x: 4110, y: 1800, width: 260, height: 300, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/dormouse-dango-nibbler', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-dango-nibbler-shadow', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-dango-nibbler/shadow.webp', x: 3237, y: 2502, width: 166, height: 37, detail: 1},
  {id: 'dormouse-dango-nibbler', file: 'scenes/bamboo-grove-tea-garden/art/dormouse-dango-nibbler/dormouse-dango-nibbler.webp', x: 3230, y: 2310, width: 180, height: 210, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/possum-tea-table-bench', {width: 4608, height: 3072, layers: [
  {id: 'possum-tea-table-bench-shadow', file: 'scenes/bamboo-grove-tea-garden/art/possum-tea-table-bench/shadow.webp', x: 3614, y: 2536, width: 212, height: 47, detail: 1},
  {id: 'possum-tea-table-bench', file: 'scenes/bamboo-grove-tea-garden/art/possum-tea-table-bench/possum-tea-table-bench.webp', x: 3605, y: 2300, width: 230, height: 260, detail: 1}
]});

addLayers('bamboo-grove-tea-garden/robin-tea-bunting', {width: 4608, height: 3072, layers: [
  {id: 'robin-tea-bunting-shadow', file: 'scenes/bamboo-grove-tea-garden/art/robin-tea-bunting/shadow.webp', x: 4072, y: 2461, width: 175, height: 38, detail: 1},
  {id: 'robin-tea-bunting', file: 'scenes/bamboo-grove-tea-garden/art/robin-tea-bunting/robin-tea-bunting.webp', x: 4065, y: 2260, width: 190, height: 220, detail: 1}
]});

