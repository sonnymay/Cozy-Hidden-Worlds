// STAND-INS: no painted art is in the repo yet. Every picture is a clearly named
// stand-in shape at the planned size, so Scene 7 can be built and tested first.

addLayers('acorn-library/floor', {width: 4608, height: 3072, layers: [
  {id: 'library', file: 'scenes/acorn-library/art/floor/library.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('acorn-library/big-book', {width: 4608, height: 3072, layers: [
  {id: 'lectern', file: 'scenes/acorn-library/art/big-book/lectern.webp', x: 2080, y: 2360, width: 480, height: 370, detail: 1},
  {id: 'book-closed', file: 'scenes/acorn-library/art/big-book/book-closed.webp', x: 2110, y: 2420, width: 420, height: 280, detail: 1},
  {id: 'book-open', file: 'scenes/acorn-library/art/big-book/book-open.webp', x: 2060, y: 2390, width: 520, height: 340, detail: 1, visible: false},
  {id: 'book-rustle', file: 'scenes/acorn-library/art/big-book/book-rustle.webp', x: 2060, y: 2390, width: 520, height: 340, detail: 1, visible: false},
  {id: 'popup-ship-waves', file: 'scenes/acorn-library/art/big-book/popup-ship-waves.webp', x: 2090, y: 2280, width: 460, height: 160, detail: 1, visible: false},
  {id: 'popup-ship-front', file: 'scenes/acorn-library/art/big-book/popup-ship-front.webp', x: 2100, y: 2180, width: 440, height: 280, detail: 1, visible: false},
  {id: 'popup-ship-octopus', file: 'scenes/acorn-library/art/big-book/popup-ship-octopus.webp', x: 2220, y: 2100, width: 200, height: 200, detail: 1, visible: false},
  {id: 'popup-ship-friends', file: 'scenes/acorn-library/art/big-book/popup-ship-friends.webp', x: 2240, y: 2060, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-castle-back', file: 'scenes/acorn-library/art/big-book/popup-castle-back.webp', x: 2080, y: 2120, width: 480, height: 340, detail: 1, visible: false},
  {id: 'popup-castle-dragon', file: 'scenes/acorn-library/art/big-book/popup-castle-dragon.webp', x: 2210, y: 2180, width: 220, height: 220, detail: 1, visible: false},
  {id: 'popup-castle-heart', file: 'scenes/acorn-library/art/big-book/popup-castle-heart.webp', x: 2260, y: 2100, width: 120, height: 120, detail: 1, visible: false},
  {id: 'popup-castle-friends', file: 'scenes/acorn-library/art/big-book/popup-castle-friends.webp', x: 2240, y: 2200, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-rocket-spring', file: 'scenes/acorn-library/art/big-book/popup-rocket-spring.webp', x: 2230, y: 2240, width: 180, height: 260, detail: 1, visible: false},
  {id: 'popup-rocket-body', file: 'scenes/acorn-library/art/big-book/popup-rocket-body.webp', x: 2210, y: 2040, width: 220, height: 320, detail: 1, visible: false},
  {id: 'popup-rocket-chute', file: 'scenes/acorn-library/art/big-book/popup-rocket-chute.webp', x: 2200, y: 1980, width: 240, height: 200, detail: 1, visible: false},
  {id: 'popup-rocket-friends', file: 'scenes/acorn-library/art/big-book/popup-rocket-friends.webp', x: 2240, y: 2120, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-jungle-back', file: 'scenes/acorn-library/art/big-book/popup-jungle-back.webp', x: 2080, y: 2120, width: 480, height: 340, detail: 1, visible: false},
  {id: 'popup-jungle-giraffe', file: 'scenes/acorn-library/art/big-book/popup-jungle-giraffe.webp', x: 2200, y: 2000, width: 240, height: 360, detail: 1, visible: false},
  {id: 'popup-jungle-friends', file: 'scenes/acorn-library/art/big-book/popup-jungle-friends.webp', x: 2240, y: 2260, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-stuck-teacup', file: 'scenes/acorn-library/art/big-book/popup-stuck-teacup.webp', x: 2100, y: 2220, width: 240, height: 240, detail: 1, visible: false},
  {id: 'popup-stuck-engine', file: 'scenes/acorn-library/art/big-book/popup-stuck-engine.webp', x: 2280, y: 2220, width: 260, height: 240, detail: 1, visible: false},
  {id: 'popup-stuck-steam', file: 'scenes/acorn-library/art/big-book/popup-stuck-steam.webp', x: 2310, y: 2120, width: 200, height: 160, detail: 1, visible: false},
  {id: 'popup-stuck-friends', file: 'scenes/acorn-library/art/big-book/popup-stuck-friends.webp', x: 2240, y: 2260, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-band-back', file: 'scenes/acorn-library/art/big-book/popup-band-back.webp', x: 2080, y: 2160, width: 480, height: 300, detail: 1, visible: false},
  {id: 'popup-band-mice', file: 'scenes/acorn-library/art/big-book/popup-band-mice.webp', x: 2100, y: 2220, width: 440, height: 240, detail: 1, visible: false},
  {id: 'popup-band-friends', file: 'scenes/acorn-library/art/big-book/popup-band-friends.webp', x: 2240, y: 2260, width: 160, height: 160, detail: 1, visible: false}
]});

addLayers('acorn-library/pip', {width: 4608, height: 3072, layers: [
  {id: 'pip-suitcase', file: 'scenes/acorn-library/art/pip/pip-suitcase.webp', x: 1720, y: 2540, width: 180, height: 140, detail: 1},
  {id: 'pip', file: 'scenes/acorn-library/art/pip/pip.webp', x: 1760, y: 2230, width: 300, height: 450, detail: 1},
  {id: 'pip-draw', file: 'scenes/acorn-library/art/pip/pip-draw.webp', x: 1760, y: 2230, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-crayon', file: 'scenes/acorn-library/art/pip/prop-crayon.webp', x: 1980, y: 2450, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('acorn-library/little-owlet', {width: 4608, height: 3072, layers: [
  {id: 'owlet-cushion', file: 'scenes/acorn-library/art/little-owlet/owlet-cushion.webp', x: 2465, y: 2360, width: 230, height: 120, detail: 1},
  {id: 'owlet-body', file: 'scenes/acorn-library/art/little-owlet/owlet-body.webp', x: 2465, y: 2210, width: 230, height: 270, detail: 1},
  {id: 'owlet-book-blank', file: 'scenes/acorn-library/art/little-owlet/owlet-book-blank.webp', x: 2510, y: 2310, width: 140, height: 140, detail: 1},
  {id: 'owlet-glasses', file: 'scenes/acorn-library/art/little-owlet/owlet-glasses.webp', x: 2520, y: 2290, width: 120, height: 90, detail: 1, visible: false},
  {id: 'owlet-hourglass', file: 'scenes/acorn-library/art/little-owlet/owlet-hourglass.webp', x: 2630, y: 2340, width: 90, height: 110, detail: 1, visible: false},
  {id: 'owlet-book-drawn', file: 'scenes/acorn-library/art/little-owlet/owlet-book-drawn.webp', x: 2510, y: 2310, width: 140, height: 140, detail: 1, visible: false},
  {id: 'owlet-book-popup', file: 'scenes/acorn-library/art/little-owlet/owlet-book-popup.webp', x: 2450, y: 2180, width: 260, height: 260, detail: 1, visible: false}
]});

addLayers('acorn-library/plaid-cushion', {width: 4608, height: 3072, layers: [
  {id: 'plaid-cushion-floor', file: 'scenes/acorn-library/art/plaid-cushion/plaid-cushion-floor.webp', x: 2320, y: 2360, width: 180, height: 140, detail: 1, visible: false}
]});

addLayers('acorn-library/egg', {width: 4608, height: 3072, layers: [
  {id: 'egg-acorn-cap', file: 'scenes/acorn-library/art/egg/egg-acorn-cap.webp', x: 872, y: 206, width: 156, height: 184, detail: 1},
  {id: 'egg-peek', file: 'scenes/acorn-library/art/egg/egg-peek.webp', x: 872, y: 206, width: 156, height: 184, detail: 1, visible: false},
  {id: 'egg-orange', file: 'scenes/acorn-library/art/egg/egg-orange.webp', x: 872, y: 206, width: 156, height: 184, detail: 1, visible: false}
]});

addLayers('acorn-library/finds', {width: 4608, height: 3072, layers: [
  {id: 'plaid-cushion', file: 'scenes/acorn-library/art/finds/plaid-cushion.webp', x: 1102, y: 2412, width: 116, height: 116, detail: 1},
  {id: 'gingerbread-man', file: 'scenes/acorn-library/art/finds/gingerbread-man.webp', x: 338, y: 2188, width: 104, height: 104, detail: 1},
  {id: 'spinning-top', file: 'scenes/acorn-library/art/finds/spinning-top.webp', x: 650, y: 1820, width: 100, height: 100, detail: 1},
  {id: 'brass-hourglass', file: 'scenes/acorn-library/art/finds/brass-hourglass.webp', x: 2096, y: 1396, width: 108, height: 108, detail: 1},
  {id: 'paper-airplane', file: 'scenes/acorn-library/art/finds/paper-airplane.webp', x: 2604, y: 1674, width: 112, height: 112, detail: 1},
  {id: 'wooden-yoyo', file: 'scenes/acorn-library/art/finds/wooden-yoyo.webp', x: 2320, y: 1070, width: 100, height: 100, detail: 1},
  {id: 'reading-glasses', file: 'scenes/acorn-library/art/finds/reading-glasses.webp', x: 4264, y: 2074, width: 112, height: 112, detail: 1},
  {id: 'blue-inkpot', file: 'scenes/acorn-library/art/finds/blue-inkpot.webp', x: 3410, y: 2240, width: 100, height: 100, detail: 1},
  {id: 'pink-eraser', file: 'scenes/acorn-library/art/finds/pink-eraser.webp', x: 3840, y: 2340, width: 100, height: 100, detail: 1},
  {id: 'green-apple', file: 'scenes/acorn-library/art/finds/green-apple.webp', x: 378, y: 368, width: 104, height: 104, detail: 1},
  {id: 'origami-frog', file: 'scenes/acorn-library/art/finds/origami-frog.webp', x: 1510, y: 890, width: 100, height: 100, detail: 1},
  {id: 'wooden-ruler', file: 'scenes/acorn-library/art/finds/wooden-ruler.webp', x: 870, y: 520, width: 120, height: 120, detail: 1},
  {id: 'red-crayon', file: 'scenes/acorn-library/art/finds/red-crayon.webp', x: 3616, y: 636, width: 108, height: 108, detail: 1},
  {id: 'brass-telescope', file: 'scenes/acorn-library/art/finds/brass-telescope.webp', x: 2812, y: 572, width: 116, height: 116, detail: 1},
  {id: 'tassel-bookmark', file: 'scenes/acorn-library/art/finds/tassel-bookmark.webp', x: 4136, y: 336, width: 108, height: 108, detail: 1},
  {id: 'acorn-finial', file: 'scenes/acorn-library/art/finds/acorn-finial.webp', x: 990, y: 1990, width: 100, height: 100, detail: 1},
  {id: 'paper-hat', file: 'scenes/acorn-library/art/finds/paper-hat.webp', x: 1816, y: 1676, width: 108, height: 108, detail: 1},
  {id: 'pink-soap', file: 'scenes/acorn-library/art/finds/pink-soap.webp', x: 4190, y: 2480, width: 100, height: 100, detail: 1},
  {id: 'green-yarn', file: 'scenes/acorn-library/art/finds/green-yarn.webp', x: 778, y: 1018, width: 104, height: 104, detail: 1},
  {id: 'red-pepper', file: 'scenes/acorn-library/art/finds/red-pepper.webp', x: 3368, y: 988, width: 104, height: 104, detail: 1}
]});

addLayers('acorn-library/armchair-fox', {width: 4608, height: 3072, layers: [
  {id: 'armchair-fox', file: 'scenes/acorn-library/art/armchair-fox/armchair-fox.webp', x: 775, y: 1930, width: 290, height: 310, detail: 1}
]});
addLayers('acorn-library/knitting-sheep', {width: 4608, height: 3072, layers: [
  {id: 'knitting-sheep', file: 'scenes/acorn-library/art/knitting-sheep/knitting-sheep.webp', x: 1185, y: 1970, width: 270, height: 310, detail: 1}
]});
addLayers('acorn-library/hearth-cat', {width: 4608, height: 3072, layers: [
  {id: 'hearth-cat', file: 'scenes/acorn-library/art/hearth-cat/hearth-cat.webp', x: 515, y: 2490, width: 330, height: 190, detail: 1}
]});
addLayers('acorn-library/fire-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'fire-tortoise', file: 'scenes/acorn-library/art/fire-tortoise/fire-tortoise.webp', x: 285, y: 2294, width: 270, height: 196, detail: 1}
]});
addLayers('acorn-library/mantel-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'mantel-dormouse', file: 'scenes/acorn-library/art/mantel-dormouse/mantel-dormouse.webp', x: 448, y: 1674, width: 144, height: 156, detail: 1}
]});
addLayers('acorn-library/footstool-corgi', {width: 4608, height: 3072, layers: [
  {id: 'footstool-corgi', file: 'scenes/acorn-library/art/footstool-corgi/footstool-corgi.webp', x: 920, y: 2510, width: 280, height: 240, detail: 1}
]});
addLayers('acorn-library/tea-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'tea-rabbit', file: 'scenes/acorn-library/art/tea-rabbit/tea-rabbit.webp', x: 1340, y: 2400, width: 220, height: 270, detail: 1}
]});
addLayers('acorn-library/ember-newt', {width: 4608, height: 3072, layers: [
  {id: 'ember-newt', file: 'scenes/acorn-library/art/ember-newt/ember-newt.webp', x: 132, y: 2648, width: 196, height: 172, detail: 1}
]});
addLayers('acorn-library/mantel-robin', {width: 4608, height: 3072, layers: [
  {id: 'mantel-robin', file: 'scenes/acorn-library/art/mantel-robin/mantel-robin.webp', x: 732, y: 1626, width: 156, height: 164, detail: 1}
]});
addLayers('acorn-library/book-mouse', {width: 4608, height: 3072, layers: [
  {id: 'book-mouse', file: 'scenes/acorn-library/art/book-mouse/book-mouse.webp', x: 1928, y: 1404, width: 184, height: 236, detail: 1}
]});
addLayers('acorn-library/stack-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'stack-hedgehog', file: 'scenes/acorn-library/art/stack-hedgehog/stack-hedgehog.webp', x: 2410, y: 1300, width: 260, height: 250, detail: 1}
]});
addLayers('acorn-library/banister-otter', {width: 4608, height: 3072, layers: [
  {id: 'banister-otter', file: 'scenes/acorn-library/art/banister-otter/banister-otter.webp', x: 2155, y: 1036, width: 230, height: 264, detail: 1}
]});
addLayers('acorn-library/step-snail', {width: 4608, height: 3072, layers: [
  {id: 'step-snail', file: 'scenes/acorn-library/art/step-snail/step-snail.webp', x: 1734, y: 1232, width: 192, height: 148, detail: 1}
]});
addLayers('acorn-library/step-duckling', {width: 4608, height: 3072, layers: [
  {id: 'step-duckling', file: 'scenes/acorn-library/art/step-duckling/step-duckling.webp', x: 2615, y: 1056, width: 210, height: 184, detail: 1}
]});
addLayers('acorn-library/trunk-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'trunk-woodpecker', file: 'scenes/acorn-library/art/trunk-woodpecker/trunk-woodpecker.webp', x: 1844, y: 946, width: 172, height: 204, detail: 1}
]});
addLayers('acorn-library/scroll-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'scroll-raccoon', file: 'scenes/acorn-library/art/scroll-raccoon/scroll-raccoon.webp', x: 2695, y: 1674, width: 230, height: 276, detail: 1}
]});
addLayers('acorn-library/landing-frog', {width: 4608, height: 3072, layers: [
  {id: 'landing-frog', file: 'scenes/acorn-library/art/landing-frog/landing-frog.webp', x: 1675, y: 1832, width: 190, height: 208, detail: 1}
]});
addLayers('acorn-library/carpet-pug', {width: 4608, height: 3072, layers: [
  {id: 'carpet-pug', file: 'scenes/acorn-library/art/carpet-pug/carpet-pug.webp', x: 2650, y: 2694, width: 240, height: 236, detail: 1}
]});
addLayers('acorn-library/librarian-owl', {width: 4608, height: 3072, layers: [
  {id: 'librarian-owl', file: 'scenes/acorn-library/art/librarian-owl/librarian-owl.webp', x: 3545, y: 1840, width: 290, height: 350, detail: 1}
]});
addLayers('acorn-library/stamp-badger', {width: 4608, height: 3072, layers: [
  {id: 'stamp-badger', file: 'scenes/acorn-library/art/stamp-badger/stamp-badger.webp', x: 3975, y: 1970, width: 270, height: 310, detail: 1}
]});
addLayers('acorn-library/drawer-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'drawer-chipmunk', file: 'scenes/acorn-library/art/drawer-chipmunk/drawer-chipmunk.webp', x: 4342, y: 1758, width: 176, height: 192, detail: 1}
]});
addLayers('acorn-library/return-beaver', {width: 4608, height: 3072, layers: [
  {id: 'return-beaver', file: 'scenes/acorn-library/art/return-beaver/return-beaver.webp', x: 3100, y: 2260, width: 260, height: 290, detail: 1}
]});
addLayers('acorn-library/line-turtle', {width: 4608, height: 3072, layers: [
  {id: 'line-turtle', file: 'scenes/acorn-library/art/line-turtle/line-turtle.webp', x: 3482, y: 2406, width: 156, height: 164, detail: 1}
]});
addLayers('acorn-library/ink-platypus', {width: 4608, height: 3072, layers: [
  {id: 'ink-platypus', file: 'scenes/acorn-library/art/ink-platypus/ink-platypus.webp', x: 3745, y: 2446, width: 290, height: 244, detail: 1}
]});
addLayers('acorn-library/whisper-mole', {width: 4608, height: 3072, layers: [
  {id: 'whisper-mole', file: 'scenes/acorn-library/art/whisper-mole/whisper-mole.webp', x: 3048, y: 1816, width: 204, height: 224, detail: 1}
]});
addLayers('acorn-library/basket-cat', {width: 4608, height: 3072, layers: [
  {id: 'basket-cat', file: 'scenes/acorn-library/art/basket-cat/basket-cat.webp', x: 3175, y: 2700, width: 270, height: 230, detail: 1}
]});
addLayers('acorn-library/band-koala', {width: 4608, height: 3072, layers: [
  {id: 'band-koala', file: 'scenes/acorn-library/art/band-koala/band-koala.webp', x: 4250, y: 2470, width: 240, height: 280, detail: 1}
]});
addLayers('acorn-library/sleepy-bear-cub', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-bear-cub', file: 'scenes/acorn-library/art/sleepy-bear-cub/sleepy-bear-cub.webp', x: 485, y: 540, width: 350, height: 290, detail: 1}
]});
addLayers('acorn-library/sunbeam-red-panda', {width: 4608, height: 3072, layers: [
  {id: 'sunbeam-red-panda', file: 'scenes/acorn-library/art/sunbeam-red-panda/sunbeam-red-panda.webp', x: 1085, y: 466, width: 290, height: 264, detail: 1}
]});
addLayers('acorn-library/sill-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'sill-bluebird', file: 'scenes/acorn-library/art/sill-bluebird/sill-bluebird.webp', x: 268, y: 422, width: 164, height: 168, detail: 1}
]});
addLayers('acorn-library/perch-chameleon', {width: 4608, height: 3072, layers: [
  {id: 'perch-chameleon', file: 'scenes/acorn-library/art/perch-chameleon/perch-chameleon.webp', x: 1658, y: 318, width: 224, height: 172, detail: 1}
]});
addLayers('acorn-library/nook-fawn', {width: 4608, height: 3072, layers: [
  {id: 'nook-fawn', file: 'scenes/acorn-library/art/nook-fawn/nook-fawn.webp', x: 920, y: 970, width: 260, height: 310, detail: 1}
]});
addLayers('acorn-library/cushion-hamster', {width: 4608, height: 3072, layers: [
  {id: 'cushion-hamster', file: 'scenes/acorn-library/art/cushion-hamster/cushion-hamster.webp', x: 194, y: 1056, width: 172, height: 184, detail: 1}
]});
addLayers('acorn-library/sill-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'sill-pigeon', file: 'scenes/acorn-library/art/sill-pigeon/sill-pigeon.webp', x: 1388, y: 924, width: 184, height: 196, detail: 1}
]});
addLayers('acorn-library/curtain-ferret', {width: 4608, height: 3072, layers: [
  {id: 'curtain-ferret', file: 'scenes/acorn-library/art/curtain-ferret/curtain-ferret.webp', x: 1872, y: 534, width: 176, height: 256, detail: 1}
]});
addLayers('acorn-library/bench-capybara', {width: 4608, height: 3072, layers: [
  {id: 'bench-capybara', file: 'scenes/acorn-library/art/bench-capybara/bench-capybara.webp', x: 465, y: 1120, width: 330, height: 270, detail: 1}
]});
addLayers('acorn-library/cart-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'cart-squirrel', file: 'scenes/acorn-library/art/cart-squirrel/cart-squirrel.webp', x: 3035, y: 606, width: 370, height: 284, detail: 1}
]});
addLayers('acorn-library/rafter-bat', {width: 4608, height: 3072, layers: [
  {id: 'rafter-bat', file: 'scenes/acorn-library/art/rafter-bat/rafter-bat.webp', x: 3794, y: 234, width: 192, height: 216, detail: 1}
]});
addLayers('acorn-library/ladder-lemur', {width: 4608, height: 3072, layers: [
  {id: 'ladder-lemur', file: 'scenes/acorn-library/art/ladder-lemur/ladder-lemur.webp', x: 2518, y: 460, width: 224, height: 330, detail: 1}
]});
addLayers('acorn-library/shelf-sloth', {width: 4608, height: 3072, layers: [
  {id: 'shelf-sloth', file: 'scenes/acorn-library/art/shelf-sloth/shelf-sloth.webp', x: 4210, y: 460, width: 240, height: 270, detail: 1}
]});
addLayers('acorn-library/rafter-spider', {width: 4608, height: 3072, layers: [
  {id: 'rafter-spider', file: 'scenes/acorn-library/art/rafter-spider/rafter-spider.webp', x: 2850, y: 246, width: 140, height: 144, detail: 1}
]});
addLayers('acorn-library/loft-giraffe', {width: 4608, height: 3072, layers: [
  {id: 'loft-giraffe', file: 'scenes/acorn-library/art/loft-giraffe/loft-giraffe.webp', x: 4310, y: 990, width: 220, height: 380, detail: 1}
]});
addLayers('acorn-library/dust-skunk', {width: 4608, height: 3072, layers: [
  {id: 'dust-skunk', file: 'scenes/acorn-library/art/dust-skunk/dust-skunk.webp', x: 3415, y: 1024, width: 290, height: 256, detail: 1}
]});
addLayers('acorn-library/balance-weasel', {width: 4608, height: 3072, layers: [
  {id: 'balance-weasel', file: 'scenes/acorn-library/art/balance-weasel/balance-weasel.webp', x: 3054, y: 1120, width: 192, height: 260, detail: 1}
]});
addLayers('acorn-library/lamp-moth', {width: 4608, height: 3072, layers: [
  {id: 'lamp-moth', file: 'scenes/acorn-library/art/lamp-moth/lamp-moth.webp', x: 2226, y: 268, width: 208, height: 172, detail: 1}
]});

addLayers('acorn-library/small', {width: 144, height: 144, layers: [
  {id: 'plaid-cushion', file: 'scenes/acorn-library/art/small/plaid-cushion.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'gingerbread-man', file: 'scenes/acorn-library/art/small/gingerbread-man.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'spinning-top', file: 'scenes/acorn-library/art/small/spinning-top.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'brass-hourglass', file: 'scenes/acorn-library/art/small/brass-hourglass.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'paper-airplane', file: 'scenes/acorn-library/art/small/paper-airplane.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-yoyo', file: 'scenes/acorn-library/art/small/wooden-yoyo.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'reading-glasses', file: 'scenes/acorn-library/art/small/reading-glasses.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'blue-inkpot', file: 'scenes/acorn-library/art/small/blue-inkpot.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'pink-eraser', file: 'scenes/acorn-library/art/small/pink-eraser.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'green-apple', file: 'scenes/acorn-library/art/small/green-apple.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'origami-frog', file: 'scenes/acorn-library/art/small/origami-frog.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'wooden-ruler', file: 'scenes/acorn-library/art/small/wooden-ruler.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'red-crayon', file: 'scenes/acorn-library/art/small/red-crayon.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'brass-telescope', file: 'scenes/acorn-library/art/small/brass-telescope.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'tassel-bookmark', file: 'scenes/acorn-library/art/small/tassel-bookmark.webp', x: 0, y: 0, width: 112, height: 112, detail: 1},
  {id: 'dragon-egg-6', file: 'scenes/acorn-library/art/small/dragon-egg-6.webp', x: 0, y: 0, width: 120, height: 144, detail: 1},
  {id: 'acorn-lamp', file: 'scenes/acorn-library/art/small/acorn-lamp.webp', x: 0, y: 0, width: 56, height: 96, detail: 1},
  {id: 'tiny-popup-book', file: 'scenes/acorn-library/art/small/tiny-popup-book.webp', x: 0, y: 0, width: 88, height: 88, detail: 1}
]});
