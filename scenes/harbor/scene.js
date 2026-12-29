// Scene 4. The lighthouse is dark and a lost pup cannot find home. Everything here
// is written in the pixels of the world, 2304 x 1536. The helpers double them,
// because the artboard is twice that size. The plan with every joke is in
// docs/scene-4-seaside-harbor.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  // ride goes at one speed, go slows down at every stop.
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layer, from, to, start, long) => ({layers: [layer], do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));
  // One pose for another, and back.
  const swap = (away, here, start, long) => ({hide: on(away,start,long), show: on(here,start,long)});

  // Where the small lantern of each guest pops up in the evening.
  const lanterns = {
    crab: [761,1432], squirrel: [28,1179], penguin: [346,1161], corgi: [1017,1402], sloth: [664,1190], 'red-panda': [923,1530], beaver: [1206,1530],
    ant: [1320,1530], 'tokay-gecko': [284,1266], gull: [375,204], moth: [248,204], 'sheep-with-a-sun-hat': [540,411], sheep: [753,405],
    'kiwi-bird': [925,292], 'fennec-fox': [674,278], capybara: [144,431], quokka: [387,430], 'prairie-dog': [866,346], cat: [411,804],
    octopus: [832,748], 'big-badger': [19,890], 'little-badger': [179,892], hedgehog: [836,905], raccoon: [1156,905], lobster: [684,800],
    shoebill: [418,866], pufferfish: [964,662], fox: [1052,562], bear: [1220,545], turtle: [1383,580], swan: [1412,548],
    'swan-with-a-sun-hat': [1562,534], pelican: [1890,622], 'calico-cat': [1986,517], 'cream-cat': [2052,517], zebra: [2166,645],
    'spotted-seal': [1468,848], otter: [1686,1076], 'otter-with-a-flower': [1394,880], 'basset-hound': [2008,836], 'golden-puppy': [1928,798],
    'penguin-in-a-deck-chair': [2079,1167], 'penguin-in-a-deck-chair-2': [2256,1169], narwhal: [1893,1160], flamingo: [1470,792]
  };
  // A guest: feet and height as in the plan, tap circle around the middle.
  const guest = (id, name, [x, y], height, layers, says, more = {}) => ({
    id, name, x: 2*(more.mid?.[0] ?? x), y: 2*(more.mid?.[1] ?? y-height*.48), r: 2*(more.r ?? Math.min(74,Math.max(42,height*.42))),
    layers, feet: at(x,y), above: at(more.mid?.[0] ?? x,y-height-4), below: at(x,y+8), face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says,
    lantern: !!lanterns[id] && at(...lanterns[id]),
    ...Object.fromEntries(Object.entries(more).filter(([key]) => key!=='mid' && key!=='r'))
  });
  // .tap(guest, move) says what a tap does. A list of moves takes turns.
  const piece = (id, place, characters, moves = {}, more = {}) => Object.defineProperty({id, place, layers: 'harbor/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more},'tap',{
    value(id, move) {Object.assign(characters.find(item => item.id===id),{tap: [move].flat()[0], ...(Array.isArray(move) && {turns: move})});return this}
  });
  const [train, hill, market, cafes, pier] = ['little-sea','hill','market','cafes','pier'];

  const grip = [739.6,1270.9];  // Pip's paw on the handle
  const boat = () => ['penguin-boat','nap-penguin','boat-chair','straw-hat','straw-hat-flying','drink-penguin','coconut','drink-flipper'];

  // -- The finds ---------------------------------------------------------------
  // [name, what it is, place, x, y, clue, who is glad, thanks, more]
  const hidden = [
    ['feather-duster','Feather duster',train,447,1455,'One pink flower is not a flower.','gull','',{r: 30}],
    ['sand-bucket','Sand bucket',train,421,909,'The train wears it like a hat.','sloth','My bucket! I was… looking…',{r: 36}],
    ['snow-globe','Snow globe',train,1444,1255,'It always snows in here.','penguin','Snow! At last!',{r: 32}],
    ['lamp-plug','Lamp plug',hill,300,426,'Follow the long cord.','capybara','Oh. Was I sitting on that?',{glad: 'lift', r: 30}],
    ['sand-dollar','Sand dollar',hill,120,334,'No shop takes this dollar.','moth','Pretty! Can I eat it?',{r: 28}],
    ['message-in-a-bottle','Message in a bottle',hill,911,327,'A letter for the sea.','kiwi-bird','Mail! It flew here!',{r: 28}],
    ['crank-handle','Crank handle with a red knob',market,109,608,'It loves to go round and round.','gull','',{r: 36}],
    ['blue-marble','Blue marble',market,543,786,'One ice cube never melts.','cat','So shiny! And not a fish.',{r: 26}],
    ['little-anchor','Little anchor',market,303,643,'It keeps a boat from leaving.','shoebill','…Thank you.',{r: 28}],
    ['light-bulb','Light bulb',cafes,1832,304,'One of the lights is too big.','gull','',{r: 28}],
    ['snorkel-mask','Snorkel mask',cafes,1994,152,'You wear it to meet the fish.','bear','Now I match my ring!',{r: 28}],
    ['sun-cream','Sun cream',cafes,1305,376,'It goes on your nose at noon.','turtle','My nose thanks you!',{r: 28}],
    ['fishing-float','Fishing float',pier,1941,834,'It bobs up when a fish says hi.','basset-hound','Now I can really fish.',{r: 28}],
    ['ship-bell','Ship bell',pier,2215,1020,'Ding-ding, the boat is leaving!','penguin-in-a-deck-chair-2','Ding! One more coconut!',{r: 34}],
    ['gold-coin','Gold coin',pier,1755,1218,'It shines under the water.','narwhal','A treasure! For my horn!',{r: 28, needs: 'whale', by: 'plug', home: 'below'}]
  ];
  // Where the layer of each find is painted. The rest are in a layer set of their own.
  const homes = {'lamp-plug': 'capybara', 'blue-marble': 'ice-box'};
  const find = ([id, name, place, x, y, hint, reaction, thanks, {r = 22, home, ...more} = {}]) => ({id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks,
    layer: id, taken: true, cut: [2*(x-r),2*(y-r),4*r,4*r], ...more});
  const found = home => hidden.filter(([id, , , , , , , , more]) => (more?.home || homes[id] || 'finds')===home).map(find);
  // The gull looks after the lamp. His three jobs come in this order, whatever is found first.
  const jobs = [['feather-duster','clean','Now the big lamp is clean.'],['crank-handle','turn','Now the big lamp can turn.'],['light-bulb','bulb','A new bulb, but still no light?']]
    .map(([find, move, line]) => ({find, piece: 'lamp', move, line}));

  // -- Pull the Plug -------------------------------------------------------------
  // Two seconds out, two seconds in. A different surprise lies on the sand each time.
  const rod = [2108.9,768.2], tip = at(2030.6,664.3), dry = 2.9;
  // [name, layers, how long the joke takes, the joke]. It plays once by itself and again with every tap.
  const clams = [1,2,3,4,5].map(n => 'clam-'+n), feetOf = [[1594,1496],[1630,1427],[1675,1508],[1720,1427],[1757,1496]];
  const treats = [
    ['tea',['tea-crab'],1.6,t => [go('tea-crab',t,1.6,[1675,1517],[0],[.35,0,0,.052],[.65,0,0,.052],[1])]],
    ['bed',['bed'],3.6,t => [0,1.8].map(wait => act('bed','stretch',-.03,t+wait,1.8,[1675,1518]))],
    ['socks',['socks'],1.6,t => [act('socks','shake',.035,t,1.6,[1675,1519])]],
    ['tub',['tub'],2,t => [act('tub','shake',.052,t,2,[1675,1517])]],
    ['clams',clams,2.8,t => clams.flatMap((id, i) => [t+i*.32,t+2].map(when => go(id,when,.6,feetOf[i],[0],[.45,0,-8],[.9],[1])))],
    ['shrimp',['shrimp'],2.4,t => [go('shrimp',t,2.4,[1661,1508],[0],[.25,14],[.5],[.75,14],[1])]]
  ];
  const pulls = treats.flatMap(([name], n) => ['pull-'+name,'fill-'+(n+1)]);
  const pull = n => ({length: 3.4,
    show: on('big-plug',.9,2.5), hide: on(['long-line','line-rings'],.9,2.5), keep: keep(.9,['big-plug','short-line'],['long-line','line-rings']),
    steps: [go('basset-rod',0,1.5,rod,[0],[.3,0,0,-.175],[.58,0,0,-.175],[.74,0,0,.14],[1]), go('big-plug',.9,.7,[2030,860],[0,0,230],[.75,0,-14],[1]), act('big-plug','shake',.12,1.6,1.4,[2030.6,770]),
      act(['basset-hound','basset-paw'],'squash',.07,.9,1.1,[2117,836])],
    then: then([.9,'water','drain'],[.9,'below','show-'+treats[n][0]],[1.6,'narwhal','sit'],[1.9,'flamingo','sit'],[2.2,'penguin-boat','land'],[1.4,'rescue','dry'])});
  const fill = () => ({length: 2.8, keep: [...keep(.6,['long-line'],['big-plug','short-line']),...keep(2.6,['line-rings'])],
    steps: [go('basset-rod',0,1,rod,[0],[.5,0,0,-.08],[1]), go('big-plug',0,.6,[2030,860],[0],[1,0,230])],
    then: then([.6,'water','flow'],[2.6,'below','under'],[1.7,'narwhal','float'],[1.9,'flamingo','float'],[1.6,'penguin-boat','land'],[1.6,'rescue','wet'])});
  const treasure = ([name, layers, , joke]) => ['show-'+name,{length: 6, keep: keep(0,['whale',...layers],treats.flatMap(([, all]) => all).filter(id => !layers.includes(id))), steps: joke(2.4)}];
  // The round picture turns first and is pressed flat after that. The other way round when the water comes back.
  // Without motion there is no swirl at all.
  const eddy = on(['swirl','swirl-edge'],0,2).map(item => ({...item, turning: true}));
  const drain = [2030,1004], swirl = (...stops) => [act('swirl','flat',.42,0,2,drain), ride('swirl',0,2,drain,...stops)];

  // -- The ending, in seconds ------------------------------------------------------
  const click = 3, night = 3.6, sweep = 5.2, sail = 9.4, hug = 15, gag = 17.6;
  const berth = [1745,1352], leap = [1745,1300];
  const seat = [[2400,1500],[2050,1470],[1860,1405],berth].map(([x, y]) => [x-berth[0],y-berth[1]]);
  const jumps = [leap,[1592,1228],[1410,1125],[955,1200]].map(([x, y]) => [x-leap[0],y-leap[1]]);
  const hops = jumps.slice(1).flatMap(([x, y], i) => {const [u, v] = jumps[i];return [[(i+.5)/3,(x+u)/2,Math.min(y,v)-90,i%2 ? -.12 : .1],[(i+1)/3,x,y]]});
  const circle = Array.from({length: 17}, (_, i) => {const a = i/16*2*Math.PI;return [i/16,-34+34*Math.cos(a),11*Math.sin(a),.05*Math.sin(4*a),1,Math.max(-1,Math.min(1,3*Math.sin(a)))]});
  const lampOn = keep(0,['lamp-4','cord-in'],['lamp-1','lamp-2','lamp-3','cord-loose']);

  const capyTop = 5, orange = n => 'orange-'+n, capy = ['capybara',...Array.from({length: capyTop}, (_, i) => orange(i+1))];
  const seeds = (id, from, to, arc) => Array.from({length: 3}, (_, i) => ride('seed-'+(i+1),.35+i*.28,.62,[623,341],
    [0,from[0]-623,from[1]-341],[.5,(from[0]+to[0])/2-623,Math.min(from[1],to[1])-arc-341,3],[1,to[0]-623,to[1]-341,6]));
  const seedShow = [0,1,2].flatMap(i => on('seed-'+(i+1),.35+i*.28,.62));
  const nudge = (layers, feet, lift = 10, length = .8) => ({length, steps: [go(layers,0,length,feet,[0],[.3,0,-lift],[.6],[.8,0,-lift*.35],[1])]});

  return {
    id: 'harbor',
    preview: true,
    scene: 4,
    title: 'Seaside Harbor',
    size: {width: 2304, height: 1536},
    small: 'harbor/small',
    sky: {height: 130, color: '#6bc5fb'},
    arrival: {x: 420, y: 382, across: 1780},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'The tide is coming in…', start: 'Tap the gull up on the lighthouse.',
      instructions: 'A harbor by the sea with a dark lighthouse. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole harbor', ending: 'Follow the light!', allFound: 'All '+hidden.length+' found!', allThanks: 'Look at the lamp!'
    },
    places: [
      {id: train, name: 'Little Sea Station', x: 640, y: 1230, width: 1280, height: 612},
      {id: hill, name: 'Lighthouse Hill', x: 500, y: 300, width: 1000, height: 480},
      {id: market, name: 'Fish Market', x: 540, y: 700, width: 1080, height: 480},
      {id: cafes, name: 'Beach Cafés', x: 1680, y: 420, width: 1248, height: 480},
      {id: pier, name: 'The Pier', x: 1740, y: 1010, width: 1128, height: 1052}
    ],
    tasks: [
      {find: 'gull', talks: true, label: 'Find the light keeper', tag: ['Light','keeper'], clue: 'Who keeps the lighthouse?', tip: 'Look up, by the big lamp.'},
      {find: 'harbor-master', talks: true, label: 'Find the harbor master', tag: ['Harbor','master'], clue: 'Who runs the harbor?', tip: 'He waves, with a blue cap on.'},
      {find: 'lost-pup', all: true, label: 'Find what the lamp needs', tag: ['Light the','lamp'], clue: 'Now find all the little things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Ooh, I will need this soon!',
    steps: jobs,
    // Almost the thing on the list. The nearest guest knows better.
    lookalikes: [
      {x: 684, y: 1065, width: 60, height: 62, guest: 'sloth', line: 'That one… is for… flowers…'},
      {x: 629, y: 380, width: 60, height: 60, guest: 'sheep-with-a-sun-hat', line: 'That’s my snack. It’s a cookie!'},
      {x: 953, y: 698, width: 60, height: 60, guest: 'pufferfish', line: 'That winds up toys. No red knob!'},
      {x: 1702, y: 284, width: 60, height: 60, guest: 'pelican', line: 'Not a light. That’s my lunch!'},
      {x: 2222, y: 787, width: 62, height: 60, guest: 'zebra', line: 'Stripes like mine! But it’s candy.'}
    ],

    ending: {
      piece: 'flying-plug', move: 'fly', duration: 22.5, calm: 'plug',
      then: then(
        [click,'lamp','light'],[click+.2,'gull','cheer'],[sweep,'lost-pup','leave'],[sail,'rescue','arrive'],[hug,'harbor-master','hug'],[16.2,'moth','hug'],
          [gag,'capybara','shuffle'],[gag+.7,'lamp','flicker']
      ),
      look: [{at: 0, x: 400, y: 330, near: 1}, {at: 4.6, x: 400, y: 330, near: 1}, {at: 6, x: 1152, y: 768}, {at: 9.6, x: 1152, y: 768}, {at: 11, x: 1840, y: 1250, near: 1}, {at: 12.6, x: 1700, y: 1220, near: 1},
        {at: hug, x: 1060, y: 1190, near: 1}, {at: 16.4, x: 1060, y: 1190, near: 1}, {at: 17.6, x: 330, y: 330, near: 1}, {at: 20.6, x: 330, y: 330, near: 1}, {at: 22, x: 1152, y: 768}],
      cues: [{at: .3, notes: [[64,.4,.05]]}, {at: click, chord: [60,67,72]}, {at: click+.9, guest: 'gull', line: 'Oh, it was never plugged in!'}, {at: sweep, chord: [55,62,67]},
        {at: 12.8, notes: [[72,.3,.05],[76,.3,.05,.7],[79,.3,.05,1.4]]}, {at: hug+.1, chord: [65,69,72,77], guest: 'harbor-master', line: 'Welcome home, little one!', always: true},
        {at: 16.9, guest: 'gull', line: 'The harbor is bright again.'}, {at: gag+.7, notes: [[50,.2,.05]]}, {at: gag+1.6, notes: [[62,.3,.05]]}],
      dusk: {
        at: night, for: 2.2, color: '#929cd6',
        lights: [{x: 297, y: 122, r: 210, off: [{at: gag+.7, for: .9}]}, ...[[1624,236],[1664,256],[1706,268],[1748,280],[1790,284],[1832,280],[1874,280],[1916,264],[1958,252],[2000,236]].map(([x, y]) => ({x, y, r: 34}))],
        beam: {x: 297, y: 122, length: 2300, at: sweep, for: 4.2, from: -.06, to: 1.72},
        lantern: {picture: 'lantern', size: 46, glow: 45}
      }
    },
    postcard: {
      image: 'scenes/harbor/postcard.webp', alt: 'The harbor master hugs the little lost pup, in the warm light of the lighthouse.',
      headline: 'The light is on again.', text: 'A little boat came home tonight.\nIt was only the plug.', download: 'Seaside-Harbor.webp'
    },

    pieces: [
      piece('floor',hill,[],{}),
      // What lies on the sand, under the water.
      piece('below',pier,[],{
        ...Object.fromEntries(treats.flatMap(treat => [treasure(treat),['joke-'+treat[0],{length: treat[2], steps: treat[3](0)}]])),
        under: {length: .1, steps: [], keep: keep(0,[],['whale',...treats.flatMap(([, all]) => all)])},
        snore: {length: 3.2, steps: [act('whale','stretch',.07,0,1.5,[2050,1506]), act('whale','stretch',.07,1.6,1.5,[2050,1506])], then: then([0,'penguin-boat','rock'])}
      },{
        toys: [{id: 'whale', x: 4100, y: 2790, width: 860, height: 230, move: 'snore', needs: 'whale'},
          ...treats.map(([name, layers]) => ({id: 'sand-'+name, x: 3350, y: 2880, width: 470, height: 320, move: 'joke-'+name, needs: layers[0]}))],
        idle: [{layers: ['whale'], sway: .006, rise: 2, every: 4.2, pivot: at(2050,1506)}, {layers: ['tea-crab'], sway: .018, every: 2.9, pivot: at(1675,1517)}, {layers: ['shrimp'], sway: .02, every: 2.3, pivot: at(1661,1508)},
          ...clams.map((id, i) => ({layers: [id], sway: .035, every: 1.7+.23*i, pivot: at(...feetOf[i])}))], finds: found('below')
      }),
      piece('water',pier,[],{
        drain: {length: 2.1, show: eddy, keep: keep(2,[],['harbor-water']), steps: [fade('harbor-water',1,0,.3,1.7), ...swirl([0,0,0,0,.02],[.15,0,0,-1],[.75,0,0,-19.85],[1,0,0,-24,.02])]},
        flow: {length: 2.1, show: eddy, keep: keep(0,['harbor-water']), steps: [fade('harbor-water',0,1,0,1.7), ...swirl([0,0,0,-24,.02],[.25,0,0,-19.85],[.85,0,0,-1],[1,0,0,0,.02])]}
      }),
      piece('lamp',hill,[],{
        clean: {length: 2.6, show: on('dust',.2,2.2), keep: keep(1.2,['lamp-2'],['lamp-1']), steps: [go('dust',.2,2.2,[310,135],[0,0,10,0,.4],[.4,0,-6,.1,1.35],[1,14,-34,.2,1.7]), fade('dust',1,0,1.3,1.1)], then: then([0,'gull','dust'])},
        turn: {length: 2.4, steps: [act(['lamp-1','lamp-2','lamp-3'],'slide',5,.3,2,[297,120])], then: then([0,'gull','dust'])},
        bulb: {length: 2, keep: keep(.8,['lamp-3'],['lamp-1','lamp-2']), steps: [act('lamp-3','squash',.06,.8,1,[297,170])], then: then([0,'gull','dust'],[1.6,'gull','shrug'])},
        light: {length: 1.4, keep: lampOn, steps: [act('cord-in','squash',.05,0,.7,[310,434]), act('lamp-4','squash',.05,0,1.2,[297,175])]},
        flicker: {length: 1.2, hide: on('lamp-4',0,.9), show: on('lamp-3',0,.9), steps: []}
      }),
      piece('lights',cafes,[],{ring: {length: 1.6, steps: [act('cafe-lights','shake',.02,0,1.6,[1800,192])]}},{
        toys: [{id: 'string-lights', x: 3600, y: 500, width: 920, height: 120, move: 'ring'}], idle: [{layers: ['cafe-lights'], sway: .004, every: 4.6, pivot: at(1800,192)}]
      }),

      // Everybody stands in front of these.
      piece('finds',train,[],{},{finds: found('finds')}),

      // -- Lighthouse Hill ------------------------------------------------------------
      piece('moth',hill,[guest('moth','Moth in love with the lamp',[232,142],62,['moth','moth-free'],['Wake up, big lamp.','I brought you flowers.'],{act: 'sway', pace: 1.4, r: 34, spring: .3,
        habit: {every: 6.1, steps: [go(['moth','moth-free'],0,3,[232,142],[0],[.25,4,-7,.06],[.5,-3,-10,-.06],[.75,3,-4,.05],[1])]}})],{
        bonk: {length: 1.8, steps: [go('moth',0,1.8,[232,142],[0],[.2,14,-6,.14],[.42,-3,-2,-.1],[.62,14,-8,.14],[1])]},
        hug: {length: 2, keep: keep(0,['moth-free'],['moth']), steps: [go('moth-free',0,2,[232,142],[0,0,0],[.35,-6,-14,-.1],[.75,24,-4,.16,1.1],[1])]}
      }).tap('moth','bonk'),
      piece('gull',hill,[guest('gull','Gull, the light keeper',[390,172],90,['gull','gull-body','gull-light','gull-wing'],['The lighthouse light is out!','My small light helps a bit.','Blink, blink. Anybody?'],{act: 'sway', pace: .8, r: 42, spring: .4, after: ['Bright as a star!','I only had to look down.'],
        habit: {every: 5.3, first: 1, steps: [act(['gull','gull-body','gull-light','gull-wing'],'hop',10,0,.9,[390,172])]}})],{
        wave: {length: 2.1, ...swap('gull',['gull-body','gull-light','gull-wing'],0,2.1), steps: [act(['gull-light','gull-wing'],'shake',.26,0,2.1,[408.4,128.2])]},
        dust: {length: 1.8, ...swap('gull',['gull-body','gull-light','gull-wing'],0,1.8), steps: [act(['gull-light','gull-wing'],'shake',.4,0,1.8,[408.4,128.2]), act(['gull','gull-body','gull-light','gull-wing'],'nod',6,0,1.8,[390,172])]},
        shrug: {length: 1.2, steps: [act('gull','squash',.14,0,1.2,[390,172])]},
        cheer: {length: 2.6, steps: [act('gull','hop',34,0,1.3,[390,172]), act('gull','hop',34,1.3,1.3,[390,172])]}
      }).tap('gull','wave'),
      piece('lost-pup',hill,[guest('lost-pup','Little pup in a tiny boat',[1120,176],82,['pup-sails','pup-waves'],['Hello! Which way is home?','It is so dark over there.'],{mid: [1086,134], r: 62, after: ['Home smells like fish!'],
        later: {at: hug, to: [2*(925-1086),2*(1150-134)], layers: []},
        habit: {every: 16, steps: [ride(['pup-sails','pup-waves'],0,15.99,[1120,176],...circle)]}})],{
        wave: {length: 2.2, ...swap('pup-sails','pup-waves',0,2.2), steps: [act('pup-waves','squash',.08,0,1.6,[1120,176]), act('pup-waves','hop',10,0,1.4,[1120,176])]},
        leave: {length: 4.2, keep: keep(4,[],['pup-sails','pup-waves']), steps: [go(['pup-sails','pup-waves'],0,4.2,[1120,176],[0],[.2,-16,4,.05],[1,190,8,-.03])]}
      },{frames: [{layers: ['pup-sails','pup-waves'], x: 1960, y: 0, width: 520, height: 420}]}).tap('lost-pup','wave'),
      piece('kiwi-bird',hill,[guest('kiwi-bird','Kiwi bird with a kite',[900,270],185,['kiwi-bird'],['I can fly! With help.','Up, up… and down.'],{mid: [880,222], r: 56, act: 'sway', pace: .7, spring: .4})],{
        fly: {length: 4, steps: [go('kiwi-bird',0,4,[885,172],[0],[.2,0,-34,.1],[.4,0,-60,-.14],[.6,0,-56,.14],[.8,0,-30,-.08],[1])]}
      }).tap('kiwi-bird','fly'),
      piece('fennec-fox',hill,[guest('fennec-fox','Fennec fox with an umbrella',[738,286],110,['fennec-fox','fennec-body','fennec-umbrella','fennec-paw'],['Hold on tight, umbrella!','Whoosh! Again!'],{act: 'sway', pace: 1.1, spring: .3})],{
        whoosh: {length: 3.6, ...swap('fennec-fox',['fennec-body','fennec-umbrella','fennec-paw'],1,1.5), steps: [go(['fennec-fox','fennec-body','fennec-umbrella','fennec-paw'],0,3.6,[738,286],[0],[.27,0,-45,.06],[.5,3,-49,-.07],[.7,0,-45,.05],[1])]},
        startle: nudge(['fennec-fox'],[738,286])
      }).tap('fennec-fox','whoosh'),
      piece('prairie-dog',hill,[guest('prairie-dog','Prairie dog with a periscope',[803,346],97,['prairie-dog','prairie-paws','periscope','periscope-looks'],['I see you!','Shh. I am a rock.'],{mid: [800,304], r: 46, act: 'doze', spring: .2,
        habit: {every: 7.7, first: 2, steps: [go(['prairie-dog','prairie-paws','periscope'],0,2.4,[803,346],[0],[.3,0,9],[.6,0,9,.05],[1])]}})],{
        plop: {length: 4.2, ...swap('periscope','periscope-looks',1.1,1.5), steps: [go(['prairie-dog','prairie-paws'],0,4.2,[803,346],[0],[.12,0,75],[.75,0,75],[1]), go(['periscope','periscope-looks'],0,4.2,[815,300],[0],[.14,-16,46],[.75,-16,46],[1])]},
        startle: nudge(['prairie-dog','prairie-paws','periscope'],[803,346])
      }).tap('prairie-dog','plop'),
      piece('sheep-with-a-sun-hat',hill,[guest('sheep-with-a-sun-hat','Sheep with a sun hat',[572,405],123,['hat-sheep'],['Pfft! Pfft! Bullseye.','She started it.'],{act: 'doze', spring: .3})],{
        spit: {length: 1.4, steps: [act('hat-sheep','squash',.1,.1,1.2,[572,405])], then: then([0,'sheep','seeds-in'])},
        ping: {length: 1, steps: [go('hat-sheep',0,1,[572,405],[0],[.2,0,-5,.05],[.4],[.6,0,-4,-.04],[1])]},
        startle: nudge(['hat-sheep'],[572,405])
      }).tap('sheep-with-a-sun-hat','spit'),
      piece('sheep',hill,[guest('sheep','Sheep without a hat',[690,405],119,['sheep','sheep-melon','sheep-hooves'],['Chomp. Pfft! Right back.','Not my good side!'],{act: 'doze', pace: .9, spring: .3})],{
        'seeds-in': {length: 2, show: seedShow, steps: [...seeds('in',[590,352],[662,346],26), go(['sheep','sheep-melon','sheep-hooves'],.95,.9,[690,405],[0],[.25,0,-5],[.5],[.75,0,-4],[1])]},
        chomp: {length: 3.4, hide: on('sheep-melon',.2,3), show: seedShow.map(item => ({...item, at: item.at+.4})), steps: [act(['sheep','sheep-hooves'],'squash',.08,0,.9,[690,405]),
          ...seeds('out',[660,346],[575,318],30).map(step => ({...step, at: step.at+.4}))], then: then([1.3,'sheep-with-a-sun-hat','ping'])},
        startle: nudge(['sheep','sheep-melon','sheep-hooves'],[690,405])
      }).tap('sheep','chomp'),
      piece('quokka',hill,[guest('quokka','Quokka with a camera',[464,430],112,['quokka'],['Click! Say cheese.','One more with me in it.'],{act: 'hop', pace: .8, spring: .4})],{
        click: {length: 1.3, show: on('quokka-flash',.1,1), steps: [fade('quokka-flash',0,1,.1,.3), fade('quokka-flash',1,0,.4,.7)],
          then: then([.2,'sheep-with-a-sun-hat','startle'],[.28,'sheep','startle'],[.34,'fennec-fox','startle'],[.42,'prairie-dog','startle'])}
      }).tap('quokka','click'),
      piece('capybara',hill,[guest('capybara','Capybara on the cable',[222,431],112,capy,['…'],{act: 'doze', pace: .6, spring: 0, r: 52})],{
        ...Object.fromEntries([2,3,4,5].map(n => ['more-'+n,{length: .9, keep: keep(0,[orange(n)]), steps: [go(orange(n),0,.9,[238,330],[0,0,-90],[.45],[.62,0,-12],[.8],[.9,0,-3],[1])]}])),
        roll: {length: 2.2, keep: keep(2.1,[orange(1)],[2,3,4,5].map(orange)), show: on(capy.slice(1),0,1.5), hide: on(capy.slice(1),1.5,.6),
          steps: [1,2,3,4,5].map(n => ride(orange(n),.06*(5-n),1.4,[238,331-19*(n-1)],[0],[.35,38,-14-6*n,2],[.7,78,60+17*n,6],[1,150+12*n,74+19*(n-1),11]))},
        lift: {length: 2, steps: [go(capy,0,2,[222,431],[0],[.25,0,-24,-.05],[.6,0,-24,.05],[1])]},
        // Back down in his old spot. Click, dark. So he moves over.
        shuffle: {length: 4.6, steps: [go(capy,0,4.6,[222,431],[0],[.1,0,-14],[.16,0,2],[.34],[.42,-9,-6,-.04],[.5,-16,0],[.85,-16],[1])]}
      },{finds: found('capybara')}).tap('capybara',['more-2','more-3','more-4','more-5','roll']),

      // -- Beach Cafés ----------------------------------------------------------------
      piece('table-2',cafes,[
        guest('calico-cat','Calico cat with a sundae',[1904,517],154,['calico-cat','calico-no-cherry'],['Watch this!','The cherry is a show-off.'],{act: 'sway', pace: .7, spring: .3}),
        guest('cream-cat','Cream cat with a pudding',[2129,517],155,['cream-cat','cream-pudding','cream-paws'],['What? I am not doing anything.','It wants to see the edge.'],{act: 'doze', pace: .8, spring: .2})
      ],{
        boing: {length: 3.4, hide: on('calico-cat',0,3.3), show: on(['calico-no-cherry','calico-cherry'],0,3.3), steps: [ride('calico-cherry',0,3.3,[1921,427],[0],[.12,6,-70,2],[.24,-2,-25,6.283],[.8,-2,-25,6.283],[.88,2,-46,6.283],[1,0,0,6.283])]},
        push: {length: 3.4, hide: on('cream-paws',0,3.3), steps: [go('cream-pudding',0,3.3,[2100,489],[0],[.35,-11,8,-.12],[.5,-13,11,-.21],[.75,-13,11,-.21],[1])]}
      }).tap('calico-cat','boing').tap('cream-cat','push'),
      piece('table-1',cafes,[
        guest('swan','Swan with a long straw',[1483,548],178,['swan'],['Slurp. She never notices.','I am just… looking.'],{mid: [1484,470], spring: .15, act: 'doze', pace: .5}),
        guest('swan-with-a-sun-hat','Swan with a sun hat',[1649,534],172,['hat-swan','hat-swan-away','hat-swan-glass'],['I notice. I always notice.','My tea gets less and less.'],{mid: [1656,460], spring: .15, act: 'doze', pace: .5})
      ],{
        slurp: {length: 1.8, steps: [act('straw','shake',.045,0,1.8,[1536,404]), go('swan',0,1.8,[1483,548],[0],[.2,0,3,.02],[.5,0,0,-.01],[.75,0,3,.02],[1])]},
        turn: {length: 3.6, hide: on(['hat-swan','hat-swan-glass','straw'],.1,3), show: on(['hat-swan-away','straw-longer'],.1,3), steps: [act('hat-swan-away','squash',.05,.1,1,[1688,534]), act('straw-longer','shake',.015,.9,2,[1536,404])]}
      }).tap('swan','slurp').tap('swan-with-a-sun-hat','turn'),
      piece('fox',cafes,[guest('fox','Fox without his sunglasses',[1019,536],160,['fox','sunglasses'],['Has anyone seen my sunglasses?','I looked everywhere!'],{act: 'sway', pace: .9})],{
        slide: {length: 3, steps: [go('sunglasses',0,3,[1017,412],[0],[.16,-2.7,24],[.84,-2.7,24],[1])]}
      }).tap('fox','slide'),
      piece('bear',cafes,[guest('bear','Bear in a swim ring',[1140,545],150,['bear','bear-body','bear-ring','bear-ring-front'],['It fit this morning.','Big breath in… pop!'],{act: 'hop', pace: .6, spring: .4})],{
        stuck: {length: 2.6, ...swap('bear',['bear-ring','bear-body','bear-ring-front'],0,2.6), steps: [go(['bear-ring','bear-ring-front'],0,2.6,[1140,495],[0],[.55,0,11.5],[.66,0,-12],[.8,0,2],[1]), {layers: ['bear-body'], do: 'stretch', amount: .1, at: 0, for: 1.6, pivot: at(1140,545)}, act('bear-body','squash',.1,1.6,1,[1140,545])]}
      }).tap('bear','stuck'),
      piece('turtle',cafes,[guest('turtle','Turtle, the ice seller',[1316,574],160,['turtle','ice-lolly'],['Fresh from my shell!','Cold inside, warm outside.'],{act: 'sway', pace: .6})],{
        pop: {length: 2.8, hide: on('ice-lolly',.6,.5), show: on('cold-puff',.7,1.4), steps: [go('ice-lolly',0,.6,[1272,480],[0],[.55,44,-104,1.2,.8],[1,84,-24,2.6,.4]), ride('ice-lolly',1.1,1.1,[1272,480],[0,84,30,3,.6],[.45,46,-96,5],[1,0,0,6.283]),
          go('cold-puff',.7,1.4,[1298,464],[0,60,-2,0,.4],[.4,60,-24,0,1.2],[1,66,-52,0,1.5]), fade('cold-puff',.95,0,1.2,.9)]}
      }).tap('turtle','pop'),
      piece('pelican',cafes,[guest('pelican','Pelican with ice cream',[1800,622],160,['pelican','pelican-body','scoop-1','scoop-2','scoop-3'],['Gulp! What ice cream?','One more scoop, please.'],{act: 'sway', pace: .8, spring: .5})],{
        ...Object.fromEntries([1,2,3].map(n => ['gulp-'+n,{length: 3.2, hide: on(['pelican','scoop-1','scoop-2','scoop-3'],0,2.2), show: [...on('pelican-body',0,2.2),...on('pelican-cone',0,.95)], keep: n===1 ? keep(2.2,['scoop-1'],['scoop-2','scoop-3']) : keep(2.2,['scoop-'+n]),
          steps: [ride('pelican-cone',0,.95,[1851,520],[0],[.45,-4,-44,-.4],[1,-32,-12,-1.4,.35]), act('pelican-body','squash',.12,.9,1.2,[1800,622]), go('scoop-'+n,2.2,.9,[1857,438],[0,0,-60],[.5],[.7,0,-9],[1])]}]))
      }).tap('pelican',['gulp-1','gulp-2','gulp-3']),
      piece('zebra',cafes,[guest('zebra','Zebra with a towel',[2236,645],160,['zebra','zebra-striped'],['Where did my towel go?','Oh! There it is.'],{act: 'sway', pace: .75})],{
        stripes: {length: .8, keep: keep(.7,[],['zebra']), show: on('zebra-striped',0,.8), steps: [fade('zebra',1,0,0,.72)], then: then([.7,'zebra','striped'])},
        striped: {length: .1, keep: keep(0,['zebra-striped']), steps: []},
        blue: {length: .8, keep: keep(0,['zebra']), steps: [fade('zebra',0,1,0,.7)], then: then([.7,'zebra','plain'])},
        plain: {length: .1, keep: keep(0,[],['zebra-striped']), steps: []}
      }).tap('zebra',['stripes','blue']),

      // -- Fish Market ----------------------------------------------------------------
      piece('pufferfish',market,[guest('pufferfish','Pufferfish sold as a balloon',[886,692],150,['pufferfish','balloons','puffer-fin'],['Puff! I am not for sale.','Five coins? I am a fish!'],{mid: [886,646], r: 56, spring: .3,
        habit: {every: 4.4, steps: [go(['pufferfish','balloons','puffer-fin'],0,4.39,[886,660],[0],[.25,4,-7,.05],[.5,0,-11],[.75,-4,-6,-.05],[1])]}})],{
        puff: {length: 2.6, steps: [go(['pufferfish','puffer-fin'],0,2.6,[886,650],[0],[.16,0,-4,0,1.3],[.3,0,-2,0,1.24],[.5,0,-6,0,1.32],[.62,0,0,0,.94],[1]), go('balloons',0,2.6,[874,650],[0],[.3,0,-12,.12],[.6,0,-8,-.1],[1])]}
      }).tap('pufferfish','puff'),
      piece('octopus',market,[guest('octopus','Octopus who juggles fish',[728,748],205,['octopus'],['Three fish, eight arms. Easy!','And… chef’s hat!'],{mid: [728,672], act: 'sway', pace: .9, spring: .3})],{
        juggle: {length: 4.2, steps: [
          go('juggled-1',0,4.2,[670,597],[0],[.09,60,-46,2],[.18,122,4,4],[.27,60,-46,5],[.36,0,0,6.283],[1,0,0,6.283]),
          go('juggled-2',0,4.2,[731,559],[0],[.09,62,42,2],[.18,-4,-8,4],[.27,-60,40,5],[.36,0,0,6.283],[.44,16,-30,6.283],[.56,18,24,6.283],[.8,18,24,6.283],[.88,8,-24,6.283],[1,0,0,6.283]),
          go('juggled-3',0,4.2,[791,598],[0],[.09,-60,-46,-2],[.18,-120,-2,-4],[.27,-60,-46,-5],[.36,0,0,-6.283],[1,0,0,-6.283])]}
      },{idle: [{layers: ['juggled-1'], rise: 7, sway: .08, every: 1.7, pivot: at(670,597)}, {layers: ['juggled-2'], rise: 9, sway: .06, every: 1.45, pivot: at(731,559)}, {layers: ['juggled-3'], rise: 7, sway: .08, every: 1.9, pivot: at(791,598)}]}).tap('octopus','juggle'),
      piece('ice-box',market,[
        guest('cat','Cat, the fish seller',[500,798],200,['cat','cat-fish','cat-paw'],['I am not hungry. Not at all.','Do not look at me, fish.'],{mid: [500,676], act: 'sway', pace: .6, spring: .12}),
        guest('lobster','Lobster in a moustache',[628,800],100,['lobster','moustache'],['No lobster here. Only a man.','A very normal man.'],{act: 'sway', pace: 1.2, r: 44, spring: .4})
      ],{
        sniff: {length: 3.2, steps: [go(['cat-fish','cat-paw'],0,3.2,[430,652],[0],[.22,20,-6,.3],[.45,20,-6,.3],[.6],[1]), go('cat',0,3.2,[500,798],[0],[.22,-3,0,-.03],[.45,-3,0,-.03],[.62,5,0,.06],[.82,5,0,.06],[1])]},
        drop: {length: 3, steps: [go('moustache',0,3,[629,734],[0],[.1,3,10,.3],[.2,-4,34,-.3],[.28,0,58,.1],[.66,0,58,.1],[.84,0,-4],[1]), act('lobster','hop',14,.4,1,[628,800])]}
      },{finds: found('ice-box')}).tap('cat','sniff').tap('lobster','drop'),
      piece('shoebill',market,[guest('shoebill','Shoebill with a basket',[336,884],185,['shoebill'],['…','…'],{act: 'doze', pace: .35, spring: 0,
        habit: {every: 8.3, first: 3, steps: [go('shoebill',0,1.4,[336,884],[0],[.3,0,0,.03],[.7,0,0,.03],[1])]}})],{
        fish: {length: 4, show: [...on('basket-fish-1',.1,3.8),...on('basket-fish-2',.8,3.1),...on('basket-front',.1,3.8)], steps: [ride('basket-fish-1',.1,.8,[355,824],[0,96,40,-2.4],[.5,46,-96,-1],[1]), ride('basket-fish-2',.8,.8,[376,818],[0,84,48,-2.4],[.5,40,-90,-1],[1]),
          go(['basket-fish-1','basket-fish-2'],2.9,1,[365,840],[0],[.3,0,-20],[1,0,34])]}
      },{frames: [{layers: ['basket-fish-1','basket-fish-2'], x: 560, y: 1200, width: 380, height: 500}]}).tap('shoebill','fish'),
      piece('big-badger',market,[guest('big-badger','Big badger with a giant fish',[92,884],165,['big-badger','giant-fish','big-badger-paws'],['Coming through! Bonk.','Was that a wall?'],{act: 'walk', pace: .35, spring: .3})],{
        bonk: {length: 2.6, steps: [go(['big-badger','giant-fish','big-badger-paws'],0,2.6,[92,884],[0],[.18,18,-3,.04],[.3,30,0,.08],[.36,16,-9,-.12],[.5,6,0,-.05],[.62,22,-2,.05],[.7,30,0,.08],[.76,16,-7,-.1],[1])]}
      }).tap('big-badger','bonk'),
      piece('little-badger',market,[guest('little-badger','Little badger with a goldfish',[222,886],125,['little-badger','goldfish-bowl','little-badger-paws'],['This is Bubbles. My friend.','Not dinner!'],{act: 'sway', pace: 1.1, spring: .4})],{
        cuddle: {length: 2.4, steps: [go(['goldfish-bowl','little-badger-paws'],0,2.4,[243,842],[0],[.25,-7,-12,-.08],[.45,-7,-10,.08],[.65,-7,-12,-.08],[1]), go('little-badger',0,2.4,[222,886],[0],[.25,0,0,.04],[.65,0,0,.04],[1])]}
      }).tap('little-badger','cuddle'),
      piece('hedgehog',market,[guest('hedgehog','Hedgehog with lemons',[912,905],150,['hedgehog','lemons'],['Is something on my back?','Lemons like me.'],{act: 'walk', pace: .3, spring: .3})],{
        lemon: {length: 3.4, show: on('one-lemon',0,3.4), steps: [ride('one-lemon',0,.7,[941,785],[0,60,-150,-4],[1]), act(['hedgehog','lemons'],'squash',.1,.65,1,[912,905]), ride('one-lemon',2.5,.9,[941,785],[0],[.4,34,-24,2],[1,60,126,6]), fade('one-lemon',1,0,3,.4)]}
      }).tap('hedgehog','lemon'),
      piece('raccoon',market,[guest('raccoon','Raccoon with cotton candy',[1062,905],150,['raccoon','raccoon-empty'],['First, I wash it.','It was here a second ago!'],{act: 'sway', pace: .85, spring: .4})],{
        wash: {length: 3.8, ...swap('raccoon','raccoon-empty',0,3), show: [...on('raccoon-empty',0,3),...on('candy-fluff',0,1.9)], steps: [go('candy-fluff',0,1.9,[1017,786],[0],[.3,-6,-10],[.55,-8,84],[.75,-4,90,.1,.5],[1,-8,92,0,.05]), act('water-tub','shake',.05,1,1,[1010,918]), act('raccoon-empty','squash',.08,1.9,1,[1062,905]), act('raccoon','hop',16,3,.8,[1062,905])]}
      }).tap('raccoon','wash'),

      // -- The Pier -------------------------------------------------------------------
      piece('flamingo',pier,[guest('flamingo','Flamingo with a flamingo',[1398,792],170,['flamingo','flamingo-body'],['Which one is me?','We are twins!'],{act: 'sway', pace: .7, spring: .15, r: 56})],{
        swap: {length: 3, ...swap('flamingo',['flamingo-body','flamingo-float'],0,3), steps: [go('flamingo-float',0,3,[1392,702],[0],[.12,6,-60,-.1],[.25,14,-100,-.21],[.3,14,-94,-.21],[.78,14,-97,-.21],[.88,8,-60,-.1],[1])]},
        sit: {length: 1.4, keep: keep(.7,[],['flamingo-water']), steps: [fade('flamingo-water',1,0,0,.7), act(['flamingo','flamingo-body'],'squash',.1,0,1.4,[1398,792])]},
        float: {length: 1, keep: keep(0,['flamingo-water']), steps: [fade('flamingo-water',0,1,0,.7), act(['flamingo','flamingo-body'],'squash',.05,0,1,[1398,792])]}
      }).tap('flamingo','swap'),
      piece('golden-puppy',pier,[guest('golden-puppy','Golden puppy with a long stick',[1793,816],108,['golden-puppy'],['Best stick ever!','Bonk. Bonk. Ta-da!'],{act: 'walk', pace: .5, spring: .4, r: 56})],{
        bonk: {length: 6.4, steps: [go('golden-puppy',0,6.4,[1793,816],[0],[.09,25,0],[.12,12,-8,-.06],[.17,4,0],[.26,25,0],[.29,12,-8,-.06],[.34,4,0],[.42,8,0,0,1,.3],[.58,120,-22,0,1,.3],[.74,120,-22,0,1,.3],[.9,4,0,0,1,.3],[1])]}
      }).tap('golden-puppy','bonk'),
      piece('basset-hound',pier,[guest('basset-hound','Basset hound with a fishing rod',[2117,836],175,['basset-hound','basset-paw'],[],{
        // His rod shakes now and then, and harder when only the coin is left.
        habit: {every: 9, first: 3, steps: [act('basset-rod','shake',.05,0,1.4,rod)], eager: {find: 'gold-coin', times: 3}}})],{
        ...Object.fromEntries(pulls.map((name, i) => [name,i%2 ? fill() : pull(i/2)])),
        tug: {length: .8, steps: [act('basset-rod','shake',.05,0,.8,rod)]}
      },{
        toys: [{id: 'plug', x: 4190, y: 1620, width: 440, height: 580, move: 'pull-tea', turns: pulls, line: 'Oops, he pulled the plug!'}],
        idle: [{layers: ['basset-hound','basset-paw'], sway: .012, every: 3.9, pivot: at(2117,836)}, {layers: ['basset-rod'], sway: .012, every: 3.9, pivot: at(2117,836)}, {layers: ['basset-rod'], sway: .028, every: 2.6, pivot: at(...rod)}, {layers: ['big-plug'], sway: .05, every: 2.3, pivot: at(2030.6,770)}, {layers: ['line-rings'], rise: 2, every: 1.9, pivot: at(2030,1002)}],
        ties: [{layer: 'long-line', from: tip, to: at(2030.6,1002), start: 'basset-rod', follow: 'line-rings', thin: true}, {layer: 'short-line', from: tip, to: at(2030.6,776), start: 'basset-rod', follow: 'big-plug', thin: true}],
        // The plug comes up out of the drain.
        frames: [{layers: ['big-plug'], x: 3880, y: 1300, width: 360, height: 714}]
      }).tap('basset-hound','tug'),
      piece('spotted-seal',pier,[guest('spotted-seal','Spotted seal with a beach ball',[1575,848],188,['spotted-seal','seal-body'],['Boop! Catch!','She has a very good head.'],{mid: [1575,770], act: 'sway', pace: .8, spring: .15})],{
        boop: {length: 3, ...swap('spotted-seal',['seal-body','beach-ball'],0,3), steps: [ride('beach-ball',0,3,[1541,696],[0],[.22,-110,-150,-3],[.44,-228,4,-6],[.5,-228,6,-6.2],[.74,-110,-170,-2],[1])], then: then([1.3,'otter-with-a-flower','bump'])}
      }).tap('spotted-seal','boop'),
      piece('otter-with-a-flower',pier,[guest('otter-with-a-flower','Otter with a flower',[1319,880],140,['flower-otter','flower-otter-body'],['Fly, little star!','It always comes home.'],{act: 'sway', pace: 1, spring: .4})],{
        throw: {length: 1.8, ...swap('flower-otter',['flower-otter-body','starfish'],0,1.8), steps: [ride('starfish',0,1.8,[1302,826],[0],[.2,-60,-70,-5],[.4,-125,-105,-10],[.6,-130,-50,-15],[.8,-70,-6,-20],[1,0,0,-25.13])]},
        bump: {length: .8, steps: [act(['flower-otter','flower-otter-body'],'squash',.14,0,.8,[1319,880])]}
      }).tap('otter-with-a-flower','throw'),
      piece('otter',pier,[guest('otter','Otter with his best stone',[1604,1076],140,['otter','otter-stone','otter-paws'],['Look! My favorite stone.','Isn’t it a good one?'],{act: 'sway', pace: .7, spring: .4})],{
        polish: {length: 4.4, show: [...on(['otter-stone','otter-paws'],0,4.3),...on('stone-shine',2.3,1.9)], steps: [go('otter-stone',0,4.3,[1621,1014],[0,0,0,0,1.05],[.08,0,0,.175,1.05],[.16,0,0,-.175,1.05],[.24,0,0,.175,1.05],[.32,0,0,-.175,1.05],[.44,0,0,.1,1.05],[.52,0,-4,0,1.3],[.9,0,-4,0,1.3],[1]),
          act('otter-paws','shake',.06,0,2,[1619,1019]), go('stone-shine',2.3,1.9,[1631,996],[0,0,0,0,.2],[.25,0,0,.3,1.4],[.6,0,0,-.2,1.1],[1,0,0,0,.2])]}
      }).tap('otter','polish'),
      piece('penguin-boat',pier,[
        guest('penguin-in-a-deck-chair','Penguin asleep in a deck chair',[1984,1167],132,['nap-penguin','straw-hat','straw-hat-flying'],['Zzz… five more minutes…'],{act: 'doze', pace: .8, spring: 0}),
        guest('penguin-in-a-deck-chair-2','Penguin with a coconut drink',[2178,1169],100,['drink-penguin','coconut','drink-flipper'],['Slurrrp. Empty? Never.','Nice and calm out here.'],{act: 'doze', pace: .7, spring: 0, r: 50})
      ],{
        snore: {length: 4.6, ...swap('straw-hat','straw-hat-flying',0,4.5), steps: [go('straw-hat-flying',0,4.5,[1970,1070],[0],[.12,2,-26,.08],[.22,2,-26,.1],[.32],[.44,2,-34,-.08],[.54,2,-34,-.1],[.64],[.78,2,-41,.1],[.9,2,-41,.14],[1])]},
        slurp: {length: 2.8, hide: on('drink-flipper',0,2.8), steps: [go('coconut',0,2.8,[2215,1102],[0],[.25,-22,-11,-.1],[.4,-22,-9,-.16],[.55,-22,-11,-.1],[.72,-22,-9,-.18],[1])]},
        rock: {length: 3.2, steps: [go(boat(),0,3.2,[2080,1306],[0],[.24,0,-22,-.012],[.5],[.74,0,-22,.012],[1])]},
        land: {length: 1.2, steps: [go(boat(),0,1.2,[2080,1306],[0],[.3,0,7,.012],[.6,0,-3,-.006],[1])]}
      },{idle: [{layers: boat(), rise: 5, sway: .006, every: 4.4, pivot: at(2080,1306)}]}).tap('penguin-in-a-deck-chair','snore').tap('penguin-in-a-deck-chair-2','slurp'),
      piece('narwhal',pier,[guest('narwhal','Narwhal with swim rings',[1788,1160],190,['narwhal-ring','narwhal','narwhal-ring-front'],['Ring toss! I am the pole.','One more!'],{mid: [1786,1086], act: 'sway', pace: .8, spring: .2})],{
        toss: {length: 3, show: on(['narwhal-ring','narwhal-ring-front'],0,3), steps: [go(['narwhal-ring','narwhal-ring-front'],0,1,[1724,990],[0,18,-190,.4],[.7],[.85,0,-8],[1]), act('narwhal','squash',.07,.7,1,[1788,1160]), go(['narwhal-ring','narwhal-ring-front'],2.3,.7,[1724,990],[0],[1,0,-150,-.3]), fade('narwhal-ring',1,0,2.6,.4), fade('narwhal-ring-front',1,0,2.6,.4)]},
        sit: {length: 1.4, keep: keep(.7,[],['narwhal-water']), steps: [fade('narwhal-water',1,0,0,.7), act(['narwhal'],'squash',.1,0,1.4,[1788,1160])]},
        float: {length: 1, keep: keep(0,['narwhal-water']), steps: [fade('narwhal-water',0,1,0,.7), act(['narwhal'],'squash',.05,0,1,[1788,1160])]}
      }).tap('narwhal','toss'),

      // -- Little Sea Station -----------------------------------------------------------
      piece('train-windows',train,[
        guest('squirrel','Squirrel with a road map',[131,1179],136,['squirrel','road-map','squirrel-paws'],['Is this up? Or is this?','We go left. No, right.'],{mid: [140,1120], r: 52, act: 'sway', pace: .8, spring: .1}),
        guest('penguin','Penguin with an ice bag',[284,1161],96,['hot-penguin','ice-bag','penguin-flippers'],['Too hot! More ice, please.','Ahh. Much better.'],{mid: [286,1116], r: 48, act: 'doze', pace: .9, spring: .1})
      ],{
        spin: {length: 2.2, steps: [{layers: ['road-map'], do: 'spin', amount: 1, at: 0, for: 2, pivot: at(130.2,1145.8)}]},
        melt: {length: 2.8, hide: on('ice-bag',1.05,.25), steps: [{layers: ['ice-bag'], do: 'drift', at: 0, for: 1.05, pivot: at(286,1098), amount: way([0],[1,0,4,0,.3])}, go('ice-bag',1.3,1.4,[286,1098],[0,0,-90],[.4],[.55,0,-9],[.7],[1])]}
      },{frames: [{layers: ['ice-bag'], x: 500, y: 2040, width: 150, height: 170}]}).tap('squirrel','spin').tap('penguin','melt'),
      piece('sloth',train,[guest('sloth','Sloth getting off the train',[598,1190],174,['sloth-toe','sloth'],['I am… almost… out.','One… more… toe.'],{r: 58,
        habit: {every: 9, steps: [go(['sloth','sloth-toe'],0,8.9,[578,1028],[0],[.25,0,0,.05],[.5],[.75,0,0,-.05],[1])]}})],{
        toe: {length: 2.6, steps: [go('sloth-toe',0,2.6,[582.4,1180.1],[0],[.5,0,0,.35],[.7,0,0,.35],[1])]}
      }).tap('sloth','toe'),
      piece('tokay-gecko',train,[guest('tokay-gecko','Gecko on the train',[225,1266],88,['tokay-gecko'],['Outside is the best seat.','Whee! And up again.'],{act: 'sway', pace: 1.3, spring: .2})],{
        slip: {length: 3.6, steps: [go('tokay-gecko',0,3.6,[225,1230],[0],[.14,0,35,.06],[.4,0,35,-.04],[.55,2,24,.08],[.7,-2,14,-.08],[.85,2,6,.06],[1])]}
      }).tap('tokay-gecko','slip'),
      piece('harbor-master',train,[guest('harbor-master','Harbor master',[990,1272],235,['master-lantern','harbor-master','master-hug'],['A little boat can’t find home.','Welcome to my harbor, Pip!','The big light, that would help.'],{act: 'sway', pace: .55, spring: .5, r: 92, after: ['Home, safe and sound.','Look at that big light!']})],{
        salute: {length: 2, steps: [act('master-lantern','shake',.14,0,2,[1085.3,1194.9]), act(['harbor-master','master-lantern'],'nod',7,0,2,[990,1272]), act('master-hug','shake',.052,0,2,[978,1272])]},
        hug: {length: 2.4, keep: keep(0,['master-hug'],['harbor-master','master-lantern']), steps: [act('master-hug','squash',.12,0,1.4,[990,1272])]}
      },{idle: [{layers: ['master-lantern'], sway: .05, every: 2.1, pivot: at(1085.3,1194.9)}]}).tap('harbor-master','salute'),
      piece('pip',train,[guest('pip','Pip with her yellow suitcase',[790,1326],225,['pip-case','pip'],['What a lovely smell of sea!','Let’s light that lamp.'],{act: 'hop', pace: .75, spring: .5, r: 74})],{
        // Only the suitcase swings. Her paw stays on the handle.
        wave: {length: 1.5, steps: [go(['pip','pip-case'],0,1.5,[790,1326],[0],[.2,0,-12],[.4],[.6,0,-12],[.8],[1]), act('pip-case','shake',.157,0,1.5,grip)]}
      },{idle: [{layers: ['pip-case'], sway: .05, every: 2.7, pivot: at(...grip)}]}).tap('pip','wave'),
      piece('corgi',train,[guest('corgi','Corgi with a surfboard',[1122,1402],130,['corgi','surfboard','corgi-arm'],['Watch the board!','Why is everybody down there?'],{act: 'walk', pace: .45, spring: .4})],{
        swing: {length: 2.6, steps: [go('surfboard',0,2.6,[1116,1364],[0],[.25,0,0,.436],[.5,0,0,-.3],[.75,0,0,.2],[1])], then: then([.45,'crab','duck'],[.45,'red-panda','duck'],[.5,'beaver','duck'],[.55,'ant','duck'])}
      }).tap('corgi','swing'),
      piece('crab',train,[guest('crab','Crab with a suitcase',[868,1432],108,['crab','crab-case','crab-claw'],['Excuse me! Sideways!','I missed the exit again.'],{act: 'walk', pace: .6, spring: .5})],{
        sideways: {length: 3, steps: [ride(['crab','crab-case','crab-claw'],0,3,[868,1432],[0],[.1,-22,-5,.05],[.2,-48,0,-.05],[.3,-70,-5,.05],[.4,-30,0],[.5,10,-5,.05],[.62,44,0,-.05],[.74,66,-5,.05],[.87,30,0,-.05],[1])]},
        duck: {length: 1.2, steps: [act(['crab','crab-case','crab-claw'],'squash',.28,0,1.2,[868,1432])]}
      }).tap('crab','sideways'),
      piece('red-panda',train,[guest('red-panda','Red panda with a full suitcase',[1000,1530],125,['red-panda'],['Close! Close! Please close!','I only packed ten sweaters.'],{act: 'doze', pace: 1.1, spring: .3})],{
        close: {length: 3.4, ...swap('red-panda',['panda-case','panda-body'],0,3.3), steps: [
          go('panda-body',0,3.3,[1000,1530],[0],[.1,-20,-66],[.2,-20,-44],[.3,-20,-58],[.38,-20,-34],[.58,-20,-34],[.7,-14,-120,.3],[.82,0,-30,6.283],[.88,0,0,6.283],[1,0,0,6.283]),
          {layers: ['panda-case'], do: 'stretch', amount: -.42, at: .6, for: 1.5, pivot: at(980,1514)}, act('panda-case','squash',.2,2.1,1,[980,1514])]},
        duck: {length: 1.2, steps: [act('red-panda','squash',.28,0,1.2,[1000,1530])]}
      }).tap('red-panda','close'),
      piece('beaver',train,[guest('beaver','Beaver with a log suitcase',[1135,1530],128,['beaver','beaver-body'],['Just one little bite.','Mmm. Suitcase.'],{act: 'walk', pace: .4, spring: .3})],{
        nibble: {length: 3.4, ...swap('beaver',['beaver-body','bitten-log'],0,3.3), steps: [go('bitten-log',0,3.3,[1114,1502],[0],[.16,28,-46,-.16],[.24,30,-50,-.22],[.3,28,-46,-.14],[.38,30,-50,-.22],[.46,28,-46,-.14],[.74,14,-20,-.05],[1])]},
        duck: {length: 1.2, steps: [act('beaver','squash',.28,0,1.2,[1135,1530])]}
      }).tap('beaver','nibble'),
      piece('ant',train,[guest('ant','Ant under a tower of bags',[1262,1530],190,['ant','bag-tower'],['Hello! Down here!','It is only a small trip.'],{act: 'hop', pace: .7, spring: .12, r: 66})],{
        hello: {length: 2.8, show: on('ant',.1,2.5), steps: [go('bag-tower',0,2.8,[1262,1530],[0],[.16,0,-28],[.84,0,-28],[1]), act('ant','hop',14,.4,1.8,[1264,1532])]},
        duck: {length: 1.2, steps: [act('bag-tower','shake',.09,0,1.2,[1262,1530])]}
      }).tap('ant','hello'),

      // -- Coming home --------------------------------------------------------------------
      piece('rescue',pier,[],{
        arrive: {length: 6, show: [...on('rescue-boat',0,3.2),...on('jumping-pup',3.3,2.28)], keep: [...keep(0,['boat-foam']),...keep(3.2,['empty-boat'])], steps: [
          go(['rescue-boat','boat-foam'],0,3.2,berth,[0,...seat[0]],[.4,...seat[1],.04],[.78,...seat[2],-.04],[1]), act('empty-boat','squash',.05,3.2,1,berth),
          ride('jumping-pup',3.3,2.3,[1748,1247],[0,...jumps[0]],...hops)]},
        // Foam only while there is water, and only when his boat is here.
        dry: {length: 1, keep: keep(.8,[],['boat-foam']), steps: [fade('boat-foam',1,0,0,.8)]},
        wet: {length: 1, keep: [{layer: 'boat-foam', at: 0, on: true, with: 'empty-boat'}], steps: [fade('boat-foam',0,1,0,.8)]}
      },{idle: [{layers: ['rescue-boat','boat-foam','empty-boat'], rise: 4, sway: .015, every: 3.7, pivot: at(...berth)}]}),
      piece('flying-plug',hill,[],{
        fly: {length: 3.1, show: on('plug-in-hand',.2,2.8), steps: [go('plug-in-hand',.2,2.8,[300,426],[0,60,260,0,3],[.3,70,120,.3,2.6],[.6,60,-20,6.283,2.2],[.85,4,-44,6.283,1.4],[1,-12,-42,6.283,.9])]}
      })
    ]
  };
})());
