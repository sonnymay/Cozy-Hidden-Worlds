// Scene 2. Turns the market's data into the shared world described in
// src/worlds.js. Positions are pixels of the 2304 x 1536 painting.
addWorld((() => {
  let scene = null;
  const {finds: hidden, places} = MARKET, who = MARKET_PEOPLE;
  const crew = MARKET.boats.flatMap(([, x, y, , , list]) => list.map(([id, dx, dy, h]) => [id,x+dx,y+dy,h]));
  const standing = [...MARKET.actors,...crew,MARKET.bath].map(([id, x, y, h]) => ({id, x, y: y-h*.53, r: Math.max(30,h*.4), head: y-h-2, foot: y+6}));
  standing.push({id: 'noodle-otter', x: 450, y: 604, r: 62, head: 538, foot: 690},{id: 'noodle-goose', x: 600, y: 618, r: 54, head: 560, foot: 680});
  const at = Object.fromEntries(standing.map(g => [g.id,g]));

  // Boats and the bathtub drift, so clues and taps follow the guest.
  const live = id => scene ? scene.center([id]) : [at[id].x,at[id].y];
  const task = (pic, label, tag, clue, tip, chime) => ({pic, label, tag, clue, tip, chime, r: at[pic].r,
    get x() {return live(pic)[0]}, get y() {return live(pic)[1]}});
  const tasks = [
    task('pip','Find Pip',['Find','Pip'],'Who just rowed in?','Look for a strawberry hood.',[72,76,79]),
    task('bath-otter','Find the bather',['Who is','bathing?'],'Who took a bath boat?','Look for bubbles.',[65,69,72]),
    task('kite-twins-a','Find the kite flyer',['Big','kite'],'Who is flying the big fish?','Follow the kite string.',[69,72,77]),
    task('noodle-goose','Find the thief',['Noodle','thief'],'Who is stealing the noodle?','Look on the soup boat.',[67,71,74])
  ];

  // Frame a find together with the guest who misses it.
  const frame = (f, g) => {
    const left = Math.min(f.x,g.x)-90, right = Math.max(f.x,g.x)+90, top = Math.min(f.y-120,g.head-50), bottom = Math.max(f.y+70,g.foot+20);
    return {x: (left+right)/2, y: (top+bottom)/2, width: right-left, height: bottom-top};
  };
  const names = {bowl: 'noodle bowl', lotus: 'lotus', parcel: 'gift', basket: 'basket', oranges: 'orange pile', parasol: 'parasol', fabric: 'fabric shelf',
    eaves: 'roof', jar: 'tea jar', gate: 'gate', 'straw-hat': 'straw hat', lantern: 'lantern', paper: 'daisy sheet', flowers: 'flowers'};
  const finds = hidden.map(f => ({id: f.id, name: f.name, sprite: f.id, reaction: f.helper, addStop: true, place: f.place,
    x: f.x, y: f.y, r: Math.max(30,f.size*.62), cover: {name: names[f.cover]}, riddle: f.riddle, hint: f.tip,
    exchange: {thanks: f.thanks, view: frame(f,at[f.helper])}}));

  function findAt(x, y, scale, world) {
    const reach = Math.min(46,24/scale);
    let best = null, score = Infinity;
    for (const f of finds) {
      const d = Math.hypot(x-f.x,y-f.y);
      if (world.exchangeStage(f.id)!=='waiting' || d>Math.max(f.r,reach) || d>=score) continue;
      // Past the hiding place itself, a guest who is closer comes first.
      if (d>f.r && standing.some(g => Math.hypot(x-g.x,y-g.y)<d)) continue;
      best = f;score = d;
    }
    return best;
  }

  // A clue visits the nearest spot of its own place.
  function placeOf(item) {
    const n = item.place ?? {pip: 0, 'bath-otter': 0, 'kite-twins-a': 4, 'noodle-goose': 0}[item.pic], [name, ...spots] = places[n];
    let best = null;
    for (let i=0;i<spots.length;i+=2) {
      const d = Math.hypot(item.x-spots[i],item.y-spots[i+1]);
      if (!best || d<best.d) best = {name, x: spots[i], y: spots[i+1], d};
    }
    return best;
  }

  const box = (id, x, y, width, height) => ({id, x, y, width, height});
  const jokers = ['bath-otter','kite-bear','courier-duck','orange-pig','breezy','spool-pup'];
  return {
    id: 'floating-market',
    scene: 2,
    title: 'Floating Market',
    size: {width: MARKET.width, height: MARKET.height},
    art: MARKET_ART, tasks, finds, findAt, placeOf,
    arrival: {x: 1600, y: 1230, across: 520},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    guests: standing.map(g => [g.id,g.x,g.y,g.r,who[g.id].name,who[g.id].says[0]]),
    chats: Object.fromEntries(standing.map(g => [g.id,{top: [g.x,g.head], under: [g.x,g.foot], more: who[g.id].says.slice(1), after: who[g.id].after}])),
    lookalikes: MARKET.decoys.slice(1).map(([x, y, r, line], i) => ({x, y, width: r*1.6, height: r*1.6, guest: jokers[i+1], line})),
    toys: [
      box('fish-kite',1118,167,300,150), box('lotus',157,850,110,80), box('bump',1943,880,70,60),
      box('buns',590,228,100,60), box('teapot',1957,350,70,70), box('coconuts',175,445,130,80),
      box('flowers-1',50,545,90,130), box('flowers-2',285,1430,90,70), box('flowers-3',1332,775,110,90), box('flowers-4',1905,1345,90,80), box('flowers-5',935,580,70,60),
      ...[[278,95],[505,50],[66,420],[329,280],[830,1040],[1965,1262],[2186,1230]].map(([x, y], i) => box('lantern-'+[0,1,3,4,12,13,14][i],x,y,56,80))
    ],
    reply: guest => guest[5],
    help: (guest, find) => {const f = hidden.find(item => item.id===find);return f?.helper===guest ? f.tip : null},
    gone: () => false,
    matches: (step, x, y, scale) => !!tasks[step] && Math.hypot(x-tasks[step].x,y-tasks[step].y)<=Math.max(tasks[step].r+8,Math.min(60,26/scale)),
    // The noodle boat, once everybody has shared.
    opensPostcard: () => false,
    ending: {
      duration: 9.2,
      quietStart: 8.4,
      // Close for the tug of war, then out over the cheering market.
      view(world, t) {
        if (t<3.9) return {x: 520, y: 640, near: 1.25};
        const u = Math.min(1,(t-3.9)/4.6), k = u*u*(3-2*u);
        return {x: 520+1180*k, y: 640+128*k};
      },
      cues: [
        ...[.3,.9,1.5,2.1].map((when, i) => ({at: when, notes: [[60+2*i,.19,.043]]})),
        {at: 2.8, chord: [79,84]},
        {at: 4, chord: [67,71,74,79], always: true}
      ]
    },
    postcard: {
      image: 'scenes/floating-market/postcard.webp',
      alt: 'An otter cook and a goose sharing one very long noodle on a boat',
      headline: 'One long noodle',
      text: 'They shared it. Mostly.',
      download: 'Noodle-thief.webp'
    },
    words: {
      loading: 'Rowing over…',
      start: 'Drag to explore. Tap Pip.',
      instructions: 'Find Pip in the Floating Market. Drag to explore, pinch or scroll to zoom. H gives a hint. Tab through guests and press Enter to interact.',
      wholeView: 'See the whole market',
      ending: 'One long noodle',
      allFound: 'All 15 found!',
      allThanks: 'The market thanks you.'
    },
    // The paper clue tag. After the last task it holds the photo.
    drawTag(ctx, world, step) {
      const [one, two] = tasks[step]?.tag || (step===tasks.length ? ['One long','noodle'] : ['Our','photo']);
      ctx.save();
      ctx.fillStyle = '#ffebc9';ctx.strokeStyle = '#783f1c';ctx.lineWidth = 5;ctx.lineJoin = 'round';
      ctx.beginPath();ctx.moveTo(42,8);ctx.lineTo(306,8);ctx.lineTo(306,146);ctx.lineTo(42,146);ctx.lineTo(10,112);ctx.lineTo(10,42);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.arc(30,77,8,0,2*Math.PI);ctx.fillStyle = '#b98352';ctx.fill();ctx.lineWidth = 3;ctx.stroke();
      ctx.fillStyle = '#783f1c';ctx.font = 'bold 46px Caveat';ctx.textAlign = 'center';ctx.textBaseline = 'middle';
      ctx.fillText(one,226,54,142);ctx.fillText(two,226,101,142);
      world.icon(ctx,(tasks[step]||tasks[3]).pic,101,77,102);
      ctx.restore();
    },
    build: (images, {createCanvas}) => scene = FloatingMarket(images,createCanvas)
  };
})());
