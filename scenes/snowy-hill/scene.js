// Scene 5. A snowball rolls down the hill and pops into a big snow bunny, but he is
// cold. Everything here is written in the pixels of the world, 2304 x 1536. The
// helpers double them, because the artboard is twice that size. The plan with every
// joke is in docs/scene-5-snowy-hill-village, and so is the data of the final art.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  // ride goes at one speed, go slows down at every stop.
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  // What comes only with the rolling. Without motion the next ending just appears.
  const rolling = (...all) => on(...all).map(item => ({...item, turning: true}));
  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));
  const deg = Math.PI/180;
  // To and fro, so many times, and back to the middle.
  const wag = (angle, times) => [[0],...Array.from({length: 2*times}, (_, i) => [(i+1)/(2*times+1),0,0,i%2 ? -angle : angle]),[1]];

  // -- The guests ----------------------------------------------------------------
  // Measured with the art: feet, height, the box around them, where their canvas of
  // 1320 x 880 lies in the scene {size, x, y, mirrored}, where their lantern stands and
  // where their two little ears of snow sit {x, y, width, turn}.
  const spots = {
    'bear-cub': {feet: [372, 300], height: 130, box: [297, 170, 447, 300], canvas: [0.205, 236.8, 145.0]},
    'white-bunny': {feet: [766, 350], height: 125, box: [723, 225, 809, 350], canvas: [0.171, 652.9, 212.5], lantern: [708, 354], ears: [781, 265, 24, 16]},
    'grey-bunny': {feet: [840, 364], height: 120, box: [795, 244, 886, 364], canvas: [0.16, 734.5, 231.7, true], lantern: [899, 368], ears: [843, 254.2, 34]},
    'raccoon': {feet: [905, 512], height: 145, box: [845, 367, 970, 512], canvas: [0.205, 772.5, 349.6], lantern: [980, 516], ears: [905, 389.2, 34]},
    'sled-fox': {feet: [1150, 645], height: 150, box: [1077, 495, 1234, 645], canvas: [0.213, 1015.2, 476.3], lantern: [1065, 652], ears: [1181, 516, 32]},
    'snow-leopard': {feet: [505, 212], height: 120, box: [459, 92, 552, 212], canvas: [0.164, 396.9, 78.7], lantern: [443, 216], ears: [505, 103.5, 36]},
    'reindeer': {feet: [985, 268], height: 165, box: [919, 103, 1051, 268], canvas: [0.211, 843.9, 92.9], lantern: [1066, 270], ears: [964, 150.8, 30]},
    'dachshund': {feet: [1290, 705], height: 93, box: [1198, 612, 1413, 705], canvas: [0.1805, 1186.7, 574.5], lantern: [1183, 709], ears: [1243, 620.2, 26]},
    'mountain-goat': {feet: [802, 268], height: 210, box: [745, 59, 858, 268], canvas: [0.275, 620.4, 42.5, true], lantern: [858, 228], ears: [818, 71, 24]},
    'red-panda-snowball': {feet: [205, 822], height: 143, box: [160, 680, 254, 822], canvas: [0.19, 69.1, 666.8], lantern: [262, 770], ears: [195, 687.5, 28]},
    'red-panda-pot': {feet: [507, 848], height: 126, box: [446, 722, 556, 848], canvas: [0.176, 378.8, 707.7], lantern: [572, 776], ears: [495, 730.5, 36]},
    'guard-fox': {feet: [365, 1066], height: 145, box: [316, 921, 428, 1066], canvas: [0.206, 241.4, 902.6], lantern: [432, 1070], ears: [373, 947, 32]},
    'cold-fox': {feet: [460, 1320], height: 141, box: [408, 1180, 553, 1320], canvas: [0.2, 348.0, 1161.8], lantern: [553, 1340], ears: [483, 1201.2, 34]},
    'ermine': {feet: [775, 1055], height: 90, box: [739, 965, 818, 1055], canvas: [0.131, 696.5, 951.0]},
    'mole': {feet: [120, 1114], height: 90, box: [92, 1024, 148, 1114], canvas: [0.147, 22.9, 1000.8], lantern: [161, 1118], ears: [118, 1034.5, 28]},
    'husky': {feet: [531, 1170], height: 141, box: [478, 1029, 656, 1170], canvas: [0.19, 453.2, 1015.1], lantern: [670, 1174], ears: [549, 1046.2, 26]},
    'baby-elephant': {feet: [318, 1326], height: 165, box: [250, 1161, 405, 1326], canvas: [0.234, 172.9, 1140.7], lantern: [419, 1346], ears: [328, 1196.5, 36]},
    'hen': {feet: [402, 1166], height: 105, box: [348, 1061, 456, 1166], canvas: [0.175, 286.5, 1036.5, true], lantern: [333, 1170], ears: [393, 1078, 24]},
    'cocoa-bear': {feet: [1575, 474], height: 202, box: [1536, 272, 1628, 474], canvas: [0.25, 1418.2, 263.0], lantern: [1512, 436], ears: [1566, 330.8, 30]},
    'blue-otter': {feet: [1893, 488], height: 141, box: [1833, 347, 1975, 488], canvas: [0.235, 1748.7, 306.3, true], lantern: [1838, 546], ears: [1893, 357.2, 34]},
    'pink-otter': {feet: [2102, 488], height: 145, box: [2050, 343, 2172, 488], canvas: [0.222, 1959.9, 312.6], lantern: [2166, 560], ears: [2107, 353.2, 34]},
    'moose': {feet: [1268, 522], height: 185, box: [1159, 337, 1339, 522], canvas: [0.233, 1096.2, 327.0], lantern: [1339, 526], ears: [1240, 401.2, 34]},
    'marmot': {feet: [1666, 434], height: 87, box: [1626, 347, 1706, 434], canvas: [0.123, 1580.3, 336.6], lantern: [1722, 436], ears: [1662, 360.5, 28]},
    'polar-bear': {feet: [1392, 176], height: 74, box: [1279, 116, 1458, 191], canvas: [0.17, 1257.8, 65.3]},
    'giraffe': {feet: [2226, 552], height: 250, box: [2149, 302, 2282, 552], canvas: [0.325, 1992.0, 284.2], lantern: [2288, 560], ears: [2191, 317.2, 26]},
    'cocoa-frog': {feet: [2003, 444], height: 64, box: [1967, 380, 2044, 444], canvas: [0.105, 1932.3, 360.5], lantern: [1956, 446], ears: [2001, 387.5, 20]},
    'snowy-owl': {feet: [1998, 236], height: 91, box: [1967, 145, 2106, 236], canvas: [0.13, 1948.9, 130.4], lantern: [1950, 238], ears: [2003, 152.5, 28]},
    'sheep': {feet: [1600, 962], height: 145, box: [1546, 817, 1662, 962], canvas: [0.185, 1481.9, 806.6], lantern: [1686, 960], ears: [1600, 826.8, 38]},
    'mouse': {feet: [2012, 960], height: 83, box: [1901, 877, 2117, 960], canvas: [0.186, 1886.4, 836.9]},
    'cat-boots': {feet: [1494, 1012], height: 111, box: [1436, 902, 1570, 1012], canvas: [0.158, 1399.2, 887.2], lantern: [1594, 1013], ears: [1527, 924.5, 28]},
    'octopus': {feet: [1850, 1002], height: 125, box: [1782, 877, 1917, 1002], canvas: [0.171, 1736.9, 864.3], lantern: [1923, 1018], ears: [1850, 885.2, 34]},
    'crocodile': {feet: [2220, 1006], height: 120, box: [2135, 886, 2302, 1006], canvas: [0.162, 2108.2, 873.2], lantern: [2132, 1010], ears: [2208, 892.5, 28]},
    'snake': {feet: [2012, 606], height: 95, box: [1961, 511, 2058, 606], canvas: [0.131, 1921.0, 500.5], lantern: [2074, 606], ears: [2002, 519.5, 20]},
    'turtle': {feet: [1737, 1010], height: 86, box: [1685, 924, 1786, 1010], canvas: [0.155, 1633.1, 896.7], lantern: [1654, 1008], ears: [1703, 960.8, 22]},
    'bat': {feet: [1919, 783], height: 113, box: [1893, 670, 1946, 783], canvas: [0.152, 1819.0, 659.9], lantern: [1857, 736], ears: [1919, 782, 24, -180]},
    'flamingo': {feet: [1392, 980], height: 165, box: [1356, 815, 1446, 980], canvas: [0.212, 1256.3, 803.2], lantern: [1353, 984], ears: [1377, 823.8, 22]},
    'penguin-blue': {feet: [1622, 1312], height: 145, box: [1583, 1168, 1689, 1312], canvas: [0.188, 1512.0, 1157.1], lantern: [1568, 1316], ears: [1634, 1187.5, 36]},
    'penguin-red': {feet: [1756, 1308], height: 141, box: [1685, 1168, 1795, 1308], canvas: [0.188, 1617.3, 1155.0, true], lantern: [1681, 1312], ears: [1738, 1187.5, 36]},
    'penguin-belly': {feet: [1742, 1478], height: 136, box: [1628, 1343, 1838, 1478], canvas: [0.226, 1584.1, 1312.3], lantern: [1625, 1482], ears: [1688, 1362.8, 38]},
    'hedgehog-green': {feet: [1886, 1200], height: 125, box: [1842, 1075, 1931, 1200], canvas: [0.175, 1772.6, 1060.5, true], lantern: [1829, 1204], ears: [1892, 1091.2, 34]},
    'hedgehog-flower': {feet: [1996, 1204], height: 125, box: [1948, 1079, 2045, 1204], canvas: [0.176, 1880.7, 1064.3], lantern: [2056, 1211], ears: [1996, 1087.2, 34]},
    'raccoon-hug': {feet: [1296, 1262], height: 140, box: [1240, 1122, 1348, 1262], canvas: [0.2, 1152.5, 1102.8]},
    'hippo': {feet: [1668, 1184], height: 170, box: [1591, 1014, 1722, 1184], canvas: [0.2205, 1508.4, 1000.5], lantern: [1588, 1188], ears: [1655, 1031, 32]},
    'beaver': {feet: [1156, 1412], height: 120, box: [1088, 1292, 1229, 1412], canvas: [0.16, 1053.6, 1282.2], lantern: [1084, 1419], ears: [1133, 1314.8, 30]},
    'snow-monkey': {feet: [2196, 1372], height: 165, box: [2120, 1207, 2273, 1372], canvas: [0.237, 2039.8, 1185.2], lantern: [2110, 1376], ears: [2200, 1216, 32]},
    'squirrel-fisher': {feet: [1360, 1143], height: 107, box: [1312.5, 1036, 1407.5, 1143], canvas: [0.183, 1238.1, 989.6], ears: [1357, 1046.8, 30]},
    'hamster-peddler': {feet: [632, 1482], height: 150, box: [554, 1332, 710, 1482], canvas: [0.2212, 488.2, 1298.2], ears: [630, 1355.5, 36]}
  };
  // What they hold, wear or ride on. It is no part of their body, so the pink check
  // looks at the body without it.
  const numbered = (name, n) => Array.from({length: n}, (_, i) => name+'-'+(i+1));
  const held = {reindeer: ['skis','ski-straps'], raccoon: ['little-sled'], 'sled-fox': ['steering-sled','sled-rope'], moose: numbered('mug',8), octopus: numbered('mitten',9), 'cat-boots': ['four-boots'],
    'cold-fox': ['breath'], 'squirrel-fisher': ['fisher-line','fisher-rod'], 'hamster-peddler': ['red-hat','old-hat','red-hat-behind','old-hat-behind']};
  const guest = (id, name, says, layers, {act: moves = 'sway', root, ...more} = {}) => {
    const {feet: [x, y], height, box: [l, t, r, b], lantern, ears} = spots[id], X = (l+r)/2, Y = (t+b)/2, size = Math.max(r-l,b-t);
    return {id, name, x: 2*X, y: 2*Y, r: 2*Math.min(74,Math.max(42,size*.45)), layers: [layers].flat(), feet: at(...root||[x,y]), above: at(X,y-height-4), below: at(x,y+8),
      face: [2*(X-height*.36),2*(y-height),height*1.44,height*1.44], says, act: moves, pace: .5+height%7*.07, spring: .4, tap: 'joke',
      lantern: lantern ? at(...lantern) : false, ...(held[id] && {hangs: held[id]}), ...(ears && {wears: [...at(ears[0],ears[1]),(ears[3]||0)*deg,ears[2]/34]}), ...more};
  };
  // Jokes are told in the pixels of a guest's own canvas, as painted: c.go and c.act
  // like above, mirrored for those who are.
  const canvas = id => {
    const {feet, canvas: [k, x0, y0, flip]} = spots[id], s = flip ? -1 : 1, spot = (x, y) => [x0+k*(flip ? 1320-x : x),y0+k*y];
    const stops = list => list.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => [t,s*k*x,k*y,s*turn,size,face]);
    return {k, spot, feet: [flip ? 1320-(feet[0]-x0)/k : (feet[0]-x0)/k,(feet[1]-y0)/k],
      go: (layers, start, long, pivot, ...list) => go(layers,start,long,spot(...pivot),...stops(list)),
      ride: (layers, start, long, pivot, ...list) => ride(layers,start,long,spot(...pivot),...stops(list)),
      act: (layers, name, amount, start, long, pivot) => act(layers,name,/hop|nod/.test(name) ? 2*k*amount : /lean|shake/.test(name) ? s*amount : amount,start,long,spot(...pivot))};
  };
  const [slope, fort, cabin, hut, pond] = ['slope','fort','cabin','hut','pond'];
  const piece = (id, place, characters = [], moves = {}, more = {}) => ({id, place, layers: 'snowy-hill/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  // Somebody with their own piece. `watch` is a little jump for something nearby.
  const one = (id, place, name, says, layers, moves, {root, ...more} = {}, extra = {}) => {
    const c = canvas(id), pivot = root && c.spot(...root), {turns, ...rest} = more, own = moves(c), list = [layers].flat();
    return piece(id,place,[guest(id,name,says,list,{...(root && {root: pivot}),...(turns && {turns, tap: turns[0]}),...rest})],{...own,
      watch: {length: 1.4, steps: [act(list,'hop',16,0,1.2,spots[id].feet)]}},extra);
  };
  const joke = (length, steps, more = {}) => ({joke: {length, steps, ...more}});

  // These five join the hug in the evening and stay there. Their feet in the hug:
  const hugFeet = {'bear-cub': [858,1290], 'polar-bear': [1196,1292], ermine: [928,1312], 'raccoon-hug': [1258,1306], mouse: [1044,1320]}, friends = Object.keys(hugFeet);
  const stays = id => ({later: {at: 6.8+.45*friends.indexOf(id), to: [0,1].map(i => 2*(hugFeet[id][i]-spots[id].feet[i])), layers: []}});
  // They come in from their own side, in small hops.
  const home = id => ({'bear-cub': [-300,-240], 'polar-bear': [220,-420], ermine: [-190,-150], 'raccoon-hug': [130,-20], mouse: [330,-120]})[id];
  const frame = (x, y, width, height) => ({x: 2*x, y: 2*y, width: 2*width, height: 2*height}), coats = ['egg-coat','egg-peek'];
  const pick = id => slopeGuests[id]||cabinGuests[id]||hutGuests[id]||fortGuests[id]||pondGuests[id];

  const slopeGuests = {
    'polar-bear': one('polar-bear',cabin,'Hot polar bear',['Ahh. Cold at last.','I don’t need two scarves.'],'polar-bear',() => ({
      ...joke(2.6,[go('polar-bear',0,2.4,[1392,176],[0],[.3,0,-4],[.65,0,2],[1]), go('sigh',.6,1.9,[1306,180],[0,0,0,0,.3],[.45,-14,-6,-.1,1.2],[1,-26,-20,-.2,1.6]), fade('sigh',1,0,1.5,1)],{show: on('sigh',.6,1.9)}),
      leave: {length: .4, steps: [fade('polar-bear',1,0,0,.4)]}}),{act: 'doze', ...stays('polar-bear')}),
    'snow-leopard': one('snow-leopard',slope,'Snow leopard',['Best scarf ever.','It is my tail.'],['leopard','leopard-body','leopard-tail'],c => {
      const now = ['leopard-body','leopard-tail'], fall = 84*deg;
      return joke(4,[c.act('leopard-tail','twirl',2,.1,1.1,[660,430]), c.go('leopard-tail',.1,1.1,[660,430],[0,0,-60,0,1.12],[.6],[1]), c.go(now,1.3,2.5,[660,700],[0],[.08,0,0,-.08],[.24,0,0,fall],[.29,0,0,fall-.1],[.34,0,0,fall],[.7,0,0,fall],[.92,0,0,-.05],[1])],
        {hide: on('leopard',.1,3.7), show: on(now,.1,3.7)});
    }),
    'snowy-owl': one('snowy-owl',cabin,'Snowy owl',['Who? Who?','I can see my own back.'],['owl-scarf','owl','owl-head','owl-scarf-front'],c =>
      joke(2.6,[c.act('owl-head','spin',1,.1,2,[420,284]), c.act(['owl-scarf','owl-scarf-front'],'shake',.05,.3,2.2,[420,350])],{show: on('owl-head',.05,2.2)})),
    reindeer: one('reindeer',slope,'Reindeer',['Skis, wait!','Four is a lot.'],['skis','reindeer','ski-straps'],c =>
      joke(3.6,[c.go(['skis','ski-straps'],0,3.6,[660,760],[0],[.26,-420],[.58,-420],[.93,20],[1]), c.go('reindeer',.5,2.6,c.feet,[0],[.2,0,14,-.06],[.8,0,14,-.06],[1])])),
    // The rock never moves, so it is not one of his layers.
    'mountain-goat': one('mountain-goat',slope,'Mountain goat',['Nice view.','How? I just walked.'],'goat',c =>
      joke(2.8,[c.go('goat',0,2.8,[612,345],[0],[.14,0,-70],[.26,0,-14,-15*deg],[.4,0,-14,-11*deg],[.56,0,-14,-17*deg],[.72,0,-14,-15*deg],[.86,0,-40],[1])]),{root: [612,345]}),
    'white-bunny': one('white-bunny',slope,'White bunny',['Snow tastes better!','Look at it go!'],['white-bunny','popcorn','white-paws','one-popcorn','flake-on-nose'],c =>
      joke(3.2,[c.go('one-popcorn',0,1.2,[834,448],[0],[.45,6,-170,3.1],[1,0,0,6.283]), go('flake-on-nose',1,1.2,[766,287],[0,-16,-46,-1],[.5,12,-24,.4],[1]), c.act(['white-bunny','popcorn','white-paws','flake-on-nose'],'hop',70,2.2,1,c.feet)],
        {show: [...on('one-popcorn',0,1.2), ...on('flake-on-nose',1,2.2)]}),{act: 'hop'}),
    'grey-bunny': one('grey-bunny',slope,'Grey bunny',['I can’t look!','Is it over?'],['grey-bunny','floppy-ear'],c => {
      const lift = (start, long) => c.go('floppy-ear',start,long,[745,120],[0],[.25,0,0,48*deg],[.68,0,0,48*deg],[.9,0,0,-.06],[1]);
      return {...joke(2.6,[lift(0,2.6)]), watch: {length: 2, steps: [lift(0,2)]}};
    },{act: 'doze'}),
    raccoon: one('raccoon',slope,'Raccoon',['Hey! My sled!','Wait for me!'],['little-sled','raccoon'],c => ({
      ...joke(3.6,[c.go('little-sled',0,3.6,[660,760],[0],[.25,430,150,.08],[.6,430,150,.04],[1]), c.go('raccoon',.6,3,[660,640],[0],[.08,0,30],[.3,430,150,.06],[.52,430,150,.04],[1])]),
      away: {length: 4.6, hide: on(['little-sled','raccoon'],0,4.6), steps: []}})),
    'sled-fox': one('sled-fox',slope,'Fox on a sled',['Left! I said left!','Who is steering?'],['steering-sled','sled-fox','sled-rope'],c => {
      const slide = turn => [[0],[.2,0,0,turn],[.45,160,0,turn],[.66,160,0,turn],[1]];
      return joke(3,[c.go(['sled-fox','sled-rope'],0,3,c.feet,...slide(-6*deg)), c.go('steering-sled',0,3,c.feet,...slide(6*deg))]);
    }),
    // His nose is there. His back is not.
    dachshund: one('dachshund',slope,'Dachshund',['Is my back here yet?','Long sled. Long me.'],['long-sled','dachshund','sled-pegs'],c =>
      joke(2.6,[c.go(['long-sled','dachshund','sled-pegs'],0,2.6,[1250,740],[0],[.32,0,0,0,1,1.16],[.56,0,0,0,1,1.16],[.64,-190],[.7,-176],[.78,-190],[1])]))
  };
  const cabinGuests = {
    // Every tap one more marshmallow. The third one is too many, so he eats them.
    'cocoa-bear': one('cocoa-bear',cabin,'Brown bear, the cocoa maker',['Just one more.','Where did the cocoa go?'],['cocoa-bear','cocoa-tower','cocoa-paws','marshmallow-1','marshmallow-2','marshmallow-3'],c => {
      const drop = n => c.go('marshmallow-'+n,0,.8,[748,62-46*n],[0,0,-70],[.55],[.75,0,-14],[1]), all = [1,2,3].map(n => 'marshmallow-'+n);
      return {'one-more': {length: 1, keep: keep(.01,[all[0]]), steps: [drop(1), fade(all[0],0,1,0,.2)]}, 'two-more': {length: 1, keep: keep(.01,[all[1]]), steps: [drop(2), fade(all[1],0,1,0,.2)]},
        'three-more': {length: 4, keep: [...keep(.01,[all[2]]), ...keep(3.5,[],all)], steps: [drop(3), fade(all[2],0,1,0,.2), c.go(['cocoa-tower',...all],.7,1.8,[740,560],...wag(3*deg,3)),
          ...all.map((id, i) => c.go(id,2.4+.2*(2-i),1.1-.2*(2-i),[748,62-46*(i+1)],[0],[.6,-40,60],[1,-90,290+46*(i+1),0,.25])), c.act(['cocoa-bear','cocoa-paws'],'squash',.05,3.2,.8,c.feet)]}};
    },{turns: ['one-more','two-more','three-more']}),
    // His cup and the paws on its rim stay where they are.
    marmot: one('marmot',cabin,'Marmot',['Is it spring?','Call me in May.'],['marmot','marmot-paws'],c => joke(3.2,[c.go('marmot',0,3.2,[660,480],[0],[.18,0,135],[.8,0,135],[1])]),{act: 'doze', root: [660,480]}),
    'blue-otter': one('blue-otter',cabin,'Otter with a blue scarf',['Cheers!','My mug is empty.'],['blue-otter','otter-steam'],c => ({
      ...joke(2.2,[c.go(['blue-otter','otter-steam'],0,2.2,c.feet,[0],[.25,0,0,-8*deg],[.6,0,0,-8*deg],[1])],{then: then([.6,'pink-otter','cheers'])}),
      foam: {length: 2.6, show: on('his-moustache',.2,2.4), steps: [c.act(['blue-otter','otter-steam','his-moustache'],'squash',.05,.2,1.2,c.feet)]}}),{},{idle: [{layers: ['otter-steam'], sway: .05, rise: 5, every: 2.9, pivot: at(1982,398)}]}),
    'pink-otter': one('pink-otter',cabin,'Otter with a pink scarf',['Mmm. So much cocoa!','What is on my lip?'],['pink-otter','full-mug','pink-paws'],c => {
      const all = ['pink-otter','full-mug','pink-paws'];
      return {...joke(2.4,[c.go(all,0,2.2,c.feet,[0],[.25,0,0,4*deg],[.75,0,0,4*deg],[1])],{then: then([.3,'blue-otter','foam'])}),
        cheers: {length: 1.4, show: on('cocoa-drops',0,.7), steps: [ride('cocoa-drops',0,.7,[1998,350],[0,-30,16,-.3,.7],[.5,0,-8],[1,34,22,.4,.6]), c.act(all,'squash',.07,.6,.8,c.feet)]}};
    }),
    'cocoa-frog': one('cocoa-frog',cabin,'Frog',['The water is lovely.','Soft pillow. Tasty, too.'],['frog','frog-hands'],c => {
      const bubbles = [1,2,3].map(n => 'bubble-'+n);
      return joke(3.4,[c.go('frog',0,3.4,[660,340],[0],[.14,0,-20],[.26,0,150],[.8,0,150],[1]), ...bubbles.flatMap((id, i) => [go(id,1+.45*i,.8,[1998,402],[0,0,4,0,.3],[.5,0,-3],[1,0,-12,0,1.2]), fade(id,1,0,1.5+.45*i,.3)])],
        {hide: on(['frog-hands','cup-front'],.3,2.8), show: [...on('cup-dive',.3,2.8), ...bubbles.flatMap((id, i) => on(id,1+.45*i,.8))]});
    },{act: 'doze', root: [660,400]},{idle: [{layers: ['frog-steam'], sway: .05, rise: 4, every: 3.3, pivot: at(2003,395)}]}),
    // He is the mug rack.
    moose: one('moose',cabin,'Moose',['Take a mug.','Careful. Eight mugs.'],['moose',...numbered('mug',8),'antler-tips'],c => {
      const hangs = [[420,80],[820,114],[986,133],[518,144],[334,147],[919,204],[416,231],[846,285]];
      return joke(2.8,[c.act(['moose',...hangs.map((_, i) => 'mug-'+(i+1)),'antler-tips'],'nod',16,0,1.1,c.feet), ...hangs.map((spot, i) => c.act('mug-'+(i+1),'shake',.36,.15+i%4*.07,2.4,spot))]);
    }),
    giraffe: one('giraffe',cabin,'Giraffe',['One more scarf, please.','My ears are still cold.'],['scarves','giraffe','scarves-front','seventh-scarf'],c =>
      joke(3,[c.go('seventh-scarf',.1,.8,[390,240],[0,0,-170,.3,1.2],[.7,0,8],[1]), fade('seventh-scarf',0,1,.1,.2), fade('seventh-scarf',1,0,2.6,.35), c.act(['scarves','giraffe','scarves-front','seventh-scarf'],'squash',.03,.75,1,c.feet)],{show: on('seventh-scarf',.1,2.85)}))
  };
  const hutGuests = {
    snake: one('snake',hut,'Snake',['One sock. I am done.','It fits all of me.'],'snake',c => joke(2.8,[c.go('snake',0,2.8,[600,300],[0],[.2,-12,62],[.75,-12,62],[1])]),{act: 'doze', root: [580,320]}),
    // He hangs from his two pegs.
    bat: one('bat',hut,'Bat',['Shh. I am a mitten.','Good morning. Good night.'],['bat','bat-awake'],c => joke(2.8,[c.go(['bat','bat-awake'],.1,2.6,[664,110],...wag(6*deg,3))],{hide: on('bat',.1,2.2), show: on('bat-awake',.1,2.2)}),{root: [664,110]}),
    mouse: one('mouse',hut,'Mouse',['Welcome to my sock!','One room. Very warm.'],['mouse','mouse-toes'],c => ({
      ...joke(3.8,[c.go('mouse',0,3.8,[230,430],[0],[.2,330],[.75,330],[1]), c.act('mouse-toes','shake',.6,.9,1.7,[1050,570])]),
      leave: {length: .4, steps: [fade(['mouse','mouse-toes'],1,0,0,.4)]}}),{act: 'doze', root: [260,480], ...stays('mouse')}),
    sheep: one('sheep',hut,'Sheep, the knitter',['Knit, knit… brr!','I ran out of me.'],['sheep','sheep-body','sheep-hat'],c =>
      joke(4,[c.act('sheep','squash',.05,0,.9,c.feet), c.go('sheep-hat',.9,2.9,[735,590],[0],[.16,-170,-190,-.3],[.3,-310,70],[.35,-310,44],[.4,-310,56],[1,-310,56])],{hide: on('sheep',.9,2.9), show: on(['sheep-body','sheep-hat'],.9,2.9)})),
    flamingo: one('flamingo',hut,'Flamingo',['This leg is warm.','Now this one is cold.'],['flamingo','flamingo-body'],c =>
      joke(3.4,[c.go('flamingo-body',0,3.4,[648,800],[0],[.1,-50,-90,0,1,0],[.2,-100,0,0,1,-1],[.74,-100,0,0,1,-1],[.86,-50,-90,0,1,0],[1])],{hide: on('flamingo',0,3.38), show: on(['flamingo-body','leg-warmer'],0,3.38)})),
    // Eight arms, eight mittens. And one more.
    octopus: one('octopus',hut,'Octopus with a chef hat',['Six, seven, eight… nine?','Let me count again.'],['octopus',...numbered('mitten',8),'mitten-9'],c => {
      const boxes = [[356,210,479,369],[842,214,970,369],[269,363,403,513],[916,371,1053,517],[262,545,411,674],[904,547,1057,678],[399,696,538,809],[778,698,919,809]];
      return joke(4.2,[...boxes.map(([l, t, r, b], i) => c.act('mitten-'+(i+1),'shake',.5,.18*i,.9,[(l+r)/2,(t+b)/2])), c.go('mitten-9',2,2,[664,588],[0,0,30,0,.1],[.12,0,-20,0,1.4],[.2,0,0,0,1.15],[.35,0,0,.3,1.15],[.5,0,0,-.3,1.15],[.65,0,0,.3,1.15],[.85,0,0,0,1.15],[1,0,30,0,.1])],{show: on('mitten-9',2,1.98)});
    }),
    crocodile: one('crocodile',hut,'Crocodile',['Ah… choo!','My nose has a sock.'],['crocodile','nose-sock'],c =>
      joke(2.8,[c.go(['crocodile','nose-sock'],0,1.7,c.feet,[0],[.45,0,0,4*deg],[.54,0,0,-6*deg],[1]), c.go('nose-sock',.85,1.7,[348,276],[0],[.42,0,-330,3.3],[.88,0,0,6.283],[.94,0,-26,6.283],[1,0,0,6.283])])),
    turtle: one('turtle',hut,'Turtle',['I am not a teapot.','Tea? No. Turtle.'],['turtle','teapot-cover','turtle-steam'],c =>
      joke(3.4,[c.go('turtle',0,.3,c.feet,[0],[1,0,0,0,.9]), c.act('teapot-cover','squash',.12,.3,1,c.feet), c.go('turtle-steam',.3,2.6,[525,300],[0,0,100],[.25,0,100,0,1.7],[.8,0,100,0,1.7],[1])],{hide: on('turtle',.3,2.5), show: on('teapot-cover',.3,2.5)}),{act: 'doze'},
      {idle: [{layers: ['turtle-steam'], sway: .06, rise: 4, every: 2.7, pivot: at(1714,943)}]}),
    'cat-boots': one('cat-boots',hut,'Cat',['Left, right… left?','These are not my feet.'],['cat','cat-body','four-boots'],c =>
      joke(1.9,[c.go('cat-body',0,1.5,c.feet,[0],[.45,0,-170,-.06],[.6,0,-170,.04],[1]), c.act(['cat','cat-body'],'squash',.08,1.5,.4,c.feet)],{hide: on('cat',0,1.5), show: on(['cat-body','four-boots'],0,1.5)}),{act: 'walk'})
  };
  const fortGuests = {
    'red-panda-snowball': one('red-panda-snowball',fort,'Red panda',['Up it goes!','Who threw that?'],['throwing-panda','throw-ball','panda-paw'],c =>
      joke(3.4,[c.act(['throwing-panda','throw-ball','panda-paw'],'squash',.06,0,.5,c.feet), c.go('throw-ball',.1,3,[660,156],[0],[.2,0,-380,2],[.4,0,66,4,1,1],[.44,0,66,4,.74,1.51],[.74,0,66,4,.74,1.51],[.8,0,96,4,.05],[.82,0,0,6.283,.05],[.94,0,0,6.283,1.1],[1,0,0,6.283]), c.act('throwing-panda','squash',.09,1.3,.9,c.feet)],{hide: on('panda-paw',.2,2.6)})),
    'red-panda-pot': one('red-panda-pot',fort,'Red panda in hiding',['You can’t see me!','Who turned off the sun?'],['pot','pot-panda','pot-front'],c =>
      joke(3.6,[c.go(['pot','pot-panda','pot-front'],0,3.6,c.feet,[0],[.12,0,-150],[.18,0,-140],[.85,0,-140],[1]), c.go(['pot','pot-front'],.8,1.9,[660,150],[0],[.22,0,118],[.62,0,118],[.9,0,-8],[1])]),{act: 'doze'}),
    'guard-fox': one('guard-fox',fort,'Fox at the gate',['Halt! Oh, hello.','It was always short.'],['icicle','icicle-short','guard-fox','icicle-tip'],c =>
      joke(4,[c.go(['icicle','icicle-short','guard-fox'],0,1.1,c.feet,[0],[.4,0,0,7*deg],[.6,0,0,7*deg],[1]), c.go('icicle-tip',1.1,2.6,[890,156],[0],[.1,8,300,20*deg],[.2,20,585,78*deg],[.25,24,560,78*deg],[.3,26,585,78*deg],[1,26,585,78*deg]), c.act('guard-fox','squash',.03,1.4,.8,c.feet)],
        {hide: on('icicle',1.1,2.6), show: on(['icicle-short','icicle-tip'],1.1,2.6)})),
    'cold-fox': one('cold-fox',fort,'Fox with cold paws',['Hoo… hoo…','Where did I go?'],['cold-fox','breath'],c =>
      joke(4,[c.go('breath',0,3.2,[904,381],[0],[.12,10,-6,0,1.15],[.42,-280,45,150*deg,3.6],[.62,-280,45,165*deg,3.6],[1,-280,20,190*deg,3.9]), fade('breath',1,0,2.1,1.1), c.go('breath',3.3,.6,[770,430],[0,0,0,0,.05],[1])],{hide: on('breath',3.2,.1)}),{act: 'doze'}),
    ermine: one('ermine',fort,'White ermine',['You found me!','I am very good at this.'],['ermine-paw','ermine'],c => ({
      ...joke(2.2,[c.go('ermine-paw',0,2.2,[758,452],...wag(12*deg,3))]), leave: {length: .4, steps: [fade(['ermine-paw','ermine'],1,0,0,.4)]}}),{act: 'doze', ...stays('ermine')}),
    // Down he goes, and up in the wrong place. Nobody sees anything below the snow.
    mole: one('mole',fort,'Mole',['Is this the pond?','Wrong hole again.'],['mole','shovel','mole-hands'],c => {
      const all = ['mole','shovel','mole-hands'], pop = (id, start, x, y) => go(id,start,.5,[x,y],[0,0,0,0,.1],[.7,0,0,0,1.15],[1]);
      return joke(5.4,[pop('mole-heap',.1,120,1116), c.go(all,.3,4.8,c.feet,[0],[.14,0,-30],[.24,0,700],[.8,0,700],[.94,0,-30],[1]), pop('heap-there',1.3,478,1138), fade(['mole-heap','heap-there'],1,0,4.7,.6),
        go('mole-there',1.7,2.6,[478,1110],[0,0,70],[.16,0,-4],[.2],[.36],[.4,0,0,0,1,-1],[.58,0,0,0,1,-1],[.62],[.82],[1,0,70])],{show: [...on('mole-heap',.1,5.2), ...on('mole-there',1.7,2.58), ...on('heap-there',1.3,4)]});
    },{},{frames: [{layers: ['mole','shovel','mole-hands'], ...frame(60,960,120,157)}, {layers: ['mole-there'], ...frame(420,980,120,150)}]}),
    husky: one('husky',fort,'Husky',['Awooo! Oops.','He sings very softly.'],'husky',c =>
      joke(3.6,[c.go('husky',0,1.5,c.feet,[0],[.25,0,0,-4*deg],[.45,0,0,-2*deg],[.7,0,0,-4*deg],[1]), act('snow-dog','hop',20,.5,1.2,[626,1166]), ride('husky-heap',1.2,2.2,[555,1034],[0,0,-90,0,.8],[.14],[.18,0,0,0,1.1],[.24],[.5],[.6,34,10,.3,.9],[.75,52,110,.7,.8],[1,52,122,.7,.8]), fade('husky-heap',0,1,1.2,.15), fade('husky-heap',1,0,2.9,.5), c.act('husky','shake',.09,2.2,.9,c.feet)],{show: on('husky-heap',1.2,2.2)})),
    // Her sneeze builds a new tower. The next one takes it away.
    'baby-elephant': one('baby-elephant',fort,'Baby elephant',['Aah… aah…','Oh! A new tower.'],['baby-elephant','trunk-snow'],c => {
      const sneeze = next => ({length: 3.2, hide: on('trunk-snow',2,.6), then: then([1.5,'new-tower',next]), steps: [c.go(['baby-elephant','trunk-snow'],0,1.7,c.feet,[0],[.5,0,0,-5*deg],[.62,0,0,5*deg],[1]),
        c.go('trunk-snow',1,1,[900,120],[0],[.6,120,-260,.6,1.7],[1,170,-300,.8,2]), fade('trunk-snow',1,0,1.4,.6), c.go('trunk-snow',2.6,.6,[850,230],[0,0,0,0,.05],[1])]});
      return {achoo: sneeze('up'), 'achoo-again': sneeze('down')};
    },{turns: ['achoo','achoo-again']}),
    // It gets smaller with every tap. The fourth tap brings a new one.
    hen: one('hen',fort,'Hen',['Any day now.','Why is it getting smaller?'],['hen','nest-ball','nest-ball-88','nest-ball-77','nest-ball-66','nest-straws'],c => {
      const balls = ['nest-ball','nest-ball-88','nest-ball-77','nest-ball-66'];
      const sit = i => ({length: 1.7, keep: keep(.6,[balls[i]],balls.filter(id => id!==balls[i])), steps: [c.go('hen',0,1.7,c.feet,[0],[.2,0,-16],[.4,0,12],[.75,0,12],[1]), c.act(balls[i],'squash',.2,.6,.9,[750,700])]});
      return {'sit-1': sit(1), 'sit-2': sit(2), 'sit-3': sit(3), 'new-egg': sit(0)};
    },{act: 'doze', turns: ['sit-1','sit-2','sit-3','new-egg']})
  };
  const bounce = id => ({bounce: {length: 1.2, steps: [act(pondLayers[id],'hop',26,0,1.2,(spots[id]||spots['penguin-blue']).feet)]}});
  const pondLayers = {penguins: ['red-penguin','red-flipper','blue-penguin','blue-flipper'], 'penguin-belly': ['belly-penguin'], 'hedgehog-green': ['cork-hedgehog'], 'hedgehog-flower': ['flower-hedgehog'], beaver: ['mop-tail','beaver'], 'snow-monkey': ['snow-monkey','snow-lump','tub-steam']};
  const [blue, red] = [['blue-penguin','blue-flipper'],['red-penguin','red-flipper']], B = canvas('penguin-blue');
  const pondGuests = {
    hippo: one('hippo',pond,'Hippo',['Light as a feather.','Did the ice move?'],'hippo',c =>
      joke(3,[c.go('hippo',0,2.6,c.feet,[0],[.12,0,16],[.5,0,-125,.04],[.92],[1])],{then: then(...Object.keys(pondLayers).map(id => [2.35,id,'bounce']))})),
    'hedgehog-green': one('hedgehog-green',pond,'Hedgehog with a green scarf',['Corks first. Then a hug.','I am polite.'],['cork-hedgehog','hedgehog-body','cork-1','cork-2'],c => ({...bounce('hedgehog-green'),
      ...joke(2.4,[1,2].map(n => c.go('cork-'+n,.1+.6*(n-1),1,[800,150],[0],[.45,30,-150,1],[.9,0,0,0],[.95,0,-14],[1])),{hide: on('cork-hedgehog',0,2.4), show: on(['hedgehog-body','cork-1','cork-2'],0,2.4)})})),
    'hedgehog-flower': one('hedgehog-flower',pond,'Hedgehog with a flower',['Watch me spin!','Do I still have a flower?'],'flower-hedgehog',c => ({...bounce('hedgehog-flower'), ...joke(2.4,[c.act('flower-hedgehog','twirl',5,0,1.9,c.feet), c.act('flower-hedgehog','lean',.08,1.6,.75,c.feet)])})),
    // A run-up, a hug, and a hole that looks like him.
    'raccoon-hug': one('raccoon-hug',pond,'Raccoon who loves the snow bunny',['I love him so much!','Run-up… and hug!'],'raccoon-hug',c => ({
      ...joke(3.8,[ride('raccoon-hug',0,3.8,spots['raccoon-hug'].feet,[0],[.08,22,0,.1],[.14,22,0,.1],[.19,-40,-22,-.1],[.24,-88,-4,-.1],[.29,-134,-40,-.1],[.34,-176,-27],[.5,-176,-27],[.56,-130,-44],[.62,-88,-6],[.68,-44,-24],[.75],[1]), c.act('raccoon-hug','squash',.08,1.3,.7,c.feet)],{then: then([1.7,'snow-bunny','hole'])}),
      leave: {length: .4, steps: [fade('raccoon-hug',1,0,0,.4)]}}),{act: 'hop', ...stays('raccoon-hug')}),
    // He spins her, and he is the dizzy one. She bows, and he is gone.
    penguins: piece('penguins',pond,[guest('penguin-red','Penguin in a red hat',['Thank you, thank you!','I am back. Backwards.'],red,{tap: 'bow'}), guest('penguin-blue','Penguin in a blue hat',['And… turn!','Who is spinning?'],blue,{tap: 'spin'})],{
      spin: {length: 3.6, steps: [act(red,'twirl',2,0,1.8,spots['penguin-red'].feet), go(blue,1.6,2,spots['penguin-blue'].feet,...wag(13*deg,3))]},
      bow: {length: 3.5, steps: [go(red,0,3,spots['penguin-red'].feet,[0],[.15,0,0,-20*deg],[.35,0,0,-20*deg],[.5],[1]), B.go(blue,.2,3.2,B.feet,[0],[.3,-420,0,-.08],[.42,-420],[.48,-420,0,0,1,-1],[.9,0,0,0,1,-1],[1])]}, ...bounce('penguins')}),
    'snow-monkey': one('snow-monkey',pond,'Snow monkey',['A towel for me.','A towel for the snow.'],['snow-monkey','snow-lump'],c => ({...bounce('snow-monkey'),
      ...joke(3.2,[c.go('snow-lump',0,1.1,[760,190],[0],[.35,70,6,.15],[1,190,330,.9,.9]), fade('snow-lump',1,0,.8,.3), ride('snow-lump',1.5,.5,c.spot(760,190),[0,0,-90],[1]), c.act(['snow-monkey','snow-lump'],'squash',.05,2,1,c.feet)],{hide: on('snow-lump',1.1,.4)})}),{act: 'doze'},{idle: [{layers: ['tub-steam'], rise: 5, sway: .03, every: 3.1, pivot: at(2197,1290)}]}),
    beaver: one('beaver',pond,'Beaver, the ice cleaner',['Shiny! Who walked here?','Oh. Those are my feet.'],['mop-tail','beaver'],c => ({...bounce('beaver'),
      ...joke(4.4,[c.go(['mop-tail','beaver'],0,4.4,c.feet,[0],[.42,-330],[.8,-330],[1]), c.go('mop-tail',0,2.6,[843,611],...wag(12*deg,5)), fade('footprints',0,1,1.1,.5), fade('footprints',1,0,3.6,.7)],{show: on('footprints',1.1,3.2)})}),{act: 'walk'}),
    'penguin-belly': one('penguin-belly',pond,'Penguin on his belly',['Wheee!','Snow in my beak.'],'belly-penguin',c => ({...bounce('penguin-belly'),
      ...joke(5,[c.go('belly-penguin',0,1.3,c.feet,[0],[.2,50],[1,-430,60,.12]), go('feet-heap',1.25,.5,[1640,1512],[0,0,0,0,.2],[.6,0,0,0,1.2],[1]), act('only-feet','shake',.35,1.5,1.1,[1640,1495]), act('only-feet','shake',.35,2.5,1.1,[1640,1495]), fade('feet-heap',1,0,3.8,.5), c.go('belly-penguin',3.7,1.3,c.feet,[0,-430,60,.12],[1])],
        {hide: on('belly-penguin',1.3,2.4), show: [...on('only-feet',1.3,2.4), ...on('feet-heap',1.25,3)]})}))
  };

  // -- The finds -------------------------------------------------------------------
  // [name, what it is, place, x, y, clue, who is glad, thanks, tap circle, more]
  const hidden = [
    ['ear-muffs','Fluffy ear muffs',slope,622,262,'Two berries hold hands.','snow-bunny','',34],
    ['snowshoe','Snowshoe',slope,700,520,'The big ball rolls over it.','snow-leopard','Big feet! No more sinking.',37,{needs: 'snowshoe', by: 'roll', home: 'track'}],
    ['thermometer','Thermometer',slope,1068,420,'It knows how cold you are.','reindeer','Brr! I knew it.',34],
    ['domino','Domino',fort,212.5,889,'One snow brick has dots.','red-panda-pot','There it is! Your turn.',36,{home: 'wall'}],
    ['paper-crown','Paper crown',fort,456,588,'Wear it, and you are king.','ermine','Now you can see me!',36],
    ['knitted-heart','Knitted heart',fort,320,718,'One flag is full of love.','snow-bunny','',30],
    ['cinnamon-stick','Cinnamon stick',cabin,1766,372,'One log smells like cake.','cocoa-bear','Now it is real cocoa!',31],
    ['whisk','Whisk',cabin,1966,298,'It makes milk fluffy.','pink-otter','More foam! More moustache!',36],
    ['hot-water-bottle','Hot-water bottle',cabin,1421,300,'It gives your tummy a hug.','snow-bunny','',32],
    ['red-mitten','Red mitten',hut,1853,742,'One of us has no partner.','snow-bunny','',46],
    ['thimble','Thimble',hut,2237,657,'A tiny hat for one finger.','sheep','No more ouch! Thank you.',33],
    ['tape-measure','Tape measure',hut,1800,848,'This yarn can count.','snake','How long am I? Very.',35],
    ['hand-mirror','Hand mirror',pond,1850,1296,'One bit of ice looks back.','hippo','Oh! Who is that star?',38],
    ['sausage-stick','Sausage on a stick',pond,1444,1373,'One cattail tastes good.','snow-monkey','Best bath snack ever.',52],
    ['record','Music record',pond,2076,1262,'One dark hole knows a song.','hedgehog-green','Our song! Shall we dance?',36]
  ];
  const find = ([id, name, place, x, y, hint, reaction, thanks, r, {home, ...more} = {}]) => ({id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks,
    layer: id, taken: true, cut: [2*(x-r),2*(y-r),4*r,4*r], ...more});
  const found = home => hidden.filter(([, , , , , , , , , more]) => (more?.home||'finds')===home).map(find);

  // -- Roll the Snowball --------------------------------------------------------------
  // The ball is painted once, at its biggest, where it stops. On the way it is smaller.
  const stop = [1030,1085], big = 160, land = 2.4;
  const from = (x, y, r, turn) => [x-stop[0],y-stop[1],turn,r/big];
  const down = [[0,...from(420,275,27,0)],[.1,...from(432,284,28,.5)],[.36,...from(560,412,58,3.4)],[.6,...from(770,560,96,6)],[.8,...from(960,770,130,8)],[1,0,0,10]];
  const again = 4.6; // Then the cub has made a new one.
  // The snow bunny with everything he has on, from back to front. His ears and arms
  // are in his canvas, so they only turn. With ear muffs on, his arms rest further out.
  const ears = ['ear-left','ear-right'], muffs = 'warm-ear-muffs', faces = ['laughing','worried','sneeze','sleepy'].map(id => 'face-'+id);
  const lefts = ['arm-left','arm-left-out','warm-mitten'], rights = ['arm-right','arm-right-out'], around = ['hug-arm-left','hug-arm-right'];
  const arms = [...lefts,...rights,'hold-left',...around], body = ['snow-body','raccoon-hole','cold-arms',...faces,'warm-heart','warm-bottle'];
  const him = [...ears,...body,muffs,...arms];
  const [neck, feet, left, right] = [[1030,935],[1030,1250],[927,1019],[1133,1025]], earAt = [[1029,827],[1113,833]];
  const mitten = ['warm-mitten','hold-left','hug-arm-left'];
  // Everybody who hugs him in the evening is away with him while a ball comes.
  const huggers = friends.flatMap(id => ['hug-'+id,'hug-ears-'+id]), company = ['pip-in-arms',...huggers];
  const earsOut = (start, long) => [go('ear-left',start,long,earAt[0],[0],[.25,0,0,-8*deg],[.75,0,0,-8*deg],[1]), go('ear-right',start,long,earAt[1],[0],[.25,0,0,8*deg],[.75,0,0,8*deg],[1]), go(muffs,start,long,feet,[0],[.2,0,-6],[.4],[1])];
  const puff = (start, more = {}) => ({show: on(['face-sneeze','sneeze-puff'],start,1.1).map(item => ({...item,...more})), steps: [...earsOut(start,1), ride('sneeze-puff',start,1.1,[1050,937],[0,0,0,0,.4],[.27],[1,26,-4,0,1.1]), fade('sneeze-puff',1,0,start+.5,.6)]});
  const waves = (start, long) => [act(lefts,'shake',.42,start,long,left), act(rights,'shake',.42,start+.1,long-.1,right)];
  const upside = ['upside-down','upside-muffs','upside-mitten','upside-heart'], turned = [1030,1252];
  // When each ending is over the cloud, he is back. In `pop` his ears come first.
  const tricks = {
    // One ear at a time, and then a wave with both arms. The first time he is still cold.
    pop: {long: 4.4, back: 1.5, thin: 1.4, ears: [.6,1]},
    // The raccoon and his sled were in the way.
    passenger: {long: 5.4, back: .5, face: [['worried',1,.8],['laughing',1.8,2.6]], front: {show: on('tummy-raccoon',1.3,3.2), steps: [go('tummy-raccoon',1.3,3.2,[1040,1190],[0,0,10,0,.3],[.12,0,-8,0,1.1],[.18],[.3,0,0,.1],[.42,0,0,-.1],[.54,0,0,.1],[.66],[1,300,70,.15]), fade('tummy-raccoon',1,0,4.1,.4)]}},
    'upside-down': {long: 5.4, back: 3.1, burst: [0,2.7], extra: {show: [...on('upside-down',.3,2.7), ...on('upside-muffs',.3,2.7).map(item => ({...item, with: muffs})), ...on('upside-mitten',.3,2.7).map(item => ({...item, with: mitten})), ...on('upside-heart',.3,2.7).map(item => ({...item, with: 'warm-heart'}))],
      steps: [go(upside,.5,2.3,turned,...wag(6*deg,2))]}},
    'four-ears': {long: 5, back: .5, face: [['worried',1.3,1.8],['laughing',3.3,1]], extra: {show: on(['ear-3','ear-4'],1,2.6), steps: [go('ear-3',1,2.6,[1041,884],[0],[.14,0,0,-36*deg],[.2,0,0,-30*deg],[.7,0,0,-30*deg],[.78,0,0,-33*deg],[1]), go('ear-4',1,2.6,[1041,884],[0],[.14,0,0,40*deg],[.2,0,0,34*deg],[.7,0,0,34*deg],[.78,0,0,37*deg],[1])]}},
    'five-little-ones': {long: 6, back: .5, front: {show: [1,2,3,4,5].flatMap(n => on('tiny-'+n,.7+.25*n,5-.25*n)), steps: [1,2,3,4,5].flatMap(n => {
      const x = 768+88*n, side = (n<3 || n===3 ? 860 : 1200)-x, out = .7+.25*n;
      return [ride('tiny-'+n,out,.6,[x,1306],[0,side,-90,0,.2],[.5,side/2,-120,0,.8],[1]), act('tiny-'+n,'hop',28,out+.7,.9,[x,1306]), act('tiny-'+n,'shake',.2,2.4+.3*n,1,[x,1306]), ride('tiny-'+n,5.1,.6,[x,1306],[0],[.5,side/2,-120,0,.8],[1,side,-90,0,.2])];
    })}},
    // He was already asleep. Two feet carry the ball down.
    sleepy: {long: 4.8, back: .5, face: [['sleepy',.4,2.4]], late: 2.8, extra: {show: [], steps: [go(him,.8,2,feet,[0],[.3,0,0,-.03],[.7,0,0,-.03],[1])]}}
  };
  const order = Object.keys(tricks);
  const part = pick => Object.fromEntries(order.map(name => ['trick-'+name,{length: tricks[name].long, steps: [], ...pick(tricks[name])}]));
  const bunny = part(({long, back, ears: pops = [], face = [], late = back, burst, extra: {show = [], steps = []} = {}}) => ({
    show: [...face.flatMap(([id, start, time]) => on('face-'+id,start,time)), ...show],
    hide: [...(burst ? [...rolling([...him,...company],.25,.1), ...on([...him,...company],.3,back-.3)] : [...rolling([...him,...company].filter(id => !pops.length || !ears.includes(id)),.25,back-.25), ...pops.flatMap((t, i) => rolling(ears[i],.25,t-.25))])],
    steps: [...pops.map((t, i) => go(ears[i],t,back-t+.4,feet,[0,0,150],[.35,0,4],[.5,0,14],[.8,0,14],[1])), act(him,'squash',.05,back,1.1,feet), act(company,'hop',24,back,1.2,feet), ...waves(late,Math.min(2,long-late)), ...steps]}));
  // A soft cloud when the ball bursts. Behind it he makes himself ready.
  const cloud = (t, thin = .5) => [ride('snow-cloud',t,thin+.45,[1030,1085],[0,0,0,0,.3],[.3/(thin+.45),0,0,0,1],[Math.min(.98,(thin+.1)/(thin+.45)),0,0,.03,.86],[1,0,-6,.05,.92]), fade('snow-cloud',1,0,t+thin,.42)];
  const front = part(({burst = [0], thin, front: {show = [], steps = []} = {}}) => ({show: [...burst.flatMap(t => rolling('snow-cloud',t+.02,(thin||.5)+.4)), ...show], steps: [...burst.flatMap(t => cloud(t,thin)), ...steps]}));
  const roll = name => {
    const tired = name==='sleepy', arrive = tired ? 4.6 : land, half = [...from(880,740,96,6.3)], soles = ['ball-foot-left','ball-foot-right'];
    // Ten little steps, one foot after the other.
    const walk = i => Array.from({length: 11}, (_, n) => {const u = n/10;return [u,150*u,400*u-(n%2===i && n<10 ? 14 : 0)]});
    const steps = tired ? [ride('ball',0,1.7,stop,down[0],[.14,...down[1].slice(1)],[.55,...down[2].slice(1)],[1,...half]),
        ride('ball',1.7,.7,stop,[0,...half],[1,...half]), ...soles.map((id, i) => go(id,1.8,.6,[880,836],[0,0,-30],[.6,0,3],[1])),
        ride('ball',2.4,2.6,stop,...Array.from({length: 14}, (_, n) => {const u = Math.min(1,n/11);return [n/13,half[0]+150*u,half[1]+400*u-(n%2 && n<11 ? 8 : 0),half[2]+(n<11 ? (n%2 ? .06 : -.06) : 0),half[3]]})), ...soles.map((id, i) => ride(id,2.4,2.2,[880,836],...walk(i))), ...soles.map(id => ride(id,4.6,.4,[880,836],[0,150,400],[1,150,400]))] :
      [ride('ball',0,land,stop,...down)];
    return {length: arrive+again-land, show: [...rolling('ball',.04,arrive+.2), ...(tired ? rolling(soles,1.8,arrive-1.6) : [])], steps,
      then: then([0,'bear-cub','push'],[0,'cub-ball',tired ? 'away-longer' : 'away'],[(tired ? 1.7 : land)*(tired ? .8 : .57),'track','uncover'],[.55,'white-bunny','watch'],[.7,'grey-bunny','watch'],[1.2,'sled-fox','watch'],[arrive,'snow-bunny','trick-'+name],
        [arrive,'front','trick-'+name],[arrive+1.6,'bear-cub','pat'],...(name==='passenger' ? [[arrive-.2,'raccoon','away']] : []),...(name==='pop' ? [[arrive+3.6,'snow-bunny','freeze']] : []))};
  };
  const fresh = start => ({length: start+.7, hide: rolling('small-ball',0,start), steps: [go('small-ball',start,.6,[420,298],[0,-20,4,-2,.1],[.7,3,0,.2,1.1],[1])]});

  // -- The ending, in seconds --------------------------------------------------------
  const run = 2.9, night = 4.6, meet = 6.8, fold = 11, snow = 11.8, sneeze = 14.6;
  const comes = friends.map((id, i) => [id,meet+.45*i]);
  const flakes = Array.from({length: 12}, (_, i) => 'flake-'+(i+1));
  // A guest without words, on no list. Each is a piece of its own and can be taken out.
  const extra = (id, name, layers, moves, more, own) => one(id,id==='squirrel-fisher' ? pond : slope,name,[],layers,moves,more,own);
  const hats = c => {
    // One hat hops off, over his back and down behind the backpack. The other one comes out.
    const swap = (off, up) => ({length: 2.4, keep: [...keep(.02,[],[off]), ...keep(2.05,[up])], show: [...on(off+'-flies',0,.8), ...on(off+'-behind',.8,.6), ...on(up+'-behind',.55,.6), ...on(up+'-flies',1.15,.92)],
      steps: [c.go(off+'-flies',0,.8,[632,250],[0],[.5,-20,-150,-.2],[1,-262,-60,-.35]), c.go(off+'-behind',.8,.6,[632,250],[0,-262,-60,-.35],[1,-240,292]),
        c.go(up+'-behind',.55,.6,[632,250],[0,-240,292],[1,-262,-60,.35]), c.go(up+'-flies',1.15,.92,[632,250],[0,-262,-60,.35],[.55,-20,-150,.2],[1]), c.act(['hamster','hamster-ear','parcel','red-hat','old-hat'],'squash',.05,1.9,.5,c.feet)]});
    return {'old-hat-on': swap('red-hat','old-hat'), 'red-hat-on': swap('old-hat','red-hat')};
  };
  const extras = {
    // He pulls and pulls. He has caught his own backpack.
    squirrel: extra('squirrel-fisher','Squirrel fisher',['fisher-pack','fisher-rod','fisher-arm','fisher','fisher-straps','fisher-line'],c => {
      const rod = ['fisher-rod','fisher-arm','fisher-line'], hook = [1444.5,1011];
      return joke(4.8,[c.go(rod,0,4.8,[752,548],[0],[.06,0,0,5*deg],[.13],[.2,0,0,5*deg],[.27],[.35,0,0,11*deg],[.38,0,0,10*deg],[.85,0,0,10*deg],[1]), c.go('fisher-pack',0,1.5,[560,600],[0],[.19,8,-24],[.42],[.64,8,-24],[.86],[1]),
        c.go('hooked-pack',1.65,2.3,[0,0],[0],[1]), go('hooked-pack',1.65,2.3,hook,...wag(8*deg,3)), c.act('fisher','squash',.05,1.6,.8,c.feet)],{hide: on(['fisher-pack','fisher-straps','fisher-line'],1.65,2.3), show: on('hooked-pack',1.65,2.3)});
    },{act: 'doze'},{idle: [{layers: ['fisher-rod','fisher-arm','fisher-line'], sway: 1.4*deg, every: 3.4, pivot: at(1375.7,1089.9)}]}),
    hamster: extra('hamster-peddler','Hamster peddler',['red-hat-behind','old-hat-behind','hamster','red-hat','old-hat','hamster-ear','parcel'],hats,{turns: ['old-hat-on','red-hat-on']})
  };

  return {
    id: 'snowy-hill',
    preview: true,
    scene: 5,
    title: 'Snowy Hill Village',
    size: {width: 2304, height: 1536},
    small: 'snowy-hill/small',
    arrival: {x: 850, y: 780, across: 1780, plays: {toy: 'roll', at: 1}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'It is snowing…', start: 'Tap the big snow bunny.',
      instructions: 'A snowy village with a big, cold snow bunny. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole village', ending: 'He needs a hug!', allFound: 'All '+hidden.length+' found!', allThanks: 'Look at the snow bunny!'
    },
    places: [
      {id: slope, name: 'Sled Slope', x: 700, y: 400, width: 1200, height: 800},
      {id: fort, name: 'Snow Fort', x: 390, y: 1000, width: 780, height: 1000},
      {id: cabin, name: 'Cocoa Cabin', x: 1740, y: 270, width: 1128, height: 540},
      {id: hut, name: 'Mitten Hut', x: 1850, y: 770, width: 908, height: 500},
      {id: pond, name: 'Frozen Pond', x: 1620, y: 1270, width: 1368, height: 532}
    ],
    tasks: [
      {find: 'snow-bunny', talks: true, label: 'Find the snow bunny', tag: ['Snow','bunny'], clue: 'Who is so big and so cold?', tip: 'He is made of snow.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who has a yellow suitcase?', tip: 'Look for a strawberry hood.'},
      {find: 'raccoon-hug', all: true, label: 'Find what keeps him warm', tag: ['Warm him','up'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Ooh, he will need this soon!',
    steps: [
      {find: 'ear-muffs', piece: 'snow-bunny', move: 'get-ear-muffs', line: 'Now his ears are warm.'},
      {find: 'red-mitten', piece: 'snow-bunny', move: 'get-mitten', line: 'Now both paws are warm.'},
      {find: 'hot-water-bottle', piece: 'snow-bunny', move: 'get-bottle', line: 'A warm tummy! But… achoo!'}
    ],
    // Almost the thing on the list. The nearest guest knows better.
    lookalikes: [
      {x: 394, y: 539, width: 58, height: 64, guest: 'mountain-goat', line: 'Wrong foot. Wrong sport.'},
      {x: 664, y: 938, width: 60, height: 62, guest: 'guard-fox', line: 'Only one dot. I counted.'},
      {x: 1703, y: 338, width: 50, height: 66, guest: 'cocoa-bear', line: 'Hot pots only, please!'},
      {x: 1590, y: 784, width: 60, height: 54, guest: 'sheep', line: 'Shh. He lives here.'},
      {x: 1330, y: 1392, width: 66, height: 52, guest: 'penguin-blue', line: 'You can eat that one!'}
    ],

    ending: {
      piece: 'snow-bunny', move: 'warm', duration: 19,
      then: then([run-.35,'pip','run'],[run,'snow-bunny','pip-comes'],...comes.map(([id, t]) => [t,'snow-bunny',id]),...comes.map(([id, t]) => [t-.4,id,'leave']),[fold,'snow-bunny','fold'],[snow,'snowfall','fall'],[sneeze,'snow-bunny','achoo'],[sneeze+1.2,'snow-bunny','ears']),
      look: [{at: 0, x: 1030, y: 1000, near: 1}, {at: 5, x: 1030, y: 1000, near: 1}, {at: 6.4, x: 1152, y: 768}, {at: 8.4, x: 1152, y: 768}, {at: 10, x: 1030, y: 1040, near: 1}, {at: 16, x: 1030, y: 1040, near: 1}, {at: 18, x: 1152, y: 768}],
      cues: [{at: .3, notes: [[64,.4,.05]]}, {at: 1, chord: [60,67,72]}, {at: 3.2, notes: [[72,.3,.05],[76,.3,.05,.7]]}, {at: night+.6, chord: [55,62,67]}, {at: fold+.4, chord: [65,69,72,77], guest: 'snow-bunny', line: 'Now everybody is warm.', always: true},
        {at: sneeze+.7, notes: [[50,.2,.05]]}, {at: sneeze+1.3, notes: [[72,.3,.05],[76,.3,.05,.5],[79,.3,.05,1]]}],
      hearts: [[2060,2000,3.9],[2060,1900,fold+.5]],
      dusk: {
        at: night, for: 2.2, color: '#929cd6',
        lights: [{x: 365, y: 960, r: 130, at: night+.4}, {x: 1560, y: 730, r: 90, at: night+1.1}, {x: 1750, y: 612, r: 70, at: night+1.1}, {x: 1267, y: 295, r: 90, at: night+1.8}, {x: 1523, y: 145, r: 90, at: night+1.8}, {x: 1758, y: 288, r: 90, at: night+1.8}, {x: 1882, y: 350, r: 120, at: night+1.8}],
        lantern: {picture: 'lantern', size: 48, glow: 45, from: [1030,1100], at: 8, for: 4}
      },
      wear: {picture: 'snow-ears', size: 69, at: sneeze+1.1}
    },
    postcard: {
      image: 'scenes/snowy-hill/postcard.webp', alt: 'Everybody hugs the big snow bunny in the evening snow.',
      headline: 'Now everybody is warm.', text: 'He only needed a hug.\nAnd two more ears.', download: 'Snowy-Hill-Village.webp'
    },

    // From back to front, like in the data of the art.
    pieces: [
      piece('floor',slope,[],{},{sharp: 1}),
      piece('new-tower',fort,[],{up: {length: 1, keep: keep(0,['new-tower']), steps: [act('new-tower','squash',.3,0,1,[82,724])]}, down: {length: .6, keep: keep(.5,[],['new-tower']), steps: [go('new-tower',0,.5,[82,724],[0],[.3,0,0,0,1.1],[1,0,0,0,.05])]}}),
      piece('finds',slope,[],{},{finds: found('finds')}),
      piece('track',slope,[],{uncover: {length: .7, keep: keep(.1,['snowshoe']), steps: [act('snowshoe','squash',.12,.1,.5,[700,550])]}},{finds: found('track')}),
      piece('front-basket',hut),
      ...['polar-bear','snow-leopard','snowy-owl','reindeer','mountain-goat'].map(pick),
      piece('cub-ball',slope,[],{away: fresh(land+1.6), 'away-longer': fresh(6.2)}),
      one('bear-cub',slope,'Bear cub',['Ready… roll!','My nose is cold.'],'bear-cub',c => ({
        push: {length: 1.3, steps: [c.go('bear-cub',0,1.3,c.feet,[0],[.25,-50,10,-.08],[.45,90,0,.12],[.7,50,0,.04],[1])]},
        pat: {length: 1, steps: [act('bear-cub','nod',10,0,1,[372,300])]},
        leave: {length: .4, steps: [fade('bear-cub',1,0,0,.4)]}
      }),{tap: 'push', ...stays('bear-cub')}),
      ...['white-bunny','grey-bunny','cocoa-bear'].map(pick), piece('front-counter',cabin),
      ...['marmot','blue-otter','pink-otter','cocoa-frog','raccoon','moose','giraffe'].map(pick), piece('front-hut-chimney',hut),
      ...['snake','sled-fox','dachshund','bat','red-panda-snowball','red-panda-pot'].map(pick), piece('front-fort-wall',fort),
      piece('wall-find',fort,[],{},{finds: found('wall')}),
      ...['mouse','sheep','flamingo','octopus','crocodile','turtle','cat-boots','ermine','guard-fox','mole'].map(pick),
      // Dragon Egg 4 hides behind one more snowball, next to the pile. It is on no list.
      piece('egg',fort,[],{
        shiver: {length: .8, steps: [act(coats,'shake',.16,0,.8,[324,1110])]},
        dodge: {length: .8, steps: [act(coats,'squash',.14,0,.8,[324,1118])]},
        sneeze: {length: 1.4, show: on('egg-cloud',0,1.3), steps: [ride('egg-cloud',0,1.3,[324,1096],[0,0,0,0,.5],[.2,0,0,0,1.5],[1,0,-6,.1,1.9]), fade('egg-cloud',1,0,.5,.8)]}
      },{secrets: [{id: 'snowy-egg', name: 'One more snowball', x: 2*324, y: 2*1096, r: 2*34, rest: 'egg-coat', after: 'egg-crumbs', again: 'shiver',
        taps: [{show: 'egg-coat', move: 'shiver'}, {show: 'egg-peek', move: 'dodge'}, {show: 'egg-crumbs', move: 'sneeze'}],
        prize: {picture: 'dragon-egg-4', size: 104, at: .3, path: [{at: 0, x: 648, y: 2190}, {at: .55, x: 660, y: 2090, size: 1.7, hop: 60}, {at: 2.1, x: 660, y: 2090, size: 1.7, wobble: .16},
          {at: 3, x: 470, y: 2330, size: 1.3, hop: 190, roll: -.5}, {at: 3.6, x: 240, y: 2380, size: 1.3, hop: 120, roll: -1.6}, {at: 5, x: -220, y: 2400, size: 1.3, roll: -4}]}}]}),
      extras.squirrel,
      ...['hen','husky','hippo','hedgehog-green','hedgehog-flower'].map(pick),
      // -- The snow bunny, from back to front ------------------------------------------
      piece('snow-bunny',slope,[{id: 'snow-bunny', name: 'Snow bunny', x: 2060, y: 2090, r: 300, layers: him, feet: at(...feet), above: at(1030,686), below: at(1030,1258), face: [2*840,2*740,760,760],
        says: ['Achoo! I am so cold!','Boop! Hello, little one.'], tap: 'boop', lantern: false, hangs: [muffs,'warm-heart','warm-bottle'],
        // He breathes, turns an ear, and waves a little.
        habit: {every: 7.4, first: 2.5, steps: [act([...him,'pip-in-arms'],'stretch',.012,0,3.4,feet), act([...him,'pip-in-arms'],'stretch',.012,3.7,3.4,feet), act('ear-right','lean',8*deg,1,1.1,earAt[1]), act('ear-left','lean',-8*deg,4.6,1.1,earAt[0]), act(lefts,'shake',.14,2.2,2,left), act(rights,'shake',.14,5,2,right)]}}],{
        ...bunny,
        boop: {length: 2.2, steps: [go([...him,'pip-in-arms'],0,2.2,feet,[0],[.25,0,0,-5*deg,1.03],[.5,0,0,-5*deg,1.03],[.75],[1]), ...waves(1.2,1)], then: then([2.1,'snow-bunny','freeze'])},
        // Only as long as he is cold: a sneeze, and then he holds himself and shivers.
        freeze: (() => {
          const cold = {without: mitten}, {show, steps} = puff(0,cold);
          return {length: 4.4, show: [...show, ...on(['face-worried','cold-arms'],1.1,3).map(item => ({...item,...cold}))], hide: on([...lefts,...rights],1.1,3).map(item => ({...item,...cold})),
            steps: [...steps, ride(him,1.2,2.8,feet,...Array.from({length: 57}, (_, i) => [i/56,i && i<56 ? (i%2 ? 1.6 : -1.6) : 0]))]};
        })(),
        hole: {length: 2.2, show: on('raccoon-hole',0,2.1), steps: [fade('raccoon-hole',1,0,1.7,.4)]},
        'get-ear-muffs': {length: 2.6, keep: [...keep(.1,[muffs]), ...keep(1.4,['arm-left-out','arm-right-out'],['arm-left','arm-right'])], steps: [ride(muffs,.1,1.3,[1044,878],[0,-280,330,-6.283,.2],[.55,-120,-190,-1.5,.7],[1]), act(him,'squash',.04,1.4,1,feet), ...waves(1.5,1)]},
        'get-mitten': {length: 3, keep: keep(.1,['warm-mitten']), show: on('face-laughing',1.3,1.6), steps: [ride('warm-mitten',.1,1.2,[870,902],[0,-110,330,-6.283,.3],[.55,-120,-120,-2,.8],[1]), ...waves(1.4,1.5)]},
        'get-bottle': (() => {const {show, steps} = puff(2.7);return {length: 4.4, keep: [...keep(.1,['warm-bottle']), ...keep(1.1,['hold-left'],['arm-left-out','warm-mitten'])], show,
          steps: [ride('warm-bottle',.1,1.2,[1030,1123],[0,-270,90,-6.283,.3],[.5,-140,-90,-3,.8],[1]), act(him,'squash',.04,1.3,1.2,feet), ...steps]}})(),
        // -- The ending: the heart, his arms, Pip, and then everybody
        warm: {length: 4.1, keep: [...keep(.05,['warm-heart']), ...keep(1.4,['arm-left-out','arm-right-out','warm-mitten'],['arm-left','arm-right','warm-bottle','hold-left'])], show: on('face-laughing',1.4,2.6), steps: [ride('warm-heart',.05,1.3,[1039,984],[0,-180,-330,-.5,2.4],[.6,-60,-60,.3,1.8],[1]), act('warm-heart','squash',.2,1.4,1.4,[1039,984]),
          go(lefts,1.4,2,left,[0],[.4,0,0,-12*deg],[.8,0,0,-12*deg],[1]), go(rights,1.4,2,right,[0],[.4,0,0,12*deg],[.8,0,0,12*deg],[1])]},
        'pip-comes': {length: 1.8, keep: [...keep(0,['pip-hugs-tummy','face-laughing']), ...keep(1.05,['hold-left'],['arm-left-out','warm-mitten'])], steps: [ride('pip-hugs-tummy',0,1.05,[892,1296],[0,-112,-6],[.2,-150,-30,-.06],[.36,-146,-4],[.7,-132,-81,.24],[1]), act('pip-hugs-tummy','squash',.12,1.05,.6,[892,1296])]},
        ...Object.fromEntries(friends.map(id => {const [x, y] = home(id);return [id,{length: 2.3, keep: keep(0,['hug-'+id]), steps: [fade('hug-'+id,0,1,0,.3),
          ride('hug-'+id,0,1.8,hugFeet[id],...[0,1,2,3,4,5,6].map(i => [i/6,x*(1-i/6),y*(1-i/6)-(i%2 ? 26 : 0)])), act('hug-'+id,'squash',.12,1.8,.5,hugFeet[id])]}]})),
        fold: {length: 1.6, keep: keep(.1,['pip-in-arms',...around],['pip-hugs-tummy','hold-left','arm-left-out','arm-right-out','warm-mitten']), steps: [go('pip-in-arms',.1,.7,[1038,1190],[0,-70,60,-.1],[.7,0,-8],[1]), act(around,'squash',.05,.5,.8,feet)]},
        achoo: {length: 1.6, ...puff(.2)},
        ears: {length: .6, keep: keep(0,huggers.filter(id => id.startsWith('hug-ears'))), steps: friends.map((id, i) => act('hug-ears-'+id,'squash',.4,0,.6,hugFeet[id]))}
      }),
      pick('raccoon-hug'),
      // Pip stands next to him, with the suitcase on a little sled that stays.
      piece('pip',slope,[{id: 'pip', name: 'Pip with a yellow suitcase', x: 2*742, y: 2*1185, r: 2*74, layers: ['pip'], feet: at(757,1290), above: at(745,1062), below: at(745,1298), face: [2*660,2*1060,376,376],
        says: ['Look! A big snow bunny!','Let’s warm him up.'], act: 'hop', pace: .75, spring: .5, tap: 'wave', lantern: false, later: {at: run, to: [2*(1038-757),2*(1200-1290)], layers: []}}],{
        wave: {length: 1.5, steps: [go('pip',0,1.5,[757,1290],[0],[.2,0,-12],[.4],[.6,0,-12],[.8],[1])]},
        run: {length: 1, keep: keep(.35,[],['pip']), steps: [act('pip','hop',22,0,.35,[757,1290])]}
      }),
      ...['penguins','cold-fox','baby-elephant','snow-monkey','beaver','penguin-belly'].map(pick),
      piece('snowball',slope,[],Object.fromEntries(order.map(name => ['roll-'+name,roll(name)])),{
        toys: [{id: 'roll', x: 2*385, y: 2*240, width: 2*200, height: 2*150, move: 'roll-pop', turns: order.map(name => 'roll-'+name)}]}),
      piece('front',slope,[],front),
      extras.hamster,
      // Big soft flakes, slowly, two times over.
      piece('snowfall',slope,[],{fall: {length: 7.2, show: flakes.map((id, i) => ({layer: id, at: i%4*.5, for: 5.6, turning: true})), steps: flakes.flatMap((id, i) => {
        const x = 560+i*86, y = 760+i*5%7*20;
        return [ride(id,i%4*.5,5.6,[x,y],[0,0,-60],[.33,24,150,.5],[.66,-20,360,-.3],[1,10,570,.3]), fade(id,0,1,i%4*.5,.8), fade(id,1,0,i%4*.5+4.6,1)];
      })}})
    ]
  };
})());
