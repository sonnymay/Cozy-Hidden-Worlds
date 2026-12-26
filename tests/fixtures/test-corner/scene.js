// The builder's test corner. Never shipped. It uses everything src/scenes.js can
// do, at the full size of a big world: 36 parts, 30 finds and two tracks. Open it
// with npm run corner. The rooms are numbered boxes, not rooms of a real scene.
addLayers('test-corner/small',{width: 120, height: 120, layers: cornerArt.small});
addScene((() => {
  const {rooms, guests, small, shadow, teapot, gift, basket} = cornerArt;
  const sizes = {a: [1420,90,1500,540], b: [60,420,1300,520], c: [60,980,1300,560], d: [1420,680,1500,860], e: [2980,420,1530,520], f: [2980,980,1530,560],
    g: [0,1590,3040,410], h: [3080,1590,1480,410], i: [900,2370,1480,670], j: [2420,2440,2150,560], k: [0,2370,860,702]};
  const kinds = Object.keys(guests), acts = ['walk','hop','sway','doze'];
  // The four guests of the short story, by part and place in line.
  const cast = {'36-0': ['hop-bunny','bunny','hop','Hopping bunny'], '8-1': ['nap-bear','bear','doze','Napping bear'],
    '18-1': ['tea-cat','cat','sway','Swaying cat'], '22-1': ['flag-frog','frog','walk','Walking frog']};
  const lines = {walk: ['Left foot. Other left foot.','Just stretching my legs.'], hop: ['Boing.','I can’t stop hopping!'], sway: ['La la la.','Sway with me.'], doze: ['Zzz.','Five more minutes.']};
  const colours = ['red','orange','yellow','lime','green','teal','blue','purple','pink','white'];
  const hides = [
    ['star',gift,'gift','I shine, but not at night.','My star! So bright!'],
    ['ball',gift,'gift','I roll, but I have no wheels.','Catch! Oh. You did.'],
    ['mouse',basket,'basket','My hat gives me away.','Found you, little one!']];
  const pieces = [], places = [];
  let number = 0, chosen = 0;
  for (const [letter, slices] of Object.entries(rooms)) {
    const [x, y, w, h] = sizes[letter], floor = 2*(h-46), colour = colours[places.length];
    places.push({id: letter, name: 'Room '+letter.toUpperCase(), x: x+w/2, y: y+h/2, width: w, height: h,
      spots: slices.map(s => [x+(s.x+s.width/2)/2,y+h-190])});
    slices.forEach((ground, at) => {
      number++;
      const id = 'part-'+number, layers = [ground], characters = [], bends = [], finds = [];
      const add = (name, art, dx, dy) => layers.push({...art, id: name, x: ground.x+dx, y: dy});
      // A teapot to tap. It steams a little all the time, and a lot when it hops.
      add('teapot',teapot,520,floor-470);
      const steam = [{x: ground.x+650, y: floor-440, size: 34}, {x: ground.x+650, y: floor-440, size: 60, count: 5, every: 1.2, when: 'puff'}];
      const hidden = letter==='k' ? -1 : slices.length===3 ? at : at%2 ? -1 : at/2;
      if (hidden>=0) {
        const [kind, box, name, riddle, thanks] = hides[hidden], stays = kind==='mouse', dx = Math.round(.28*ground.width), dy = floor-150;
        for (const part of box) add('lid-'+part.id,part,dx,dy);
        finds.push({id: colour+'-'+kind, name: colour[0].toUpperCase()+colour.slice(1)+' '+kind, x: ground.x+dx+75, y: dy+(stays ? 62 : 80), r: 78, size: stays ? 96 : 84,
          cover: {name, closed: 'lid-closed', open: 'lid-open', front: 'lid-front', ...(stays && {stays: true})},
          reaction: '', riddle, hint: (stays ? 'Lift the basket' : 'Open the gift')+' by sign '+number+'.', thanks});
      }
      // Everybody fits inside their own part, however narrow it is.
      [.04*ground.width,.49*ground.width,ground.width-235].map(Math.round).forEach((dx, n) => {
        const story = cast[number+'-'+n], act = story?.[2] || acts[(number+n)%4], kind = story?.[1] || kinds[(number*2+n)%6], who = story?.[0] || 'guest-'+number+'-'+n;
        const left = ground.x+dx, top = floor-250;
        add(who+'-shadow',shadow,dx+20,floor-22);
        for (const part of guests[kind]) add(who+'-'+part.id,part,dx+part.x,top+part.y);
        const swing = {tail: {pivot: [152,226], joint: 13, swing: .16, every: 1.7}, ear: {pivot: [80,78], joint: 13, swing: .13, every: 2.9}, arm: {pivot: [80,156], joint: 15, swing: .2, side: -.4, every: 2.3}};
        for (const {id: part} of guests[kind]) if (swing[part]) bends.push({...swing[part], layer: who+'-'+part, pivot: [left+swing[part].pivot[0],top+swing[part].pivot[1]]});
        characters.push({id: who, name: story?.[3] || kind[0].toUpperCase()+kind.slice(1)+' '+number, x: left+110, y: top+130, r: 105, face: [left+20,top,180,180],
          layers: guests[kind].map(part => who+'-'+part.id), shadow: who+'-shadow', act, ...(act==='walk' && {stroll: {to: [n===2 ? -170 : 150,0], every: 11}}),
          feet: [left+110,top+250], hold: [left+110,top+196,74], above: [left+110,top+10], below: [left+110,top+252], says: lines[act], ...(who==='flag-frog' && {tap: 'cheer'})});
      });
      if (finds[0]) finds[0].reaction = characters[0].id;
      addLayers('test-corner/'+id,{width: 2*w, height: 2*h, layers});
      const frog = characters.find(item => item.id==='flag-frog');
      pieces.push({id, place: letter, layers: 'test-corner/'+id, x, y, scale: .5, sharp: 2, characters, bends, finds, steam,
        toys: [{id: 'tea-'+number, x: ground.x+595, y: floor-410, width: 160, height: 130, move: 'puff', ...(number===36 && {calls: 'red-engine'})}],
        moves: {puff: {length: 1.4, steps: [{layers: ['teapot'], do: 'hop', amount: 40, at: 0, for: 1.2, pivot: [ground.x+595,floor-350]}]},
          ...(frog && {cheer: {length: 1.6, steps: [{layers: frog.layers, do: 'hop', amount: 60, at: 0, for: 1.5, pivot: frog.feet}]}})}});
    });
  }

  // Two tracks and a slow balloon: the same ability three times.
  for (const name of ['red-engine','blue-engine','balloon']) addLayers('test-corner/'+name,cornerArt[name]);
  const wheels = name => cornerArt[name].layers.slice(1).map(layer => ({layer: layer.id, pivot: [layer.x+30,layer.y+30], r: 28}));
  const frog = guests.frog.map(part => ({...part, id: 'rider-'+part.id, x: 60+part.x/2, y: 48-125+80+part.y/2, width: part.width/2, height: part.height/2, detail: 2}));
  const riding = {...cornerArt['red-engine'], height: 330};
  riding.layers = [...riding.layers.map(layer => ({...layer, y: layer.y+100})),...frog.map(layer => ({...layer, y: layer.y+22}))];
  addLayers('test-corner/red-engine',riding);
  pieces.push(
    {id: 'red-engine', place: 'g', layers: 'test-corner/red-engine', scale: 1,
      travels: {every: 44, first: 3, path: [{at: 0, x: -850, y: 1902}, {at: 7, x: 1150, y: 1902}, {at: 14, x: 1150, y: 1902}, {at: 23, x: 4700, y: 1902}],
        wheels: wheels('red-engine').map(wheel => ({...wheel, pivot: [wheel.pivot[0],wheel.pivot[1]+100]}))},
      steam: [{x: 723, y: 130, size: 46, high: 150, count: 5, every: 1.5, when: 'moving'}, {x: 723, y: 130, size: 26}],
      characters: [{id: 'rider', name: 'Roof rider', x: 115, y: 90, r: 58, face: [70,20,90,90], layers: frog.map(layer => layer.id), act: 'sway',
        above: [115,28], below: [115,150], says: ['Best seat on the line!','Wheee.']}]},
    {id: 'blue-engine', place: 'g', layers: 'test-corner/blue-engine', scale: 1,
      travels: {every: 37, first: 12, path: [{at: 0, x: 4700, y: 2138}, {at: 17, x: -1150, y: 2138}], wheels: wheels('blue-engine')},
      steam: [{x: 106, y: 26, size: 46, high: 150, count: 5, every: 1.5, when: 'moving'}]},
    {id: 'balloon', place: 'a', layers: 'test-corner/balloon', scale: 1, idle: [{except: [], sway: .06, rise: 8, every: 6, pivot: [85,20]}],
      travels: {every: 80, first: 6, path: [{at: 0, x: -220, y: 330}, {at: 24, x: 1500, y: 20}, {at: 56, x: 4700, y: 180}]}});

  return {
    id: 'test-corner',
    preview: true,
    scene: 0,
    title: 'Builder test corner',
    size: {width: 4608, height: 3072},
    whole: 'tests/fixtures/test-corner/whole.webp',
    small: 'test-corner/small',
    arrival: {x: 430, y: 2720, across: 2900},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Stacking boxes…', start: 'Drag to explore. Tap the bunny.', instructions: 'A test world. Drag to explore, pinch or scroll to zoom. H gives a hint.',
      wholeView: 'See the whole corner', ending: 'Here it comes', allFound: 'All 30 found!', allThanks: 'Party time.'
    },
    places,
    tasks: [
      {find: 'hop-bunny', label: 'Find the bunny', tag: ['Hopping','bunny'], clue: 'Who can’t stop hopping?', tip: 'Look by sign 36.'},
      {find: 'nap-bear', label: 'Find the bear', tag: ['Sleepy','bear'], clue: 'Who is still in bed?', tip: 'Look by sign 8.'},
      {find: 'tea-cat', label: 'Find the cat', tag: ['Singing','cat'], clue: 'Who hums by the tea?', tip: 'Look by sign 18.'},
      {find: 'flag-frog', label: 'Find the frog', tag: ['Walking','frog'], clue: 'Who is out for a walk?', tip: 'Look by sign 22.'}
    ],
    ending: {
      piece: 'part-22', move: 'cheer', call: 'red-engine', duration: 11, hearts: [],
      look: [{at: 0, follow: 'flag-frog', near: 1.15}, {at: 2.4, follow: 'flag-frog', near: 1.15}, {at: 4, follow: 'red-engine', near: 1}, {at: 9, follow: 'red-engine', near: 1}, {at: 10.5, x: 2304, y: 1536}],
      cues: [{at: .2, chord: [67,71]}, {at: 4, chord: [69,72]}, {at: 9.6, chord: [67,71,74,79], always: true}]
    },
    party: {duration: 9, look: [{at: 0, x: 2170, y: 1330, near: 1}, {at: 2.6, x: 2170, y: 1330, near: 1}, {at: 6, x: 3300, y: 1330, near: 1}, {at: 7.6, x: 2304, y: 1536}]},
    postcard: {image: 'scenes/floating-market/postcard.webp', alt: 'A stand-in photo', headline: 'It all works', text: 'Even the frog.', download: 'Test.webp'},
    groupPhoto: {image: 'scenes/floating-market/postcard.webp', alt: 'A stand-in photo of the party', headline: 'All thirty!', text: 'What a party.', download: 'Party.webp'},
    pieces
  };
})());
