// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 12 can be built and tested first.

addLayers('greenhouse/floor', {width: 4608, height: 3072, layers: [
  {id: 'greenhouse', file: 'scenes/greenhouse/art/floor/greenhouse.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('greenhouse/whispering-lily-fountain', {width: 4608, height: 3072, layers: [
  {id: 'fountain-base', file: 'scenes/greenhouse/art/fountain/fountain-base.webp', x: 1440, y: 1200, width: 400, height: 440, detail: 1},
  {id: 'fountain-lily', file: 'scenes/greenhouse/art/fountain/fountain-lily.webp', x: 1440, y: 1200, width: 400, height: 440, detail: 1},
  {id: 'frogs-tub', file: 'scenes/greenhouse/art/fountain/frogs-tub.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'frogs-tub-bloom', file: 'scenes/greenhouse/art/fountain/frogs-tub-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'chameleon-wand', file: 'scenes/greenhouse/art/fountain/chameleon-wand.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'chameleon-wand-bloom', file: 'scenes/greenhouse/art/fountain/chameleon-wand-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'moles-pots', file: 'scenes/greenhouse/art/fountain/moles-pots.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'moles-pots-bloom', file: 'scenes/greenhouse/art/fountain/moles-pots-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'slippers-bee', file: 'scenes/greenhouse/art/fountain/slippers-bee.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'slippers-bee-bloom', file: 'scenes/greenhouse/art/fountain/slippers-bee-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'hedgehog-pots', file: 'scenes/greenhouse/art/fountain/hedgehog-pots.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'hedgehog-pots-bloom', file: 'scenes/greenhouse/art/fountain/hedgehog-pots-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'snails-race', file: 'scenes/greenhouse/art/fountain/snails-race.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false},
  {id: 'snails-race-bloom', file: 'scenes/greenhouse/art/fountain/snails-race-bloom.webp', x: 1480, y: 1220, width: 320, height: 240, detail: 1, visible: false}
]});

addLayers('greenhouse/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/greenhouse/art/pip/pip-suitcase.webp', x: 1730, y: 2240, width: 180, height: 140, detail: 1},
  {id: 'pip', file: 'scenes/greenhouse/art/pip/pip.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1},
  {id: 'pip-wave', file: 'scenes/greenhouse/art/pip/pip-wave.webp', x: 1810, y: 1930, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-trowel', file: 'scenes/greenhouse/art/pip/prop-trowel.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-spout', file: 'scenes/greenhouse/art/pip/prop-spout.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-bell', file: 'scenes/greenhouse/art/pip/prop-bell.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false},
  {id: 'prop-envelope', file: 'scenes/greenhouse/art/pip/prop-envelope.webp', x: 1970, y: 2070, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('greenhouse/dormouse-sprout', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-sprout', file: 'scenes/greenhouse/art/dormouse-sprout/dormouse-sprout.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1},
  {id: 'sprout-bloom', file: 'scenes/greenhouse/art/dormouse-sprout/sprout-bloom.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1, visible: false},
  {id: 'dormouse-hug', file: 'scenes/greenhouse/art/dormouse-sprout/dormouse-hug.webp', x: 2120, y: 2050, width: 240, height: 270, detail: 1, visible: false}
]});

addLayers('greenhouse/sleepy-moth', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-moth', file: 'scenes/greenhouse/art/sleepy-moth/sleepy-moth.webp', x: 3180, y: 2470, width: 120, height: 150, detail: 1}
]});

addLayers('greenhouse/toad-terrarium', {width: 4608, height: 3072, layers: [
  {id: 'toad-terrarium', file: 'scenes/greenhouse/art/toad-terrarium/toad-terrarium.webp', x: 1675, y: 2660, width: 170, height: 180, detail: 1}
]});

addLayers('greenhouse/motes', {width: 4608, height: 3072, layers: [
  {id: 'motes', file: 'scenes/greenhouse/art/motes/motes.webp', x: 2000, y: 1300, width: 600, height: 400, detail: 1, visible: false}
]});

addLayers('greenhouse/hedgehog-gardener', {width: 4608, height: 3072, layers: [
  {id: 'hedgehog-gardener', file: 'scenes/greenhouse/art/hedgehog-gardener/hedgehog-gardener.webp', x: 505, y: 650, width: 230, height: 290, detail: 1}
]});

addLayers('greenhouse/mole-seedpacket', {width: 4608, height: 3072, layers: [
  {id: 'mole-seedpacket', file: 'scenes/greenhouse/art/mole-seedpacket/mole-seedpacket.webp', x: 275, y: 860, width: 210, height: 260, detail: 1}
]});

addLayers('greenhouse/robin-seed-sorter', {width: 4608, height: 3072, layers: [
  {id: 'robin-seed-sorter', file: 'scenes/greenhouse/art/robin-seed-sorter/robin-seed-sorter.webp', x: 835, y: 630, width: 170, height: 230, detail: 1}
]});

addLayers('greenhouse/shrew-potting-assistant', {width: 4608, height: 3072, layers: [
  {id: 'shrew-potting-assistant', file: 'scenes/greenhouse/art/shrew-potting-assistant/shrew-potting-assistant.webp', x: 1085, y: 570, width: 150, height: 210, detail: 1}
]});

addLayers('greenhouse/dormouse-flowerpot-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-flowerpot-sleeper', file: 'scenes/greenhouse/art/dormouse-flowerpot-sleeper/dormouse-flowerpot-sleeper.webp', x: 420, y: 470, width: 160, height: 190, detail: 1}
]});

addLayers('greenhouse/badger-compost-master', {width: 4608, height: 3072, layers: [
  {id: 'badger-compost-master', file: 'scenes/greenhouse/art/badger-compost-master/badger-compost-master.webp', x: 1190, y: 700, width: 260, height: 340, detail: 1}
]});

addLayers('greenhouse/chipmunk-garden-twine', {width: 4608, height: 3072, layers: [
  {id: 'chipmunk-garden-twine', file: 'scenes/greenhouse/art/chipmunk-garden-twine/chipmunk-garden-twine.webp', x: 155, y: 590, width: 170, height: 230, detail: 1}
]});

addLayers('greenhouse/toad-bench-sleeper', {width: 4608, height: 3072, layers: [
  {id: 'toad-bench-sleeper', file: 'scenes/greenhouse/art/toad-bench-sleeper/toad-bench-sleeper.webp', x: 705, y: 280, width: 230, height: 260, detail: 1}
]});

addLayers('greenhouse/fieldmouse-calligraphy', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-calligraphy', file: 'scenes/greenhouse/art/fieldmouse-calligraphy/fieldmouse-calligraphy.webp', x: 940, y: 160, width: 160, height: 220, detail: 1}
]});

addLayers('greenhouse/snail-babypot', {width: 4608, height: 3072, layers: [
  {id: 'snail-babypot', file: 'scenes/greenhouse/art/snail-babypot/snail-babypot.webp', x: 575, y: 2180, width: 170, height: 180, detail: 1}
]});

addLayers('greenhouse/bat-tinypot', {width: 4608, height: 3072, layers: [
  {id: 'bat-tinypot', file: 'scenes/greenhouse/art/bat-tinypot/bat-tinypot.webp', x: 1035, y: 1610, width: 210, height: 270, detail: 1}
]});

addLayers('greenhouse/chameleon-succulent', {width: 4608, height: 3072, layers: [
  {id: 'chameleon-succulent', file: 'scenes/greenhouse/art/chameleon-succulent/chameleon-succulent.webp', x: 225, y: 1600, width: 190, height: 220, detail: 1}
]});

addLayers('greenhouse/harvestmouse-cactus', {width: 4608, height: 3072, layers: [
  {id: 'harvestmouse-cactus', file: 'scenes/greenhouse/art/harvestmouse-cactus/harvestmouse-cactus.webp', x: 1275, y: 2300, width: 170, height: 240, detail: 1}
]});

addLayers('greenhouse/gecko-dewdrop-collector', {width: 4608, height: 3072, layers: [
  {id: 'gecko-dewdrop-collector', file: 'scenes/greenhouse/art/gecko-dewdrop-collector/gecko-dewdrop-collector.webp', x: 795, y: 2540, width: 170, height: 200, detail: 1}
]});

addLayers('greenhouse/tortoise-terrarium-inspector', {width: 4608, height: 3072, layers: [
  {id: 'tortoise-terrarium-inspector', file: 'scenes/greenhouse/art/tortoise-terrarium-inspector/tortoise-terrarium-inspector.webp', x: 280, y: 2390, width: 280, height: 250, detail: 1}
]});

addLayers('greenhouse/treefrog-jadeleaf', {width: 4608, height: 3072, layers: [
  {id: 'treefrog-jadeleaf', file: 'scenes/greenhouse/art/treefrog-jadeleaf/treefrog-jadeleaf.webp', x: 535, y: 1430, width: 170, height: 190, detail: 1}
]});

addLayers('greenhouse/woodmouse-pebbles', {width: 4608, height: 3072, layers: [
  {id: 'woodmouse-pebbles', file: 'scenes/greenhouse/art/woodmouse-pebbles/woodmouse-pebbles.webp', x: 880, y: 1890, width: 160, height: 230, detail: 1}
]});

addLayers('greenhouse/grasshopper-polisher', {width: 4608, height: 3072, layers: [
  {id: 'grasshopper-polisher', file: 'scenes/greenhouse/art/grasshopper-polisher/grasshopper-polisher.webp', x: 165, y: 2090, width: 150, height: 170, detail: 1}
]});

addLayers('greenhouse/frog-watering-apron', {width: 4608, height: 3072, layers: [
  {id: 'frog-watering-apron', file: 'scenes/greenhouse/art/frog-watering-apron/frog-watering-apron.webp', x: 1705, y: 2240, width: 230, height: 280, detail: 1}
]});

addLayers('greenhouse/fieldmouse-wheelbarrow', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-wheelbarrow', file: 'scenes/greenhouse/art/fieldmouse-wheelbarrow/fieldmouse-wheelbarrow.webp', x: 2185, y: 2430, width: 270, height: 250, detail: 1}
]});

addLayers('greenhouse/otter-fountain-keeper', {width: 4608, height: 3072, layers: [
  {id: 'otter-fountain-keeper', file: 'scenes/greenhouse/art/otter-fountain-keeper/otter-fountain-keeper.webp', x: 1565, y: 1500, width: 230, height: 300, detail: 1}
]});

addLayers('greenhouse/dragonfly-mist-pilot', {width: 4608, height: 3072, layers: [
  {id: 'dragonfly-mist-pilot', file: 'scenes/greenhouse/art/dragonfly-mist-pilot/dragonfly-mist-pilot.webp', x: 1985, y: 1770, width: 150, height: 170, detail: 1}
]});

addLayers('greenhouse/waterbeetle-coach', {width: 4608, height: 3072, layers: [
  {id: 'waterbeetle-coach', file: 'scenes/greenhouse/art/waterbeetle-coach/waterbeetle-coach.webp', x: 2490, y: 1880, width: 140, height: 160, detail: 1}
]});

addLayers('greenhouse/kingfisher-fountain-rim', {width: 4608, height: 3072, layers: [
  {id: 'kingfisher-fountain-rim', file: 'scenes/greenhouse/art/kingfisher-fountain-rim/kingfisher-fountain-rim.webp', x: 1830, y: 1120, width: 180, height: 240, detail: 1}
]});

addLayers('greenhouse/newt-fountain-diver', {width: 4608, height: 3072, layers: [
  {id: 'newt-fountain-diver', file: 'scenes/greenhouse/art/newt-fountain-diver/newt-fountain-diver.webp', x: 2670, y: 1550, width: 180, height: 210, detail: 1}
]});

addLayers('greenhouse/duckling-floating-candle', {width: 4608, height: 3072, layers: [
  {id: 'duckling-floating-candle', file: 'scenes/greenhouse/art/duckling-floating-candle/duckling-floating-candle.webp', x: 2070, y: 1350, width: 180, height: 190, detail: 1}
]});

addLayers('greenhouse/pondsnail-plinth', {width: 4608, height: 3072, layers: [
  {id: 'pondsnail-plinth', file: 'scenes/greenhouse/art/pondsnail-plinth/pondsnail-plinth.webp', x: 2850, y: 2290, width: 140, height: 150, detail: 1}
]});

addLayers('greenhouse/owl-night-gardener', {width: 4608, height: 3072, layers: [
  {id: 'owl-night-gardener', file: 'scenes/greenhouse/art/owl-night-gardener/owl-night-gardener.webp', x: 3615, y: 1940, width: 250, height: 340, detail: 1}
]});

addLayers('greenhouse/luna-moth-pollinator', {width: 4608, height: 3072, layers: [
  {id: 'luna-moth-pollinator', file: 'scenes/greenhouse/art/luna-moth-pollinator/luna-moth-pollinator.webp', x: 4115, y: 1930, width: 210, height: 230, detail: 1}
]});

addLayers('greenhouse/silkmoth-weaver', {width: 4608, height: 3072, layers: [
  {id: 'silkmoth-weaver', file: 'scenes/greenhouse/art/silkmoth-weaver/silkmoth-weaver.webp', x: 3395, y: 1820, width: 170, height: 200, detail: 1}
]});

addLayers('greenhouse/treefrog-bower-singer', {width: 4608, height: 3072, layers: [
  {id: 'treefrog-bower-singer', file: 'scenes/greenhouse/art/treefrog-bower-singer/treefrog-bower-singer.webp', x: 3870, y: 2330, width: 180, height: 230, detail: 1}
]});

addLayers('greenhouse/white-ferret-nightcap', {width: 4608, height: 3072, layers: [
  {id: 'white-ferret-nightcap', file: 'scenes/greenhouse/art/white-ferret-nightcap/white-ferret-nightcap.webp', x: 4305, y: 2200, width: 230, height: 320, detail: 1}
]});

addLayers('greenhouse/flyingsquirrel-bower', {width: 4608, height: 3072, layers: [
  {id: 'flyingsquirrel-bower', file: 'scenes/greenhouse/art/flyingsquirrel-bower/flyingsquirrel-bower.webp', x: 3250, y: 2180, width: 220, height: 260, detail: 1}
]});

addLayers('greenhouse/dormouse-nectar-sipper', {width: 4608, height: 3072, layers: [
  {id: 'dormouse-nectar-sipper', file: 'scenes/greenhouse/art/dormouse-nectar-sipper/dormouse-nectar-sipper.webp', x: 3565, y: 1590, width: 150, height: 190, detail: 1}
]});

addLayers('greenhouse/greyhare-botanist', {width: 4608, height: 3072, layers: [
  {id: 'greyhare-botanist', file: 'scenes/greenhouse/art/greyhare-botanist/greyhare-botanist.webp', x: 3965, y: 1430, width: 230, height: 330, detail: 1}
]});

addLayers('greenhouse/canary-night-watch', {width: 4608, height: 3072, layers: [
  {id: 'canary-night-watch', file: 'scenes/greenhouse/art/canary-night-watch/canary-night-watch.webp', x: 4280, y: 1640, width: 160, height: 220, detail: 1}
]});

addLayers('greenhouse/rabbit-carrots', {width: 4608, height: 3072, layers: [
  {id: 'rabbit-carrots', file: 'scenes/greenhouse/art/rabbit-carrots/rabbit-carrots.webp', x: 2525, y: 400, width: 230, height: 320, detail: 1}
]});

addLayers('greenhouse/badger-tomatoes', {width: 4608, height: 3072, layers: [
  {id: 'badger-tomatoes', file: 'scenes/greenhouse/art/badger-tomatoes/badger-tomatoes.webp', x: 2110, y: 150, width: 260, height: 330, detail: 1}
]});

addLayers('greenhouse/woodchuck-vine-trainer', {width: 4608, height: 3072, layers: [
  {id: 'woodchuck-vine-trainer', file: 'scenes/greenhouse/art/woodchuck-vine-trainer/woodchuck-vine-trainer.webp', x: 2910, y: 550, width: 220, height: 290, detail: 1}
]});

addLayers('greenhouse/guineapig-lettuce', {width: 4608, height: 3072, layers: [
  {id: 'guineapig-lettuce', file: 'scenes/greenhouse/art/guineapig-lettuce/guineapig-lettuce.webp', x: 1830, y: 100, width: 180, height: 220, detail: 1}
]});

addLayers('greenhouse/skunk-strawberry-picker', {width: 4608, height: 3072, layers: [
  {id: 'skunk-strawberry-picker', file: 'scenes/greenhouse/art/skunk-strawberry-picker/skunk-strawberry-picker.webp', x: 3250, y: 680, width: 220, height: 280, detail: 1}
]});

addLayers('greenhouse/porcupine-pea-sheller', {width: 4608, height: 3072, layers: [
  {id: 'porcupine-pea-sheller', file: 'scenes/greenhouse/art/porcupine-pea-sheller/porcupine-pea-sheller.webp', x: 3565, y: 540, width: 230, height: 280, detail: 1}
]});

addLayers('greenhouse/groundhog-melon-tapper', {width: 4608, height: 3072, layers: [
  {id: 'groundhog-melon-tapper', file: 'scenes/greenhouse/art/groundhog-melon-tapper/groundhog-melon-tapper.webp', x: 3900, y: 280, width: 240, height: 300, detail: 1}
]});

addLayers('greenhouse/fieldmouse-cucumber-guard', {width: 4608, height: 3072, layers: [
  {id: 'fieldmouse-cucumber-guard', file: 'scenes/greenhouse/art/fieldmouse-cucumber-guard/fieldmouse-cucumber-guard.webp', x: 2805, y: 230, width: 150, height: 210, detail: 1}
]});

addLayers('greenhouse/treefrog-tomato-sponge', {width: 4608, height: 3072, layers: [
  {id: 'treefrog-tomato-sponge', file: 'scenes/greenhouse/art/treefrog-tomato-sponge/treefrog-tomato-sponge.webp', x: 4255, y: 680, width: 170, height: 220, detail: 1}
]});

addLayers('greenhouse/finds', {width: 4608, height: 3072, layers: [
  {id: 'striped-seed-packet', file: 'scenes/greenhouse/art/finds/striped-seed-packet.webp', x: 432, y: 1192, width: 96, height: 96, detail: 1},
  {id: 'wooden-potting-dibber', file: 'scenes/greenhouse/art/finds/wooden-potting-dibber.webp', x: 928, y: 1008, width: 104, height: 104, detail: 1},
  {id: 'brass-garden-trowel', file: 'scenes/greenhouse/art/finds/brass-garden-trowel.webp', x: 1190, y: 770, width: 100, height: 100, detail: 1},
  {id: 'terracotta-pot-sprout', file: 'scenes/greenhouse/art/finds/terracotta-pot-sprout.webp', x: 706, y: 2146, width: 108, height: 108, detail: 1},
  {id: 'glowing-moonstone-pebble', file: 'scenes/greenhouse/art/finds/glowing-moonstone-pebble.webp', x: 1176, y: 2396, width: 88, height: 88, detail: 1},
  {id: 'woven-raffia-plant-tie', file: 'scenes/greenhouse/art/finds/woven-raffia-plant-tie.webp', x: 454, y: 2474, width: 92, height: 92, detail: 1},
  {id: 'golden-watering-can', file: 'scenes/greenhouse/art/finds/golden-watering-can.webp', x: 1922, y: 1602, width: 116, height: 116, detail: 1},
  {id: 'carved-frog-fountain-spout', file: 'scenes/greenhouse/art/finds/carved-frog-fountain-spout.webp', x: 2368, y: 1768, width: 104, height: 104, detail: 1},
  {id: 'floating-glass-mist-orb', file: 'scenes/greenhouse/art/finds/floating-glass-mist-orb.webp', x: 2592, y: 2252, width: 96, height: 96, detail: 1},
  {id: 'round-gardening-glasses', file: 'scenes/greenhouse/art/finds/round-gardening-glasses.webp', x: 3534, y: 2274, width: 92, height: 92, detail: 1},
  {id: 'crescent-moon-plant-marker', file: 'scenes/greenhouse/art/finds/crescent-moon-plant-marker.webp', x: 4068, y: 1968, width: 104, height: 104, detail: 1},
  {id: 'silver-night-bloom-bell', file: 'scenes/greenhouse/art/finds/silver-night-bloom-bell.webp', x: 3818, y: 1878, width: 84, height: 84, detail: 1},
  {id: 'painted-wooden-plant-stake', file: 'scenes/greenhouse/art/finds/painted-wooden-plant-stake.webp', x: 3064, y: 564, width: 112, height: 112, detail: 1},
  {id: 'mini-brass-garden-shears', file: 'scenes/greenhouse/art/finds/mini-brass-garden-shears.webp', x: 3396, y: 736, width: 88, height: 88, detail: 1},
  {id: 'velvet-seed-saving-envelope', file: 'scenes/greenhouse/art/finds/velvet-seed-saving-envelope.webp', x: 2438, y: 378, width: 84, height: 84, detail: 1}
]});

addLayers('greenhouse/small', {width: 144, height: 144, layers: [
  {id: 'striped-seed-packet', file: 'scenes/greenhouse/art/small/striped-seed-packet.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-potting-dibber', file: 'scenes/greenhouse/art/small/wooden-potting-dibber.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'brass-garden-trowel', file: 'scenes/greenhouse/art/small/brass-garden-trowel.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'terracotta-pot-sprout', file: 'scenes/greenhouse/art/small/terracotta-pot-sprout.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'glowing-moonstone-pebble', file: 'scenes/greenhouse/art/small/glowing-moonstone-pebble.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'woven-raffia-plant-tie', file: 'scenes/greenhouse/art/small/woven-raffia-plant-tie.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'golden-watering-can', file: 'scenes/greenhouse/art/small/golden-watering-can.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'carved-frog-fountain-spout', file: 'scenes/greenhouse/art/small/carved-frog-fountain-spout.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'floating-glass-mist-orb', file: 'scenes/greenhouse/art/small/floating-glass-mist-orb.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'round-gardening-glasses', file: 'scenes/greenhouse/art/small/round-gardening-glasses.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'crescent-moon-plant-marker', file: 'scenes/greenhouse/art/small/crescent-moon-plant-marker.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'silver-night-bloom-bell', file: 'scenes/greenhouse/art/small/silver-night-bloom-bell.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'painted-wooden-plant-stake', file: 'scenes/greenhouse/art/small/painted-wooden-plant-stake.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'mini-brass-garden-shears', file: 'scenes/greenhouse/art/small/mini-brass-garden-shears.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'velvet-seed-saving-envelope', file: 'scenes/greenhouse/art/small/velvet-seed-saving-envelope.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'star-flower', file: 'scenes/greenhouse/art/small/star-flower.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'greenhouse-lantern', file: 'scenes/greenhouse/art/small/greenhouse-lantern.webp', x: 0, y: 0, width: 56, height: 96, detail: 1},
  {id: 'pollen-mote', file: 'scenes/greenhouse/art/small/pollen-mote.webp', x: 0, y: 0, width: 72, height: 72, detail: 1}
]});
