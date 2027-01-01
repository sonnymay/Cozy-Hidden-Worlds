// Builds a world from plain data and painted layers, so a new scene needs no
// drawing code of its own. The format is described in docs/SCENES.md.
const layerSets = {};
function addLayers(id, set) { layerSets[id] = set; }

// Every move starts and ends at rest. u runs from 0 to 1.
const sceneMoves = (() => {
  const {PI, sin, abs} = Math;
  const ease = u => {const v = Math.min(1,Math.max(0,u));return v*v*(3-2*v)};
  const hold = u => ease(u/.22)*(1-ease((u-.74)/.26));
  // Along a list of moments {at, x, y, turn, size, face}, at running from 0 to 1.
  function ride(u, path, soft) {
    const i = Math.max(1,path.findIndex(p => p.at>u)), a = path[i-1], b = path[i], w = (u-a.at)/(b.at-a.at), v = soft ? w*w*(3-2*w) : w;
    const mix = (key, rest) => (a[key] ?? rest)+((b[key] ?? rest)-(a[key] ?? rest))*v, size = mix('size',1);
    return {dx: mix('x',0), dy: mix('y',0), turn: mix('turn',0), tall: size, wide: size*mix('face',1)};
  }
  return {
    ride,
    // The same, slowing down at every stop.
    drift: (u, path) => ride(u,path,true),
    // Whole turns, and a flap that falls over so many times. Both end where they began.
    spin: (u, n) => ({turn: 2*PI*n*ease(u)}),
    flip: (u, n) => ({tall: Math.max(.02,abs(Math.cos(PI*n*u)))}),
    hop: (u, n) => ({dy: -n*abs(sin(2*PI*u))*(1-u)}),
    nod: (u, n) => ({dy: n*abs(sin(3*PI*u))}),
    lean: (u, n) => ({turn: n*hold(u)}),
    shake: (u, n) => ({turn: n*sin(8*PI*u)*(1-u)}),
    // These three go somewhere, wait there and come home again.
    raise: (u, n) => ({dy: -n*hold(u)}),
    slide: (u, n) => ({dx: n*hold(u)}),
    twirl: (u, n) => ({wide: Math.cos(2*PI*n*ease(u))}),
    flat: (u, n) => ({tall: n}), // Pressed flat, all the time. Put it before a turn, to turn first.
    stretch: (u, n) => ({tall: 1+n*hold(u)}),
    squash: (u, n) => {const v = n*sin(5*PI*u)*(1-u);return {tall: 1-v, wide: 1+v*.6}},
    // From one strength to another. What stays behind afterwards is up to keep.
    fade: (u, [from, to]) => ({alpha: from+(to-from)*ease(u)})
  };
})();

const writtenScenes = [];
function addScene(written) {
  writtenScenes.push(written);
  if (written.rooms) written = sceneParts.join(written,writtenScenes,layerSets);
  // Lists may be left out when a piece has none.
  const data = {...written, pieces: written.pieces.map(piece => {
    // A traveller's own position is where it waits.
    const at = piece.travels ? sceneLife.waits(piece.travels.path) : piece;
    return {characters: [], finds: [], toys: [], moves: {}, ...piece, x: at.x, y: at.y};
  })};
  // A piece is painted on its own artboard. These put it into the world.
  const place = (piece, [x, y]) => [piece.x+x*piece.scale, piece.y+y*piece.scale];
  const lift = (piece, item) => {
    const [x, y] = place(piece,[item.x,item.y]);
    return {...item, piece, x, y, r: item.r*piece.scale,
      width: item.width*piece.scale, height: item.height*piece.scale};
  };
  const gather = key => data.pieces.flatMap(piece => (piece[key]||[]).map(item => lift(piece,item)));
  const characters = gather('characters'), toys = gather('toys'), secrets = gather('secrets');
  const who = id => characters.find(item => item.id===id);
  // Show a find that flies home together with its owner, if they are neighbours.
  const frame = item => {
    const w = who(item.reaction), spots = [item];
    if (item.cover && !item.cover.stays && w && Math.hypot(w.x-item.x,w.y-item.y)<560) spots.push(w);
    const left = Math.min(...spots.map(p => p.x-1.2*p.r)), right = Math.max(...spots.map(p => p.x+1.2*p.r));
    const top = Math.min(...spots.map(p => p.y-1.2*p.r)), bottom = Math.max(...spots.map(p => p.y+1.2*p.r));
    return {x: (left+right)/2, y: (top+bottom)/2, width: right-left, height: bottom-top};
  };
  const finds = gather('finds').map(item => ({...item, sprite: item.id, ...(item.cover ? {addStop: true} : {}),
    exchange: {get thanks() {return live?.stepLine(item.id) ?? item.thanks}, view: item.watch ? wider(frame(item),item.watch.map(who)) : frame(item)}}));
  // Somebody farther away may have a part in the thank you as well. The view makes
  // room for them, and keeps clear of the buttons at the top.
  function wider({x, y, width, height}, others) {
    const left = Math.min(x-width/2,...others.map(p => p.x-1.2*p.r)), right = Math.max(x+width/2,...others.map(p => p.x+1.2*p.r));
    const top = Math.min(y-height/2,...others.map(p => p.y-1.2*p.r))-170, bottom = Math.max(y+height/2,...others.map(p => p.y+1.2*p.r));
    return {x: (left+right)/2, y: (top+bottom)/2, width: right-left, height: bottom-top};
  }
  const near = (item, x, y, least = 0) => Math.hypot(x-item.x,y-item.y)<=Math.max(item.r,least);
  // Clues and taps follow a guest who strolls.
  let live = null;
  const tasks = data.tasks.map(task => {
    const {x, y, r} = who(task.find), at = () => live ? live.center([task.find,x,y]) : [x,y];
    return {chime: [67,71,74], ...task, pic: task.find, r, get x() {return at()[0]}, get y() {return at()[1]}};
  });
  function findAt(x, y, scale, scene) {
    const reach = Math.min(40,22/scale), open = finds.find(item => !item.cover && near(item,x,y,reach) && scene.awake(item));
    if (open) return open;
    // An emptied hiding place is finished, and past its edge a closer guest comes first.
    const far = item => Math.hypot(x-item.x,y-item.y);
    return finds.filter(item => item.cover && scene.exchangeStage(item.id)==='waiting' && near(item,x,y,reach) &&
      (far(item)<=item.r || !characters.some(g => far(g)<far(item)))).sort((a, b) => far(a)-far(b))[0] || null;
  }
  // Finds and characters may name their own place. Otherwise the piece decides.
  const placeOf = item => {
    const from = who(item.pic) || item;
    const home = data.places.find(place => place.id===(from.place || from.piece?.place));
    if (!home?.spots) return home;
    // A wide place has several spots. A clue visits the nearest one.
    const far = ([x, y]) => Math.hypot(item.x-x,item.y-y), [x, y] = [...home.spots].sort((a, b) => far(a)-far(b))[0];
    return {...home, x, y};
  };
  const art = {}, chats = {};
  // A world in parts opens with its small picture and whatever is always needed.
  if (data.whole) art.source = data.whole;
  for (const piece of data.pieces) {
    if (!data.whole || sceneParts.stays(piece)) for (const layer of layerSets[piece.layers].layers) art[piece.id+'/'+layer.id] = layer.file;
    for (const item of piece.characters) {
      chats[item.id] = {top: place(piece,item.above), under: place(piece,item.below), more: item.says.slice(1), after: item.after};
    }
  }
  for (const layer of data.small ? layerSets[data.small].layers : []) art['small/'+layer.id] = layer.file;
  art.source ||= Object.values(art)[0]; // Soft colour behind the page.

  addWorld({
    ...data, art, tasks, finds, toys, chats, placeOf,
    ...(secrets.length && {surprises: secrets.map(item => ({...item, keep: true}))}),
    guests: characters.map(item => [item.id,item.x,item.y,item.r,item.name,item.says[0]]),
    ending: {duration: data.ending.duration, quietStart: data.ending.duration-1.2, cues: data.ending.cues,
      view: (scene, elapsed) => data.ending.look ? scene.follow(data.ending.look,elapsed) : null},
    // A task marked all is over when the last find is home, not with a tap.
    matches: (step, x, y) => !!tasks[step] && !tasks[step].all && near(tasks[step],x,y),
    findAt,
    reply: guest => guest[5],
    // The guest who misses something hidden also knows where to look.
    help: (guest, find) => {const f = finds.find(item => item.id===find);return f?.cover && f.reaction===guest ? f.hint : null},
    gone: () => false,
    // In a world of many rooms nobody answers through a floor.
    ...(data.rooms && {apart: (x, y, u, v) => {
      const room = (x, y) => data.places.find(p => Math.abs(x-p.x)<=p.width/2 && Math.abs(y-p.y)<=p.height/2);
      return room(x,y)!==room(u,v);
    }}),
    opensPostcard: () => false,
    drawTag: (ctx, scene, step) => scene.tag(ctx,tasks[step]),
    build: (images, tools) => live = buildScene(data,{images,tasks,characters,finds,toys,place,...tools})
  });
}

function buildScene(data, {images, tasks, characters, finds, toys, place, createCanvas, loadPicture}) {
  const {PI, sin, cos, min, max, hypot, floor} = Math, {ease, clamp, arc} = sceneLife;
  const POP = .8, FLY = 1.65, HOME = 3.3; // A hidden prize: out it pops, off it flies, thank you.
  const playing = new Map(), collected = new Map(), hearts = [], taps = new Map(), called = new Map();
  const secrets = new Map(); // How often each secret was tapped, and when.
  let still = false, now = 0, ended = false, endedAt = Infinity, wantParty = false, partyAt = -99;
  // Keep only the pixels the world shows. Artboards are painted larger. A piece
  // may ask to stay sharp when the player leans in close.
  function paint(piece, layer, image) {
    const [w, h] = sceneParts.size(piece,layer), picture = createCanvas(w,h), c = picture.getContext('2d',{willReadFrequently: !!piece.bends?.some(item => item.layer===layer.id)});
    c.imageSmoothingQuality = 'high';
    c.drawImage(image,0,0,w,h);
    return {...layer, picture};
  }
  // Soft limbs get their bent poses once. Returns the small jobs that paint them.
  function soften(piece, layer) {
    const bend = (piece.bends||[]).find(item => item.layer===layer.id);
    if (!bend) return [];
    const k = sceneParts.grain(piece,layer), x0 = (bend.pivot[0]-layer.x)*k, y0 = (bend.pivot[1]-layer.y)*k, [w, h] = sceneParts.size(piece,layer);
    let paintPose = null;
    // Pictures opened straight from a folder may not be read. Then turn in one piece.
    const careful = job => made => {try {job(made)} catch {made.poses = null}};
    return [careful(made => {
      Object.assign(made,{bend, k, poses: []});
      paintPose = sceneLife.bender(made.picture,x0,y0,createCanvas);
    }), ...sceneLife.plan(w,h,x0,y0,{...bend, joint: bend.joint*k}).map(pose => careful(made => {made.poses?.push(paintPose(pose))}))];
  }
  function prepare(piece, layer, image) {
    const made = paint(piece,layer,image);
    for (const job of soften(piece,layer)) job(made);
    return made;
  }
  const take = name => {const image = images[name];delete images[name];return image};
  const inParts = !!data.whole;
  const pieces = data.pieces.map(piece => {
    const set = layerSets[piece.layers];
    if (inParts && !sceneParts.stays(piece)) return {...piece, set, part: true, layers: null};
    const made = {...piece, set, layers: set.layers.map(layer => prepare(piece,layer,take(piece.id+'/'+layer.id)))};
    return inParts ? made : join(made);
  });
  // Small pictures for the checklist and for prizes on their way home.
  const small = new Map(data.small ? layerSets[data.small].layers.map(layer => [layer.id,paint({scale: 1},layer,take('small/'+layer.id))]) : []);
  const steams = pieces.some(piece => piece.steam);
  const wisp = !steams ? null : small.get('wisp')?.picture || sceneLife.wisp(createCanvas);

  // Neighbouring layers that never move apart are drawn once, as one picture.
  function join(piece) {
    const alone = new Set([...piece.hidden||[], ...(piece.ties||[]).map(item => item.layer), ...(piece.finds||[]).map(item => item.layer),
      ...(piece.secrets||[]).flatMap(item => [item.rest,item.after,...item.taps.map(tap => tap.show)]),
      ...piece.finds.flatMap(({cover}) => cover ? [cover.closed,cover.open,cover.front] : []),
      ...(piece.bends||[]).map(item => item.layer), ...(piece.travels?.wheels||[]).map(item => item.layer),
      ...piece.characters.flatMap(item => [...item.layers,item.shadow]),
      ...Object.values(piece.moves).flatMap(move => [...move.steps.flatMap(step => step.layers), ...[...move.show||[],...move.hide||[],...move.keep||[]].map(item => item.layer)]),
      ...[...piece.finds,...piece.toys].map(item => item.needs)]);
    const sway = name => (piece.idle||[]).map(({layers, except = []}) => +(layers ? layers.includes(name) : !except.includes(name))).join();
    const layers = [];
    for (const layer of piece.layers) {
      const last = layers[layers.length-1], fixed = !alone.has(layer.id) && layer.visible!==false;
      if (!fixed || !last?.fixed || !last.ground!==!layer.ground || sway(last.id)!==sway(layer.id)) {layers.push({...layer, fixed});continue}
      const x = Math.min(last.x,layer.x), y = Math.min(last.y,layer.y), k = sceneParts.grain(piece,{});
      const width = Math.max(last.x+last.width,layer.x+layer.width)-x, height = Math.max(last.y+last.height,layer.y+layer.height)-y;
      const picture = createCanvas(Math.ceil(width*k),Math.ceil(height*k)), c = picture.getContext('2d');
      for (const part of [last,layer]) c.drawImage(part.picture,(part.x-x)*k,(part.y-y)*k,part.width*k,part.height*k);
      layers[layers.length-1] = {...last, x, y, width, height, picture, detail: 1};
    }
    return {...piece, layers};
  }

  // Everything that is not always here comes and goes with the view.
  const parts = pieces.filter(piece => piece.part).map(piece => ({
    id: piece.id, box: sceneParts.box(piece,piece.set), bytes: sceneParts.weight(piece,piece.set,true), piece, fresh: null,
    load: () => Promise.all(piece.set.layers.map(layer => loadPicture(layer.file))),
    steps(pictures) {
      this.fresh = [];
      return piece.set.layers.flatMap((layer, i) => [
        () => {
          // The same picture in several places is kept once.
          const twin = sceneParts.twin(piece,piece.set,i);
          this.fresh[i] = twin<0 ? paint(piece,layer,pictures[i]) : {...layer, picture: this.fresh[twin].picture};
          pictures[i] = null;
        },
        ...soften(piece,layer).map(job => () => job(this.fresh[i]))]);
    },
    open() {piece.layers = this.fresh;piece.since = now;this.fresh = null},
    close() {
      // Phones only give the memory back when the picture has no size.
      for (const layer of [...piece.layers||[],...this.fresh||[]]) for (const {picture} of layer ? [layer,...layer.poses||[]] : []) picture.width = picture.height = 0;
      piece.layers = this.fresh = null;
    }
  }));
  const always = pieces.filter(piece => !piece.part).reduce((sum, piece) => sum+sceneParts.weight(piece,piece.set),0)
    +(inParts ? 4*images.source.width*images.source.height : 0)+(data.small ? sceneParts.weight({scale: 1},layerSets[data.small]) : 0);
  const stream = inParts ? sceneParts.stream(parts,sceneParts.limits.screen-always) : null;

  const pieceOf = item => pieces.find(piece => piece.id===item.piece.id);
  const key = (piece, name) => piece.id+'/'+name;

  // -- Travellers ------------------------------------------------------------
  // Where a piece is right now. Only travellers ever leave their place.
  function whereabouts(piece) {
    if (!piece.travels) return piece;
    const {path, every, first = 0} = piece.travels;
    const start = path[0].at, asked = now-called.get(piece.id)+start, here = asked<path[path.length-1].at;
    // Without a timetable it only comes when it is asked to.
    if (still) return every || here ? sceneLife.waits(path) : {...path[0], away: true, moving: false};
    if (here) return sceneLife.trip(path,asked);
    if (!every) return {...path[0], away: true, moving: false};
    const lap = now-first+start;
    return sceneLife.trip(path,lap<start ? start : (lap-start)%every+start);
  }
  // Ask a traveller to come now. One that is already here just carries on.
  function call(piece) {
    if (piece.travels && whereabouts(piece).away) called.set(piece.id,now);
  }

  // -- Guests ------------------------------------------------------------------
  const crowd = new Map(characters.map((item, i) => [item.id,{...item, beat: i*1.37%7,
    feet: item.feet || item.below, tall: item.spring ?? (item.below[1]-item.above[1])/100, last: item.layers[item.layers.length-1]}]));
  const ownerOf = (piece, name) => piece.owners ? piece.owners.get(name) : (piece.owners = new Map(piece.characters.flatMap(item =>
    item.layers.map(layer => [layer,crowd.get(item.id)])))).get(name);
  const tapAge = id => taps.has(id) ? now-taps.get(id) : 99;
  const strolled = who => who?.stroll && !still ? sceneLife.stroll(now+who.beat,who.stroll) : {dx: 0, dy: 0, resting: true};
  // After the story a guest may stay somewhere else, drawn by other layers.
  const settled = who => !!who?.later && now-endedAt>=who.later.at;
  // Where a guest stands in the world, away from any hopping, so taps are easy.
  function standing(id, [x, y] = [0,0]) {
    const who = crowd.get(id), {piece} = who, spot = whereabouts(piece), s = strolled(who);
    if (settled(who)) {x += who.later.to[0];y += who.later.to[1]}
    return [spot.x-piece.x+who.x+(x+s.dx)*piece.scale,spot.y-piece.y+who.y+(y+s.dy)*piece.scale];
  }
  const partyCenter = () => data.party ? scene.follow(data.party.look,0) : null;
  function cheering(who) {
    const age = now-partyAt;
    if (!data.party || age>8) return null;
    const [x, y] = standing(who.id), from = partyCenter(), late = min(1.2,hypot(x-from.x,y-from.y)/900);
    for (const wave of [0,1.4,2.8,4.2]) {const m = sceneLife.jump(age-wave-late,1.2);if (m) return m}
    return null;
  }
  // A whole guest walks, hops, sways or dozes from their own feet.
  function living(who) {
    if (still) return [];
    const list = [], s = strolled(who), pivot = settled(who) ? who.feet.map((n, i) => n+who.later.to[i]) : who.feet, t = (now+who.beat)*(who.pace||1);
    if (who.stroll) list.push({pivot, dx: s.dx, dy: s.dy, wide: s.back ? -1 : 1});
    const lifted = m => m && list.push({pivot, ...m, dy: (m.dy||0)*who.tall});
    if (who.act && !(who.stroll && s.resting)) lifted(sceneLife.acts[who.act](t));
    if (who.act) lifted(sceneLife.jump(tapAge(who.id)/1.05));
    lifted(cheering(who));
    return list;
  }
  const lively = who => who ? Math.max(arc(clamp(tapAge(who.id)/1.6)),arc(clamp((now-partyAt)/6))) : 0;

  // -- Hiding places --------------------------------------------------------------
  const openedFor = id => !collected.has(id) ? Infinity : still ? 98 : now-collected.get(id);
  const coverOf = (piece, name) => piece.finds.find(({cover}) => cover && (cover.closed===name || cover.open===name));
  // The picture of a find, drawn around 0,0 with this width.
  function treasure(c, item, width) {
    const own = small.get(item.id);
    if (own) {const h = width*own.height/own.width;c.drawImage(own.picture,-width/2,-h/2,width,h);return}
    const piece = pieceOf(item), layer = piece.layers.find(part => part.id===item.layer), h = width*layer.height/layer.width;
    c.drawImage(layer.picture,-width/2,-h/2,width,h);
  }
  // Somebody who was hiding pops up and stays to look around.
  function peek(c, item) {
    const age = openedFor(item.id), u = clamp((age-.12)/.45), back = 1+2.2*(u-1)**3+1.2*(u-1)**2, own = pieceOf(item).finds.find(find => find.id===item.id);
    if (age<.12 || age===Infinity) return;
    c.save();c.translate(own.x,own.y+own.size*.7*(1-back)+(still ? 0 : own.size*.03*sin(2*now)));c.rotate(still ? 0 : .05*sin(1.6*now));
    treasure(c,item,own.size);c.restore();
  }
  // Out it pops, spins once, then flies home to its owner.
  function flying(c) {
    if (still) return;
    for (const item of finds) {
      const age = openedFor(item.id);
      if (!item.cover || item.cover.stays || age<.12 || age>=FLY) continue;
      const size = item.size*item.piece.scale, who = crowd.get(item.reaction), hold = who.hold || [who.feet[0],who.above[1]];
      const [cx, cy] = standing(who.id), home = who.piece, base = place(home,hold), ex = cx+base[0]-who.x, ey = cy+base[1]-who.y;
      let x = item.x, y = item.y-70, k = 1.5, turn = 0;
      if (age<POP) {
        const u = clamp((age-.12)/.4), back = 1+2.2*(u-1)**3+1.2*(u-1)**2;
        y = item.y-70*back;k = .4+1.1*back;turn = .16*sin(9*age);
      } else {
        const u = ease((age-POP)/(FLY-POP)), a = hypot(ex-x,ey-y)*.18+55;
        x += (ex-x)*u;y += (ey-y)*u-a*arc(u);k = 1.5-.5*u;turn = 2*PI*u*(ex<item.x ? -1 : 1);
      }
      c.save();c.translate(x,y);c.rotate(turn);treasure(c,item,size*k);c.restore();
    }
  }
  // What came home last stays in the paws.
  function held(c, who) {
    if (!who?.hold) return;
    // Out of sight for a moment, while a thank you plays with it.
    if (finds.some(({reaction, glad}) => {const pocket = reaction===who.id && who.piece.moves[glad]?.pocket;return pocket && during(who.piece,glad,pocket)})) return;
    let latest = null;
    for (const item of finds) if (item.reaction===who.id && item.cover && !item.set && !item.cover.stays && openedFor(item.id)<Infinity && openedFor(item.id)>=FLY &&
      (!latest || collected.get(item.id)>=collected.get(latest.id))) latest = item;
    if (!latest) return;
    c.save();c.translate(who.hold[0],who.hold[1]);
    // Some prizes spin on a fingertip for a moment.
    const v = clamp((openedFor(latest.id)-FLY)/3.4);
    if (latest.spin && !still && v<1) c.scale(cos(2*PI*latest.spin*ease(v)),1);
    treasure(c,latest,who.hold[2]);c.restore();
  }

  // -- Secrets -------------------------------------------------------------------
  // Something that pretends. Every tap shows its next picture. The last one gives
  // up a treasure that is on no list.
  const secretOf = (piece, name) => piece.secrets?.find(item => item.rest===name || item.after===name || item.taps.some(tap => tap.show===name));
  function secretNow(item) {
    const {step = 0, at = -Infinity} = secrets.get(item.id)||{}, tap = item.taps[step-1], age = now-at;
    if (!tap) return {step, age, show: item.blink && !still && now%item.blink<.16 ? item.taps[0].show : item.rest};
    // Without motion the treasure stays in view, until the next visit.
    return {step, age, tap, show: step===item.taps.length && (still ? age===Infinity : age>=item.prize.at) ? item.after : tap.show};
  }
  function pretend(item) {
    const {step, age, tap} = secretNow(item), before = item.taps[step-2]?.shift || [0,0], after = tap?.shift || [0,0], u = still ? 1 : ease(age/.7);
    return {dx: before[0]+(after[0]-before[0])*u, dy: before[1]+(after[1]-before[1])*u};
  }
  // The treasure hops out, turns to show itself, and rolls off home.
  function rolling(c) {
    if (still) return;
    for (const piece of pieces) for (const item of piece.secrets||[]) {
      const {step, age} = secretNow(item), own = small.get(item.prize.picture);
      if (step<item.taps.length || age<item.prize.at) continue;
      const spot = sceneLife.flight(item.prize.path,age-item.prize.at);
      if (!spot) continue;
      const [x, y] = place(piece,[spot.x,spot.y]), w = item.prize.size*spot.size*piece.scale, h = w*own.height/own.width;
      c.save();c.translate(x,y);c.rotate(spot.turn);c.drawImage(own.picture,-w/2,-h/2,w,h);c.restore();
    }
  }

  function play(piece, name) {
    if (!name) return;
    // Some jokes go on somewhere else, even in another part.
    if (!(now-playing.get(key(piece,name))<piece.moves[name].length)) for (const next of piece.moves[name].then||[]) playing.set(key({id: next.piece},next.move),now+next.at);
    const id = key(piece,name), last = playing.get(id);
    // A second tap lets the first one finish.
    if (!last || now<last || now-last>=piece.moves[name].length) playing.set(id,now);
  }
  // A yawn is catching. The same small joke goes once round the others.
  function pass({every, moves, last}, first) {
    const start = moves.findIndex(([, name]) => name===first);
    for (let i=1;i<moves.length;i++) {
      const [id, name] = moves[(start+i)%moves.length], piece = pieces.find(item => item.id===id), last = playing.get(key(piece,name));
      if (last===undefined || now-last>=piece.moves[name].length) playing.set(key(piece,name),now+i*every);
    }
    // Somebody may notice too late that they should have joined in.
    if (last) playing.set(key({id: last[0]},last[1]),now+moves.length*every);
  }
  // Now and then one does it alone, so the joke is there to discover.
  const beats = new Map();
  function alone() {
    for (const [name, relay] of Object.entries(data.relays||{})) {
      const beat = floor(now/relay.alone), at = id => pieces.find(piece => piece.id===id);
      if (still || !relay.alone || beats.get(name)===beat) continue;
      const fresh = !beats.has(name);
      beats.set(name,beat);
      if (fresh || relay.moves.some(([id, move]) => now-playing.get(id+'/'+move)<at(id).moves[move].length)) continue;
      const [id, move] = relay.moves[beat*3%relay.moves.length];
      play(at(id),move);
    }
  }

  // Everything that is moving one layer right now, outermost first.
  function motions(piece, name) {
    const list = [];
    if (still) return list;
    const secret = secretOf(piece,name);
    if (secret) list.push({pivot: [0,0], ...pretend(secret)});
    for (const {layers, except = [], sway = 0, rise = 0, every, pivot, tillEnding} of piece.idle||[]) {
      if (tillEnding && endedAt<Infinity) continue;
      if (layers ? !layers.includes(name) : except.includes(name)) continue;
      const wave = 2*PI*now/every;
      list.push({pivot, turn: sway*sin(wave), dy: rise*cos(wave)});
    }
    const who = ownerOf(piece,name), shade = who ? null : piece.characters.find(item => item.shadow===name);
    if (who) list.push(...living(who));
    if (settled(crowd.get(shade?.id))) list.push({pivot: [0,0], dx: shade.later.to[0], dy: shade.later.to[1]});
    if (shade?.stroll) {const s = strolled(crowd.get(shade.id));list.push({pivot: [0,0], dx: s.dx, dy: s.dy})}
    const wheel = piece.travels?.wheels?.find(item => item.layer===name);
    if (wheel) list.push({pivot: wheel.pivot, turn: ((whereabouts(piece).x-piece.x)/(wheel.r*piece.scale))%(2*PI)});
    list.push(...habits(piece,name));
    for (const [move, {length, steps}] of Object.entries(piece.moves)) {
      const age = now-playing.get(key(piece,move));
      if (!(age<length)) continue;
      for (const step of steps) {
        const u = (age-step.at)/step.for;
        if (u>0 && u<1 && step.layers.includes(name)) list.push({pivot: step.pivot, ...sceneMoves[step.do](u,step.amount)});
      }
    }
    // A lid also goes along with whatever it is fixed to.
    const lid = coverOf(piece,name);
    if (lid) {
      const layer = piece.layers.find(item => item.id===name);
      list.push({pivot: [layer.x+layer.width/2,layer.y+layer.height], ...sceneLife.lid(openedFor(lid.id),now,piece.finds.indexOf(lid)+piece.x*.01)});
    }
    return list;
  }
  function moved(list, [x, y]) {
    for (const {pivot: [px, py], dx = 0, dy = 0, turn = 0, lean = 0, wide = 1, tall = 1} of [...list].reverse()) {
      const b = (y-py)*tall, a = (x-px)*wide-lean*b;
      x = px+dx+a*cos(turn)-b*sin(turn);y = py+dy+a*sin(turn)+b*cos(turn);
    }
    return [x,y];
  }
  // A tie keeps both ends of a painted string where they belong.
  function tie(piece, {from, to, start, follow, thin}) {
    const a = moved(motions(piece,start),from), b = moved(motions(piece,follow),to);
    const angle = ([x, y], [u, v]) => Math.atan2(v-y,u-x), long = ([x, y], [u, v]) => Math.hypot(u-x,v-y);
    const size = long(a,b)/long(from,to);
    return [{pivot: from, dx: a[0]-from[0], dy: a[1]-from[1], turn: angle(a,b)-angle(from,to), wide: thin ? 1 : size, tall: size}];
  }
  // What a move leaves behind: {layer, at, on}. The last word on a layer counts.
  // One that goes `with` another layer only comes when that one has come.
  const keepsOf = piece => piece.keeps ||= Object.entries(piece.moves).reduce((all, [move, {keep = []}]) => {
    for (const item of keep) all.set(item.layer,[...all.get(item.layer)||[],{...item, move}]);
    return all;
  },new Map());
  function kept(piece, name) {
    let last = -Infinity, on;
    for (const item of keepsOf(piece).get(name)||[]) {
      const at = playing.get(key(piece,item.move))+item.at;
      if (at<=now && at>last && (!item.with || kept(piece,item.with))) {last = at;on = item.on}
    }
    return on;
  }
  // Is this stretch {at, for} of a move going on right now? One that goes `with` some
  // layers needs one of them to have come, and `without` needs none of them.
  const came = (piece, names) => [names].flat().some(name => kept(piece,name));
  const during = (piece, move, item) => {
    const age = now-playing.get(key(piece,move));
    return age>=item.at && age<item.at+item.for && (!item.with || came(piece,item.with)) && !(item.without && came(piece,item.without));
  };
  function shown(piece, layer) {
    if (piece.popups) {
      if (still) {
        const last = turned.get(piece.popups.book) || piece.popups.first;
        if (last && piece.popups.scenes[last]) {
          if (layer.id === piece.popups.closed) return false;
          if (layer.id === piece.popups.open) return true;
          if (piece.popups.scenes[last].includes(layer.id)) return true;
          if (piece.popups.friends?.[last] === layer.id) return endedAt < Infinity;
          if (Object.values(piece.popups.scenes).some(list => list.includes(layer.id))) return false;
          if (Object.values(piece.popups.friends || {}).includes(layer.id)) return false;
        }
      } else if (endedAt < Infinity && piece.popups.friends) {
        for (const [m, friendLayer] of Object.entries(piece.popups.friends)) {
          if (friendLayer === layer.id) {
            const age = now - (playing.get(key(piece, m)) ?? -Infinity);
            const move = piece.moves[m];
            if (move && age >= 0.5 && age < move.length - 0.8) return true;
          }
        }
      }
    }
    // A move may put anything away, even an open lid.
    for (const [move, {hide = []}] of Object.entries(piece.moves)) if (hide.some(item => item.layer===layer.id && !(still && item.turning) && during(piece,move,item))) return false;
    if (piece.finds.some(item => item.taken && item.layer===layer.id && collected.has(item.id))) return false;
    // What the ending leaves behind.
    if (now-endedAt>=piece.lasting?.[layer.id]) return true;
    // Some hiding places close again behind their find.
    const spent = coverOf(piece,layer.id), age = spent?.cover.shuts && openedFor(spent.id);
    if (age>=spent?.cover.shuts && age<Infinity) return layer.id===spent.cover.closed;
    const lid = coverOf(piece,layer.id);
    const placed = finds.find(item => item.set===layer.id); // A prize that is put down where it belongs.
    if (placed) return openedFor(placed.id)<Infinity && openedFor(placed.id)>=FLY;
    if (lid) return (layer.id===lid.cover.open)===(openedFor(lid.id)<Infinity && openedFor(lid.id)>=.2);
    // The picture of a hidden find is only shown by its hiding place.
    if (piece.finds.some(item => item.cover && item.layer===layer.id)) return false;
    const secret = secretOf(piece,layer.id), who = ownerOf(piece,layer.id);
    if (secret) return secretNow(secret).show===layer.id;
    if (settled(who)) return who.later.layers.includes(layer.id);
    for (const [move, {show = []}] of Object.entries(piece.moves))
      if (show.some(item => item.layer===layer.id && !(still && item.turning) && during(piece,move,item))) return true;
    return kept(piece,layer.id) ?? (layer.visible!==false && !(piece.hidden||[]).includes(layer.id));
  }
  // The small things a guest does again and again without being asked. They make
  // room while something they were tapped for is playing.
  function habits(piece, name) {
    const list = [];
    for (const {habit, layers} of piece.characters) {
      if (!habit?.steps.some(step => step.layers.includes(name))) continue;
      // Somebody may get eager when one find is the last one left.
      const {eager} = habit;
      let calm = 1;
      for (const [move, {length, steps}] of Object.entries(piece.moves)) {
        const age = now-playing.get(key(piece,move));
        if (!(age<length+.5) || !steps.some(step => step.layers.some(id => layers.includes(id)))) continue;
        calm = min(calm,max(1-age/.2,(age-length)/.5,0));
      }
      if (eager && !collected.has(eager.find) && collected.size===finds.length-1) calm *= eager.times;
      const at = (now+habit.every-(habit.first||0))%habit.every;
      for (const step of habit.steps) {
        const u = (at-step.at)/step.for;
        if (!(calm>0 && u>0 && u<1 && step.layers.includes(name))) continue;
        const {dx = 0, dy = 0, turn = 0, lean = 0, wide = 1, tall = 1} = sceneMoves[step.do](u,step.amount);
        list.push({pivot: step.pivot, dx: dx*calm, dy: dy*calm, turn: turn*calm, lean: lean*calm, wide: 1+(wide-1)*calm, tall: 1+(tall-1)*calm});
      }
    }
    return list;
  }
  function outline(c, item) {
    c.beginPath();
    if (item.shape) item.shape.forEach(([x, y], i) => c[i?'lineTo':'moveTo'](x,y));
    else c.ellipse(item.cut[0]+item.cut[2]/2,item.cut[1]+item.cut[3]/2,item.cut[2]/2,item.cut[3]/2,0,0,2*PI);
    c.closePath();
  }
  // Part of a layer, copied to a box in artboard coordinates.
  function copy(c, piece, name, [x, y, w, h], [tx, ty, tw, th]) {
    const layer = piece.layers.find(item => item.id===name), k = sceneParts.grain(piece,layer);
    c.drawImage(layer.picture,(x-layer.x)*k,(y-layer.y)*k,w*k,h*k,tx,ty,tw,th);
  }
  // Skip what is out of view, with room for things that swing into it.
  const visible = (piece, {x, y, width, height}, view) => {
    if (!view) return true;
    const [left, top] = place(piece,[x,y]), room = 60;
    return left<view.right+room && left+width*piece.scale>view.left-room && top<view.bottom+room && top+height*piece.scale>view.top-room;
  };
  const steps = (c, list) => {
    for (const {pivot: [x, y], dx = 0, dy = 0, turn = 0, lean = 0, wide = 1, tall = 1, alpha = 1} of list) {
      if (alpha!==1) c.globalAlpha *= alpha;
      c.translate(x+dx,y+dy);c.rotate(turn);if (lean) c.transform(1,0,-lean,1,0,0);c.scale(wide,tall);c.translate(-x,-y);
    }
  };
  // A soft limb shows the nearest bent pose and turns the last bit as one piece.
  function drawLayer(c, layer, turn) {
    if (!layer.bend || !turn) {c.drawImage(layer.picture,layer.x,layer.y,layer.width,layer.height);return}
    const {bend: {pivot: [x, y]}, poses, k} = layer;
    c.save();c.translate(x,y);
    if (!poses) {c.rotate(turn);c.translate(-x,-y);c.drawImage(layer.picture,layer.x,layer.y,layer.width,layer.height);c.restore();return}
    const first = poses[0].angle, last = poses[poses.length-1].angle;
    const pose = poses[max(0,min(poses.length-1,Math.round((turn-first)/(last-first)*(poses.length-1))))];
    c.rotate(turn-pose.angle);c.translate(-x,-y);
    c.drawImage(pose.picture,layer.x+pose.left/k,layer.y+pose.top/k,pose.picture.width/k,pose.picture.height/k);c.restore();
  }
  const bending = (piece, layer) => still || !layer.bend ? 0 : sceneLife.swing(now,layer.bend,layer.bend.pivot[0]+piece.x,lively(ownerOf(piece,layer.id)));
  // ground: true paints only the floor and walls, false only what stands on them.
  function drawPiece(c, piece, view, ground) {
    if (!piece.layers) return;
    const spot = whereabouts(piece);
    if (spot.away) return;
    const here = view && {left: view.left-spot.x+piece.x, right: view.right-spot.x+piece.x, top: view.top-spot.y+piece.y, bottom: view.bottom-spot.y+piece.y};
    c.save();c.translate(spot.x,spot.y);c.scale(piece.scale,piece.scale);
    // A new part fades in over the soft picture.
    if (piece.since!==undefined && !still && now-piece.since<.3) c.globalAlpha = clamp((now-piece.since)/.3);
    // Something that moves may be in view while its own place is not.
    const busy = Object.entries(piece.moves).some(([name, {length}]) => now-playing.get(key(piece,name))<length);
    for (const layer of piece.layers) {
      if (!layer.ground===ground) continue;
      const who = ownerOf(piece,layer.id);
      if (!shown(piece,layer) || !(busy && !layer.ground) && !visible(piece,who?.stroll ? wander(layer,who) : layer,here)) continue;
      const string = piece.ties?.find(item => item.layer===layer.id);
      c.save();
      // Something seen through a window or inside a frame never leaves it.
      const frame = piece.frames?.find(item => item.layers.includes(layer.id));
      if (frame) {c.beginPath();c.rect(frame.x,frame.y,frame.width,frame.height);c.clip()}
      steps(c,string ? tie(piece,string) : motions(piece,layer.id));
      const dim = secretOf(piece,layer.id) && secretNow(secretOf(piece,layer.id)).tap?.dim;
      if (dim) c.globalAlpha *= 1-dim; // Deeper in the dark of the shelf.
      drawLayer(c,layer,bending(piece,layer));
      // A find that has been taken leaves what was around it.
      for (const item of piece.finds) {
        if (item.layer!==layer.id || !item.fill || !collected.has(item.id)) continue;
        c.save();outline(c,item);c.clip();copy(c,piece,item.layer,item.fill,item.cut);c.restore();
      }
      if (who?.last===layer.id) held(c,who);
      c.restore();
      if (wear && who?.wears && now-endedAt>=wear.at && topmost(piece,who,layer)) dressed(c,piece,who);
      const lid = coverOf(piece,layer.id);
      if (lid?.cover.stays && lid.cover.open===layer.id) peek(c,finds.find(item => item.id===lid.id));
    }
    if (!ground) for (const puff of piece.steam||[]) steam(c,piece,puff,spot,here);
    c.restore();
  }
  const wander = (layer, who) => {const s = strolled(who);return {x: layer.x+s.dx, y: layer.y+s.dy, width: layer.width, height: layer.height}};
  // The same few wisps, over and over: always, on the move, or while a move plays.
  function steam(c, piece, {x, y, size, high = size*3, wide = size*.6, every = 2.2, count = 3, when}, spot, here) {
    if (still || !visible(piece,{x: x-size*2, y: y-high-size*2, width: size*4, height: high+size*4},here)) return;
    const age = when && when!=='moving' ? now-playing.get(key(piece,when)) : 0;
    if (when==='moving' ? !spot.moving : when && !(age<piece.moves[when].length)) return;
    const alpha = c.globalAlpha, fade = when && when!=='moving' ? min(1,4*age,3*(piece.moves[when].length-age)) : 1;
    for (let i=0;i<count;i++) {
      const t = now/every+i/count, u = t%1, n = floor(t)*7+i*3, r = size*(.7+(n*29%7)/10), w = r*(1+u), h = r*(2.1+1.1*u);
      c.save();c.translate(x+wide*sin(n*2.4+2.6*u)*(.3+u*.7),y-high*u);c.rotate(.16*sin(3*u+n));c.scale(n%2 ? 1 : -1,1);
      c.globalAlpha = alpha*fade*.95*min(1,5*u,2.4*(1-u));c.drawImage(wisp,-w/2,-h*.6,w,h);c.restore();
    }
  }
  function heart(c, x, y, r, alpha) {
    c.save();c.translate(x,y);c.scale(r,r);c.globalAlpha = alpha;
    c.beginPath();c.moveTo(0,.8);c.bezierCurveTo(-1.5,-.3,-.7,-1.2,0,-.45);c.bezierCurveTo(.7,-1.2,1.5,-.3,0,.8);
    c.fillStyle = '#ed7470';c.fill();c.lineWidth = .16;c.strokeStyle = '#8f3f2c';c.stroke();c.restore();
  }
  function cheer(x, y, count, late = 0) {
    if (!still) for (let i=0;i<count;i++) hearts.push({x: x+(i-(count-1)/2)*26, y, start: now+late+i*.07, r: 9+i%3*3});
  }

  const turned = new Map(); // What a toy or guest with turns did last.
  // The next of their turns, or null while the last one still plays.
  function next({id, turns, piece}) {
    const last = turned.get(id);
    if (last && !(still && data.lights?.shows?.[key(piece,last)]) && now-playing.get(key(piece,last))<piece.moves[last].length) return null;
    turned.set(id,turns[(turns.indexOf(last)+1)%turns.length]);
    return turned.get(id);
  }
  // The story steps that finds bring. They play in order, so an early one waits.
  const story = data.steps||[];
  let told = 0, telling = -Infinity;
  function tell(already) {
    for (;told<story.length && collected.has(story[told].find);told++) {
      const {piece, move} = story[told], start = already ? 100*told-2e6 : max(now,telling);
      playing.set(key({id: piece},move),start);
      // Steps that waited for this one come after it, not together with it.
      telling = start+pieces.find(item => item.id===piece).moves[move].length;
    }
  }
  const allTold = () => story.forEach(({piece, move}, i) => playing.set(key({id: piece},move),100*i-2e6));
  // The ending has been and gone, but what it changed is still there.
  function after() {
    allTold();
    for (const {at = 0, piece, move} of [data.ending,...data.ending.then||[]])
      if (pieces.find(item => item.id===piece).moves[move].keep) playing.set(piece+'/'+move,at-1e6);
  }

  // A toy that goes there and back is put back first.
  function calm() {
    const toy = toys.find(item => item.id===data.ending.calm), last = toy && turned.get(toy.id), i = last ? toy.turns.indexOf(last) : 1;
    if (i%2===0) {
      const home = toy.turns[i+1];
      playing.set(key(toy.piece,home),max(now,playing.get(key(toy.piece,last))+toy.piece.moves[last].length));turned.set(toy.id,home);
      for (const go of toy.piece.moves[home].then||[]) playing.set(key({id: go.piece},go.move),playing.get(key(toy.piece,home))+go.at);
    }
  }

  // -- Evening ----------------------------------------------------------------
  // The ending may turn the day into a blue evening that stays. A beam goes round
  // once, slowly, and everyone it touches gets a small lantern. Without a beam the
  // lanterns come on by themselves, first the ones near `from`.
  const {dusk} = data.ending, lights = data.lights, glow = (dusk || lights) && halo();
  function halo() {
    const picture = createCanvas(128,128), c = picture.getContext('2d'), light = c.createRadialGradient(64,64,0,64,64,64);
    for (const [at, a] of [[0,.9],[.25,.5],[.6,.14],[1,0]]) light.addColorStop(at,'rgba(255,214,130,'+a+')');
    c.fillStyle = light;c.fillRect(0,0,128,128);
    return picture;
  }
  function evening(c) {
    const age = now-endedAt, level = ease((age-dusk.at)/dusk.for), {width: W, height: H} = data.size, {beam} = dusk;
    if (!(level>0)) return;
    const shine = (x, y, r, a) => {c.globalAlpha = a;c.drawImage(glow,x-r,y-r,2*r,2*r)};
    c.save();c.globalCompositeOperation = 'multiply';c.globalAlpha = level;c.fillStyle = dusk.color;c.fillRect(0,-(data.sky?.height||0)-1,W,H+(data.sky?.height||0)+2);
    const lit = [], spread = beam || dusk.lantern;
    for (const item of characters) {
      if (item.lantern===false) continue;
      const [x, y] = item.lantern ? place(item.piece,item.lantern) : [item.x+item.r*.8,place(item.piece,item.feet||item.below)[1]-4];
      const far = beam ? (Math.atan2(y-beam.y,x-beam.x)-beam.from)/(beam.to-beam.from) : hypot(x-spread.from[0],y-spread.from[1])/hypot(W,H);
      const u = clamp((age-spread.at-spread.for*far)/.5);
      if (u>0) lit.push([x,y,1+2.2*(u-1)**3+1.2*(u-1)**2]);
    }
    c.globalCompositeOperation = 'lighter';
    for (const {x, y, r, at = dusk.at, off = []} of dusk.lights) if (!off.some(item => age>=item.at && age<item.at+item.for)) shine(x,y,r*(still ? 1 : 1+.03*sin(1.7*now+x)),ease((age-at)/dusk.for));
    for (const [x, y, k] of lit) shine(x,y-dusk.lantern.size*.4,(dusk.lantern.glow||dusk.lantern.size*2.3)*k,.75);
    const v = beam ? (age-beam.at)/beam.for : 0;
    if (v>0 && v<1 && !still) {
      const angle = beam.from+(beam.to-beam.from)*v, light = c.createLinearGradient(0,0,beam.length,0);
      light.addColorStop(0,'rgba(255,226,150,.42)');light.addColorStop(.55,'rgba(255,226,150,.2)');light.addColorStop(1,'rgba(255,232,160,0)');
      c.save();c.globalAlpha = min(1,6*v,6*(1-v));c.translate(beam.x,beam.y);c.rotate(angle);
      for (const wide of [.05,.085]) {c.beginPath();c.moveTo(0,-14);c.lineTo(beam.length,-beam.length*wide);c.lineTo(beam.length,beam.length*wide);c.lineTo(0,14);c.closePath();c.fillStyle = light;c.fill()}
      c.restore();
    }
    c.restore();
    const {picture} = small.get(dusk.lantern.picture);
    for (const [x, y, k] of lit) {const h = dusk.lantern.size*k, w = h*picture.width/picture.height;c.drawImage(picture,x-w/2,y-h,w,h)}
  }

  // -- Light pictures ---------------------------------------------------------
  // One painted dot draws a whole picture in the sky, with one missing spot
  // until the ending fills it. Without motion, the latest picture stays still.
  const lightSpan = show => show.at+show.draw+(show.hold||0)+(show.act||0)+show.leave;
  function lightActive() {
    if (!lights) return null;
    let best = null;
    for (const [id, show] of Object.entries(lights.shows)) {
      const start = playing.get(id);
      if (start===undefined) continue;
      const age = now-start;
      if (age<0) continue;
      if (!still && (age<show.at || age>=lightSpan(show))) continue;
      if (still && (show.ending ? age>=lightSpan(show) : endedAt<Infinity && start<endedAt)) continue;
      if (!best || start>best.start) best = {id, show, start, age};
    }
    return best;
  }
  const lightBusy = () => !!lights && !still && Object.entries(lights.shows).some(([id, show]) => {
    if (show.ending) return false;
    const start = playing.get(id);
    return start!==undefined && now-start>=0 && now-start<lightSpan(show);
  });
  function dotShift(kind, x, y, group, v, cx, cy, i) {
    if (kind==='swim') {
      if (group===1) return [(x-cx)*.4*v+16*sin(3*PI*v+i),-70*arc(v)+26*v*v];
      return [76*sin(PI*v)-20*v,12*sin(2*PI*v+(x-cx)*.018)];
    }
    if (kind==='stretch') {
      if (group===1) return [64*arc(v),-16*arc(v)];
      return [0,-26*arc(v)*max(0,1-Math.abs(x-cx)/130)];
    }
    if (kind==='wave') {
      if (group===1) return [18*sin(4*PI*v)*arc(v),-14*arc(v)];
      return [0,20*arc(v)];
    }
    if (kind==='puff') {
      if (group===1) {const lv = clamp(v*1.18-.18);return [80*sin(2*PI*lv)-34*(1-v)*arc(v),-18*sin(4*PI*lv)-10*Math.abs(sin(6*PI*v))]}
      return [80*sin(2*PI*v),-18*sin(4*PI*v)];
    }
    if (kind==='mix') return group===1 ? [54*v,14*sin(4*PI*v+i*.2)] : [0,-16*Math.abs(sin(3*PI*v))];
    if (kind==='yawn') return group===1 ? [(x-cx)*.25*arc(v),(y>cy ? 26 : -16)*arc(v)] : [0,-8*arc(v)];
    if (kind==='beat') {const k = .09*Math.pow(max(0,sin(2*PI*v)),2);return [(x-cx)*k,(y-cy)*k]}
    return [0,0];
  }
  function lightPicture(c) {
    const active = lightActive();
    if (!active) return;
    const {show, age} = active, {picture} = small.get(lights.picture), size = lights.size, haloR = lights.glow || size*1.8;
    const [fx, fy] = lights.from, bump = lights.bump, dots = show.dots;
    const filled = !!show.missing && (endedAt<Infinity || (show.fillAt!==undefined && age>=show.fillAt));
    const paintDot = (x, y, a, extra = 1) => {
      if (!(a>.005)) return;
      const r = haloR*extra, s = size*extra;
      c.save();c.globalCompositeOperation = 'lighter';c.globalAlpha = a*.75;c.drawImage(glow,x-r,y-r,2*r,2*r);c.restore();
      c.save();c.globalAlpha = a;c.drawImage(picture,x-s/2,y-s/2,s,s);c.restore();
    };
    if (still) {
      for (const [x, y] of dots) paintDot(x,y,1);
      if (filled) paintDot(show.missing[0],show.missing[1],1,1.15);
      return;
    }
    const t0 = show.at, t1 = t0+show.draw, t2 = t1+(show.hold||0), t3 = t2+(show.act||0);
    const cx = dots.reduce((sum, p) => sum+p[0],0)/dots.length, cy = dots.reduce((sum, p) => sum+p[1],0)/dots.length;
    const v = show.act ? clamp((age-t2)/show.act) : 0;
    const w = age>t3 ? ease((age-t3)/show.leave) : 0;
    const aIn = ease((age-t0)/max(1,show.draw*.75)), aOut = age>t3 ? 1-ease((age-t3)/show.leave) : 1;
    const list = filled ? [...dots,[show.missing[0],show.missing[1],9]] : dots;
    const noses = show.scatter ? characters.map(item => {const [gx, gy] = standing(item.id);return [gx,gy-item.r*.5]}) : null;
    for (let i = 0; i<list.length; i++) {
      const [tx, ty, group = 0] = list[i], isGap = group===9;
      let x = tx, y = ty, a = min(aIn,aOut);
      if (isGap && show.fillAt!==undefined) {
        const [bx, by] = bump || [fx,fy], u = ease((age-show.fillAt)/1);
        a = min(u,aOut);
        if (u<1) {x = bx+(tx-bx)*u;y = by+(ty-by)*u-40*arc(u)}
      } else if (age<t1) {
        const start = t0+show.draw*.35*(i/max(1,list.length-1)), u = ease((age-start)/max(.2,show.draw*.65));
        x = fx+(tx-fx)*u;y = fy+(ty-fy)*u-45*arc(u);a = min(a,u);
      }
      if (age>=t1 && age<t3 && !(isGap && show.fillAt!==undefined && age<show.fillAt+1)) {
        const [dx, dy] = age>=t2 ? dotShift(show.motion,tx,ty,group,v,cx,cy,i) : [0,0];
        x = tx+dx+2.5*sin(2*now+i);y = ty+dy+2.5*cos(1.7*now+i);
      } else if (age>=t3) {
        if (noses) {
          const [nx, ny] = noses[i%noses.length];
          x = tx+(nx-tx)*w+14*sin(3*w+i);y = ty+(ny-ty)*w-24*arc(w);
        } else if (i===0 && bump) {
          const p = w<.5 ? [tx,ty,bump[0],bump[1],w*2] : [bump[0],bump[1],fx,fy,(w-.5)*2];
          x = p[0]+(p[2]-p[0])*p[4];y = p[1]+(p[3]-p[1])*p[4]-22*arc(p[4]);
        } else {
          x = tx+(fx-tx)*w;y = ty+(fy-ty)*w-30*arc(w);
        }
      }
      paintDot(x,y,a,isGap ? 1.15 : 1);
    }
  }

  // -- Dressed up -------------------------------------------------------------
  // The ending may put the same small thing on every head, and it stays there. It
  // goes along with the first of the guest's layers that is there right now. A tap
  // on that guest takes it off again.
  const {wear} = data.ending;
  function dressed(c, piece, who) {
    const off = taps.get(who.id)>=endedAt+wear.at ? now-taps.get(who.id) : 0;
    const u = Math.min(clamp((now-endedAt-wear.at-(still ? 0 : who.beat%.5))/.45),off && still ? 0 : 1-off/.3), [x, y, turn = 0, size = 1] = who.wears;
    if (!(u>0)) return;
    const {picture} = small.get(wear.picture), h = wear.size*size*(1+2.7*(u-1)**3+1.7*(u-1)**2), w = h*picture.width/picture.height;
    c.save();steps(c,motions(piece,who.layers.find(id => shown(piece,piece.layers.find(layer => layer.id===id)))));
    c.translate(x,y);c.rotate(turn);c.drawImage(picture,-w/2,-h,w,h);c.restore();
  }
  const topmost = (piece, who, layer) => piece.layers.filter(item => who.layers.includes(item.id) && shown(piece,item)).pop()===layer;

  let trip = null; // Something far away that a toy has started, and is worth following.
  const landing = []; // Prizes in the air, and who is waiting for them.
  const scene = {
    draw(c, time, state, view) {
      now = time;
      if (state.stage<tasks.length) endedAt = Infinity;
      else if (endedAt===Infinity) endedAt = state.endingAt>=0 && time-state.endingAt<1 ? state.endingAt : -Infinity;
      if (state.endingAt===-1 || state.stage<tasks.length) ended = false; // A saved ending is long before that.
      else if (!ended) {
        ended = true;
        if (time-state.endingAt<1) {
          const {piece, move, hearts: spots = [], call: guest} = data.ending;
          if (telling>now) allTold(); // The ending does not wait for steps that still wait.
          if (guest) call(pieces.find(item => item.id===guest));
          play(pieces.find(item => item.id===piece),move);
          for (const spot of spots) cheer(...place(pieces.find(item => item.id===piece),spot),5,spot[2]);
          for (const next of data.ending.then||[]) playing.set(key({id: next.piece},next.move),now+next.at);
        } else after();
        calm();
      }
      if (wantParty && finds.every(item => scene.exchangeStage(item.id)==='done')) {
        wantParty = false;
        if (!still) {
          partyAt = now;
          const from = partyCenter(), by = characters.map(item => standing(item.id)).sort((a, b) => hypot(a[0]-from.x,a[1]-from.y)-hypot(b[0]-from.x,b[1]-from.y));
          for (const [x, y] of by.slice(0,8)) cheer(x,y-40,3);
        }
      }
      if (stream) {
        stream.look(view || {left: 0, top: 0, right: data.size.width, bottom: data.size.height},now,view||{});
        c.drawImage(images.source,0,0,data.size.width,data.size.height);
      }
      alone();
      for (const ground of [true,false]) for (const piece of pieces) drawPiece(c,piece,view,ground);
      flying(c);rolling(c);
      if (dusk) evening(c);
      if (lights) lightPicture(c);
      for (const h of hearts) {
        const v = (now-h.start)/1.3;
        if (v>0 && v<1) heart(c,h.x+7*sin(5*v+h.r),h.y-70*v,h.r*Math.min(1,5*v),1-v*v);
      }
      while (hearts.length && now-hearts[0].start>1.4) hearts.shift();
      while (landing.length && now>=landing[0].at) {
        const {id, glad} = landing.shift(), [x, y] = standing(id);
        scene.fire(id,x,y,now,true,glad);
      }
    },
    fire(id, x, y, time, big, move) {
      now = time;
      const item = characters.find(guest => guest.id===id);
      if (item) play(pieceOf(item),move || (item.turns ? next(item) : item.tap));
      if (item && tapAge(id)>1) taps.set(id,now);
      if (item && big) cheer(x,y-20,3);
      if (item?.loves && !big) cheer(...place(item.piece,item.loves),3);
    },
    playToy(toy, time) {
      // Some toys have something new every time, and then start again.
      if (toy.turns) {
        now = time;
        const move = next(toy);
        if (!move) {if (toy.busy) play(pieceOf(toy),toy.busy);return}
        toy = {...toy, move};
      }
      now = time;play(pieceOf(toy),toy.move);
      if (toy.relay) pass(data.relays[toy.relay],toy.move);
      // Several to call take turns with the moves.
      const guest = Array.isArray(toy.calls) ? toy.calls[toy.turns.indexOf(toy.move)] : toy.calls;
      if (guest) call(pieces.find(piece => piece.id===guest));
      if (toy.look) trip = {start: now, look: toy.look, length: toy.look[toy.look.length-1].at};
    },
    toyActive: id => {const toy = data.pieces.flatMap(piece => (piece.toys||[]).map(item => ({...item,piece}))).find(item => item.id===id);
      return (toy.turns||[toy.move]).some(move => now-playing.get(key(toy.piece,move))<toy.piece.moves[move].length)},
    // One more tap on something that pretends. True when its treasure comes out.
    openSurprise(item, time, already) {
      now = time;
      const {step, age} = secretNow(item), last = item.taps.length;
      if (already) {secrets.set(item.id,{step: last, at: -Infinity});return false}
      if (step===last) {if (age>=item.prize.at) play(pieceOf(item),item.again);return false}
      if (step && age<.5) return false; // A nervous double tap counts once.
      secrets.set(item.id,{step: step+1, at: now});
      play(pieceOf(item),item.taps[step].move);
      if (step+1<last) return false;
      cheer(item.x,item.y-40,5);
      return true;
    },
    quiet(on) {still = on;if (on) {hearts.length = landing.length = 0;partyAt = -99;trip = null}},
    // Something may only be there while a layer of its piece is.
    awake(item) {const piece = item.needs && pieceOf(item);return !piece || shown(piece,piece.layers.find(layer => layer.id===item.needs))},
    // Shows what a hint points at: plays the toy that brings it out, if it is hidden now.
    uncover(item, time) {if (item.by && !this.awake(item)) this.playToy(toys.find(toy => toy.id===item.by),time)},
    // What is said for a find that moves the story on, or that has to wait its turn.
    stepLine(id) {const i = story.findIndex(step => step.find===id);return i<0 ? undefined : i<told ? story[told-1].line : data.waits},
    reset() {trip = null;told = 0;telling = -Infinity;turned.clear();playing.clear();beats.clear();secrets.clear();endedAt = Infinity;collected.clear();taps.clear();called.clear();hearts.length = landing.length = 0;ended = wantParty = false;partyAt = -99;},
    center: guest => crowd.has(guest[0]) ? standing(guest[0]) : [guest[1],guest[2]],
    findCenter: item => [item.x,item.y],
    startExchange(id, already) {
      collected.set(id,already ? -9 : now);
      tell(already);
      if (already) return;
      const item = finds.find(find => find.id===id);
      if (data.party && collected.size===finds.length) wantParty = true;
      // Whoever misses it is glad when it comes home, not before.
      if (!item.cover || item.cover.stays) scene.fire(item.reaction,item.x,item.y,now,true,item.glad);
      else if (still) return;
      else landing.push({id: item.reaction, glad: item.glad, at: now+FLY});
    },
    exchangeStage(id) {
      if (!collected.has(id)) return 'waiting';
      const {cover} = finds.find(item => item.id===id), age = now-collected.get(id);
      const waitToy = data.ending?.waitToy;
      const busy = (waitToy && scene.toyActive(waitToy)) || lightBusy();
      if (!cover) return age<1.5 || (collected.size===finds.length && busy) ? 'thanks' : 'done';
      const thanks = cover.stays ? .9 : FLY+.25, end = cover.stays ? 2.5 : HOME;
      return still || age>=end ? 'done' : age>=thanks ? 'thanks' : 'playing';
    },
    // One tap opens and collects, so an older save has nothing left to open.
    openFind() {},
    // Where a planned camera path is after so many seconds.
    follow: (stops, elapsed) => sceneLife.look(stops,elapsed,id => {
      const guest = crowd.has(id) && standing(id), piece = !guest && pieces.find(item => item.id===id), spot = piece && whereabouts(piece);
      return guest ? {x: guest[0], y: guest[1]} : {x: spot.x+piece.set.width*piece.scale/2, y: spot.y+piece.set.height*piece.scale/2};
    }),
    // The party for the last find leads the camera until the player takes over.
    get celebrating() {return !!data.party && !still && (wantParty || now-partyAt<data.party.duration)},
    // The way to something a toy has started, and how long that takes.
    tripView: time => trip && !still && time-trip.start<trip.length ? scene.follow(trip.look,time-trip.start) : null,
    partyView: time => data.party && !still && time-partyAt<data.party.duration ? scene.follow(data.party.look,time-partyAt) : null,
    // Everything that was found parades across the screen in a shower of confetti.
    drawOverlay(c, time, W, H) {
      const age = time-partyAt;
      if (!data.party || still || age<0 || age>data.party.duration) return;
      const size = max(44,min(84,W*.1)), gap = (data.party.duration-3.4)/finds.length;
      finds.forEach((item, i) => {
        const v = (age-i*gap)/3.2;
        if (v<=0 || v>=1) return;
        c.save();c.translate((v*1.3-.15)*W,H*(.22+.5*(i*.618%1))+22*sin(5*age+i));c.rotate(.2*cos(5*age+i));scene.icon(c,item.id,0,0,size);c.restore();
      });
      for (let i=0;i<46;i++) {
        const v = age*.3+(i*.37%1)-.35;
        if (v<0 || v>1) continue;
        c.save();c.translate((i*.618%1)*W+18*sin(4*v+i),v*H*1.1-20);c.rotate(7*v+i);
        c.fillStyle = ['#f58aa0','#ffd25e','#fff6de','#7fc7e8','#f2714f'][i%5];c.strokeStyle = '#8f5a34';c.lineWidth = 1.2;
        c.beginPath();c.rect(-5,-3.5,10,7);c.fill();c.stroke();c.restore();
      }
    },
    // For a world in parts: resolves when the first view is sharp.
    ...(stream && {ready: view => stream.ready(view,now)}),
    get memory() {return stream && {always, parts: stream.memory.used, peak: always+stream.memory.peak, limit: sceneParts.limits.screen, loaded: stream.loaded, waiting: stream.waiting}},
    // One guest alone, on their own artboard, for the pink check: limbs at one end
    // of their swing (-1 or 1), or a move part of the way through. With whole, the
    // name of the body's layer, the guest at rest moves the way the body does.
    portrait(c, id, {swing = 0, move = null, at = 0, whole = null} = {}) {
      const who = crowd.get(id), piece = pieces.find(item => item.id===who.piece.id), before = [now,still,new Map(playing)];
      still = false;playing.clear();
      if (move) {now = 0;playing.set(key(piece,move),-at)}
      const only = move==='habit' ? who.habit.steps : move ? piece.moves[move].steps : []; // A habit is checked like a move.
      for (const layer of piece.layers) {
        if (move && (piece.moves[move]?.hide||[]).some(item => item.layer===layer.id && during(piece,move,item))) continue;
        if (!who.layers.includes(layer.id) || !(shown(piece,layer) || only.some(step => step.layers.includes(layer.id) && layer.visible!==false && kept(piece,layer.id)!==false))) continue;
        const like = whole || layer.id;
        c.save();
        for (const step of only) {
          const u = (at-step.at)/step.for;
          if (u>0 && u<1 && step.layers.includes(like)) steps(c,[{pivot: step.pivot, ...sceneMoves[step.do](u,step.amount)}]);
        }
        // Whatever rocks as one stiff piece is checked at both ends too.
        for (const {layers, except = [], sway = 0, pivot} of piece.idle||[]) if (swing && sway && (layers ? layers.includes(like) : !except.includes(like)))
          steps(c,[{pivot, turn: sway*swing}]);
        const {bend} = layer;
        drawLayer(c,layer,bend && !whole ? bend.swing*1.5*(swing+(swing ? bend.side||0 : 0)) : 0);
        c.restore();
      }
      now = before[0];still = before[1];playing.clear();for (const [k, v] of before[2]) playing.set(k,v);
    },
    icon(c, id, x, y, size) {
      const find = finds.find(item => item.id===id), item = find || characters.find(guest => guest.id===id);
      if (!item) return;
      const own = small.get(id);
      if (own) {
        const k = size/Math.max(own.width,own.height);
        c.drawImage(own.picture,x-own.width*k/2,y-own.height*k/2,own.width*k,own.height*k);return;
      }
      if (find?.cover) {c.save();c.translate(x,y);treasure(c,find,size);c.restore();return}
      const piece = pieceOf(item), [left, top, w, h] = find ? item.cut : item.face;
      const k = size/Math.max(w,h);
      c.save();c.translate(x-k*w/2,y-k*h/2);c.scale(k,k);c.translate(-left,-top);
      if (find) {outline(c,item);c.clip();copy(c,piece,item.layer,item.cut,item.cut)}
      else {
        c.beginPath();c.ellipse(left+w/2,top+h/2,w/2,h/2,0,0,2*PI);c.clip();
        for (const layer of piece.layers) if (item.layers.includes(layer.id) && layer.visible!==false) c.drawImage(layer.picture,layer.x,layer.y,layer.width,layer.height);
      }
      c.restore();
    },
    // The paper clue tag. After the last task it holds the photo.
    tag(c, task) {
      c.save();
      c.fillStyle = '#ffebc9';c.strokeStyle = '#783f1c';c.lineWidth = 5;
      c.beginPath();c.moveTo(42,8);c.lineTo(306,8);c.lineTo(306,146);c.lineTo(42,146);c.lineTo(10,112);c.lineTo(10,42);c.closePath();c.fill();c.stroke();
      c.beginPath();c.arc(30,77,8,0,2*PI);c.fillStyle = '#b98352';c.fill();c.lineWidth = 3;c.stroke();
      c.fillStyle = '#783f1c';c.font = 'bold 50px Caveat';c.textAlign = 'center';c.textBaseline = 'middle';
      const [one, two] = task?.tag || ['Our','photo'];
      c.fillText(one,222,53,140);c.fillText(two,222,100,140);
      scene.icon(c,(task||tasks[tasks.length-1]).pic,100,77,104);
      c.restore();
    }
  };
  return scene;
}
