// Builds a world from plain data and painted layers, so a new scene needs no
// drawing code of its own. The format is described in docs/SCENES.md.
const layerSets = {};
function addLayers(id, set) { layerSets[id] = set; }

// Every move starts and ends at rest. u runs from 0 to 1.
const sceneMoves = (() => {
  const {PI, sin, abs} = Math;
  const ease = u => {const v = Math.min(1,Math.max(0,u));return v*v*(3-2*v)};
  const hold = u => ease(u/.22)*(1-ease((u-.74)/.26));
  return {
    hop: (u, n) => ({dy: -n*abs(sin(2*PI*u))*(1-u)}),
    nod: (u, n) => ({dy: n*abs(sin(3*PI*u))}),
    lean: (u, n) => ({turn: n*hold(u)}),
    shake: (u, n) => ({turn: n*sin(8*PI*u)*(1-u)}),
    stretch: (u, n) => ({tall: 1+n*hold(u)}),
    squash: (u, n) => {const v = n*sin(5*PI*u)*(1-u);return {tall: 1-v, wide: 1+v*.6}}
  };
})();

function addScene(data) {
  // A piece is painted on its own artboard. These put it into the world.
  const place = (piece, [x, y]) => [piece.x+x*piece.scale, piece.y+y*piece.scale];
  const lift = (piece, item) => {
    const [x, y] = place(piece,[item.x,item.y]);
    return {...item, piece, x, y, r: item.r*piece.scale,
      width: item.width*piece.scale, height: item.height*piece.scale};
  };
  const gather = key => data.pieces.flatMap(piece => (piece[key]||[]).map(item => lift(piece,item)));
  const characters = gather('characters'), toys = gather('toys');
  const finds = gather('finds').map(item => ({...item, sprite: item.id,
    exchange: {thanks: item.thanks, view: {x: item.x, y: item.y, width: 2.4*item.r, height: 2.4*item.r}}}));
  const who = id => characters.find(item => item.id===id);
  const near = (item, x, y, least = 0) => Math.hypot(x-item.x,y-item.y)<=Math.max(item.r,least);
  const tasks = data.tasks.map(task => {
    const {x, y, r} = who(task.find);
    return {chime: [67,71,74], ...task, pic: task.find, x, y, r};
  });
  // Finds and characters may name their own place. Otherwise the piece decides.
  const placeOf = item => {
    const from = who(item.pic) || item;
    return data.places.find(place => place.id===(from.place || from.piece?.place));
  };
  const art = {}, chats = {};
  for (const piece of data.pieces) {
    for (const layer of layerSets[piece.layers].layers) art[piece.id+'/'+layer.id] = layer.file;
    for (const item of piece.characters) {
      chats[item.id] = {top: place(piece,item.above), under: place(piece,item.below), more: item.says.slice(1), after: item.after};
    }
  }
  art.source = Object.values(art)[0]; // Soft colour behind the page.

  addWorld({
    ...data, art, tasks, finds, toys, chats, placeOf,
    guests: characters.map(item => [item.id,item.x,item.y,item.r,item.name,item.says[0]]),
    ending: {duration: data.ending.duration, quietStart: data.ending.duration-1.2, cues: data.ending.cues, view: () => null},
    matches: (step, x, y) => !!tasks[step] && near(tasks[step],x,y),
    findAt: (x, y, scale) => finds.find(item => near(item,x,y,Math.min(40,22/scale))) || null,
    reply: guest => guest[5],
    gone: () => false,
    opensPostcard: () => false,
    drawTag: (ctx, scene, step) => scene.tag(ctx,tasks[step]),
    build: (images, tools) => buildScene(data,{images,tasks,characters,finds,place,...tools})
  });
}

function buildScene(data, {images, tasks, characters, finds, place, createCanvas}) {
  const {PI, sin, cos} = Math;
  const playing = new Map(), collected = new Map(), hearts = [];
  let still = false, now = 0, ended = false;
  // Keep only the pixels the world shows. Artboards are painted larger. A piece
  // may ask to stay sharp when the player leans in close.
  const pieces = data.pieces.map(piece => ({...piece, grain: Math.min(1,piece.scale*(piece.sharp||1))})).map(piece => ({...piece, layers: layerSets[piece.layers].layers.map(layer => {
    const image = images[piece.id+'/'+layer.id];
    const picture = createCanvas(Math.ceil(layer.width*piece.grain),Math.ceil(layer.height*piece.grain));
    const c = picture.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(image,0,0,picture.width,picture.height);
    delete images[piece.id+'/'+layer.id];
    return {...layer, picture};
  })})).map(join);
  // Neighbouring layers that never move apart are drawn once, as one picture.
  function join(piece) {
    const alone = new Set([...piece.hidden||[], ...(piece.ties||[]).map(item => item.layer), ...(piece.finds||[]).map(item => item.layer),
      ...piece.characters.flatMap(item => item.layers),
      ...Object.values(piece.moves).flatMap(move => [...move.steps.flatMap(step => step.layers), ...(move.show||[]).map(item => item.layer)])]);
    const sway = name => (piece.idle||[]).map(({layers, except = []}) => +(layers ? layers.includes(name) : !except.includes(name))).join();
    const layers = [];
    for (const layer of piece.layers) {
      const last = layers[layers.length-1], fixed = !alone.has(layer.id) && layer.visible!==false;
      if (!fixed || !last?.fixed || sway(last.id)!==sway(layer.id)) {layers.push({...layer, fixed});continue}
      const x = Math.min(last.x,layer.x), y = Math.min(last.y,layer.y), k = piece.grain;
      const width = Math.max(last.x+last.width,layer.x+layer.width)-x, height = Math.max(last.y+last.height,layer.y+layer.height)-y;
      const picture = createCanvas(Math.ceil(width*k),Math.ceil(height*k)), c = picture.getContext('2d');
      for (const part of [last,layer]) c.drawImage(part.picture,(part.x-x)*k,(part.y-y)*k,part.width*k,part.height*k);
      layers[layers.length-1] = {...last, x, y, width, height, picture};
    }
    return {...piece, layers};
  }
  const pieceOf = item => pieces.find(piece => piece.id===item.piece.id);
  const key = (piece, name) => piece.id+'/'+name;

  function play(piece, name) {
    if (!name) return;
    const id = key(piece,name), last = playing.get(id);
    // A second tap lets the first one finish.
    if (!last || now-last>=piece.moves[name].length) playing.set(id,now);
  }

  // Everything that is moving one layer right now, outermost first.
  function motions(piece, name) {
    const list = [];
    if (still) return list;
    for (const {layers, except = [], sway = 0, rise = 0, every, pivot} of piece.idle||[]) {
      if (layers ? !layers.includes(name) : except.includes(name)) continue;
      const wave = 2*PI*now/every;
      list.push({pivot, turn: sway*sin(wave), dy: rise*cos(wave)});
    }
    for (const [move, {length, steps}] of Object.entries(piece.moves)) {
      const age = now-playing.get(key(piece,move));
      if (!(age<length)) continue;
      for (const step of steps) {
        const u = (age-step.at)/step.for;
        if (u>0 && u<1 && step.layers.includes(name)) list.push({pivot: step.pivot, ...sceneMoves[step.do](u,step.amount)});
      }
    }
    return list;
  }
  function moved(list, [x, y]) {
    for (const {pivot: [px, py], dx = 0, dy = 0, turn = 0, wide = 1, tall = 1} of [...list].reverse()) {
      const a = (x-px)*wide, b = (y-py)*tall;
      x = px+dx+a*cos(turn)-b*sin(turn);y = py+dy+a*sin(turn)+b*cos(turn);
    }
    return [x,y];
  }
  // A tie keeps both ends of a painted string where they belong.
  function tie(piece, {from, to, start, follow}) {
    const a = moved(motions(piece,start),from), b = moved(motions(piece,follow),to);
    const angle = ([x, y], [u, v]) => Math.atan2(v-y,u-x), long = ([x, y], [u, v]) => Math.hypot(u-x,v-y);
    const size = long(a,b)/long(from,to);
    return [{pivot: from, dx: a[0]-from[0], dy: a[1]-from[1], turn: angle(a,b)-angle(from,to), wide: size, tall: size}];
  }
  function shown(piece, layer) {
    for (const [move, {show = []}] of Object.entries(piece.moves)) {
      const age = now-playing.get(key(piece,move));
      if (show.some(item => item.layer===layer.id && age>=item.at && age<item.at+item.for)) return true;
    }
    return layer.visible!==false && !(piece.hidden||[]).includes(layer.id);
  }
  function outline(c, item) {
    c.beginPath();
    if (item.shape) item.shape.forEach(([x, y], i) => c[i?'lineTo':'moveTo'](x,y));
    else c.ellipse(item.cut[0]+item.cut[2]/2,item.cut[1]+item.cut[3]/2,item.cut[2]/2,item.cut[3]/2,0,0,2*PI);
    c.closePath();
  }
  // Part of a layer, copied to a box in artboard coordinates.
  function copy(c, piece, name, [x, y, w, h], [tx, ty, tw, th]) {
    const layer = piece.layers.find(item => item.id===name), k = piece.grain;
    c.drawImage(layer.picture,(x-layer.x)*k,(y-layer.y)*k,w*k,h*k,tx,ty,tw,th);
  }
  // Skip what is out of view, with room for things that swing into it.
  const visible = (piece, {x, y, width, height}, view) => {
    if (!view) return true;
    const [left, top] = place(piece,[x,y]), room = 60;
    return left<view.right+room && left+width*piece.scale>view.left-room && top<view.bottom+room && top+height*piece.scale>view.top-room;
  };
  function drawPiece(c, piece, view) {
    c.save();c.translate(piece.x,piece.y);c.scale(piece.scale,piece.scale);
    for (const layer of piece.layers) {
      if (!shown(piece,layer) || !visible(piece,layer,view)) continue;
      const string = piece.ties?.find(item => item.layer===layer.id);
      c.save();
      for (const {pivot: [x, y], dx = 0, dy = 0, turn = 0, wide = 1, tall = 1} of string ? tie(piece,string) : motions(piece,layer.id)) {
        c.translate(x+dx,y+dy);c.rotate(turn);c.scale(wide,tall);c.translate(-x,-y);
      }
      c.drawImage(layer.picture,layer.x,layer.y,layer.width,layer.height);
      // A find that has been taken leaves what was around it.
      for (const item of piece.finds||[]) {
        if (item.layer!==layer.id || !item.fill || !collected.has(item.id)) continue;
        c.save();outline(c,item);c.clip();copy(c,piece,item.layer,item.fill,item.cut);c.restore();
      }
      c.restore();
    }
    c.restore();
  }
  function heart(c, x, y, r, alpha) {
    c.save();c.translate(x,y);c.scale(r,r);c.globalAlpha = alpha;
    c.beginPath();c.moveTo(0,.8);c.bezierCurveTo(-1.5,-.3,-.7,-1.2,0,-.45);c.bezierCurveTo(.7,-1.2,1.5,-.3,0,.8);
    c.fillStyle = '#ed7470';c.fill();c.lineWidth = .16;c.strokeStyle = '#8f3f2c';c.stroke();c.restore();
  }
  function cheer(x, y, count) {
    if (!still) for (let i=0;i<count;i++) hearts.push({x: x+(i-(count-1)/2)*26, y, start: now+i*.07, r: 9+i%3*3});
  }

  const scene = {
    draw(c, time, state, view) {
      now = time;
      if (state.endingAt<0 || state.stage<tasks.length) ended = false;
      else if (!ended) {
        ended = true;
        if (time-state.endingAt<1) {
          const {piece, move, hearts: spots} = data.ending;
          play(pieces.find(item => item.id===piece),move);
          for (const spot of spots) cheer(...place(pieces.find(item => item.id===piece),spot),5);
        }
      }
      for (const piece of pieces) drawPiece(c,piece,view);
      for (const h of hearts) {
        const v = (now-h.start)/1.3;
        if (v>0 && v<1) heart(c,h.x+7*sin(5*v+h.r),h.y-70*v,h.r*Math.min(1,5*v),1-v*v);
      }
      while (hearts.length && now-hearts[0].start>1.4) hearts.shift();
    },
    fire(id, x, y, time, big) {
      now = time;
      const item = characters.find(guest => guest.id===id);
      if (item) play(pieceOf(item),item.tap);
      if (item && big) cheer(x,y-20,3);
    },
    playToy(toy, time) {now = time;play(pieceOf(toy),toy.move);},
    toyActive: id => {const toy = data.pieces.flatMap(piece => (piece.toys||[]).map(item => ({...item,piece}))).find(item => item.id===id);
      return now-playing.get(key(toy.piece,toy.move))<toy.piece.moves[toy.move].length},
    quiet(on) {still = on;if (on) hearts.length = 0;},
    reset() {playing.clear();collected.clear();hearts.length = 0;ended = false;},
    center: guest => [guest[1],guest[2]],
    findCenter: item => [item.x,item.y],
    startExchange(id, already) {
      collected.set(id,already ? -9 : now);
      if (already) return;
      const item = finds.find(find => find.id===id);
      scene.fire(item.reaction,item.x,item.y,now,true);
    },
    exchangeStage: id => !collected.has(id) ? 'waiting' : now-collected.get(id)<1.5 ? 'thanks' : 'done',
    icon(c, id, x, y, size) {
      const find = finds.find(item => item.id===id), item = find || characters.find(guest => guest.id===id);
      if (!item) return;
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
