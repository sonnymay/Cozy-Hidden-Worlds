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
  {id: 'pip-shadow', file: 'scenes/acorn-library/art/pip/shadow.webp', x: 1780, y: 2650, width: 260, height: 60, detail: 1},
  {id: 'pip', file: 'scenes/acorn-library/art/pip/pip.webp', x: 1760, y: 2230, width: 300, height: 450, detail: 1},
  {id: 'pip-draw', file: 'scenes/acorn-library/art/pip/pip-draw.webp', x: 1760, y: 2230, width: 300, height: 450, detail: 1, visible: false},
  {id: 'prop-crayon', file: 'scenes/acorn-library/art/pip/prop-crayon.webp', x: 1980, y: 2450, width: 80, height: 80, detail: 1, visible: false}
]});

addLayers('acorn-library/little-owlet', {width: 4608, height: 3072, layers: [
  {id: 'little-owlet-shadow', file: 'scenes/acorn-library/art/little-owlet/shadow.webp', x: 2465, y: 2450, width: 230, height: 56, detail: 1},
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
  {id: 'plaid-cushion', file: 'scenes/acorn-library/art/finds/plaid-cushion.webp', x: 902, y: 2482, width: 116, height: 116, detail: 1},
  {id: 'gingerbread-man', file: 'scenes/acorn-library/art/finds/gingerbread-man.webp', x: 308, y: 2508, width: 104, height: 104, detail: 1},
  {id: 'spinning-top', file: 'scenes/acorn-library/art/finds/spinning-top.webp', x: 690, y: 1920, width: 100, height: 100, detail: 1},
  {id: 'brass-hourglass', file: 'scenes/acorn-library/art/finds/brass-hourglass.webp', x: 2226, y: 1706, width: 108, height: 108, detail: 1},
  {id: 'paper-airplane', file: 'scenes/acorn-library/art/finds/paper-airplane.webp', x: 2584, y: 1664, width: 112, height: 112, detail: 1},
  {id: 'wooden-yoyo', file: 'scenes/acorn-library/art/finds/wooden-yoyo.webp', x: 2310, y: 1090, width: 100, height: 100, detail: 1},
  {id: 'reading-glasses', file: 'scenes/acorn-library/art/finds/reading-glasses.webp', x: 4044, y: 2084, width: 112, height: 112, detail: 1},
  {id: 'blue-inkpot', file: 'scenes/acorn-library/art/finds/blue-inkpot.webp', x: 3410, y: 2310, width: 100, height: 100, detail: 1},
  {id: 'pink-eraser', file: 'scenes/acorn-library/art/finds/pink-eraser.webp', x: 3710, y: 2320, width: 100, height: 100, detail: 1},
  {id: 'green-apple', file: 'scenes/acorn-library/art/finds/green-apple.webp', x: 378, y: 368, width: 104, height: 104, detail: 1},
  {id: 'origami-frog', file: 'scenes/acorn-library/art/finds/origami-frog.webp', x: 1510, y: 990, width: 100, height: 100, detail: 1},
  {id: 'wooden-ruler', file: 'scenes/acorn-library/art/finds/wooden-ruler.webp', x: 870, y: 520, width: 120, height: 120, detail: 1},
  {id: 'red-crayon', file: 'scenes/acorn-library/art/finds/red-crayon.webp', x: 3616, y: 766, width: 108, height: 108, detail: 1},
  {id: 'brass-telescope', file: 'scenes/acorn-library/art/finds/brass-telescope.webp', x: 2742, y: 782, width: 116, height: 116, detail: 1},
  {id: 'tassel-bookmark', file: 'scenes/acorn-library/art/finds/tassel-bookmark.webp', x: 4136, y: 336, width: 108, height: 108, detail: 1},
  {id: 'acorn-finial', file: 'scenes/acorn-library/art/finds/acorn-finial.webp', x: 990, y: 1990, width: 100, height: 100, detail: 1},
  {id: 'paper-hat', file: 'scenes/acorn-library/art/finds/paper-hat.webp', x: 1816, y: 1676, width: 108, height: 108, detail: 1},
  {id: 'pink-soap', file: 'scenes/acorn-library/art/finds/pink-soap.webp', x: 4190, y: 2480, width: 100, height: 100, detail: 1},
  {id: 'green-yarn', file: 'scenes/acorn-library/art/finds/green-yarn.webp', x: 778, y: 1018, width: 104, height: 104, detail: 1},
  {id: 'red-pepper', file: 'scenes/acorn-library/art/finds/red-pepper.webp', x: 3368, y: 988, width: 104, height: 104, detail: 1}
]});

addLayers('acorn-library/armchair-fox', {width: 4608, height: 3072, layers: [
  {id: 'armchair-fox-shadow', file: 'scenes/acorn-library/art/armchair-fox/shadow.webp', x: 227, y: 2493, width: 246, height: 54, detail: 1},
  {id: 'armchair-fox', file: 'scenes/acorn-library/art/armchair-fox/armchair-fox.webp', x: 205, y: 2210, width: 290, height: 310, detail: 1}
]});
addLayers('acorn-library/knitting-sheep', {width: 4608, height: 3072, layers: [
  {id: 'knitting-sheep-shadow', file: 'scenes/acorn-library/art/knitting-sheep/shadow.webp', x: 1066, y: 2345, width: 229, height: 50, detail: 1},
  {id: 'knitting-sheep', file: 'scenes/acorn-library/art/knitting-sheep/knitting-sheep.webp', x: 1045, y: 2060, width: 270, height: 310, detail: 1}
]});
addLayers('acorn-library/hearth-cat', {width: 4608, height: 3072, layers: [
  {id: 'hearth-cat-shadow', file: 'scenes/acorn-library/art/hearth-cat/shadow.webp', x: 620, y: 2650, width: 280, height: 61, detail: 1},
  {id: 'hearth-cat', file: 'scenes/acorn-library/art/hearth-cat/hearth-cat.webp', x: 595, y: 2490, width: 330, height: 190, detail: 1}
]});
addLayers('acorn-library/fire-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'fire-tortoise-shadow', file: 'scenes/acorn-library/art/fire-tortoise/shadow.webp', x: 766, y: 2385, width: 229, height: 50, detail: 1},
  {id: 'fire-tortoise', file: 'scenes/acorn-library/art/fire-tortoise/fire-tortoise.webp', x: 745, y: 2214, width: 270, height: 196, detail: 1}
]});
addLayers('acorn-library/mantel-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'mantel-dormouse-shadow', file: 'scenes/acorn-library/art/mantel-dormouse/shadow.webp', x: 459, y: 1957, width: 122, height: 26, detail: 1},
  {id: 'mantel-dormouse', file: 'scenes/acorn-library/art/mantel-dormouse/mantel-dormouse.webp', x: 448, y: 1814, width: 144, height: 156, detail: 1}
]});
addLayers('acorn-library/footstool-corgi', {width: 4608, height: 3072, layers: [
  {id: 'footstool-corgi-shadow', file: 'scenes/acorn-library/art/footstool-corgi/shadow.webp', x: 1161, y: 2714, width: 238, height: 52, detail: 1},
  {id: 'footstool-corgi', file: 'scenes/acorn-library/art/footstool-corgi/footstool-corgi.webp', x: 1140, y: 2500, width: 280, height: 240, detail: 1}
]});
addLayers('acorn-library/tea-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'tea-rabbit-shadow', file: 'scenes/acorn-library/art/tea-rabbit/shadow.webp', x: 1347, y: 2660, width: 187, height: 41, detail: 1},
  {id: 'tea-rabbit', file: 'scenes/acorn-library/art/tea-rabbit/tea-rabbit.webp', x: 1330, y: 2410, width: 220, height: 270, detail: 1}
]});
addLayers('acorn-library/ember-newt', {width: 4608, height: 3072, layers: [
  {id: 'ember-newt-shadow', file: 'scenes/acorn-library/art/ember-newt/shadow.webp', x: 557, y: 2392, width: 166, height: 36, detail: 1},
  {id: 'ember-newt', file: 'scenes/acorn-library/art/ember-newt/ember-newt.webp', x: 542, y: 2238, width: 196, height: 172, detail: 1}
]});
addLayers('acorn-library/mantel-robin', {width: 4608, height: 3072, layers: [
  {id: 'mantel-robin-shadow', file: 'scenes/acorn-library/art/mantel-robin/shadow.webp', x: 894, y: 1956, width: 132, height: 29, detail: 1},
  {id: 'mantel-robin', file: 'scenes/acorn-library/art/mantel-robin/mantel-robin.webp', x: 882, y: 1806, width: 156, height: 164, detail: 1}
]});
addLayers('acorn-library/book-mouse', {width: 4608, height: 3072, layers: [
  {id: 'book-mouse-shadow', file: 'scenes/acorn-library/art/book-mouse/shadow.webp', x: 1922, y: 1633, width: 156, height: 34, detail: 1},
  {id: 'book-mouse', file: 'scenes/acorn-library/art/book-mouse/book-mouse.webp', x: 1908, y: 1414, width: 184, height: 236, detail: 1}
]});
addLayers('acorn-library/stack-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'stack-hedgehog-shadow', file: 'scenes/acorn-library/art/stack-hedgehog/shadow.webp', x: 2290, y: 1796, width: 221, height: 48, detail: 1},
  {id: 'stack-hedgehog', file: 'scenes/acorn-library/art/stack-hedgehog/stack-hedgehog.webp', x: 2270, y: 1570, width: 260, height: 250, detail: 1}
]});
addLayers('acorn-library/banister-otter', {width: 4608, height: 3072, layers: [
  {id: 'banister-otter-shadow', file: 'scenes/acorn-library/art/banister-otter/shadow.webp', x: 2623, y: 1899, width: 195, height: 42, detail: 1},
  {id: 'banister-otter', file: 'scenes/acorn-library/art/banister-otter/banister-otter.webp', x: 2605, y: 1656, width: 230, height: 264, detail: 1}
]});
addLayers('acorn-library/step-snail', {width: 4608, height: 3072, layers: [
  {id: 'step-snail-shadow', file: 'scenes/acorn-library/art/step-snail/shadow.webp', x: 1819, y: 1273, width: 163, height: 35, detail: 1},
  {id: 'step-snail', file: 'scenes/acorn-library/art/step-snail/step-snail.webp', x: 1804, y: 1142, width: 192, height: 148, detail: 1}
]});
addLayers('acorn-library/step-duckling', {width: 4608, height: 3072, layers: [
  {id: 'step-duckling-shadow', file: 'scenes/acorn-library/art/step-duckling/shadow.webp', x: 2471, y: 1541, width: 178, height: 39, detail: 1},
  {id: 'step-duckling', file: 'scenes/acorn-library/art/step-duckling/step-duckling.webp', x: 2455, y: 1376, width: 210, height: 184, detail: 1}
]});
addLayers('acorn-library/trunk-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'trunk-woodpecker-shadow', file: 'scenes/acorn-library/art/trunk-woodpecker/shadow.webp', x: 1887, y: 1134, width: 146, height: 32, detail: 1},
  {id: 'trunk-woodpecker', file: 'scenes/acorn-library/art/trunk-woodpecker/trunk-woodpecker.webp', x: 1874, y: 946, width: 172, height: 204, detail: 1}
]});
addLayers('acorn-library/scroll-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'scroll-raccoon-shadow', file: 'scenes/acorn-library/art/scroll-raccoon/shadow.webp', x: 2523, y: 2059, width: 195, height: 42, detail: 1},
  {id: 'scroll-raccoon', file: 'scenes/acorn-library/art/scroll-raccoon/scroll-raccoon.webp', x: 2505, y: 1804, width: 230, height: 276, detail: 1}
]});
addLayers('acorn-library/landing-frog', {width: 4608, height: 3072, layers: [
  {id: 'landing-frog-shadow', file: 'scenes/acorn-library/art/landing-frog/shadow.webp', x: 2300, y: 2823, width: 161, height: 35, detail: 1},
  {id: 'landing-frog', file: 'scenes/acorn-library/art/landing-frog/landing-frog.webp', x: 2285, y: 2632, width: 190, height: 208, detail: 1}
]});
addLayers('acorn-library/carpet-pug', {width: 4608, height: 3072, layers: [
  {id: 'carpet-pug-shadow', file: 'scenes/acorn-library/art/carpet-pug/shadow.webp', x: 1978, y: 2958, width: 204, height: 44, detail: 1},
  {id: 'carpet-pug', file: 'scenes/acorn-library/art/carpet-pug/carpet-pug.webp', x: 1960, y: 2744, width: 240, height: 236, detail: 1}
]});
addLayers('acorn-library/librarian-owl', {width: 4608, height: 3072, layers: [
  {id: 'librarian-owl-shadow', file: 'scenes/acorn-library/art/librarian-owl/shadow.webp', x: 3737, y: 2413, width: 246, height: 54, detail: 1},
  {id: 'librarian-owl', file: 'scenes/acorn-library/art/librarian-owl/librarian-owl.webp', x: 3715, y: 2090, width: 290, height: 350, detail: 1}
]});
addLayers('acorn-library/stamp-badger', {width: 4608, height: 3072, layers: [
  {id: 'stamp-badger-shadow', file: 'scenes/acorn-library/art/stamp-badger/shadow.webp', x: 4086, y: 2815, width: 229, height: 50, detail: 1},
  {id: 'stamp-badger', file: 'scenes/acorn-library/art/stamp-badger/stamp-badger.webp', x: 4065, y: 2530, width: 270, height: 310, detail: 1}
]});
addLayers('acorn-library/drawer-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'drawer-chipmunk-shadow', file: 'scenes/acorn-library/art/drawer-chipmunk/shadow.webp', x: 4206, y: 2524, width: 149, height: 32, detail: 1},
  {id: 'drawer-chipmunk', file: 'scenes/acorn-library/art/drawer-chipmunk/drawer-chipmunk.webp', x: 4192, y: 2348, width: 176, height: 192, detail: 1}
]});
addLayers('acorn-library/return-beaver', {width: 4608, height: 3072, layers: [
  {id: 'return-beaver-shadow', file: 'scenes/acorn-library/art/return-beaver/shadow.webp', x: 3050, y: 2736, width: 221, height: 48, detail: 1},
  {id: 'return-beaver', file: 'scenes/acorn-library/art/return-beaver/return-beaver.webp', x: 3030, y: 2470, width: 260, height: 290, detail: 1}
]});
addLayers('acorn-library/line-turtle', {width: 4608, height: 3072, layers: [
  {id: 'line-turtle-shadow', file: 'scenes/acorn-library/art/line-turtle/shadow.webp', x: 3374, y: 2466, width: 132, height: 29, detail: 1},
  {id: 'line-turtle', file: 'scenes/acorn-library/art/line-turtle/line-turtle.webp', x: 3362, y: 2316, width: 156, height: 164, detail: 1}
]});
addLayers('acorn-library/ink-platypus', {width: 4608, height: 3072, layers: [
  {id: 'ink-platypus-shadow', file: 'scenes/acorn-library/art/ink-platypus/shadow.webp', x: 3837, y: 2473, width: 246, height: 54, detail: 1},
  {id: 'ink-platypus', file: 'scenes/acorn-library/art/ink-platypus/ink-platypus.webp', x: 3815, y: 2256, width: 290, height: 244, detail: 1}
]});
addLayers('acorn-library/whisper-mole', {width: 4608, height: 3072, layers: [
  {id: 'whisper-mole-shadow', file: 'scenes/acorn-library/art/whisper-mole/shadow.webp', x: 2994, y: 2061, width: 173, height: 38, detail: 1},
  {id: 'whisper-mole', file: 'scenes/acorn-library/art/whisper-mole/whisper-mole.webp', x: 2978, y: 1856, width: 204, height: 224, detail: 1}
]});
addLayers('acorn-library/basket-cat', {width: 4608, height: 3072, layers: [
  {id: 'basket-cat-shadow', file: 'scenes/acorn-library/art/basket-cat/shadow.webp', x: 3206, y: 2915, width: 229, height: 50, detail: 1},
  {id: 'basket-cat', file: 'scenes/acorn-library/art/basket-cat/basket-cat.webp', x: 3185, y: 2710, width: 270, height: 230, detail: 1}
]});
addLayers('acorn-library/band-koala', {width: 4608, height: 3072, layers: [
  {id: 'band-koala-shadow', file: 'scenes/acorn-library/art/band-koala/shadow.webp', x: 4258, y: 2858, width: 204, height: 44, detail: 1},
  {id: 'band-koala', file: 'scenes/acorn-library/art/band-koala/band-koala.webp', x: 4240, y: 2600, width: 240, height: 280, detail: 1}
]});
addLayers('acorn-library/sleepy-bear-cub', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-bear-cub-shadow', file: 'scenes/acorn-library/art/sleepy-bear-cub/shadow.webp', x: 492, y: 1018, width: 297, height: 65, detail: 1},
  {id: 'sleepy-bear-cub', file: 'scenes/acorn-library/art/sleepy-bear-cub/sleepy-bear-cub.webp', x: 465, y: 760, width: 350, height: 290, detail: 1}
]});
addLayers('acorn-library/sunbeam-red-panda', {width: 4608, height: 3072, layers: [
  {id: 'sunbeam-red-panda-shadow', file: 'scenes/acorn-library/art/sunbeam-red-panda/shadow.webp', x: 637, y: 1133, width: 246, height: 54, detail: 1},
  {id: 'sunbeam-red-panda', file: 'scenes/acorn-library/art/sunbeam-red-panda/sunbeam-red-panda.webp', x: 615, y: 896, width: 290, height: 264, detail: 1}
]});
addLayers('acorn-library/sill-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'sill-bluebird-shadow', file: 'scenes/acorn-library/art/sill-bluebird/shadow.webp', x: 281, y: 575, width: 139, height: 30, detail: 1},
  {id: 'sill-bluebird', file: 'scenes/acorn-library/art/sill-bluebird/sill-bluebird.webp', x: 268, y: 422, width: 164, height: 168, detail: 1}
]});
addLayers('acorn-library/perch-chameleon', {width: 4608, height: 3072, layers: [
  {id: 'perch-chameleon-shadow', file: 'scenes/acorn-library/art/perch-chameleon/shadow.webp', x: 1625, y: 470, width: 190, height: 41, detail: 1},
  {id: 'perch-chameleon', file: 'scenes/acorn-library/art/perch-chameleon/perch-chameleon.webp', x: 1608, y: 318, width: 224, height: 172, detail: 1}
]});
addLayers('acorn-library/nook-fawn', {width: 4608, height: 3072, layers: [
  {id: 'nook-fawn-shadow', file: 'scenes/acorn-library/art/nook-fawn/shadow.webp', x: 850, y: 1326, width: 221, height: 48, detail: 1},
  {id: 'nook-fawn', file: 'scenes/acorn-library/art/nook-fawn/nook-fawn.webp', x: 830, y: 1040, width: 260, height: 310, detail: 1}
]});
addLayers('acorn-library/cushion-hamster', {width: 4608, height: 3072, layers: [
  {id: 'cushion-hamster-shadow', file: 'scenes/acorn-library/art/cushion-hamster/shadow.webp', x: 207, y: 1224, width: 146, height: 32, detail: 1},
  {id: 'cushion-hamster', file: 'scenes/acorn-library/art/cushion-hamster/cushion-hamster.webp', x: 194, y: 1056, width: 172, height: 184, detail: 1}
]});
addLayers('acorn-library/sill-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'sill-pigeon-shadow', file: 'scenes/acorn-library/art/sill-pigeon/shadow.webp', x: 1242, y: 1203, width: 156, height: 34, detail: 1},
  {id: 'sill-pigeon', file: 'scenes/acorn-library/art/sill-pigeon/sill-pigeon.webp', x: 1228, y: 1024, width: 184, height: 196, detail: 1}
]});
addLayers('acorn-library/curtain-ferret', {width: 4608, height: 3072, layers: [
  {id: 'curtain-ferret-shadow', file: 'scenes/acorn-library/art/curtain-ferret/shadow.webp', x: 1746, y: 904, width: 149, height: 32, detail: 1},
  {id: 'curtain-ferret', file: 'scenes/acorn-library/art/curtain-ferret/curtain-ferret.webp', x: 1732, y: 664, width: 176, height: 256, detail: 1}
]});
addLayers('acorn-library/bench-capybara', {width: 4608, height: 3072, layers: [
  {id: 'bench-capybara-shadow', file: 'scenes/acorn-library/art/bench-capybara/shadow.webp', x: 490, y: 1370, width: 280, height: 61, detail: 1},
  {id: 'bench-capybara', file: 'scenes/acorn-library/art/bench-capybara/bench-capybara.webp', x: 465, y: 1130, width: 330, height: 270, detail: 1}
]});
addLayers('acorn-library/cart-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'cart-squirrel-shadow', file: 'scenes/acorn-library/art/cart-squirrel/shadow.webp', x: 3103, y: 966, width: 314, height: 69, detail: 1},
  {id: 'cart-squirrel', file: 'scenes/acorn-library/art/cart-squirrel/cart-squirrel.webp', x: 3075, y: 716, width: 370, height: 284, detail: 1}
]});
addLayers('acorn-library/rafter-bat', {width: 4608, height: 3072, layers: [
  {id: 'rafter-bat-shadow', file: 'scenes/acorn-library/art/rafter-bat/shadow.webp', x: 3809, y: 433, width: 163, height: 35, detail: 1},
  {id: 'rafter-bat', file: 'scenes/acorn-library/art/rafter-bat/rafter-bat.webp', x: 3794, y: 234, width: 192, height: 216, detail: 1}
]});
addLayers('acorn-library/ladder-lemur', {width: 4608, height: 3072, layers: [
  {id: 'ladder-lemur-shadow', file: 'scenes/acorn-library/art/ladder-lemur/shadow.webp', x: 2545, y: 840, width: 190, height: 41, detail: 1},
  {id: 'ladder-lemur', file: 'scenes/acorn-library/art/ladder-lemur/ladder-lemur.webp', x: 2528, y: 530, width: 224, height: 330, detail: 1}
]});
addLayers('acorn-library/shelf-sloth', {width: 4608, height: 3072, layers: [
  {id: 'shelf-sloth-shadow', file: 'scenes/acorn-library/art/shelf-sloth/shadow.webp', x: 4228, y: 718, width: 204, height: 44, detail: 1},
  {id: 'shelf-sloth', file: 'scenes/acorn-library/art/shelf-sloth/shelf-sloth.webp', x: 4210, y: 470, width: 240, height: 270, detail: 1}
]});
addLayers('acorn-library/rafter-spider', {width: 4608, height: 3072, layers: [
  {id: 'rafter-spider-shadow', file: 'scenes/acorn-library/art/rafter-spider/shadow.webp', x: 2861, y: 377, width: 119, height: 26, detail: 1},
  {id: 'rafter-spider', file: 'scenes/acorn-library/art/rafter-spider/rafter-spider.webp', x: 2850, y: 246, width: 140, height: 144, detail: 1}
]});
addLayers('acorn-library/loft-giraffe', {width: 4608, height: 3072, layers: [
  {id: 'loft-giraffe-shadow', file: 'scenes/acorn-library/art/loft-giraffe/shadow.webp', x: 4327, y: 1460, width: 187, height: 41, detail: 1},
  {id: 'loft-giraffe', file: 'scenes/acorn-library/art/loft-giraffe/loft-giraffe.webp', x: 4310, y: 1100, width: 220, height: 380, detail: 1}
]});
addLayers('acorn-library/dust-skunk', {width: 4608, height: 3072, layers: [
  {id: 'dust-skunk-shadow', file: 'scenes/acorn-library/art/dust-skunk/shadow.webp', x: 3437, y: 1453, width: 246, height: 54, detail: 1},
  {id: 'dust-skunk', file: 'scenes/acorn-library/art/dust-skunk/dust-skunk.webp', x: 3415, y: 1224, width: 290, height: 256, detail: 1}
]});
addLayers('acorn-library/balance-weasel', {width: 4608, height: 3072, layers: [
  {id: 'balance-weasel-shadow', file: 'scenes/acorn-library/art/balance-weasel/shadow.webp', x: 3079, y: 1463, width: 163, height: 35, detail: 1},
  {id: 'balance-weasel', file: 'scenes/acorn-library/art/balance-weasel/balance-weasel.webp', x: 3064, y: 1220, width: 192, height: 260, detail: 1}
]});
addLayers('acorn-library/lamp-moth', {width: 4608, height: 3072, layers: [
  {id: 'lamp-moth-shadow', file: 'scenes/acorn-library/art/lamp-moth/shadow.webp', x: 2242, y: 421, width: 176, height: 38, detail: 1},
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
