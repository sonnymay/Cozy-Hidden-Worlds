// Scene 6 · Firefly Glen. Open the big jar and fireflies draw living pictures in the
// night sky, always missing one dot: a little firefly who cannot glow. Everything
// here is written in world pixels (2304 x 1536); helpers double them for the artboard.
// Plan and spots: docs/scene-6-firefly-glen/.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));

  const guest = (id, name, [x, y], height, layers, says, {mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'firefly-glen/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [stage, meadow, clearing, log, pond] = ['stage','meadow','clearing','log','pond'];

  // -- The 45 guests (9 per place), exact IDs, spots and heights from the plan ----
  const jokes = {
    hop: (id, feet) => [act(id,'hop',26,0,1.4,feet)],
    squash: (id, feet) => [act(id,'squash',.16,0,1.6,feet)],
    tip: (id, feet) => [go(id,0,2.4,feet,[0],[.2,0,0,-.08],[.5,0,0,.24],[.75,0,0,.24],[1])],
    hide: (id, feet) => [act(id,'stretch',-.42,0,2.2,feet)],
    spin: (id, feet) => [act(id,'twirl',2,0,2,feet)],
    slide: (id, feet) => [go(id,0,2.6,feet,[0],[.35,44,0,.06],[.55,44,0,.06],[1])],
    up: (id, feet) => [act(id,'stretch',.16,0,2,feet)],
    wobble: (id, feet) => [act(id,'shake',.09,0,1.8,feet)],
    nod: (id, feet) => [act(id,'nod',14,0,1.8,feet)]
  };
  const crowd = [
    // Moss Stage (1–9)
    ['drum-frog','Frog',stage,[300,398],120,['My belly sounds best!','Listen to this beat!'],'hop','squash'],
    ['lute-fox','Fox',stage,[482,395],150,['My ear has a new bow!','That string went boing!'],'sway','wobble'],
    ['flute-squirrel','Squirrel',stage,[695,398],125,['Bubbles make sweet music!','Watch that shiny one float!'],'hop','up'],
    ['clap-rabbit','Grey rabbit',stage,[235,602],125,['Even my ears love this!','Give the band a big cheer!'],'hop','hop'],
    ['bouncy-bear','Brown bear',stage,[395,638],145,['This mushroom is so bouncy!','Up and down we go!'],'sway','hop'],
    ['light-raccoon','Raccoon',stage,[555,628],130,['Oops, the light found me!','Look at the stage instead!'],'sway','wobble'],
    ['deep-bluebird','Bluebird',stage,[690,580],85,['Did you feel that bass?','Small bird, giant voice!'],'hop','squash'],
    ['curtain-opossum','Opossum',stage,[62,335],140,['I am tangled in ivy!','Hanging out works for me!'],'sway','spin'],
    ['proud-worm','Earthworm',stage,[585,408],72,['Thank you for the applause!','Look at my tiny top hat!'],'sway','up'],
    // Glow Meadow (10–18)
    ['mother-deer','Mother deer',meadow,[180,985],150,['I was not asleep at all!','My eyes were just resting.'],'doze','nod'],
    ['fawn','Fawn',meadow,[395,1005],105,['Caught you looking at me!','I am very wide awake!'],'doze','hop'],
    ['flying-mouse','Mouse',meadow,[265,1265],125,['Whoa, the breeze lifted me!','Here I float back down!'],'hop','up'],
    ['little-mouse','Little mouse',meadow,[420,1290],95,['Wait, all my seeds flew!','That breeze was sneaky!'],'hop','wobble'],
    ['nose-hedgehog','Hedgehog',meadow,[655,1290],140,['Shh, do not scare it!','It tickles my tiny nose!'],'doze','squash'],
    ['lamp-badger','Badger, the gardener',meadow,[600,975],140,['Whoa, that bud is bright!','Night gardening is full of glow!'],'walk','wobble'],
    ['bus-snail','Snail',meadow,[745,1115],88,['Next stop is Glow Meadow!','All aboard the night bus!'],'walk','slide'],
    ['caterpillar','Caterpillar',meadow,[120,1425],72,['Every single toe is chilly!','This leaf blanket is short!'],'doze','squash'],
    ['moon-piglet','Piglet',meadow,[775,1465],130,['Oops, I caught my own head!','The moon slipped away again!'],'hop','tip'],
    // Jar Clearing (19–27)
    ['jar-panda','Panda',clearing,[1105,1340],185,['Just one more jar on top!','Lean left to stay upright!'],'sway','tip'],
    ['tarsier','Tarsier',clearing,[882,335],100,['Left eye blinks, then right!','I never miss a single spark!'],'doze','squash'],
    ['jar-cat','White cat',clearing,[1312,1060],120,['Now I am milk with ears!','Every jar fits me nicely!'],'doze','hide'],
    ['ladder-meerkat','Meerkat, the lamp lighter',clearing,[900,705],170,['Hey, my ladder walked off!','That stick insect is cheeky!'],'sway','up'],
    ['wheel-hamster','Hamster',clearing,[1240,1215],112,['Running makes the lamp glow!','Wait, it went off again!'],'walk','spin'],
    ['shadow-shrew','Shrew',clearing,[1000,1168],75,['Look how tall my shadow is!','Hello there, giant friend!'],'hop','up'],
    ['big-bear','Big bear',clearing,[1325,800],185,['Shh, a tiny light sleeps!','I keep my paws nice and warm.'],'doze','squash'],
    ['wolf-cub','Wolf cub',clearing,[1245,1455],130,['Wait, did I just say meow?','Let me try that howl again!'],'hop','up'],
    ['lantern-porcupine','Porcupine',clearing,[980,1475],138,['Every spike holds a lantern!','Call me the glowing tree!'],'sway','wobble'],
    // Hollow Log (28–36)
    ['reading-owl','Owl',log,[1762,212],145,['Once upon a sleepy night…','I only closed my eyes briefly!'],'doze','nod'],
    ['pillow-chipmunk','Chipmunk',log,[1652,388],80,['Who threw that soft pillow?','I was just whistling here!'],'hop','hop'],
    ['duck-chipmunk','Chipmunk, the brother',log,[1745,420],75,['Hey, that pillow bounced back!','Feathers are everywhere now!'],'hop','hide'],
    ['lamp-raccoon','Raccoon in a night cap',log,[1612,560],130,['My cap makes a cozy shade!','Not too bright, not too dark!'],'doze','wobble'],
    ['berry-bunny','White bunny with a flower',log,[1800,652],125,['Oops, I ate it myself!','That berry was too sweet!'],'hop','squash'],
    ['waiting-bunny','White bunny with a napkin',log,[1908,656],122,['Is the berry ready yet?','I am still waiting patiently!'],'doze','nod'],
    ['woodpecker','Woodpecker',log,[1962,280],98,['Knock, knock, anyone home?','Oh, it is just me again!'],'hop','slide'],
    ['morning-bat','Bat',log,[2100,470],90,['Good morning to all of you!','Upside-down tea tastes great!'],'sway','wobble'],
    ['anteater','Anteater',log,[2075,745],88,['My nose wears its own cap!','Now all of me is cozy!'],'doze','hide'],
    // Lily Pond (37–45)
    ['bed-otter','Otter',pond,[1850,1200],118,['Best floating bed in town!','Breathe in slow, breathe out!'],'doze','squash'],
    ['baby-mouse','Baby mouse',pond,[1890,1084],74,['Hold tight to one whisker!','This tummy is so soft!'],'doze','nod'],
    ['first-frog','Frog on the stone',pond,[2100,922],110,['La la la, your turn next!','Wait, that was my song!'],'hop','up'],
    ['second-frog','Frog on the lily pad',pond,[2010,1368],120,['Tra la la, I like mine better!','Two songs make twice the fun!'],'hop','up'],
    ['lamp-heron','Heron',pond,[1545,1225],185,['Oh, a tickle on my nose!','Standing still takes focus!'],'sway','nod'],
    ['axolotl','Axolotl',pond,[1475,1410],92,['Floating inside a big bubble!','Pop, right back in the pond!'],'hop','hop'],
    ['sleeping-duck','Duck in a night cap',pond,[1690,1035],88,['Excuse me, kind stone!','Swimming asleep is peaceful.'],'doze','slide'],
    ['manatee','Manatee',pond,[2205,1310],112,['Nobody can spot me here!','I am just a big lily pad!'],'doze','hide'],
    ['boat-salamander','Salamander',pond,[1690,1508],98,['Oops, my paper boat unfolded!','Time to fold it once more!'],'sway','wobble']
  ];

  // -- The 15 finds (all visible from the first second!) --------------------------
  const hidden = [
    ['shuttlecock','Shuttlecock',stage,640,185,54,'It flies without wings.','deep-bluebird','Catch! No, you catch!'],
    ['microphone','Microphone',stage,792,440,52,'One mushroom loves to sing.','drum-frog','Louder! Even louder!'],
    ['paper-fan','Green paper fan',stage,790,250,58,'One leaf makes a breeze.','lute-fox','Phew! That was a hot song.'],
    ['clown-nose','Red clown nose',meadow,520,1130,44,'One ladybug has no dots.','little-firefly',''],
    ['lollipop','Yellow lollipop',meadow,75,1160,56,'One dandelion tastes sweet.','caterpillar','One lick. Then I sleep.'],
    ['fried-egg','Fried egg',meadow,330,1440,54,'One daisy is breakfast.','lamp-badger','Breakfast at night? Yes!'],
    ['birthday-candle','Birthday candle',clearing,935,1262,54,'One flower waits for a cake.','little-firefly',''],
    ['magnifying-glass','Magnifying glass',clearing,1190,1055,56,'It makes small things big.','tarsier','My eyes can be even bigger!'],
    ['tambourine','Tambourine',clearing,1076,1108,54,'One lid goes jingle.','wolf-cub','Now the moon can dance!'],
    ['battery','Battery',log,1465,615,50,'One log is full of power.','little-firefly',''],
    ['pretzel','Pretzel',log,1700,640,54,'One root is salty.','duck-chipmunk','Crunch! Sorry. Crunch!'],
    ['bow-tie','Orange bow tie',log,1905,425,52,'One moth never flies.','reading-owl','Now I look very clever.'],
    ['mirror-ball','Mirror ball',pond,1590,1330,54,'One bubble loves to party.','little-firefly',''],
    ['paint-palette','Green paint palette',pond,2215,1075,62,'One lily pad can paint.','manatee','Paint me with my new hat!'],
    ['cupcake','Pink cupcake',pond,1790,1400,56,'One water lily is a cake.','baby-mouse','Too yummy to sleep!']
  ];
  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24,Math.round(size*.55));
    return {id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2),2*(y-size/2),2*size,2*size]};
  });

  // -- The 6 Light Pictures + Ending Heart (dots inside the night sky) ------------
  const arcPts = (cx, cy, rx, ry, a0, a1, n, group = 0) => Array.from({length: n}, (_, i) => {
    const a = a0+(a1-a0)*(n>1 ? i/(n-1) : 0);
    return [Math.round(cx+rx*Math.cos(a)),Math.round(cy+ry*Math.sin(a)),group];
  });
  const linePts = (x0, y0, x1, y1, n, group = 0) => Array.from({length: n}, (_, i) => {
    const u = n>1 ? i/(n-1) : 0;
    return [Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u),group];
  });

  // 1. Whale (missing: its eye at [1048, 315])
  const whaleDots = [
    ...arcPts(1140,340,145,82,Math.PI*.92,Math.PI*2.02,16),
    ...linePts(995,358,1255,365,9),
    ...linePts(1255,365,1328,318,4), ...linePts(1328,318,1352,272,3),
    ...linePts(1328,318,1358,348,3),
    // Fountain sparkles (group 1)
    [1085,245,1],[1068,208,1],[1046,184,1],[1092,202,1],[1118,182,1],[1132,212,1]
  ];
  // 2. Cat (missing: tip of its tail at [966, 260])
  const catDots = [
    ...arcPts(1135,345,105,65,Math.PI,Math.PI*2,11),
    ...linePts(1030,345,1030,415,4), ...linePts(1240,345,1240,415,4),
    ...arcPts(1250,275,38,34,0,Math.PI*1.85,9),
    [1228,236,0],[1242,248,0],[1268,234,0],[1282,250,0],
    ...linePts(1030,345,986,292,4), // tail up to missing tip
    // Reaching paw towards the moon (group 1)
    [1272,320,1],[1302,296,1],[1324,274,1]
  ];
  // 3. Bunny (missing: one ear tip at [1206, 122])
  const bunnyDots = [
    ...arcPts(1160,375,78,86,0,Math.PI*1.9,14),
    ...arcPts(1160,255,54,48,0,Math.PI*1.85,10),
    // Ears & waving paw (group 1)
    ...linePts(1126,214,1112,126,5,1),
    ...linePts(1190,214,1202,148,4,1),
    [1226,336,1],[1256,312,1],[1276,292,1],
    [1140,250,0],[1178,250,0]
  ];
  // 4. Little train (missing: one wheel at [1175, 405])
  const trainDots = [
    ...linePts(985,365,1225,365,9), ...linePts(985,280,1155,280,6),
    ...linePts(985,280,985,365,4), ...linePts(1155,245,1155,365,5),
    ...linePts(1155,245,1225,245,4), ...linePts(1225,245,1225,365,5),
    [1025,254,0],[1025,226,0],[1045,204,0],
    [1025,405,0],[1095,405,0],
    // Late last wagon (group 1)
    ...linePts(1275,305,1360,305,4,1), ...linePts(1275,365,1360,365,4,1),
    [1275,335,1],[1360,335,1],[1295,405,1],[1340,405,1]
  ];
  // 5. Oh no, a mix-up: duck front (group 0) + fish tail (group 1), missing middle [1160, 318]
  const mixupDots = [
    ...arcPts(1070,260,44,40,0,Math.PI*1.85,10,0),
    [1018,262,0],[992,272,0],[1018,282,0],
    ...arcPts(1090,348,62,48,Math.PI*.4,Math.PI*1.5,9,0),
    // Fish half (group 1)
    ...arcPts(1235,318,74,52,-Math.PI*.6,Math.PI*.6,10,1),
    ...linePts(1306,318,1362,270,4,1), ...linePts(1306,318,1362,366,4,1),
    [1362,318,1]
  ];
  // 6. Big sleepy bear (missing: its nose at [1160, 316])
  const bearDots = [
    ...arcPts(1160,315,112,102,0,Math.PI*1.92,18,0),
    ...arcPts(1062,216,32,30,Math.PI*.8,Math.PI*2.15,6,0),
    ...arcPts(1258,216,32,30,-Math.PI*.15,Math.PI*1.2,6,0),
    [1112,282,0],[1208,282,0],
    // Yawning mouth (group 1)
    ...arcPts(1160,362,34,24,0,Math.PI*1.85,8,1)
  ];
  // Ending: giant sky heart (missing: top dip at [1160, 212], filled by the little firefly!)
  const heartDots = Array.from({length: 44}, (_, i) => {
    const t = (i+1)/45*Math.PI*2; // skip t=0 (the top dip — that is the missing dot!)
    const hx = 16*Math.pow(Math.sin(t),3);
    const hy = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
    return [Math.round(1160+hx*19),Math.round(335+hy*15),0];
  });

  // -- The big jar & light pictures timing ----------------------------------------
  const jf = [1135,975], ff = [1135,765], pipAt = [930,1000];
  const watchers = ['jar-panda','jar-cat','wheel-hamster','shadow-shrew','big-bear'];
  const showOrder = ['show-whale','show-cat','show-bunny','show-train','show-mixup','show-bear'];
  const jarMove = (name, extra = []) => ({
    length: 6,
    steps: [go('jar-lid',0,6,[1135,755],[0],[.08,0,-95,-.12],[.85,0,-95,-.06],[1])],
    then: then([0,'little-firefly','ride-lid'],...watchers.map(id => [.5,id,'look-up']),...extra)
  });

  // Guests who yawn one after another when the sleepy bear yawns in the sky.
  const yawners = ['drum-frog','bouncy-bear','mother-deer','nose-hedgehog','jar-panda','big-bear','reading-owl','bed-otter','manatee'];
  const yawnDelay = 2.9;

  // Build all 45 guest pieces
  const others = crowd.map(([id, name, place, feet, height, says, move, joke]) => piece(id,place,[guest(id,name,feet,height,[id],says,{act: move, pace: .55+height%7*.06, spring: .4, tap: 'joke'})],{
    joke: {length: 2.6, steps: jokes[joke](id,feet)},
    'look-up': {length: 2.2, steps: [go(id,0,2.2,feet,[0],[.2,0,-10,-.05],[.8,0,-10,-.05],[1])]},
    yawn: {length: 1.8, steps: [act(id,'stretch',.14,0,1.8,feet)]}
  }));
  const byFeet = (a, b) => a.characters[0].feet[1]-b.characters[0].feet[1];

  // Ending timeline (18 seconds, all lights fade in/out over >= 1s)
  const noseAt = 0, laughAt = 1.8, heartAt = 3.6, lightsAt = 9.0, sunAt = 14.2, shadesAt = 15.0;
  const eggLayers = ['egg-mushroom','egg-peek','egg-cap'];

  return {
    id: 'firefly-glen',
    preview: true,
    scene: 6,
    title: 'Firefly Glen',
    size: {width: 2304, height: 1536},
    small: 'firefly-glen/small',
    arrival: {x: 1135, y: 690, across: 1680, plays: {toy: 'jar', at: .8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Fireflies are waking…',
      start: 'Tap the little firefly.',
      instructions: 'A glowing night glen with a big jar of fireflies. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole glen',
      ending: 'A giggle turns her on!',
      allFound: 'All '+finds.length+' found!',
      allThanks: 'Look at the little firefly!'
    },
    places: [
      {id: stage, name: 'Moss Stage', x: 415, y: 380, width: 830, height: 760},
      {id: meadow, name: 'Glow Meadow', x: 445, y: 1148, width: 890, height: 776},
      {id: clearing, name: 'Jar Clearing', x: 1120, y: 768, width: 575, height: 1536},
      {id: log, name: 'Hollow Log', x: 1854, y: 405, width: 900, height: 810},
      {id: pond, name: 'Lily Pond', x: 1854, y: 1173, width: 900, height: 726}
    ],
    tasks: [
      {find: 'little-firefly', talks: true, label: 'Find the little firefly', tag: ['Little','firefly'], clue: 'Who has a dark little lamp?', tip: 'Look on top of the big jar.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears paper wings today?', tip: 'Look for a strawberry hood.'},
      {find: 'big-bear', all: true, label: 'Find a light for her', tag: ['Light','her up'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Ooh, she will try that soon!',
    steps: [
      {find: 'birthday-candle', piece: 'little-firefly', move: 'try-candle', line: 'Pfff! Out it went.'},
      {find: 'battery', piece: 'little-firefly', move: 'try-battery', line: 'Hic! It was on!'},
      {find: 'mirror-ball', piece: 'little-firefly', move: 'try-mirror', line: 'Pretty! But not her own.'}
    ],
    lookalikes: [
      {x: 150, y: 680, width: 52, height: 52, guest: 'proud-worm', line: 'Do not sing. Lick!'},
      {x: 520, y: 1400, width: 44, height: 44, guest: 'nose-hedgehog', line: 'That one is for salad.'},
      {x: 1370, y: 1290, width: 54, height: 54, guest: 'wheel-hamster', line: 'No glass. Just a hole!'},
      {x: 2225, y: 560, width: 50, height: 50, guest: 'berry-bunny', line: 'Do not wear it. Eat it!'},
      {x: 1860, y: 1500, width: 54, height: 54, guest: 'bed-otter', line: 'That one is for my bath.'}
    ],
    lights: {
      picture: 'firefly', size: 26, glow: 42, from: [1135,820], bump: [1135,690],
      shows: {
        'big-jar/show-whale': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: whaleDots, missing: [1048,315], motion: 'swim'},
        'big-jar/show-cat': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: catDots, missing: [966,260], motion: 'stretch'},
        'big-jar/show-bunny': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: bunnyDots, missing: [1206,122], motion: 'wave'},
        'big-jar/show-train': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: trainDots, missing: [1175,405], motion: 'puff'},
        'big-jar/show-mixup': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: mixupDots, missing: [1160,318], motion: 'mix'},
        'big-jar/show-bear': {at: .5, draw: 1.5, hold: .5, act: 2.5, leave: 1, dots: bearDots, missing: [1160,316], motion: 'yawn'},
        'big-jar/ending-heart': {at: .4, draw: 2.2, hold: .8, act: 3.8, leave: 3.4, dots: heartDots, missing: [1160,212], fillAt: 3, motion: 'beat', scatter: true, ending: true}
      }
    },
    ending: {
      piece: 'pip', move: 'clown-nose', duration: 18,
      then: then([laughAt,'little-firefly','light-up'],[heartAt,'big-jar','ending-heart'],[heartAt+3,'little-firefly','join-heart']),
      look: [{at: 0, x: 1050, y: 860, near: 1}, {at: 3.6, x: 1080, y: 780, near: 1}, {at: 5.5, x: 1152, y: 520}, {at: 11.5, x: 1152, y: 768}, {at: 14.5, x: 1135, y: 765, near: 1}, {at: 17, x: 1152, y: 768}],
      cues: [
        {at: .9, notes: [[79,.22,.06],[84,.18,.06,.16]]},
        {at: 2.2, chord: [65,69,72], guest: 'little-firefly', line: 'A giggle turned it on!'},
        {at: 6.8, chord: [60,67,72,76]},
        {at: 7.4, chord: [65,69,72,77], guest: 'little-firefly', line: 'Now nobody is missing.', always: true},
        {at: 10.2, chord: [67,71,74]},
        {at: 14.5, chord: [60,64,67,72,76]},
        {at: 15.2, notes: [[72,.3,.05],[76,.3,.05,.35],[79,.4,.05,.7]]}
      ],
      hearts: [[2*1135,2*720,2.4],[2*1160,2*300,7.5]],
      dusk: {
        at: lightsAt, for: 1.6, color: '#ffffff',
        lights: [
          {x: 420, y: 420, r: 220, at: lightsAt},
          {x: 420, y: 1160, r: 220, at: lightsAt+.7},
          {x: 1135, y: 920, r: 230, at: lightsAt+1.4},
          {x: 1840, y: 440, r: 220, at: lightsAt+2.1},
          {x: 1860, y: 1200, r: 230, at: lightsAt+2.8},
          {x: 1135, y: 720, r: 300, at: sunAt}
        ],
        lantern: {picture: 'lantern', size: 38, glow: 46, from: [1135,765], at: lightsAt+.4, for: 3.5}
      },
      wear: {picture: 'sunglasses', size: 54, at: shadesAt}
    },
    postcard: {
      image: 'scenes/firefly-glen/postcard.webp',
      alt: 'Everybody in Firefly Glen wears sunglasses while the little firefly shines bright.',
      headline: 'Now nobody is missing.',
      text: 'A giggle turned her lamp on.\nAnd everyone needed shades.',
      download: 'Firefly-Glen.webp'
    },

    pieces: [
      piece('floor',stage,[],{},{sharp: 1}),
      piece('moon',clearing,[],{
        swing: {length: 2.2, steps: [go('moon',0,2.2,[1345,70],[0],[.25,22,-4,-.18],[.55,-18,-2,.14],[.8,10,0,-.07],[1])]}
      }),
      piece('finds',stage,[],{},{finds}),
      // Dragon Egg 5 dressed as a dotless mushroom on top of the hollow log. On no list.
      piece('egg',log,[],{
        'pull-down': {length: 1, steps: [act(eggLayers,'squash',.16,0,1,[1608,205])]},
        tiptoe: {length: 1, steps: [act(eggLayers,'shake',.12,0,1,[1608,205])]},
        'pop-off': {length: 1.4, steps: [act(eggLayers,'hop',28,0,1.2,[1608,205])]}
      },{secrets: [{id: 'glen-egg', name: 'One more mushroom', x: 2*1608, y: 2*160, r: 2*44, rest: 'egg-mushroom', blink: 6.5, after: 'egg-cap', again: 'pull-down',
        taps: [{show: 'egg-mushroom', move: 'pull-down'}, {show: 'egg-peek', move: 'tiptoe', shift: [36,-6]}, {show: 'egg-cap', move: 'pop-off'}],
        prize: {picture: 'dragon-egg-5', size: 104, at: .5, path: [{at: 0, x: 2*1608, y: 2*170}, {at: .55, x: 2*1620, y: 2*130, size: 1.7, hop: 55}, {at: 2, x: 2*1620, y: 2*130, size: 1.7, wobble: .16},
          {at: 2.9, x: 2*1760, y: 2*205, size: 1.3, hop: 160, roll: .8}, {at: 3.6, x: 2*1980, y: 2*220, size: 1.3, hop: 110, roll: 1.8}, {at: 5, x: 2*2420, y: 2*240, size: 1.3, roll: 4}]}}]}),
      ...others.filter(one => one.characters[0].feet[1]<2*800).sort(byFeet),
      // Hidden extra: penguin in a long gray coat with five ducklings. No words, own layer.
      piece('coat-penguin',log,[guest('coat-penguin','Penguin in a long gray coat',[1690,800],120,['coat-penguin'],[],{act: 'sway', pace: .7, spring: .35, tap: 'pose', lantern: false, wears: undefined})],{
        pose: {length: 2.2, steps: [go('coat-penguin',0,2.2,[1690,800],[0],[.25,0,-10,-.06],[.55,0,-10,.08],[.8,0,0,.04],[1])]}
      }),
      // The big jar of fireflies — tapping the jar, lid or little firefly draws the next picture.
      piece('big-jar',clearing,[],{
        'show-whale': jarMove('show-whale'),
        'show-cat': jarMove('show-cat',[[2.9,'moon','swing']]),
        'show-bunny': jarMove('show-bunny',[[2.6,'pip','bow']]),
        'show-train': jarMove('show-train'),
        'show-mixup': jarMove('show-mixup'),
        'show-bear': jarMove('show-bear',yawners.map((id, i) => [yawnDelay+i*.25,id,'yawn'])),
        wobble: {length: .7, steps: [act(['jar-back','jar-front','jar-lid'],'shake',.06,0,.7,jf)]},
        'ending-heart': {length: 11.2, steps: [go('jar-lid',0,11.2,[1135,755],[0],[.06,0,-110,-.14],[.92,0,-110,-.1],[1])]}
      },{toys: [{id: 'jar', x: 2*1135, y: 2*820, width: 2*245, height: 2*320, move: 'show-whale', turns: showOrder, busy: 'wobble'}]}),
      // The little firefly, sitting on top of the big jar lid.
      piece('little-firefly',clearing,[guest('little-firefly','The little firefly',ff,135,['firefly-body','firefly-lamp-dark','firefly-lamp-lit','prop-candle','prop-battery','prop-mirror-ball'],['Oh! One light is missing.','Look! The lights can draw!'],{act: 'hop', pace: .65, spring: .4, r: 66, tap: 'giggle', lantern: false, wears: [...at(1135,665),0,.85]})],{
        giggle: {length: 1.6, steps: [act(['firefly-body','firefly-lamp-dark','firefly-lamp-lit'],'hop',22,0,1.4,ff)]},
        'ride-lid': {length: 6, steps: [go(['firefly-body','firefly-lamp-dark','firefly-lamp-lit'],0,6,ff,[0],[.08,0,-95,-.08],[.82,0,-95,-.04],[.88,0,-110,.08],[1])]},
        'try-candle': {length: 3.2, show: on('prop-candle',.1,2.8), steps: [go(['firefly-body','firefly-lamp-dark','prop-candle'],0,3.2,ff,[0],[.3,0,-18],[.65,0,-12,.06],[1])]},
        'try-battery': {length: 3.4, show: [...on('prop-battery',.1,3), ...on('firefly-lamp-lit',.6,1.2), ...on('firefly-lamp-lit',2.1,1.1)], steps: [act(['firefly-body','firefly-lamp-dark','firefly-lamp-lit','prop-battery'],'hop',18,0,1.5,ff), act(['firefly-body','firefly-lamp-dark','firefly-lamp-lit','prop-battery'],'hop',16,1.6,1.4,ff)]},
        'try-mirror': {length: 3.4, show: on('prop-mirror-ball',.1,3.1), steps: [act(['firefly-body','firefly-lamp-dark','prop-mirror-ball'],'twirl',2,0,3,ff)]},
        'light-up': {length: 2.6, keep: keep(1.1,['firefly-lamp-lit'],['firefly-lamp-dark']), steps: [act(['firefly-body','firefly-lamp-dark','firefly-lamp-lit'],'hop',28,0,2.2,ff)]},
        'join-heart': {length: 7.4, steps: [go(['firefly-body','firefly-lamp-lit'],0,7.4,ff,[0],[.18,25,-520,.12],[.76,25,-520,-.08],[1])]}
      }),
      // Pip in firefly wings with yellow suitcase.
      piece('pip',clearing,[guest('pip','Pip with a yellow suitcase',pipAt,225,['pip-suitcase','pip','pip-clown-nose'],['Look! The lights can draw!','Let us find her a light!'],{act: 'hop', pace: .75, spring: .45, r: 74, tap: 'wave', wears: [...at(930,835),0,1.05]})],{
        wave: {length: 1.5, steps: [go('pip',0,1.5,pipAt,[0],[.25,0,-14],[.5],[.75,0,-14],[1])]},
        bow: {length: 2.2, steps: [go('pip',0,2.2,pipAt,[0],[.3,0,8,.22],[.7,0,8,.22],[1])]},
        'clown-nose': {length: 2.4, keep: keep(.9,['pip-clown-nose']), steps: [ride('pip-clown-nose',.1,.9,[930,855],[0,-180,-120,-3,.4],[1]), act(['pip','pip-clown-nose'],'hop',18,1,1.2,pipAt)]}
      }),
      ...others.filter(one => one.characters[0].feet[1]>=2*800).sort(byFeet)
    ]
  };
})());
