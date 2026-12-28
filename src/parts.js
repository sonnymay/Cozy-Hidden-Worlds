// A world too big for a phone's memory comes in parts. One small picture of the
// whole world is always there, so the screen is never blank. Sharp parts load just
// before they come into view and leave when the player has moved on.
//
// The sums below are used twice. The game keeps to them while it runs, and
// scripts/check.cjs uses them to stop a scene that would not fit.
const sceneParts = (() => {
  const MB = 1048576;
  const limits = {always: 20*MB, part: 4*MB, screen: 60*MB, first: 6*MB, download: 16*MB};
  const margin = 150;  // World pixels around the screen that are loaded ahead.
  const keep = 320;    // A part this close stays if there is room, so it never flickers.
  const stays = piece => !!(piece.always || piece.travels);
  // How finely a layer is kept: never finer than it was painted, or than it is shown.
  const grain = (piece, layer) => Math.min(layer.detail||1,1,piece.scale*(piece.sharp||1));
  const size = (piece, layer) => [layer.width,layer.height].map(n => Math.ceil(n*grain(piece,layer)));

  // Bytes of memory for one piece, with every bent pose of its soft limbs.
  // In a part, the same picture in several places is kept once.
  const twin = (piece, set, i) => {
    const same = other => other.file && other.file===set.layers[i].file && size(piece,other).join()===size(piece,set.layers[i]).join() &&
      ![other,set.layers[i]].some(layer => (piece.bends||[]).some(bend => bend.layer===layer.id));
    return set.layers.slice(0,i).findIndex(same);
  };
  function weight(piece, set, shared = false) {
    let pixels = 0;
    for (const [i, layer] of set.layers.entries()) {
      if (shared && twin(piece,set,i)>=0) continue;
      const k = grain(piece,layer), [w, h] = size(piece,layer);
      pixels += w*h;
      for (const bend of piece.bends||[]) if (bend.layer===layer.id) for (const pose of sceneLife.plan(w,h,
        (bend.pivot[0]-layer.x)*k,(bend.pivot[1]-layer.y)*k,{...bend, joint: bend.joint*k})) pixels += pose.width*pose.height;
    }
    return 4*pixels;
  }
  // The part of the world a piece can paint on, with room for guests who stroll.
  function box(piece, set) {
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const layer of set.layers) {
      const who = (piece.characters||[]).find(item => item.layers.includes(layer.id)), [dx, dy] = who?.stroll?.to || [0,0];
      left = Math.min(left,layer.x,layer.x+dx);right = Math.max(right,layer.x+layer.width,layer.x+layer.width+dx);
      top = Math.min(top,layer.y,layer.y+dy);bottom = Math.max(bottom,layer.y+layer.height,layer.y+layer.height+dy);
    }
    const k = piece.scale;
    return {left: piece.x+left*k, top: piece.y+top*k, right: piece.x+right*k, bottom: piece.y+bottom*k};
  }
  const meets = (a, b, room = 0) => a.left<b.right+room && a.right>b.left-room && a.top<b.bottom+room && a.bottom>b.top-room;

  // parts are {id, box, bytes, load, steps, open, close}. load() fetches the
  // pictures, steps(pictures) returns small jobs, open() puts the part on show.
  function stream(parts, room) {
    const state = new Map(parts.map(part => [part,{phase: 'out', visit: 0, retry: 0}]));
    const jobs = [];
    let used = 0, peak = 0, busy = [], clock = 0;
    const is = (part, ...phases) => phases.includes(state.get(part).phase);
    const far = (part, view) => Math.hypot((part.box.left+part.box.right-view.left-view.right)/2,(part.box.top+part.box.bottom-view.top-view.bottom)/2);

    function drop(part) {
      const s = state.get(part);
      if (s.phase==='out') return;
      s.phase = 'out';s.visit++;used -= part.bytes;
      for (let i=jobs.length;i--;) if (jobs[i].part===part) jobs.splice(i,1);
      part.close();
    }
    function bring(part, time) {
      const s = state.get(part), visit = ++s.visit;
      s.phase = 'loading';used += part.bytes;peak = Math.max(peak,used);
      const done = part.load().then(pictures => {
        if (s.visit!==visit) return;
        s.phase = 'painting';
        for (const run of part.steps(pictures)) jobs.push({part, run});
        jobs.push({part, run() {s.phase = 'in';part.open();}});
      }).catch(() => {
        // The soft picture stays. Try again in a moment.
        if (s.visit===visit) {drop(part);s.retry = time+4;}
      }).finally(() => {busy = busy.filter(item => item!==done);});
      busy.push(done);
    }
    // Paint a little every frame, so the game never stops for a new part.
    function work(budget = Infinity) {
      const start = performance.now();
      while (jobs.length) {
        const {part, run} = jobs.shift();
        try {run()} catch {drop(part);state.get(part).retry = clock+4;}
        if (performance.now()-start>=budget) return;
      }
    }

    // What is on screen comes first, then where the view is going, then the edges.
    function choose(view, ahead) {
      const group = part => meets(part.box,view) ? 0 : ahead && meets(part.box,ahead) ? 1 : meets(part.box,view,margin) ? 2 : 9;
      const near = parts.map(part => ({part, rank: group(part), d: far(part,view)}));
      const wanted = near.filter(item => item.rank<9).sort((a, b) => a.rank-b.rank || a.d-b.d);
      const spare = near.filter(item => item.rank===9 && !is(item.part,'out') && meets(item.part.box,view,keep)).sort((a, b) => a.d-b.d);
      const chosen = [], extra = new Set();
      let sum = 0;
      for (const {part} of wanted) if (sum+part.bytes<=room) {sum += part.bytes;chosen.push(part)}
      for (const {part} of spare) if (sum+part.bytes<=room) {sum += part.bytes;extra.add(part)}
      // Let the others go first, so there is always room for the next one.
      for (const part of parts) if (!chosen.includes(part) && !extra.has(part)) drop(part);
      return chosen;
    }
    return {
      // From far away the small picture is enough. Parts already here stay.
      look(view, time, {near = 1, ahead = null, budget = 4} = {}) {
        clock = time;
        if (near>=.8) {
          for (const part of choose(view,ahead)) if (busy.length<3 && is(part,'out') && time>=state.get(part).retry) bring(part,time);
        }
        work(budget);
      },
      // Before the curtain opens: wait for the first sharp parts.
      async ready(view, time) {
        const first = choose(view).filter(part => meets(part.box,view));
        for (const part of first) if (is(part,'out')) bring(part,time);
        while (busy.length) await Promise.all(busy);
        work();
      },
      has: part => is(part,'in'),
      get loaded() {return parts.filter(part => is(part,'in')).map(part => part.id)},
      get waiting() {return busy.length+jobs.length},
      get memory() {return {used, peak, room}}
    };
  }
  // One big world made of rooms that can each be played alone. data.rooms names
  // them, scenes holds them as they were written, and sets gets their small
  // pictures in one list. A room keeps its people, finds, toys and jokes. Its own
  // story, ending and postcard stay behind.
  function join(data, scenes, sets) {
    const rooms = data.rooms.map(id => {
      const room = scenes.find(scene => scene.id===id);
      if (!room) throw new Error(data.id+' needs the room '+id+', which is not here yet');
      return room;
    });
    const own = (room, name) => name && room.id+'/'+name, says = data.says || {};
    const gone = new Set(data.pieces.flatMap(piece => piece.instead||[]));
    const without = (item, ...keys) => Object.fromEntries(Object.entries(item).filter(([key]) => !keys.includes(key)));
    const named = (room, toy) => ({...toy, id: own(room,toy.id), ...(toy.relay && {relay: own(room,toy.relay)})});
    const pieces = rooms.flatMap(room => room.pieces.map(piece => ({...without(piece,'lasting'),
      characters: (piece.characters||[]).map(item => ({...without(item,'later'), says: [...item.says,...says[item.id]||[]]})),
      toys: (piece.toys||[]).map(toy => named(room,toy)).filter(toy => !gone.has(toy.id)),
      ...(piece.idle && {idle: piece.idle.map(item => without(item,'tillEnding'))})})));
    // New pieces go last, unless they name a neighbour.
    for (const piece of data.pieces) {
      const next = pieces.findIndex(item => item.id===(piece.after || piece.before));
      if ((piece.after || piece.before) && next<0) throw new Error(piece.id+' has no neighbour called '+(piece.after || piece.before));
      pieces.splice(next<0 ? pieces.length : next+!!piece.after,0,without(piece,'after','before','instead'));
    }
    // Only the small pictures this world shows, not the story guests of every room.
    const wanted = new Set(['wisp',...data.tasks.map(task => task.find),...pieces.flatMap(piece => [...(piece.finds||[]).map(item => item.id),...(piece.secrets||[]).map(item => item.prize.picture)])]);
    const small = [data.small,...rooms.map(room => room.small)].flatMap(id => sets[id]?.layers||[]).filter(layer => wanted.has(layer.id)), side = key => Math.max(...small.map(layer => layer[key]));
    const list = data.id+'/all-small', sky = rooms.find(room => room.sky)?.sky;
    sets[list] = {width: side('width'), height: side('height'), layers: small.filter((layer, i) => small.findIndex(other => other.id===layer.id)===i)};
    return {...(sky && {sky}), ...data, pieces, small: list,
      places: [...rooms.flatMap(room => room.places),...data.places||[]],
      lookalikes: [...rooms.flatMap(room => (room.lookalikes||[]).map(item => ({...item, ...(item.toy && {toy: own(room,item.toy)})}))),...data.lookalikes||[]],
      relays: Object.assign({},...rooms.flatMap(room => Object.entries(room.relays||{}).map(([name, relay]) => ({[own(room,name)]: relay}))),data.relays)};
  }
  return {MB, limits, margin, stays, grain, size, twin, weight, box, meets, stream, join};
})();
