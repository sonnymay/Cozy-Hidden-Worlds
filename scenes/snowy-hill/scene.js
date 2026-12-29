// Scene 5. A snowball rolls down the hill and pops into a big snow bunny, but he is
// cold. Everything here is written in the pixels of the world, 2304 x 1536. The
// helpers double them, because the artboard is twice that size. The plan with every
// joke is in docs/scene-5-snowy-hill-village. The spots were measured again on the
// finished background.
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

  // A guest: feet and height as measured, tap circle around the middle. Everybody
  // but the snow bunny gets two little ears of snow at the very end.
  const guest = (id, name, [x, y], height, layers, says, {mid = [x,y-height*.48], r = Math.min(74,Math.max(42,height*.42)), top = [x,y-height*.93], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.35,Math.max(.6,height/140))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'snowy-hill/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [slope, fort, cabin, hut, pond] = ['slope','fort','cabin','hut','pond'];

  // -- The guests ----------------------------------------------------------------
  // [name, what they are, place, feet, height, what they say, how they move all the time, what a tap does]
  const jokes = {
    hop: (id, feet) => [act(id,'hop',26,0,1.4,feet)],
    squash: (id, feet) => [act(id,'squash',.16,0,1.6,feet)],
    tip: (id, feet) => [go(id,0,2.6,feet,[0],[.2,0,0,-.08],[.5,0,0,.3],[.75,0,0,.3],[1])],
    hide: (id, feet) => [act(id,'stretch',-.45,0,2.2,feet)],
    spin: (id, feet) => [act(id,'twirl',2,0,2,feet)],
    slide: (id, feet) => [go(id,0,3,feet,[0],[.35,64,20,.06],[.55,64,20,.06],[1])],
    up: (id, feet) => [act(id,'stretch',.16,0,2,feet)],
    wobble: (id, feet) => [act(id,'shake',.09,0,1.8,feet)]
  };
  const crowd = [
    ['white-bunny','White bunny',slope,[795,332],125,['Snow tastes better!','Look at it go!'],'hop','hop'],
    ['grey-bunny','Grey bunny',slope,[690,425],115,['I can’t look!','Is it over?'],'doze','hide'],
    ['raccoon','Raccoon',slope,[860,545],145,['Hey! My sled!','Wait for me!'],'sway','slide'],
    ['fox-sled','Fox on a sled',slope,[1150,645],150,['Left! I said left!','Who is steering?'],'sway','slide'],
    ['snow-leopard','Snow leopard',slope,[540,205],120,['Best scarf ever.','It is my tail.'],'sway','tip'],
    ['reindeer','Reindeer',slope,[1000,262],165,['Skis, wait!','Four is a lot.'],'sway','hop'],
    ['dachshund','Dachshund',slope,[1310,704],95,['Is my back here yet?','Long sled. Long me.'],'sway','slide'],
    ['ibex','Mountain goat',slope,[290,545],125,['Nice view.','How? I just walked.'],'sway','wobble'],
    ['red-panda-throw','Red panda',fort,[205,790],125,['Up it goes!','Who threw that?'],'hop','hop'],
    ['red-panda-peek','Red panda in hiding',fort,[550,790],115,['You can’t see me!','Who turned off the sun?'],'doze','hide'],
    ['fox-guard','Fox at the gate',fort,[365,1065],145,['Halt! Oh, hello.','It was always short.'],'sway','up'],
    ['fox-paws','Fox with cold paws',fort,[480,1165],140,['Hoo… hoo…','Where did I go?'],'doze','squash'],
    ['ermine','White ermine',fort,[600,1130],90,['You found me!','I am very good at this.'],'doze','hop'],
    ['mole','Mole',fort,[95,1105],90,['Is this the pond?','Wrong hole again.'],'sway','hide'],
    ['husky','Husky',fort,[320,1290],140,['Awooo! Oops.','He sings very softly.'],'sway','up'],
    ['elephant-calf','Baby elephant',fort,[120,1310],165,['Aah… aah…','Oh! A new tower.'],'sway','squash'],
    ['hen','Hen',fort,[480,1340],105,['Any day now.','Why is it getting smaller?'],'doze','squash'],
    ['cocoa-bear','Brown bear, the cocoa maker',cabin,[1560,430],155,['Just one more.','Where did the cocoa go?'],'sway','squash'],
    ['otter-blue','Otter with a blue scarf',cabin,[1890,500],145,['Cheers!','My mug is empty.'],'sway','wobble'],
    ['otter-pink','Otter with a pink scarf',cabin,[2110,500],145,['Mmm. So much cocoa!','What is on my lip?'],'sway','wobble'],
    ['moose','Moose',cabin,[1283,508],185,['Take a mug.','Careful. Eight mugs.'],'sway','wobble'],
    ['marmot','Marmot',cabin,[1665,428],85,['Is it spring?','Call me in May.'],'doze','hide'],
    ['polar-bear','Hot polar bear',cabin,[1390,180],125,['Ahh. Cold at last.','I don’t need two scarves.'],'doze','squash'],
    ['giraffe','Giraffe',cabin,[2232,515],260,['One more scarf, please.','My ears are still cold.'],'sway','up'],
    ['frog','Frog',cabin,[2000,432],65,['The water is lovely.','Soft pillow. Tasty, too.'],'doze','hide'],
    ['snowy-owl','Snowy owl',cabin,[2050,200],95,['Who? Who?','I can see my own back.'],'sway','spin'],
    ['sheep','Sheep, the knitter',hut,[1607,955],145,['Knit, knit… brr!','I ran out of me.'],'sway','squash'],
    ['mouse','Mouse',hut,[2040,962],125,['Welcome to my sock!','One room. Very warm.'],'doze','hide'],
    ['cat-boots','Cat',hut,[1497,985],115,['Left, right… left?','These are not my feet.'],'walk','hop'],
    ['octopus','Octopus with a chef hat',hut,[1890,1000],125,['Six, seven, eight… nine?','Let me count again.'],'sway','wobble'],
    ['crocodile','Crocodile',hut,[2215,1000],120,['Ah… choo!','My nose has a sock.'],'sway','hop'],
    ['snake','Snake',hut,[2010,602],60,['One sock. I am done.','It fits all of me.'],'doze','squash'],
    ['turtle','Turtle',hut,[1737,1002],75,['I am not a teapot.','Tea? No. Turtle.'],'doze','hide'],
    ['bat','Bat',hut,[1645,785],85,['Shh. I am a mitten.','Good morning. Good night.'],'sway','wobble'],
    ['flamingo','Flamingo',hut,[1422,980],165,['This leg is warm.','Now this one is cold.'],'sway','hop'],
    ['penguin-blue','Penguin in a blue hat',pond,[1560,1305],145,['And… turn!','Who is spinning?'],'sway','spin'],
    ['penguin-red','Penguin in a red hat',pond,[1680,1305],145,['Thank you, thank you!','I am back. Backwards.'],'sway','slide'],
    ['penguin-belly','Penguin on his belly',pond,[1775,1445],90,['Wheee!','Snow in my beak.'],'sway','slide'],
    ['hedgehog-green','Hedgehog with a green scarf',pond,[1885,1200],125,['Corks first. Then a hug.','I am polite.'],'sway','up'],
    ['hedgehog-flower','Hedgehog with a flower',pond,[2040,1205],125,['Watch me spin!','Do I still have a flower?'],'sway','spin'],
    ['raccoon-hug','Raccoon who loves the snow bunny',pond,[1300,1270],140,['I love him so much!','Run-up… and hug!'],'hop','hop'],
    ['hippo','Hippo',pond,[1660,1140],170,['Light as a feather.','Did the ice move?'],'sway','hop'],
    ['beaver','Beaver, the ice cleaner',pond,[1120,1405],120,['Shiny! Who walked here?','Oh. Those are my feet.'],'walk','wobble'],
    ['snow-monkey','Snow monkey',pond,[2222,1385],165,['A towel for me.','A towel for the snow.'],'doze','squash']
  ];

  // -- The finds -------------------------------------------------------------------
  // [name, what it is, place, x, y, clue, who is glad, thanks, more]
  const hidden = [
    ['ear-muffs','Fluffy ear muffs',slope,645,262,'Two berries hold hands.','snow-bunny','',{r: 32}],
    ['snowshoe','Snowshoe',slope,640,590,'The big ball rolls over it.','snow-leopard','Big feet! No more sinking.',{r: 32, needs: 'snowshoe', by: 'roll', home: 'track'}],
    ['thermometer','Thermometer',slope,1160,425,'It knows how cold you are.','reindeer','Brr! I knew it.',{r: 30}],
    ['domino','Domino',fort,140,905,'One snow brick has dots.','red-panda-peek','There it is! Your turn.',{r: 28}],
    ['paper-crown','Paper crown',fort,378,590,'Wear it, and you are king.','ermine','Now you can see me!',{r: 30}],
    ['knitted-heart','Knitted heart',fort,407,732,'One flag is full of love.','snow-bunny','',{r: 28}],
    ['cinnamon-stick','Cinnamon stick',cabin,1767,408,'One log smells like cake.','cocoa-bear','Now it is real cocoa!',{r: 26}],
    ['whisk','Whisk',cabin,1905,298,'It makes milk fluffy.','otter-pink','More foam! More moustache!',{r: 30}],
    ['hot-water-bottle','Hot-water bottle',cabin,1427,365,'It gives your tummy a hug.','snow-bunny','',{r: 28}],
    ['red-mitten','Red mitten',hut,1956,735,'One of us has no partner.','snow-bunny','',{r: 30}],
    ['thimble','Thimble',hut,2236,655,'A tiny hat for one finger.','sheep','No more ouch! Thank you.',{r: 26}],
    ['tape-measure','Tape measure',hut,1812,835,'This yarn can count.','snake','How long am I? Very.',{r: 28}],
    ['hand-mirror','Hand mirror',pond,1800,1322,'One bit of ice looks back.','hippo','Oh! Who is that star?',{r: 30}],
    ['sausage-stick','Sausage on a stick',pond,1572,1398,'One cattail tastes good.','snow-monkey','Best bath snack ever.',{r: 32}],
    ['record','Music record',pond,2050,1385,'One dark hole knows a song.','hedgehog-green','Our song! Shall we dance?',{r: 30}]
  ];
  const find = ([id, name, place, x, y, hint, reaction, thanks, {r, home, ...more}]) => ({id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks,
    layer: id, taken: true, cut: [2*(x-r),2*(y-r),4*r,4*r], ...more});
  const found = home => hidden.filter(([, , , , , , , , more]) => (more.home||'finds')===home).map(find);

  // -- Roll the Snowball --------------------------------------------------------------
  // The ball is painted once, at its biggest, where it stops. On the way it is smaller.
  const stop = [1030,1010], start = [400,265], big = 190, small = 42/big, land = 2.4;
  const from = (x, y, r, turn) => [x-stop[0],y-stop[1],turn,r/big];
  const down = [[0,...from(...start,42,0)],[.12,...from(415,272,42,.4)],[.38,...from(500,470,82,3.6)],[.72,...from(800,680,125,7.4)],[1,0,0,10.4]];
  const again = 4.6; // Then the cub has made a new one.
  // The snow bunny with everything he has on, from back to front.
  const ears = ['ear-left','ear-right'], muffs = 'warm-ear-muffs', faces = ['face-sneeze','face-sleepy'];
  const body = ['snow-body','warm-bottle','warm-heart'], head = ['snow-head',muffs,...faces];
  const him = [...ears,...body,...head], arms = ['arm-left','arm-right','warm-mitten'], around = ['arm-left-hug','arm-right-hug'];
  const [neck, feet, left, right] = [[1030,985],[1030,1250],[905,1060],[1155,1060]];
  // Every part of an ending has the same name in four pieces. He is away until `back`,
  // his ears until their own moment, and everybody who hugs him in the evening too.
  const friends = ['hug-pip','hug-cub','hug-ermine','hug-polar-bear','hug-mouse','hug-raccoon','hug-ears'];
  const tricks = {
    // One ear at a time, and then a wave with both arms.
    pop: {long: 4, back: 1.7, ears: [.7,1.15]},
    // The raccoon and his sled were in the way.
    passenger: {long: 5.2, back: .8, front: {show: on('tummy-raccoon',1.4,2.6), steps: [go('tummy-raccoon',1.4,2.6,[1030,1130],[0,0,20,0,.1],[.18,0,-6,0,1.12],[.3],[.5,0,0,.12],[.7,0,0,-.12],[.85],[1,0,20,0,.1])]},
      him: [go(head,1.1,3,neck,[0],[.15,0,12,.07],[.8,0,12,.07],[1])]},
    'upside-down': {long: 4.4, back: 2.6, burst: .7, front: {show: on('upside-down',.7,1.9), steps: [act('upside-down','shake',.07,.8,1.6,feet), act('upside-down','hop',30,2.1,.5,feet)]}},
    'four-ears': {long: 4.8, back: .8, behind: {show: on(['ear-3','ear-4'],1,2.2), steps: [go(['ear-3','ear-4'],1,2.2,[1030,850],[0,0,150],[.16,0,-10],[.24],[.68],[.78,0,-14],[1,0,150])]}, him: [go(head,1.5,2.4,neck,[0],[.2,0,0,-.08],[.45,0,0,.08],[.7],[1])]},
    'five-little-ones': {long: 6, back: .8, front: {show: [1,2,3,4,5].flatMap(n => on('tiny-'+n,.9+.28*n,4.8-.28*n)), steps: [1,2,3,4,5].flatMap(n => {
      const x = 805+75*n, side = (n%2 ? 850 : 1210)-x, out = .9+.28*n;
      return [ride('tiny-'+n,out,.6,[x,1300],[0,side,-90,0,.2],[.5,side/2,-120,0,.8],[1]), act('tiny-'+n,'shake',.2,out+1.2,1,[x,1300]), ride('tiny-'+n,5.1,.6,[x,1300],[0],[.5,side/2,-120,0,.8],[1,side,-90,0,.2])];
    })}},
    // He was already asleep. Two feet carry the ball down.
    sleepy: {long: 4.6, back: 1, him: [go(head,1.2,2.2,neck,[0],[.3,-10,6,-.12],[.7,-10,6,-.12],[1])], face: on('face-sleepy',1,2.2)}
  };
  const order = Object.keys(tricks);
  const part = pick => Object.fromEntries(order.map(name => ['trick-'+name,{length: tricks[name].long, steps: [], ...pick(tricks[name])}]));
  const behind = part(({behind}) => behind||{});
  const bunny = part(({back, ears: pops = [], him: more = [], face = []}) => ({
    show: face, hide: [...rolling(him.filter(id => !pops.length || !ears.includes(id)),.1,back-.1), ...pops.flatMap((t, i) => rolling(ears[i],.1,t-.1))],
    steps: [...pops.map((t, i) => go(ears[i],t,.5,neck,[0,0,150],[.7,0,-12],[1])), act([...body,...head],'squash',.1,back,1.2,feet), ...(pops.length ? [] : [act(ears,'squash',.1,back,1.2,feet)]), ...more]}));
  // On his ears he has to be away without motion too, but then only while that picture is there.
  const away = layers => [...rolling(layers,.1,.6), ...on(layers,.7,1.9)];
  bunny['trick-upside-down'].hide = away(him);
  const waving = part(({back, long}) => ({hide: rolling([...arms,...around],.1,back-.1), steps: [act('arm-left','shake',.42,back,Math.min(2.2,long-back),left), act(['arm-right','warm-mitten'],'shake',.42,back+.1,Math.min(2.2,long-back-.1),right)]}));
  waving['trick-upside-down'].hide = away([...arms,...around]);
  const hugging = part(({back}) => ({hide: rolling(friends,.1,back-.1), steps: [act(friends,'hop',24,back,1.2,feet)]}));
  hugging['trick-upside-down'].hide = away(friends);
  // A soft cloud when the ball bursts, and one more when he is back.
  const cloud = (t, long = .9) => [ride('snow-cloud',t,long,[1030,1060],[0,0,0,0,.35],[.3,0,0,.05,1],[1,0,-20,.12,1.25]), fade('snow-cloud',1,0,t+long*.45,long*.55)];
  const front = part(({back, burst = back, front: {show = [], steps = []} = {}}) => {
    const puffs = [...new Set([burst,back])].map(t => t-.3);
    return {show: [...puffs.flatMap(t => rolling('snow-cloud',t+.02,.88)), ...show], steps: [...puffs.flatMap(t => cloud(t)), ...steps]};
  });
  const roll = name => {
    const tired = name==='sleepy', arrive = tired ? 4.4 : land, {back, burst = back} = tricks[name], done = arrive+burst;
    const half = from(700,615,112,6.2), steps = tired ?
      [ride('ball',0,1.5,stop,down[0],[.18,...from(415,272,42,.4)],[.55,...from(500,470,82,3.6)],[1,...half]), 
        // Ten little steps, first to one side and then to the other.
        ride(['ball','ball-feet'],1.5,2.9,stop,[0,...half],[.17,...half],...Array.from({length: 11}, (_, i) => {const u = i/10, mix = k => half[k]*(1-u);return [.18+.82*u,mix(0),mix(1)-(i%2 ? 14 : 0),i===10 ? 0 : i%2 ? .07 : -.07,half[3]+(1-half[3])*u]}))] :
      [ride('ball',0,land,stop,...down)];
    return {length: arrive+again-land, show: [...rolling('ball',.04,done-.04), ...(tired ? rolling('ball-feet',1.6,2.8) : [])], hide: rolling('small-ball',0,arrive+1.6),
      steps: [...steps, go('small-ball',arrive+1.6,.6,start,[0,-20,10,-2,.1],[.7,3,0,.2,1.1],[1])],
      then: then([0,'bear-cub','push'],[.5,'track','uncover'],[.55,'white-bunny','watch'],[.7,'grey-bunny','watch'],[1.2,'raccoon','watch'],[arrive,'behind','trick-'+name],[arrive,'snow-bunny','trick-'+name],
        [arrive,'hug','trick-'+name],[arrive,'arms','trick-'+name],[arrive,'front','trick-'+name],[arrive+1.6,'bear-cub','pat'],...(name==='passenger' ? [[arrive-.4,'raccoon','away']] : []))};
  };

  // -- The ending, in seconds --------------------------------------------------------
  const night = 4.2, run = 6.6, fold = 11, snow = 11.8, sneeze = 14.6;
  // Where each friend comes from, seen from the place of the hug.
  const comers = {'hug-cub': [-420,-300], 'hug-ermine': [-330,-60], 'hug-polar-bear': [300,-420], 'hug-mouse': [420,-180], 'hug-raccoon': [260,30]};
  const hugFeet = {'hug-pip': [960,1262], 'hug-cub': [890,1240], 'hug-ermine': [1015,1278], 'hug-polar-bear': [1170,1235], 'hug-mouse': [1080,1282], 'hug-raccoon': [1140,1272]};
  const homes = {'hug-cub': 'bear-cub', 'hug-ermine': 'ermine', 'hug-polar-bear': 'polar-bear', 'hug-mouse': 'mouse', 'hug-raccoon': 'raccoon-hug', 'hug-pip': 'pip'};
  const comes = Object.keys(comers).map((id, i) => [id,run+.45*i]);
  const inHug = Object.fromEntries(Object.entries(homes).map(([hug, id]) => [id,{hug, at: hug==='hug-pip' ? 3.1 : comes.find(([name]) => name===hug)[1]}]));
  const moved = (id, [x, y]) => inHug[id] && {later: {at: inHug[id].at, to: [2*(hugFeet[inHug[id].hug][0]-x),2*(hugFeet[inHug[id].hug][1]-y)], layers: []}, lantern: false, wears: undefined};
  const flakes = Array.from({length: 12}, (_, i) => 'flake-'+(i+1));

  const others = crowd.map(([id, name, place, at, height, says, moves, joke]) => piece(id,place,[guest(id,name,at,height,[id],says,{act: moves, pace: .5+height%7*.07, spring: .4, tap: 'joke', ...moved(id,at)})],{
    joke: {length: 3, steps: jokes[joke](id,at)}, watch: {length: 1.4, steps: [act(id,'hop',16,0,1.2,at)]},
    ...(inHug[id] && {leave: {length: .4, steps: [fade(id,1,0,0,.4)]}}),
    ...(id==='raccoon' && {away: {length: 4.4, hide: on(id,0,4.4), steps: []}})}));
  const coats = ['egg-coat','egg-peek','egg-crumbs'];
  const byFeet = (a, b) => a.characters[0].feet[1]-b.characters[0].feet[1];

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
      {find: 'red-mitten', piece: 'arms', move: 'get-mitten', line: 'Now both paws are warm.'},
      {find: 'hot-water-bottle', piece: 'snow-bunny', move: 'get-bottle', line: 'A warm tummy! But… achoo!'}
    ],
    // Almost the thing on the list. The nearest guest knows better.
    lookalikes: [
      {x: 745, y: 800, width: 62, height: 62, guest: 'ibex', line: 'Wrong foot. Wrong sport.'},
      {x: 610, y: 960, width: 56, height: 56, guest: 'fox-guard', line: 'Only one dot. I counted.'},
      {x: 1712, y: 308, width: 52, height: 60, guest: 'cocoa-bear', line: 'Hot pots only, please!'},
      {x: 1545, y: 782, width: 56, height: 56, guest: 'sheep', line: 'Shh. He lives here.'},
      {x: 1330, y: 1385, width: 58, height: 56, guest: 'penguin-blue', line: 'You can eat that one!'}
    ],

    ending: {
      piece: 'snow-bunny', move: 'warm', duration: 19,
      then: then([0,'arms','open'],[1.7,'pip','run'],[2,'hug','pip'],...comes.map(([id, t]) => [t,'hug',id]),...comes.map(([id, t]) => [t-.4,homes[id],'leave']),[fold,'arms','fold'],[snow,'snowfall','fall'],[sneeze,'snow-bunny','achoo'],[sneeze+.6,'front','puff'],[sneeze+1.2,'hug','ears']),
      look: [{at: 0, x: 1030, y: 1000, near: 1}, {at: 4.6, x: 1030, y: 1000, near: 1}, {at: 6, x: 1152, y: 768}, {at: 8.4, x: 1152, y: 768}, {at: 10, x: 1030, y: 1040, near: 1}, {at: 16, x: 1030, y: 1040, near: 1}, {at: 18, x: 1152, y: 768}],
      cues: [{at: .3, notes: [[64,.4,.05]]}, {at: 1, chord: [60,67,72]}, {at: 3.2, notes: [[72,.3,.05],[76,.3,.05,.7]]}, {at: night+.6, chord: [55,62,67]}, {at: fold+.4, chord: [65,69,72,77], guest: 'snow-bunny', line: 'Now everybody is warm.', always: true},
        {at: sneeze+.7, notes: [[50,.2,.05]]}, {at: sneeze+1.3, notes: [[72,.3,.05],[76,.3,.05,.5],[79,.3,.05,1]]}],
      hearts: [[2060,2000,3.2],[2060,1900,fold+.5]],
      dusk: {
        at: night, for: 2.2, color: '#929cd6',
        lights: [{x: 365, y: 960, r: 130, at: night+.4}, {x: 1560, y: 730, r: 90, at: night+1.1}, {x: 1750, y: 612, r: 70, at: night+1.1}, {x: 1267, y: 295, r: 90, at: night+1.8}, {x: 1523, y: 145, r: 90, at: night+1.8}, {x: 1758, y: 288, r: 90, at: night+1.8}, {x: 1882, y: 350, r: 120, at: night+1.8}],
        lantern: {picture: 'lantern', size: 46, glow: 45, from: [1030,1100], at: 8, for: 4}
      },
      wear: {picture: 'snow-ears', size: 58, at: sneeze+1.1}
    },
    postcard: {
      image: 'scenes/snowy-hill/postcard.webp', alt: 'Everybody hugs the big snow bunny in the evening snow.',
      headline: 'Now everybody is warm.', text: 'He only needed a hug.\nAnd two more ears.', download: 'Snowy-Hill-Village.webp'
    },

    pieces: [
      piece('floor',slope,[],{},{sharp: 1}),
      piece('finds',slope,[],{},{finds: found('finds')}),
      piece('track',slope,[],{uncover: {length: .9, keep: keep(.6,['snowshoe']), steps: [act('snowshoe','squash',.12,.6,.3,[640,622])]}},{finds: found('track')}),
      // Dragon Egg 4 wears a coat of snow, in the pile next to the fort. It is on no list.
      piece('egg',fort,[],{
        shiver: {length: 1, steps: [act(coats,'shake',.12,0,1,[248,1114])]},
        dodge: {length: 1, steps: [act(coats,'squash',.12,0,1,[248,1114])]},
        sneeze: {length: 1.6, steps: [act(coats,'squash',.24,0,1.2,[248,1114])]}
      },{secrets: [{id: 'snowy-egg', name: 'One more snowball', x: 2*248, y: 2*1084, r: 2*36, rest: 'egg-coat', blink: 6.5, after: 'egg-crumbs', again: 'shiver',
        taps: [{show: 'egg-coat', move: 'shiver'}, {show: 'egg-peek', move: 'dodge', shift: [-20,-8]}, {show: 'egg-crumbs', move: 'sneeze'}],
        prize: {picture: 'dragon-egg-4', size: 104, at: .5, path: [{at: 0, x: 496, y: 2160}, {at: .55, x: 520, y: 2060, size: 1.7, hop: 60}, {at: 2.1, x: 520, y: 2060, size: 1.7, wobble: .16},
          {at: 3, x: 400, y: 2330, size: 1.3, hop: 190, roll: -.5}, {at: 3.6, x: 200, y: 2380, size: 1.3, hop: 120, roll: -1.6}, {at: 5, x: -220, y: 2400, size: 1.3, roll: -4}]}}]}),
      ...others.filter(one => one.characters[0].feet[1]<2*1000).sort(byFeet),
      piece('bear-cub',slope,[guest('bear-cub','Bear cub',[330,310],130,['bear-cub'],['Ready… roll!','My nose is cold.'],{act: 'sway', pace: .9, spring: .4, tap: 'push', ...moved('bear-cub',[330,310])})],{
        push: {length: 1.3, steps: [go('bear-cub',0,1.3,[330,310],[0],[.25,-10,2,-.08],[.45,18,0,.12],[.7,10,0,.04],[1])]},
        pat: {length: 1, steps: [act('bear-cub','nod',10,0,1,[330,310])]},
        leave: {length: .4, steps: [fade('bear-cub',1,0,0,.4)]}
      }),
      // -- The snow bunny, from back to front ------------------------------------------
      piece('behind',slope,[],behind),
      piece('snow-bunny',slope,[guest('snow-bunny','Snow bunny',feet,560,him,['Achoo! I am so cold!','Boop! Hello, little one.'],{mid: [1030,1010], r: 150, tap: 'boop', lantern: false, wears: undefined,
        habit: {every: 7.3, first: 3, steps: [act([...ears,...head],'shake',.03,0,1.1,neck)]}})],{
        ...bunny,
        boop: {length: 2.2, steps: [go([...ears,...head],0,2.2,neck,[0],[.25,-14,34,-.1],[.5,-14,40,-.1],[.8],[1])], then: then([1.1,'arms','wave'])},
        'get-ear-muffs': {length: 2.4, keep: keep(.1,[muffs]), steps: [ride(muffs,.1,1.3,[1030,880],[0,-270,330,-6.283,.25],[.55,-110,-190,-1.5,.8],[1]), act([...ears,...head],'squash',.08,1.4,1,neck)]},
        'get-bottle': {length: 4.4, keep: keep(.1,['warm-bottle']), show: on('face-sneeze',2.7,1.2), steps: [ride('warm-bottle',.1,1.2,[1030,1130],[0,-270,90,-6.283,.3],[.5,-140,-90,-3,.8],[1]), act(body,'squash',.06,1.3,1.2,feet),
          go([...ears,...head],2.2,1.8,neck,[0],[.35,0,-14,-.06],[.5,0,22,.06],[1])], then: then([2.8,'front','puff'])},
        warm: {length: 3, keep: keep(.05,['warm-heart']), steps: [ride('warm-heart',.05,1.3,[1030,1050],[0,-180,-330,-.5,2.4],[.6,-60,-60,.3,1.8],[1]), act('warm-heart','squash',.2,1.4,1.4,[1030,1050])]},
        achoo: {length: 1.8, show: on('face-sneeze',.2,1.3), steps: [go([...ears,...head],0,1.8,neck,[0],[.3,0,-16,-.07],[.42,0,22,.06],[1])]}
      }),
      piece('hug',slope,[],{
        ...hugging,
        // The little ears of the six who are in the hug. Everybody else wears theirs.
        ears: {length: .6, keep: keep(0,['hug-ears']), steps: [act('hug-ears','squash',.3,0,.6,feet)]},
        pip: {length: 1.5, keep: keep(0,['hug-pip']), steps: [ride('hug-pip',0,1.1,hugFeet['hug-pip'],[0,-190,30],[.3,-130,-6],[.7,-40,-90,.1],[1]), act('hug-pip','squash',.12,1.05,.45,hugFeet['hug-pip'])]},
        ...Object.fromEntries(comes.map(([id]) => {const [x, y] = comers[id];return [id,{length: 2.2, keep: keep(0,[id]), steps: [fade(id,0,1,0,.3),
          ride(id,0,1.7,hugFeet[id],...[0,1,2,3,4,5,6].map(i => [i/6,x*(1-i/6),y*(1-i/6)-(i%2 ? 26 : 0)])), act(id,'squash',.12,1.7,.5,hugFeet[id])]}]}))
      }),
      piece('arms',slope,[],{
        ...waving,
        wave: {length: 1.6, steps: [act('arm-left','shake',.4,0,1.6,left)]},
        'get-mitten': {length: 2.8, keep: keep(.1,['warm-mitten']), steps: [ride('warm-mitten',.1,1.2,[1222,980],[0,-460,240,-6.283,.3],[.55,-200,-120,-2,.8],[1]), act('arm-left','shake',.4,1.4,1.3,left), act(['arm-right','warm-mitten'],'shake',.4,1.4,1.3,right)], then: then([1.6,'front','puff'])},
        open: {length: 11.6, steps: [act('arm-left','lean',-.35,.9,10.6,left), act(['arm-right','warm-mitten'],'lean',.35,.9,10.6,right)]},
        fold: {length: 1.4, keep: keep(.6,around,arms), steps: [act(around,'squash',.05,.6,.8,feet)]}
      }),
      // Pip stands next to him, with the suitcase on a little sled.
      piece('pip',slope,[guest('pip','Pip with a yellow suitcase',[735,1290],225,['pip'],['Look! A big snow bunny!','Let’s warm him up.'],{act: 'hop', pace: .75, spring: .5, r: 74, tap: 'wave', ...moved('pip',[735,1290])})],{
        wave: {length: 1.5, steps: [go('pip',0,1.5,[735,1290],[0],[.2,0,-12],[.4],[.6,0,-12],[.8],[1])]},
        run: {length: 1.4, keep: keep(.35,[],['pip']), steps: [act('pip','hop',22,0,.35,[735,1290])]}
      }),
      piece('snowball',slope,[],Object.fromEntries(order.map(name => ['roll-'+name,roll(name)])),{
        toys: [{id: 'roll', x: 2*362, y: 2*250, width: 2*200, height: 2*150, move: 'roll-pop', turns: order.map(name => 'roll-'+name)}]}),
      piece('front',slope,[],{...front, puff: {length: 1.2, show: on('sneeze-puff',0,1.2), steps: [ride('sneeze-puff',0,1.2,[1030,930],[0,0,0,0,.3],[.35,0,40,.05,1],[1,0,70,.1,1.3]), fade('sneeze-puff',1,0,.5,.7)]}}),
      ...others.filter(one => one.characters[0].feet[1]>=2*1000).sort(byFeet),
      // Big soft flakes, slowly, two times over.
      piece('snowfall',slope,[],{fall: {length: 7.2, show: flakes.map((id, i) => ({layer: id, at: i%4*.5, for: 5.6, turning: true})), steps: flakes.flatMap((id, i) => {
        const x = 560+i*86, y = 760+i*5%7*20;
        return [ride(id,i%4*.5,5.6,[x,y],[0,0,-60],[.33,24,150,.5],[.66,-20,360,-.3],[1,10,570,.3]), fade(id,0,1,i%4*.5,.8), fade(id,1,0,i%4*.5+4.6,1)];
      })}})
    ]
  };
})());
