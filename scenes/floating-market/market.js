// Floating Market artboard. All positions are world pixels unless noted.
const MARKET = {
  width: 2304, height: 1536,
  // Name, then a camera spot. The canal runs through the whole market, so it has
  // two: the taxi pier and the noodle boat. A clue visits the nearer one.
  places: [
    ["Canal boats",1662,1267,502,663],
    ["Dock stalls",490,394],
    ["Upstairs windows",1785,321],
    ["Kite bridge",437,1165],
    ["Kite workshop",1142,685]
  ],
  // left, top, name. Each sheet is 1536 × 1024.
  sheets: [
    [0,0,"01-northwest-stalls"],
    [768,0,"02-northeast-windows"],
    [0,512,"03-southwest-bridge"],
    [768,512,"04-southeast-jetty"]
  ],
  // name, left, top, width, height
  fronts: [
    ["northeast",1265,-7,1082,788],
    ["island",646,375,977,696],
    ["bridge",215,895,656,525]
  ],
  // id, foot x, foot y, height, optional mirror
  actors: [
    ["mali",118,663,137],
    ["kitten-duck",231,613,113],
    ["coconut-pup",309,536,113],
    ["orange-pig",416,459,132],
    ["juggler",507,433,133,1],
    ["bun-panda",594,377,138],
    ["squirrel",707,322,122,1],
    ["hedgehog",809,279,120],
    ["flower-bun",904,214,118,1],
    ["kingfisher",373,182,68],
    ["musician",1458,370,132],
    ["clapper",1553,385,117,1],
    ["tailor",1718,413,149],
    ["bobbin-mouse",1835,416,114,1],
    ["tea-pig",2026,452,135],
    ["tea-bunny",2166,449,144],
    ["hoist-cat",2220,639,128],
    ["sloth",2080,671,123],
    ["courier-duck",1847,612,123],
    ["breezy",1735,593,112],
    ["kite-twins-a",1020,557,141],
    ["kite-twins-b",1141,545,126],
    ["brush-pup",1004,691,118],
    ["paint-bunny",1125,683,118],
    ["paint-cat",1250,691,116],
    ["napper",1044,873,84],
    ["ribbon-mouse",1188,923,118],
    ["spool-pup",1366,902,126],
    ["kite-bear",697,1011,155],
    ["fox",584,1086,119],
    ["gingham",486,1167,132],
    ["plane-squirrel",386,1261,127],
    ["tiffin",287,1394,131],
    ["turtle",116,1508,137],
    ["leapfrog",669,1339,101],
    ["welcome-cat",2021,1422,140],
    ["skiff-duck",2198,1380,123]
  ],
  // hull, centre x and y, width, bump direction, crew relative to hull
  boats: [
    ["taxi",1577,1304,455,0,[["pip",-44,84,151],["pilot",84,82,141]]],
    ["porcelain",824,402,320,0,[["potter",-45,38,123]]],
    ["books",365,884,333,0,[["owl",-48,42,118]]],
    ["pineapple",1595,1070,334,0,[["monkey",44,47,117]]],
    ["flowers",1768,838,303,1,[["florist",-1,37,122]]],
    ["parcels",2120,906,317,-1,[["postie",-48,46,130]]]
  ],
  // centre x and y, width, optional flower
  lilies: [
    [53,893,144],
    [148,865,144],
    [249,934,123],
    [40,971,151],
    [171,969,123],
    [157,854,101,1],
    [44,978,81,1],
    [231,1000,78],
    [519,1312,121],
    [583,1365,125],
    [701,1326,149],
    [661,1417,112],
    [750,1388,98,1],
    [593,1373,71,1],
    [514,1474,145],
    [429,1404,98],
    [1223,1452,124],
    [1314,1423,118],
    [1427,1508,126],
    [1478,1463,85],
    [1384,1480,94,1],
    [1260,1388,87],
    [1655,634,83],
    [1682,679,68],
    [1625,661,59,1],
    [2261,813,98],
    [2201,801,79],
    [2248,779,64,1],
    [582,455,76],
    [630,435,62],
    [599,439,67,1],
    [950,340,64],
    [888,322,87],
    [933,317,59,1],
    [1867,1442,97],
    [1765,1513,86],
    [1841,1435,70,1]
  ],
  // World coordinates. The helper offers the plain clue.
  finds: [
    {"id":"bath-duck","name":"Bath duck","place":0,"x":435,"y":700,"size":55,"cover":"bowl","riddle":"I squeak in the soup.","tip":"Open the blue noodle bowl.","helper":"noodle-otter","thanks":"My bath buddy!"},
    {"id":"pink-shell","name":"Pink shell","place":0,"x":1283,"y":1369,"size":55,"cover":"lotus","riddle":"I hear the tide.","tip":"Lift the lotus by the taxi.","helper":"pip","thanks":"I hear bubbles!"},
    {"id":"brass-key","name":"Brass key","place":0,"x":2118,"y":1397,"size":55,"cover":"parcel","riddle":"I turn but have no wheels.","tip":"Check the gift at the pier.","helper":"welcome-cat","thanks":"The luggage is safe!"},
    {"id":"honey-dipper","name":"Honey dipper","place":1,"x":46,"y":661,"size":56,"cover":"basket","riddle":"I twirl sticky gold.","tip":"Open the last stall basket.","helper":"mali","thanks":"Sticky paws again!"},
    {"id":"starfruit","name":"Starfruit","place":1,"x":408,"y":303,"size":47,"cover":"oranges","riddle":"A star grew on a tree.","tip":"Check the orange pile.","helper":"orange-pig","thanks":"A five-point snack!"},
    {"id":"ladybug","name":"Ladybug","place":1,"x":190,"y":289,"size":39,"cover":"parasol","riddle":"My red coat has spots.","tip":"Look on the red parasol.","helper":"kitten-duck","thanks":"She flew to my hat!"},
    {"id":"pearl-button","name":"Pearl button","place":2,"x":1840,"y":294,"size":45,"cover":"fabric","riddle":"I hold a shirt together.","tip":"Check the fabric shelf.","helper":"tailor","thanks":"A perfect fit!"},
    {"id":"gold-bell","name":"Gold bell","place":2,"x":1435,"y":190,"size":50,"cover":"eaves","riddle":"I have a tongue but no lips.","tip":"Look under the left roof.","helper":"musician","thanks":"Time for rehearsal!"},
    {"id":"moon-charm","name":"Moon charm","place":2,"x":2108,"y":351,"size":48,"cover":"jar","riddle":"I shine in a cup of tea.","tip":"Open the jar at the tea table.","helper":"tea-pig","thanks":"Moon tea for two!"},
    {"id":"purple-bow","name":"Purple bow","place":3,"x":125,"y":1188,"size":57,"cover":"gate","riddle":"Two loops and a knot.","tip":"Look over the garden gate.","helper":"turtle","thanks":"Dressed for the parade!"},
    {"id":"pinwheel","name":"Pinwheel","place":3,"x":523,"y":1291,"size":58,"cover":"straw-hat","riddle":"Wind makes me dizzy.","tip":"Lift the hat by the steps.","helper":"gingham","thanks":"Now we have a propeller!"},
    {"id":"firefly","name":"Firefly","place":3,"x":602,"y":1202,"size":46,"cover":"lantern","riddle":"I carry my own tiny lamp.","tip":"Tap the middle bridge lantern.","helper":"fox","thanks":"A light with legs!"},
    {"id":"blue-spool","name":"Blue spool","place":4,"x":1377,"y":687,"size":49,"cover":"basket","riddle":"I keep string in a spin.","tip":"Check the worktable basket.","helper":"spool-pup","thanks":"Let the kite fly!"},
    {"id":"daisy-stamp","name":"Daisy stamp","place":4,"x":1021,"y":710,"size":51,"cover":"paper","riddle":"I make a garden on paper.","tip":"Lift the red daisy sheet.","helper":"paint-bunny","thanks":"Flowers everywhere!"},
    {"id":"paper-fish","name":"Paper fish","place":4,"x":925,"y":541,"size":53,"cover":"flowers","riddle":"I swim without getting wet.","tip":"Check the kite yard flowers.","helper":"kite-twins-a","thanks":"A friend for the big fish!"}
  ],
  // centre x and y, radius, reply. These never count.
  decoys: [
    [1101,1254,37,"This duck is on bath duty!"],
    [739,909,37,"This kite wants a tail!"],
    [1894,534,36,"Just a very bright lantern."],
    [350,322,22,"Too round for a star."],
    [1778,510,24,"This one is still spinning!"],
    [1312,858,24,"I tangled the red one!"]
  ],
  // id, centre x and y, radius. No words.
  toys: [
    ["fish-kite",1118,167,132],
    ["bath-otter",1027,1280,73],
    ["plane-squirrel",386,1204,54],
    ["leapfrog",669,1293,55],
    ["napper",1044,830,51],
    ["noodle-goose",600,618,54],
    ["lotus",157,854,62],
    ["bump",1943,868,62]
  ],
  // Boat artboard and drifting guest use their own anchors.
  noodle: [502, 663, 458],
  bath: ["bath-otter", 1031, 1374, 218]
};
