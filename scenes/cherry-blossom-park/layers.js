// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 13 can be built and tested first.

addLayers('cherry-blossom-park/floor', {width: 4608, height: 3072, layers: [
  {id: 'park', file: 'scenes/cherry-blossom-park/art/floor/park.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('cherry-blossom-park/tea-pavilion', {width: 4608, height: 3072, layers: [
  {id: 'pavilion-base', file: 'scenes/cherry-blossom-park/art/tea-pavilion/pavilion-base.webp', x: 1440, y: 1200, width: 400, height: 440, detail: 1},
  {id: 'pavilion-roof', file: 'scenes/cherry-blossom-park/art/tea-pavilion/pavilion-roof.webp', x: 1440, y: 1200, width: 400, height: 440, detail: 1},
  {id: 'shiba-dango', file: 'scenes/cherry-blossom-park/art/tea-pavilion/shiba-dango.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'shiba-dango-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/shiba-dango-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'baby-kestrel', file: 'scenes/cherry-blossom-park/art/tea-pavilion/baby-kestrel.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'baby-kestrel-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/baby-kestrel-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'otter-matcha', file: 'scenes/cherry-blossom-park/art/tea-pavilion/otter-matcha.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'otter-matcha-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/otter-matcha-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'hedgehog-taiko', file: 'scenes/cherry-blossom-park/art/tea-pavilion/hedgehog-taiko.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'hedgehog-taiko-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/hedgehog-taiko-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'tanuki-teapot', file: 'scenes/cherry-blossom-park/art/tea-pavilion/tanuki-teapot.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'tanuki-teapot-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/tanuki-teapot-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'duckling-regatta', file: 'scenes/cherry-blossom-park/art/tea-pavilion/duckling-regatta.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'duckling-regatta-bloom', file: 'scenes/cherry-blossom-park/art/tea-pavilion/duckling-regatta-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false}
]});

addLayers('cherry-blossom-park/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/cherry-blossom-park/art/pip/pip-suitcase.webp', x: 1730, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip', file: 'scenes/cherry-blossom-park/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-wave', file: 'scenes/cherry-blossom-park/art/pip/pip-wave.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-whisk', file: 'scenes/cherry-blossom-park/art/pip/prop-whisk.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-dango', file: 'scenes/cherry-blossom-park/art/pip/prop-dango.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-fan', file: 'scenes/cherry-blossom-park/art/pip/prop-fan.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-chime', file: 'scenes/cherry-blossom-park/art/pip/prop-chime.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('cherry-blossom-park/hana-shiba', {width: 4608, height: 3072, layers: [
  {id: 'hana-shiba', file: 'scenes/cherry-blossom-park/art/hana-shiba/hana-shiba.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'hana-celebrate', file: 'scenes/cherry-blossom-park/art/hana-shiba/hana-celebrate.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'hana-hug', file: 'scenes/cherry-blossom-park/art/hana-shiba/hana-hug.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1, visible: false}
]});

addLayers('cherry-blossom-park/sleepy-koala', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-koala', file: 'scenes/cherry-blossom-park/art/sleepy-koala/sleepy-koala.webp', x: 3180, y: 2470, width: 120, height: 150, detail: 1}
]});

addLayers('cherry-blossom-park/teacup-mouse', {width: 4608, height: 3072, layers: [
  {id: 'teacup-mouse', file: 'scenes/cherry-blossom-park/art/teacup-mouse/teacup-mouse.webp', x: 1675, y: 2660, width: 170, height: 180, detail: 1}
]});

addLayers('cherry-blossom-park/petals', {width: 4608, height: 3072, layers: [
  {id: 'petals', file: 'scenes/cherry-blossom-park/art/petals/petals.webp', x: 2000, y: 1300, width: 600, height: 400, detail: 1, visible: false}
]});

addLayers('cherry-blossom-park/finds', {width: 4608, height: 3072, layers: [
  {id: 'checkered-picnic-mat', file: 'scenes/cherry-blossom-park/art/finds/checkered-picnic-mat.webp', x: 428, y: 1188, width: 104, height: 104, detail: 1},
  {id: 'tricolor-hanami-dango', file: 'scenes/cherry-blossom-park/art/finds/tricolor-hanami-dango.webp', x: 932, y: 1012, width: 96, height: 96, detail: 1},
  {id: 'woven-willow-lunchbox', file: 'scenes/cherry-blossom-park/art/finds/woven-willow-lunchbox.webp', x: 1190, y: 770, width: 100, height: 100, detail: 1},
  {id: 'red-lacquer-bridge-peg', file: 'scenes/cherry-blossom-park/art/finds/red-lacquer-bridge-peg.webp', x: 714, y: 2154, width: 92, height: 92, detail: 1},
  {id: 'floating-paper-boat', file: 'scenes/cherry-blossom-park/art/finds/floating-paper-boat.webp', x: 1176, y: 2396, width: 88, height: 88, detail: 1},
  {id: 'bamboo-pond-scoop', file: 'scenes/cherry-blossom-park/art/finds/bamboo-pond-scoop.webp', x: 452, y: 2472, width: 96, height: 96, detail: 1},
  {id: 'bamboo-tea-whisk', file: 'scenes/cherry-blossom-park/art/finds/bamboo-tea-whisk.webp', x: 1934, y: 1614, width: 92, height: 92, detail: 1},
  {id: 'ceramic-cherry-teacup', file: 'scenes/cherry-blossom-park/art/finds/ceramic-cherry-teacup.webp', x: 2376, y: 1776, width: 88, height: 88, detail: 1},
  {id: 'cast-iron-tea-kettle', file: 'scenes/cherry-blossom-park/art/finds/cast-iron-tea-kettle.webp', x: 2586, y: 2246, width: 108, height: 108, detail: 1},
  {id: 'carp-streamer-koinobori', file: 'scenes/cherry-blossom-park/art/finds/carp-streamer-koinobori.webp', x: 3528, y: 2268, width: 104, height: 104, detail: 1},
  {id: 'painted-cherry-folding-fan', file: 'scenes/cherry-blossom-park/art/finds/painted-cherry-folding-fan.webp', x: 4072, y: 1972, width: 96, height: 96, detail: 1},
  {id: 'wooden-kite-string-spool', file: 'scenes/cherry-blossom-park/art/finds/wooden-kite-string-spool.webp', x: 3814, y: 1874, width: 92, height: 92, detail: 1},
  {id: 'paper-cherry-lantern', file: 'scenes/cherry-blossom-park/art/finds/paper-cherry-lantern.webp', x: 3070, y: 570, width: 100, height: 100, detail: 1},
  {id: 'wooden-clog-geta', file: 'scenes/cherry-blossom-park/art/finds/wooden-clog-geta.webp', x: 3396, y: 736, width: 88, height: 88, detail: 1},
  {id: 'golden-blossom-wind-chime', file: 'scenes/cherry-blossom-park/art/finds/golden-blossom-wind-chime.webp', x: 2434, y: 374, width: 92, height: 92, detail: 1}
]});

addLayers('cherry-blossom-park/small', {width: 144, height: 144, layers: [
  {id: 'checkered-picnic-mat', file: 'scenes/cherry-blossom-park/art/small/checkered-picnic-mat.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'tricolor-hanami-dango', file: 'scenes/cherry-blossom-park/art/small/tricolor-hanami-dango.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'woven-willow-lunchbox', file: 'scenes/cherry-blossom-park/art/small/woven-willow-lunchbox.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'red-lacquer-bridge-peg', file: 'scenes/cherry-blossom-park/art/small/red-lacquer-bridge-peg.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'floating-paper-boat', file: 'scenes/cherry-blossom-park/art/small/floating-paper-boat.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'bamboo-pond-scoop', file: 'scenes/cherry-blossom-park/art/small/bamboo-pond-scoop.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'bamboo-tea-whisk', file: 'scenes/cherry-blossom-park/art/small/bamboo-tea-whisk.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'ceramic-cherry-teacup', file: 'scenes/cherry-blossom-park/art/small/ceramic-cherry-teacup.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cast-iron-tea-kettle', file: 'scenes/cherry-blossom-park/art/small/cast-iron-tea-kettle.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'carp-streamer-koinobori', file: 'scenes/cherry-blossom-park/art/small/carp-streamer-koinobori.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'painted-cherry-folding-fan', file: 'scenes/cherry-blossom-park/art/small/painted-cherry-folding-fan.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-kite-string-spool', file: 'scenes/cherry-blossom-park/art/small/wooden-kite-string-spool.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'paper-cherry-lantern', file: 'scenes/cherry-blossom-park/art/small/paper-cherry-lantern.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-clog-geta', file: 'scenes/cherry-blossom-park/art/small/wooden-clog-geta.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'golden-blossom-wind-chime', file: 'scenes/cherry-blossom-park/art/small/golden-blossom-wind-chime.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'cherry-lantern', file: 'scenes/cherry-blossom-park/art/small/cherry-lantern.webp', x: 0, y: 0, width: 28, height: 48, detail: 1},
  {id: 'blossom-pin', file: 'scenes/cherry-blossom-park/art/small/blossom-pin.webp', x: 0, y: 0, width: 36, height: 36, detail: 1},
  {id: 'petal-mote', file: 'scenes/cherry-blossom-park/art/small/petal-mote.webp', x: 0, y: 0, width: 64, height: 64, detail: 1}
]});

addLayers('cherry-blossom-park/red-panda-picnicker', {width: 4608, height: 3072, layers: [
  {id: 'red-panda-picnicker', file: 'scenes/cherry-blossom-park/art/red-panda-picnicker/red-panda-picnicker.webp', x: 505, y: 650, width: 230, height: 290, detail: 1}
]});

addLayers('cherry-blossom-park/chipmunk-sandwich-nibbler', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-sandwich-nibbler', file: 'scenes/cherry-blossom-park/art/chipmunk-sandwich-nibbler/chipmunk-sandwich-nibbler.webp', x: 325, y: 540, width: 190, height: 240, detail: 1}
]});

addLayers('cherry-blossom-park/dormouse-thermos', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-thermos', file: 'scenes/cherry-blossom-park/art/dormouse-thermos/dormouse-thermos.webp', x: 840, y: 650, width: 160, height: 210, detail: 1}
]});

addLayers('cherry-blossom-park/badger-mat-spreader', {width: 4608, height: 3072, layers: [
  {id: 'badger-mat-spreader', file: 'scenes/cherry-blossom-park/art/badger-mat-spreader/badger-mat-spreader.webp', x: 230, y: 780, width: 260, height: 340, detail: 1}
]});

addLayers('cherry-blossom-park/hedgehog-fruit-skewers', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-fruit-skewers', file: 'scenes/cherry-blossom-park/art/hedgehog-fruit-skewers/hedgehog-fruit-skewers.webp', x: 1065, y: 790, width: 190, height: 250, detail: 1}
]});

addLayers('cherry-blossom-park/woodmouse-napkin-folder', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-napkin-folder', file: 'scenes/cherry-blossom-park/art/woodmouse-napkin-folder/woodmouse-napkin-folder.webp', x: 695, y: 1000, width: 170, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/robin-crumb-picker', {width: 4608, height: 3072, layers: [
  {id: 'robin-crumb-picker', file: 'scenes/cherry-blossom-park/art/robin-crumb-picker/robin-crumb-picker.webp', x: 1235, y: 450, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/harvestmouse-lemonade', {width: 4608, height: 3072, layers: [
  {id: 'harvestmouse-lemonade', file: 'scenes/cherry-blossom-park/art/harvestmouse-lemonade/harvestmouse-lemonade.webp', x: 400, y: 260, width: 160, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/fieldmouse-camera', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-camera', file: 'scenes/cherry-blossom-park/art/fieldmouse-camera/fieldmouse-camera.webp', x: 955, y: 290, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/otter-bridge-painter', {width: 4608, height: 3072, layers: [
  {id: 'otter-bridge-painter', file: 'scenes/cherry-blossom-park/art/otter-bridge-painter/otter-bridge-painter.webp', x: 525, y: 1430, width: 230, height: 290, detail: 1}
]});

addLayers('cherry-blossom-park/carp-watcher-toad', {width: 4608, height: 3072, layers: [
  {id: 'carp-watcher-toad', file: 'scenes/cherry-blossom-park/art/carp-watcher-toad/carp-watcher-toad.webp', x: 275, y: 1700, width: 210, height: 260, detail: 1}
]});

addLayers('cherry-blossom-park/turtle-sunbather-bridge', {width: 4608, height: 3072, layers: [
  {id: 'turtle-sunbather-bridge', file: 'scenes/cherry-blossom-park/art/turtle-sunbather-bridge/turtle-sunbather-bridge.webp', x: 820, y: 1620, width: 200, height: 240, detail: 1}
]});

addLayers('cherry-blossom-park/kingfisher-post-perch', {width: 4608, height: 3072, layers: [
  {id: 'kingfisher-post-perch', file: 'scenes/cherry-blossom-park/art/kingfisher-post-perch/kingfisher-post-perch.webp', x: 1070, y: 1400, width: 180, height: 240, detail: 1}
]});

addLayers('cherry-blossom-park/water-shrew-stick-sailor', {width: 4608, height: 3072, layers: [
  {id: 'water-shrew-stick-sailor', file: 'scenes/cherry-blossom-park/art/water-shrew-stick-sailor/water-shrew-stick-sailor.webp', x: 415, y: 2050, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/duckling-bread-beggar', {width: 4608, height: 3072, layers: [
  {id: 'duckling-bread-beggar', file: 'scenes/cherry-blossom-park/art/duckling-bread-beggar/duckling-bread-beggar.webp', x: 675, y: 2300, width: 170, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/treefrog-rail-snoozer', {width: 4608, height: 3072, layers: [
  {id: 'treefrog-rail-snoozer', file: 'scenes/cherry-blossom-park/art/treefrog-rail-snoozer/treefrog-rail-snoozer.webp', x: 160, y: 2420, width: 160, height: 200, detail: 1}
]});

addLayers('cherry-blossom-park/dragonfly-bridge-guide', {width: 4608, height: 3072, layers: [
  {id: 'dragonfly-bridge-guide', file: 'scenes/cherry-blossom-park/art/dragonfly-bridge-guide/dragonfly-bridge-guide.webp', x: 1165, y: 2230, width: 150, height: 190, detail: 1}
]});

addLayers('cherry-blossom-park/snail-plank-crosser', {width: 4608, height: 3072, layers: [
  {id: 'snail-plank-crosser', file: 'scenes/cherry-blossom-park/art/snail-plank-crosser/snail-plank-crosser.webp', x: 890, y: 2670, width: 140, height: 170, detail: 1}
]});

addLayers('cherry-blossom-park/badger-tea-master', {width: 4608, height: 3072, layers: [
  {id: 'badger-tea-master', file: 'scenes/cherry-blossom-park/art/badger-tea-master/badger-tea-master.webp', x: 1755, y: 1400, width: 250, height: 320, detail: 1}
]});

addLayers('cherry-blossom-park/chipmunk-mochi-pumper', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-mochi-pumper', file: 'scenes/cherry-blossom-park/art/chipmunk-mochi-pumper/chipmunk-mochi-pumper.webp', x: 2045, y: 1310, width: 190, height: 250, detail: 1}
]});

addLayers('cherry-blossom-park/red-panda-kettle-tender', {width: 4608, height: 3072, layers: [
  {id: 'red-panda-kettle-tender', file: 'scenes/cherry-blossom-park/art/red-panda-kettle-tender/red-panda-kettle-tender.webp', x: 2385, y: 1380, width: 230, height: 300, detail: 1}
]});

addLayers('cherry-blossom-park/hedgehog-teacup-stacker', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-teacup-stacker', file: 'scenes/cherry-blossom-park/art/hedgehog-teacup-stacker/hedgehog-teacup-stacker.webp', x: 1660, y: 1720, width: 200, height: 260, detail: 1}
]});

addLayers('cherry-blossom-park/dormouse-sugar-cube', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-sugar-cube', file: 'scenes/cherry-blossom-park/art/dormouse-sugar-cube/dormouse-sugar-cube.webp', x: 2680, y: 1650, width: 160, height: 210, detail: 1}
]});

addLayers('cherry-blossom-park/fieldmouse-menu-chalker', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-menu-chalker', file: 'scenes/cherry-blossom-park/art/fieldmouse-menu-chalker/fieldmouse-menu-chalker.webp', x: 1935, y: 1930, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/squirrel-dango-seller', {width: 4608, height: 3072, layers: [
  {id: 'squirrel-dango-seller', file: 'scenes/cherry-blossom-park/art/squirrel-dango-seller/squirrel-dango-seller.webp', x: 2275, y: 1810, width: 210, height: 270, detail: 1}
]});

addLayers('cherry-blossom-park/sparrow-tea-sipper', {width: 4608, height: 3072, layers: [
  {id: 'sparrow-tea-sipper', file: 'scenes/cherry-blossom-park/art/sparrow-tea-sipper/sparrow-tea-sipper.webp', x: 2560, y: 2310, width: 160, height: 210, detail: 1}
]});

addLayers('cherry-blossom-park/canary-stand-singer', {width: 4608, height: 3072, layers: [
  {id: 'canary-stand-singer', file: 'scenes/cherry-blossom-park/art/canary-stand-singer/canary-stand-singer.webp', x: 1700, y: 1020, width: 160, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/hare-kite-flyer', {width: 4608, height: 3072, layers: [
  {id: 'hare-kite-flyer', file: 'scenes/cherry-blossom-park/art/hare-kite-flyer/hare-kite-flyer.webp', x: 3300, y: 1360, width: 240, height: 320, detail: 1}
]});

addLayers('cherry-blossom-park/flying-squirrel-glider', {width: 4608, height: 3072, layers: [
  {id: 'flying-squirrel-glider', file: 'scenes/cherry-blossom-park/art/flying-squirrel-glider/flying-squirrel-glider.webp', x: 3575, y: 1260, width: 210, height: 260, detail: 1}
]});

addLayers('cherry-blossom-park/hedgehog-spool-winder', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-spool-winder', file: 'scenes/cherry-blossom-park/art/hedgehog-spool-winder/hedgehog-spool-winder.webp', x: 3880, y: 1510, width: 200, height: 270, detail: 1}
]});

addLayers('cherry-blossom-park/shrew-ribbon-tailor', {width: 4608, height: 3072, layers: [
  {id: 'shrew-ribbon-tailor', file: 'scenes/cherry-blossom-park/art/shrew-ribbon-tailor/shrew-ribbon-tailor.webp', x: 3200, y: 1740, width: 160, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/woodchuck-wind-watcher', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-wind-watcher', file: 'scenes/cherry-blossom-park/art/woodchuck-wind-watcher/woodchuck-wind-watcher.webp', x: 4165, y: 1570, width: 230, height: 310, detail: 1}
]});

addLayers('cherry-blossom-park/ferret-kite-rescuer', {width: 4608, height: 3072, layers: [
  {id: 'ferret-kite-rescuer', file: 'scenes/cherry-blossom-park/art/ferret-kite-rescuer/ferret-kite-rescuer.webp', x: 3450, y: 1940, width: 220, height: 300, detail: 1}
]});

addLayers('cherry-blossom-park/mouse-paper-glider', {width: 4608, height: 3072, layers: [
  {id: 'mouse-paper-glider', file: 'scenes/cherry-blossom-park/art/mouse-paper-glider/mouse-paper-glider.webp', x: 3755, y: 2160, width: 170, height: 220, detail: 1}
]});

addLayers('cherry-blossom-park/mole-hilltop-peeker', {width: 4608, height: 3072, layers: [
  {id: 'mole-hilltop-peeker', file: 'scenes/cherry-blossom-park/art/mole-hilltop-peeker/mole-hilltop-peeker.webp', x: 4065, y: 2270, width: 190, height: 250, detail: 1}
]});

addLayers('cherry-blossom-park/kestrel-kite-coach', {width: 4608, height: 3072, layers: [
  {id: 'kestrel-kite-coach', file: 'scenes/cherry-blossom-park/art/kestrel-kite-coach/kestrel-kite-coach.webp', x: 3230, y: 2440, width: 180, height: 240, detail: 1}
]});

addLayers('cherry-blossom-park/deer-fawn-blossom-viewer', {width: 4608, height: 3072, layers: [
  {id: 'deer-fawn-blossom-viewer', file: 'scenes/cherry-blossom-park/art/deer-fawn-blossom-viewer/deer-fawn-blossom-viewer.webp', x: 1920, y: 160, width: 240, height: 320, detail: 1}
]});

addLayers('cherry-blossom-park/racoon-lantern-lighter', {width: 4608, height: 3072, layers: [
  {id: 'racoon-lantern-lighter', file: 'scenes/cherry-blossom-park/art/racoon-lantern-lighter/racoon-lantern-lighter.webp', x: 2310, y: 70, width: 220, height: 290, detail: 1}
]});

addLayers('cherry-blossom-park/possum-branch-hanger', {width: 4608, height: 3072, layers: [
  {id: 'possum-branch-hanger', file: 'scenes/cherry-blossom-park/art/possum-branch-hanger/possum-branch-hanger.webp', x: 2785, y: 190, width: 190, height: 250, detail: 1}
]});

addLayers('cherry-blossom-park/silkmoth-blossom-polisher', {width: 4608, height: 3072, layers: [
  {id: 'silkmoth-blossom-polisher', file: 'scenes/cherry-blossom-park/art/silkmoth-blossom-polisher/silkmoth-blossom-polisher.webp', x: 3135, y: 90, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/caterpillar-leaf-curler', {width: 4608, height: 3072, layers: [
  {id: 'caterpillar-leaf-curler', file: 'scenes/cherry-blossom-park/art/caterpillar-leaf-curler/caterpillar-leaf-curler.webp', x: 3505, y: 290, width: 150, height: 190, detail: 1}
]});

addLayers('cherry-blossom-park/bushbaby-night-lantern', {width: 4608, height: 3072, layers: [
  {id: 'bushbaby-night-lantern', file: 'scenes/cherry-blossom-park/art/bushbaby-night-lantern/bushbaby-night-lantern.webp', x: 3825, y: 120, width: 190, height: 260, detail: 1}
]});

addLayers('cherry-blossom-park/owl-bough-botanist', {width: 4608, height: 3072, layers: [
  {id: 'owl-bough-botanist', file: 'scenes/cherry-blossom-park/art/owl-bough-botanist/owl-bough-botanist.webp', x: 4180, y: 150, width: 240, height: 310, detail: 1}
]});

addLayers('cherry-blossom-park/fieldmouse-parasol', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-parasol', file: 'scenes/cherry-blossom-park/art/fieldmouse-parasol/fieldmouse-parasol.webp', x: 2595, y: 490, width: 170, height: 230, detail: 1}
]});

addLayers('cherry-blossom-park/tree-frog-blossom-hopper', {width: 4608, height: 3072, layers: [
  {id: 'tree-frog-blossom-hopper', file: 'scenes/cherry-blossom-park/art/tree-frog-blossom-hopper/tree-frog-blossom-hopper.webp', x: 3615, y: 520, width: 170, height: 220, detail: 1}
]});
