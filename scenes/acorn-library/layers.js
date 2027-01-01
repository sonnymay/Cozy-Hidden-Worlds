// Real painted art swapped into Acorn Library: background, postcard, Pip, little owlet,
// big pop-up book + 6 cut-paper worlds + story props (Gemini Task 146), all 45 guests,
// 15 finds, and 5 lookalikes. Only Dragon Egg 6 awaits final painted art.

addLayers('acorn-library/floor', {width: 4608, height: 3072, layers: [
  {id: 'library', file: 'scenes/acorn-library/art/floor/library.webp', x: 0, y: 0, width: 4608, height: 3072, detail: 0.5, ground: true}
]});

addLayers('acorn-library/big-book', {width: 4608, height: 3072, layers: [
  {id: 'lectern', file: 'scenes/acorn-library/art/big-book/lectern.webp', x: 2080, y: 2360, width: 480, height: 370, detail: 1},
  {id: 'book-closed', file: 'scenes/acorn-library/art/big-book/book-closed.webp', x: 2110, y: 2420, width: 420, height: 280, detail: 1},
  {id: 'book-open', file: 'scenes/acorn-library/art/big-book/book-open.webp', x: 2060, y: 2390, width: 520, height: 340, detail: 1, visible: false},
  {id: 'book-rustle', file: 'scenes/acorn-library/art/big-book/book-rustle.webp', x: 2060, y: 2390, width: 520, height: 340, detail: 1, visible: false},
  {id: 'popup-ship-waves', file: 'scenes/acorn-library/art/big-book/popup-ship-waves.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-ship-front', file: 'scenes/acorn-library/art/big-book/popup-ship-front.webp', x: 2100, y: 2200, width: 440, height: 280, detail: 1, visible: false},
  {id: 'popup-ship-octopus', file: 'scenes/acorn-library/art/big-book/popup-ship-octopus.webp', x: 2220, y: 2160, width: 200, height: 200, detail: 1, visible: false},
  {id: 'popup-ship-friends', file: 'scenes/acorn-library/art/big-book/popup-ship-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-castle-back', file: 'scenes/acorn-library/art/big-book/popup-castle-back.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-castle-dragon', file: 'scenes/acorn-library/art/big-book/popup-castle-dragon.webp', x: 2210, y: 2240, width: 220, height: 220, detail: 1, visible: false},
  {id: 'popup-castle-heart', file: 'scenes/acorn-library/art/big-book/popup-castle-heart.webp', x: 2260, y: 2150, width: 120, height: 120, detail: 1, visible: false},
  {id: 'popup-castle-friends', file: 'scenes/acorn-library/art/big-book/popup-castle-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-rocket-spring', file: 'scenes/acorn-library/art/big-book/popup-rocket-spring.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-rocket-body', file: 'scenes/acorn-library/art/big-book/popup-rocket-body.webp', x: 2210, y: 2130, width: 220, height: 320, detail: 1, visible: false},
  {id: 'popup-rocket-chute', file: 'scenes/acorn-library/art/big-book/popup-rocket-chute.webp', x: 2200, y: 2090, width: 240, height: 200, detail: 1, visible: false},
  {id: 'popup-rocket-friends', file: 'scenes/acorn-library/art/big-book/popup-rocket-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-jungle-back', file: 'scenes/acorn-library/art/big-book/popup-jungle-back.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-jungle-giraffe', file: 'scenes/acorn-library/art/big-book/popup-jungle-giraffe.webp', x: 2200, y: 2130, width: 240, height: 360, detail: 1, visible: false},
  {id: 'popup-jungle-friends', file: 'scenes/acorn-library/art/big-book/popup-jungle-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-stuck-teacup', file: 'scenes/acorn-library/art/big-book/popup-stuck-teacup.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-stuck-engine', file: 'scenes/acorn-library/art/big-book/popup-stuck-engine.webp', x: 2200, y: 2230, width: 260, height: 240, detail: 1, visible: false},
  {id: 'popup-stuck-steam', file: 'scenes/acorn-library/art/big-book/popup-stuck-steam.webp', x: 2220, y: 2170, width: 200, height: 160, detail: 1, visible: false},
  {id: 'popup-stuck-friends', file: 'scenes/acorn-library/art/big-book/popup-stuck-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false},
  {id: 'popup-band-back', file: 'scenes/acorn-library/art/big-book/popup-band-back.webp', x: 2070, y: 2225, width: 500, height: 370, detail: 1, visible: false},
  {id: 'popup-band-mice', file: 'scenes/acorn-library/art/big-book/popup-band-mice.webp', x: 2100, y: 2250, width: 440, height: 240, detail: 1, visible: false},
  {id: 'popup-band-friends', file: 'scenes/acorn-library/art/big-book/popup-band-friends.webp', x: 2240, y: 2435, width: 160, height: 160, detail: 1, visible: false}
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
  {id: 'owlet-book-blank', file: 'scenes/acorn-library/art/little-owlet/owlet-book-blank.webp', x: 2510, y: 2326, width: 140, height: 140, detail: 1},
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
  {id: 'armchair-fox-shadow', file: 'scenes/acorn-library/art/armchair-fox/shadow.webp', x: 160, y: 2478, width: 381, height: 84, detail: 1},
  {id: 'armchair-fox', file: 'scenes/acorn-library/art/armchair-fox/armchair-fox.webp', x: 125, y: 2040, width: 450, height: 480, detail: 1}
]});
addLayers('acorn-library/knitting-sheep', {width: 4608, height: 3072, layers: [
  {id: 'knitting-sheep-shadow', file: 'scenes/acorn-library/art/knitting-sheep/shadow.webp', x: 1003, y: 2331, width: 355, height: 78, detail: 1},
  {id: 'knitting-sheep', file: 'scenes/acorn-library/art/knitting-sheep/knitting-sheep.webp', x: 971, y: 1890, width: 418, height: 480, detail: 1}
]});
addLayers('acorn-library/hearth-cat', {width: 4608, height: 3072, layers: [
  {id: 'hearth-cat-shadow', file: 'scenes/acorn-library/art/hearth-cat/shadow.webp', x: 543, y: 2633, width: 434, height: 95, detail: 1},
  {id: 'hearth-cat', file: 'scenes/acorn-library/art/hearth-cat/hearth-cat.webp', x: 504, y: 2386, width: 512, height: 294, detail: 1}
]});
addLayers('acorn-library/fire-tortoise', {width: 4608, height: 3072, layers: [
  {id: 'fire-tortoise-shadow', file: 'scenes/acorn-library/art/fire-tortoise/shadow.webp', x: 692, y: 2369, width: 378, height: 82, detail: 1},
  {id: 'fire-tortoise', file: 'scenes/acorn-library/art/fire-tortoise/fire-tortoise.webp', x: 657, y: 2087, width: 446, height: 323, detail: 1}
]});
addLayers('acorn-library/mantel-dormouse', {width: 4608, height: 3072, layers: [
  {id: 'mantel-dormouse-shadow', file: 'scenes/acorn-library/art/mantel-dormouse/shadow.webp', x: 413, y: 1947, width: 214, height: 46, detail: 1},
  {id: 'mantel-dormouse', file: 'scenes/acorn-library/art/mantel-dormouse/mantel-dormouse.webp', x: 394, y: 1697, width: 252, height: 273, detail: 1}
]});
addLayers('acorn-library/footstool-corgi', {width: 4608, height: 3072, layers: [
  {id: 'footstool-corgi-shadow', file: 'scenes/acorn-library/art/footstool-corgi/shadow.webp', x: 1090, y: 2698, width: 381, height: 83, detail: 1},
  {id: 'footstool-corgi', file: 'scenes/acorn-library/art/footstool-corgi/footstool-corgi.webp', x: 1056, y: 2356, width: 448, height: 384, detail: 1}
]});
addLayers('acorn-library/tea-rabbit', {width: 4608, height: 3072, layers: [
  {id: 'tea-rabbit-shadow', file: 'scenes/acorn-library/art/tea-rabbit/shadow.webp', x: 1300, y: 2650, width: 280, height: 62, detail: 1},
  {id: 'tea-rabbit', file: 'scenes/acorn-library/art/tea-rabbit/tea-rabbit.webp', x: 1275, y: 2275, width: 330, height: 405, detail: 1}
]});
addLayers('acorn-library/ember-newt', {width: 4608, height: 3072, layers: [
  {id: 'ember-newt-shadow', file: 'scenes/acorn-library/art/ember-newt/shadow.webp', x: 495, y: 2378, width: 290, height: 63, detail: 1},
  {id: 'ember-newt', file: 'scenes/acorn-library/art/ember-newt/ember-newt.webp', x: 468, y: 2109, width: 343, height: 301, detail: 1}
]});
addLayers('acorn-library/mantel-robin', {width: 4608, height: 3072, layers: [
  {id: 'mantel-robin-shadow', file: 'scenes/acorn-library/art/mantel-robin/shadow.webp', x: 844, y: 1945, width: 231, height: 51, detail: 1},
  {id: 'mantel-robin', file: 'scenes/acorn-library/art/mantel-robin/mantel-robin.webp', x: 824, y: 1683, width: 273, height: 287, detail: 1}
]});
addLayers('acorn-library/book-mouse', {width: 4608, height: 3072, layers: [
  {id: 'book-mouse-shadow', file: 'scenes/acorn-library/art/book-mouse/shadow.webp', x: 1879, y: 1624, width: 242, height: 53, detail: 1},
  {id: 'book-mouse', file: 'scenes/acorn-library/art/book-mouse/book-mouse.webp', x: 1858, y: 1284, width: 285, height: 366, detail: 1}
]});
addLayers('acorn-library/stack-hedgehog', {width: 4608, height: 3072, layers: [
  {id: 'stack-hedgehog-shadow', file: 'scenes/acorn-library/art/stack-hedgehog/shadow.webp', x: 2234, y: 1784, width: 332, height: 72, detail: 1},
  {id: 'stack-hedgehog', file: 'scenes/acorn-library/art/stack-hedgehog/stack-hedgehog.webp', x: 2205, y: 1445, width: 390, height: 375, detail: 1}
]});
addLayers('acorn-library/banister-otter', {width: 4608, height: 3072, layers: [
  {id: 'banister-otter-shadow', file: 'scenes/acorn-library/art/banister-otter/shadow.webp', x: 2639, y: 1870, width: 283, height: 61, detail: 1},
  {id: 'banister-otter', file: 'scenes/acorn-library/art/banister-otter/banister-otter.webp', x: 2613, y: 1537, width: 334, height: 383, detail: 1}
]});
addLayers('acorn-library/step-snail', {width: 4608, height: 3072, layers: [
  {id: 'step-snail-shadow', file: 'scenes/acorn-library/art/step-snail/shadow.webp', x: 1790, y: 1267, width: 220, height: 47, detail: 1},
  {id: 'step-snail', file: 'scenes/acorn-library/art/step-snail/step-snail.webp', x: 1770, y: 1090, width: 259, height: 200, detail: 1}
]});
addLayers('acorn-library/step-duckling', {width: 4608, height: 3072, layers: [
  {id: 'step-duckling-shadow', file: 'scenes/acorn-library/art/step-duckling/shadow.webp', x: 2418, y: 1530, width: 285, height: 62, detail: 1},
  {id: 'step-duckling', file: 'scenes/acorn-library/art/step-duckling/step-duckling.webp', x: 2392, y: 1266, width: 336, height: 294, detail: 1}
]});
addLayers('acorn-library/trunk-woodpecker', {width: 4608, height: 3072, layers: [
  {id: 'trunk-woodpecker-shadow', file: 'scenes/acorn-library/art/trunk-woodpecker/shadow.webp', x: 1847, y: 1125, width: 226, height: 50, detail: 1},
  {id: 'trunk-woodpecker', file: 'scenes/acorn-library/art/trunk-woodpecker/trunk-woodpecker.webp', x: 1826, y: 834, width: 267, height: 316, detail: 1}
]});
addLayers('acorn-library/scroll-raccoon', {width: 4608, height: 3072, layers: [
  {id: 'scroll-raccoon-shadow', file: 'scenes/acorn-library/art/scroll-raccoon/shadow.webp', x: 2479, y: 2050, width: 283, height: 61, detail: 1},
  {id: 'scroll-raccoon', file: 'scenes/acorn-library/art/scroll-raccoon/scroll-raccoon.webp', x: 2453, y: 1680, width: 334, height: 400, detail: 1}
]});
addLayers('acorn-library/landing-frog', {width: 4608, height: 3072, layers: [
  {id: 'landing-frog-shadow', file: 'scenes/acorn-library/art/landing-frog/shadow.webp', x: 2244, y: 2810, width: 274, height: 60, detail: 1},
  {id: 'landing-frog', file: 'scenes/acorn-library/art/landing-frog/landing-frog.webp', x: 2218, y: 2486, width: 323, height: 354, detail: 1}
]});
addLayers('acorn-library/carpet-pug', {width: 4608, height: 3072, layers: [
  {id: 'carpet-pug-shadow', file: 'scenes/acorn-library/art/carpet-pug/shadow.webp', x: 1912, y: 2944, width: 337, height: 73, detail: 1},
  {id: 'carpet-pug', file: 'scenes/acorn-library/art/carpet-pug/carpet-pug.webp', x: 1882, y: 2591, width: 396, height: 389, detail: 1}
]});
addLayers('acorn-library/librarian-owl', {width: 4608, height: 3072, layers: [
  {id: 'librarian-owl-shadow', file: 'scenes/acorn-library/art/librarian-owl/shadow.webp', x: 3724, y: 2410, width: 271, height: 59, detail: 1},
  {id: 'librarian-owl', file: 'scenes/acorn-library/art/librarian-owl/librarian-owl.webp', x: 3700, y: 2055, width: 319, height: 385, detail: 1}
]});
addLayers('acorn-library/stamp-badger', {width: 4608, height: 3072, layers: [
  {id: 'stamp-badger-shadow', file: 'scenes/acorn-library/art/stamp-badger/shadow.webp', x: 4034, y: 2804, width: 332, height: 72, detail: 1},
  {id: 'stamp-badger', file: 'scenes/acorn-library/art/stamp-badger/stamp-badger.webp', x: 4004, y: 2390, width: 392, height: 450, detail: 1}
]});
addLayers('acorn-library/drawer-chipmunk', {width: 4608, height: 3072, layers: [
  {id: 'drawer-chipmunk-shadow', file: 'scenes/acorn-library/art/drawer-chipmunk/shadow.webp', x: 4154, y: 2513, width: 253, height: 54, detail: 1},
  {id: 'drawer-chipmunk', file: 'scenes/acorn-library/art/drawer-chipmunk/drawer-chipmunk.webp', x: 4130, y: 2214, width: 299, height: 326, detail: 1}
]});
addLayers('acorn-library/return-beaver', {width: 4608, height: 3072, layers: [
  {id: 'return-beaver-shadow', file: 'scenes/acorn-library/art/return-beaver/shadow.webp', x: 3000, y: 2725, width: 320, height: 70, detail: 1},
  {id: 'return-beaver', file: 'scenes/acorn-library/art/return-beaver/return-beaver.webp', x: 2972, y: 2340, width: 377, height: 420, detail: 1}
]});
addLayers('acorn-library/line-turtle', {width: 4608, height: 3072, layers: [
  {id: 'line-turtle-shadow', file: 'scenes/acorn-library/art/line-turtle/shadow.webp', x: 3324, y: 2455, width: 231, height: 51, detail: 1},
  {id: 'line-turtle', file: 'scenes/acorn-library/art/line-turtle/line-turtle.webp', x: 3304, y: 2193, width: 273, height: 287, detail: 1}
]});
addLayers('acorn-library/ink-platypus', {width: 4608, height: 3072, layers: [
  {id: 'ink-platypus-shadow', file: 'scenes/acorn-library/art/ink-platypus/shadow.webp', x: 3776, y: 2460, width: 369, height: 81, detail: 1},
  {id: 'ink-platypus', file: 'scenes/acorn-library/art/ink-platypus/ink-platypus.webp', x: 3742, y: 2134, width: 435, height: 366, detail: 1}
]});
addLayers('acorn-library/whisper-mole', {width: 4608, height: 3072, layers: [
  {id: 'whisper-mole-shadow', file: 'scenes/acorn-library/art/whisper-mole/shadow.webp', x: 2934, y: 2048, width: 294, height: 65, detail: 1},
  {id: 'whisper-mole', file: 'scenes/acorn-library/art/whisper-mole/whisper-mole.webp', x: 2906, y: 1699, width: 347, height: 381, detail: 1}
]});
addLayers('acorn-library/basket-cat', {width: 4608, height: 3072, layers: [
  {id: 'basket-cat-shadow', file: 'scenes/acorn-library/art/basket-cat/shadow.webp', x: 3132, y: 2852, width: 378, height: 82, detail: 1},
  {id: 'basket-cat', file: 'scenes/acorn-library/art/basket-cat/basket-cat.webp', x: 3097, y: 2560, width: 446, height: 380, detail: 1}
]});
addLayers('acorn-library/band-koala', {width: 4608, height: 3072, layers: [
  {id: 'band-koala-shadow', file: 'scenes/acorn-library/art/band-koala/shadow.webp', x: 4212, y: 2848, width: 296, height: 64, detail: 1},
  {id: 'band-koala', file: 'scenes/acorn-library/art/band-koala/band-koala.webp', x: 4186, y: 2474, width: 348, height: 406, detail: 1}
]});
addLayers('acorn-library/sleepy-bear-cub', {width: 4608, height: 3072, layers: [
  {id: 'sleepy-bear-cub-shadow', file: 'scenes/acorn-library/art/sleepy-bear-cub/shadow.webp', x: 425, y: 1004, width: 431, height: 94, detail: 1},
  {id: 'sleepy-bear-cub', file: 'scenes/acorn-library/art/sleepy-bear-cub/sleepy-bear-cub.webp', x: 386, y: 630, width: 508, height: 420, detail: 1}
]});
addLayers('acorn-library/sunbeam-red-panda', {width: 4608, height: 3072, layers: [
  {id: 'sunbeam-red-panda-shadow', file: 'scenes/acorn-library/art/sunbeam-red-panda/shadow.webp', x: 576, y: 1120, width: 369, height: 81, detail: 1},
  {id: 'sunbeam-red-panda', file: 'scenes/acorn-library/art/sunbeam-red-panda/sunbeam-red-panda.webp', x: 542, y: 764, width: 435, height: 396, detail: 1}
]});
addLayers('acorn-library/sill-bluebird', {width: 4608, height: 3072, layers: [
  {id: 'sill-bluebird-shadow', file: 'scenes/acorn-library/art/sill-bluebird/shadow.webp', x: 229, y: 564, width: 243, height: 52, detail: 1},
  {id: 'sill-bluebird', file: 'scenes/acorn-library/art/sill-bluebird/sill-bluebird.webp', x: 206, y: 296, width: 287, height: 294, detail: 1}
]});
addLayers('acorn-library/perch-chameleon', {width: 4608, height: 3072, layers: [
  {id: 'perch-chameleon-shadow', file: 'scenes/acorn-library/art/perch-chameleon/shadow.webp', x: 1554, y: 454, width: 332, height: 72, detail: 1},
  {id: 'perch-chameleon', file: 'scenes/acorn-library/art/perch-chameleon/perch-chameleon.webp', x: 1524, y: 189, width: 392, height: 301, detail: 1}
]});
addLayers('acorn-library/nook-fawn', {width: 4608, height: 3072, layers: [
  {id: 'nook-fawn-shadow', file: 'scenes/acorn-library/art/nook-fawn/shadow.webp', x: 800, y: 1315, width: 320, height: 70, detail: 1},
  {id: 'nook-fawn', file: 'scenes/acorn-library/art/nook-fawn/nook-fawn.webp', x: 772, y: 900, width: 377, height: 450, detail: 1}
]});
addLayers('acorn-library/cushion-hamster', {width: 4608, height: 3072, layers: [
  {id: 'cushion-hamster-shadow', file: 'scenes/acorn-library/art/cushion-hamster/shadow.webp', x: 152, y: 1212, width: 256, height: 56, detail: 1},
  {id: 'cushion-hamster', file: 'scenes/acorn-library/art/cushion-hamster/cushion-hamster.webp', x: 130, y: 918, width: 301, height: 322, detail: 1}
]});
addLayers('acorn-library/sill-pigeon', {width: 4608, height: 3072, layers: [
  {id: 'sill-pigeon-shadow', file: 'scenes/acorn-library/art/sill-pigeon/shadow.webp', x: 1188, y: 1191, width: 265, height: 58, detail: 1},
  {id: 'sill-pigeon', file: 'scenes/acorn-library/art/sill-pigeon/sill-pigeon.webp', x: 1164, y: 887, width: 313, height: 333, detail: 1}
]});
addLayers('acorn-library/curtain-ferret', {width: 4608, height: 3072, layers: [
  {id: 'curtain-ferret-shadow', file: 'scenes/acorn-library/art/curtain-ferret/shadow.webp', x: 1702, y: 894, width: 238, height: 51, detail: 1},
  {id: 'curtain-ferret', file: 'scenes/acorn-library/art/curtain-ferret/curtain-ferret.webp', x: 1679, y: 510, width: 282, height: 410, detail: 1}
]});
addLayers('acorn-library/bench-capybara', {width: 4608, height: 3072, layers: [
  {id: 'bench-capybara-shadow', file: 'scenes/acorn-library/art/bench-capybara/shadow.webp', x: 420, y: 1354, width: 420, height: 92, detail: 1},
  {id: 'bench-capybara', file: 'scenes/acorn-library/art/bench-capybara/bench-capybara.webp', x: 382, y: 995, width: 495, height: 405, detail: 1}
]});
addLayers('acorn-library/cart-squirrel', {width: 4608, height: 3072, layers: [
  {id: 'cart-squirrel-shadow', file: 'scenes/acorn-library/art/cart-squirrel/shadow.webp', x: 3032, y: 950, width: 455, height: 100, detail: 1},
  {id: 'cart-squirrel', file: 'scenes/acorn-library/art/cart-squirrel/cart-squirrel.webp', x: 2992, y: 588, width: 536, height: 412, detail: 1}
]});
addLayers('acorn-library/rafter-bat', {width: 4608, height: 3072, layers: [
  {id: 'rafter-bat-shadow', file: 'scenes/acorn-library/art/rafter-bat/shadow.webp', x: 3748, y: 420, width: 285, height: 61, detail: 1},
  {id: 'rafter-bat', file: 'scenes/acorn-library/art/rafter-bat/rafter-bat.webp', x: 3722, y: 72, width: 336, height: 378, detail: 1}
]});
addLayers('acorn-library/ladder-lemur', {width: 4608, height: 3072, layers: [
  {id: 'ladder-lemur-shadow', file: 'scenes/acorn-library/art/ladder-lemur/shadow.webp', x: 2493, y: 828, width: 294, height: 64, detail: 1},
  {id: 'ladder-lemur', file: 'scenes/acorn-library/art/ladder-lemur/ladder-lemur.webp', x: 2466, y: 348, width: 347, height: 512, detail: 1}
]});
addLayers('acorn-library/shelf-sloth', {width: 4608, height: 3072, layers: [
  {id: 'shelf-sloth-shadow', file: 'scenes/acorn-library/art/shelf-sloth/shadow.webp', x: 4177, y: 707, width: 306, height: 66, detail: 1},
  {id: 'shelf-sloth', file: 'scenes/acorn-library/art/shelf-sloth/shelf-sloth.webp', x: 4150, y: 335, width: 360, height: 405, detail: 1}
]});
addLayers('acorn-library/rafter-spider', {width: 4608, height: 3072, layers: [
  {id: 'rafter-spider-shadow', file: 'scenes/acorn-library/art/rafter-spider/shadow.webp', x: 2814, y: 366, width: 214, height: 47, detail: 1},
  {id: 'rafter-spider', file: 'scenes/acorn-library/art/rafter-spider/rafter-spider.webp', x: 2794, y: 131, width: 252, height: 259, detail: 1}
]});
addLayers('acorn-library/loft-giraffe', {width: 4608, height: 3072, layers: [
  {id: 'loft-giraffe-shadow', file: 'scenes/acorn-library/art/loft-giraffe/shadow.webp', x: 4294, y: 1453, width: 252, height: 55, detail: 1},
  {id: 'loft-giraffe', file: 'scenes/acorn-library/art/loft-giraffe/loft-giraffe.webp', x: 4272, y: 967, width: 297, height: 513, detail: 1}
]});
addLayers('acorn-library/dust-skunk', {width: 4608, height: 3072, layers: [
  {id: 'dust-skunk-shadow', file: 'scenes/acorn-library/art/dust-skunk/shadow.webp', x: 3376, y: 1440, width: 369, height: 81, detail: 1},
  {id: 'dust-skunk', file: 'scenes/acorn-library/art/dust-skunk/dust-skunk.webp', x: 3342, y: 1096, width: 435, height: 384, detail: 1}
]});
addLayers('acorn-library/balance-weasel', {width: 4608, height: 3072, layers: [
  {id: 'balance-weasel-shadow', file: 'scenes/acorn-library/art/balance-weasel/shadow.webp', x: 3034, y: 1454, width: 253, height: 54, detail: 1},
  {id: 'balance-weasel', file: 'scenes/acorn-library/art/balance-weasel/balance-weasel.webp', x: 3011, y: 1077, width: 298, height: 403, detail: 1}
]});
addLayers('acorn-library/lamp-moth', {width: 4608, height: 3072, layers: [
  {id: 'lamp-moth-shadow', file: 'scenes/acorn-library/art/lamp-moth/shadow.webp', x: 2176, y: 407, width: 308, height: 66, detail: 1},
  {id: 'lamp-moth', file: 'scenes/acorn-library/art/lamp-moth/lamp-moth.webp', x: 2148, y: 139, width: 364, height: 301, detail: 1}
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
