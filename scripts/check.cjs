// Check every data scene before anyone looks at it: npm run check
// Problems must be fixed. Notes are worth a look.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {addCorner, measure, life, parts} = require('./worlds.cjs');
const root = path.resolve(__dirname, '..');

function webpSize(file) {
  const b = fs.readFileSync(file), kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8L') {const n = b.readUInt32LE(21);return [1 + (n & 0x3fff), 1 + (n >>> 14 & 0x3fff)];}
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

// Read the scene files the page loads, in the same order, then the worked
// example, so the format always has something to check.
const example = ['scenes/floating-market/noodle-boat/layers.js', 'tests/fixtures/noodle-corner.js'];
function load() {
  const scenes = [], sets = {}, worlds = [];
  const box = vm.createContext({addWorld: world => worlds.push(world), addScene: data => scenes.push(data), addLayers: (id, set) => {sets[id] = set}});
  const listed = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(scenes\/[^"]+)"/g)].map(m => m[1]);
  for (const file of new Set([...listed, ...example])) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box);
  // A world made of rooms is checked the way it is played, all in one.
  return {scenes: scenes.map(scene => scene.rooms ? parts.join(scene, scenes, sets) : scene), sets, worlds};
}

function check({scenes, sets, worlds} = load()) {
  const problems = [], notes = [];
  // Worlds with their own drawing code: every picture must exist and fit a phone.
  for (const world of worlds) {
    let bytes = 0, pixels = 0;
    for (const file of Object.values(world.art)) {
      const full = path.join(root, file);
      if (!fs.existsSync(full)) {problems.push(world.id + ': missing ' + file);continue;}
      const [w, h] = webpSize(full);
      bytes += fs.statSync(full).size;pixels += w*h;
    }
    const mb = n => (n/1048576).toFixed(1) + ' MB';
    if (pixels*4 > 100*1048576) problems.push(world.id + ': pictures need ' + mb(pixels*4) + ' of memory');
    if (bytes > 12*1048576) problems.push(world.id + ': pictures are ' + mb(bytes) + ' to download');
    notes.push(world.id + ': ' + Object.keys(world.art).length + ' pictures use ' + mb(pixels*4) + ' of memory and ' + mb(bytes) + ' of download');
  }
  for (const scene of scenes) {
    const bad = (ok, text) => ok || problems.push(scene.id + ': ' + text);
    const {width: W, height: H} = scene.size, big = !!scene.whole;
    // Lists may be left out when a piece has none.
    scene.pieces = scene.pieces.map(piece => ({characters: [], finds: [], toys: [], moves: {}, ...piece,
      ...(piece.travels ? (({x, y}) => ({x, y}))(life.waits(piece.travels.path)) : {})}));
    bad(W/H === 1.5, 'size must be 3:2');
    bad(JSON.stringify(scene) && !JSON.stringify(scene, (k, v) => typeof v === 'function' ? '@@' : v).includes('@@'), 'only data, no functions');
    const people = scene.pieces.flatMap(p => p.characters.map(c => c.id));
    const ids = [...people, ...scene.pieces.flatMap(p => [...p.finds, ...p.toys, ...p.secrets||[]].map(item => item.id))];
    bad(new Set(ids).size === ids.length, 'every id must be different');
    const short = (text, max, where) => bad(typeof text === 'string' && text.length <= max, where + ' is missing or longer than ' + max + ' letters');
    for (const task of scene.tasks) {
      bad(people.includes(task.find), 'nobody is called ' + task.find);
      for (const key of ['label', 'clue', 'tip']) short(task[key], 32, task.find + ' ' + key);
      bad(task.tag?.length === 2, task.find + ' needs two tag words');
      bad(!task.all || task === scene.tasks[scene.tasks.length-1], task.find + ' waits for every find, so it must be the last step');
    }
    bad(scene.pieces.some(p => p.id === scene.ending.piece && p.moves[scene.ending.move]), 'the ending needs a move');
    let pixels = 0, bytes = 0;
    for (const piece of scene.pieces) {
      const set = sets[piece.layers];
      bad(set, 'no layers called ' + piece.layers);
      if (!set) continue;
      bad(scene.places.some(p => p.id === piece.place), piece.id + ' has no place');
      const names = set.layers.map(l => l.id), known = (list, where) => list.forEach(id => bad(names.includes(id), where + ' uses a missing layer: ' + id));
      bad(new Set(names).size === names.length, 'layer names repeat');
      for (const layer of set.layers) {
        const file = path.join(root, layer.file);
        if (!fs.existsSync(file)) {bad(false, 'missing ' + layer.file);continue;}
        bytes += fs.statSync(file).size;
        const detail = layer.detail||1;
        bad(webpSize(file).join() === [layer.width*detail, layer.height*detail].join(), layer.id + ' is ' + webpSize(file).join(' x ') + ', not the listed size');
        bad(layer.x >= 0 && layer.y >= 0 && layer.x+layer.width <= set.width && layer.y+layer.height <= set.height, layer.id + ' leaves the artboard');
      }
      pixels += parts.weight(piece, set)/4;
      const twice = new Set();
      for (const c of piece.characters) {
        bad(!c.act || life.acts[c.act], c.id + ' has no everyday movement called ' + c.act);
        bad(!c.stroll || (c.stroll.to?.length === 2 && c.stroll.every > 0), c.id + ' needs a stroll with to and every');
        bad(!c.hangs || c.hangs.every(id => c.layers.includes(id)), c.id + ' has something on a string that is not a layer of theirs');
        if (c.shadow) known([c.shadow], c.id);
        if (c.later) {known(c.later.layers, c.id);bad(c.later.to?.length === 2 && c.later.at >= 0 && c.later.layers.every(id => c.layers.includes(id)), c.id + ' needs a place and layers of its own for later');}
        if (c.act) for (const layer of c.layers) {bad(!twice.has(layer), layer + ' belongs to two guests');twice.add(layer);}
        known(c.layers, c.id);
        bad(!c.tap || piece.moves[c.tap], c.id + ' has no move called ' + c.tap);
        bad(!c.turns || c.turns.length && c.turns.every(move => piece.moves[move]), c.id + ' takes turns with a move that does not exist');
        for (const line of [...c.says, ...c.after||[]]) for (const part of Array.isArray(line) ? [line[0], line[2]] : [line]) short(part, 40, c.id + ' says "' + part + '", which');
      }
      for (const f of piece.finds) {
        if (f.layer || !f.cover) known([f.layer], f.id);
        for (const id of f.watch||[]) bad(people.includes(id), f.id + ' watches nobody called ' + id);
        bad(!f.set || scene.pieces.some(p => sets[p.layers].layers.some(l => l.id === f.set)), f.id + ' is put down on a layer that does not exist');
        bad(people.includes(f.reaction), f.id + ' is thanked by nobody');
        bad(!f.glad || scene.pieces.some(p => p.moves[f.glad] && p.characters.some(c => c.id === f.reaction)), f.id + ' starts a move that ' + f.reaction + ' does not have');
        short(f.hint, 32, f.id + ' hint');short(f.thanks, 32, f.id + ' thanks');
        const x = piece.x+f.x*piece.scale, y = piece.y+f.y*piece.scale;
        bad(x > 0 && y > 0 && x < W && y < H, f.id + ' is outside the world');
        bad(!piece.travels, f.id + ' is on something that travels');
        // A hint has to be able to show it, so something must bring it out.
        const by = f.needs && scene.pieces.flatMap(p => p.toys).find(t => t.id === f.by);
        bad(!f.needs || by, f.id + ' is hidden at first, and no toy (by) brings it out');
        if (big) {
          const room = scene.places.find(p => p.id === (f.place || piece.place));
          bad(room && Math.abs(x-room.x) <= room.width/2 && Math.abs(y-room.y) <= room.height/2, f.id + ' is outside its own place');
        }
        if (f.cover) {
          known([f.cover.closed, f.cover.open, ...(f.cover.front ? [f.cover.front] : [])], f.id);
          bad(f.cover.name, f.id + ' needs a name for its hiding place');bad(f.size > 0, f.id + ' needs a size');
          short(f.riddle, 32, f.id + ' riddle');
          bad(sets[scene.small]?.layers.some(l => l.id === f.id) || f.layer, f.id + ' has no picture');
        } else bad(f.cut, f.id + ' needs a cut or a cover');
        for (const g of piece.finds) if (g !== f) bad(Math.hypot(f.x-g.x, f.y-g.y) > f.r+g.r, f.id + ' and ' + g.id + ' overlap');
      }
      known([...piece.finds, ...piece.toys].flatMap(item => item.needs||[]), piece.id);
      for (const t of piece.toys) {
        if (t.line) short(t.line, 36, t.id + ' line');
        bad(piece.moves[t.move], t.id + ' has no move called ' + t.move);
        bad(!t.relay || scene.relays?.[t.relay]?.moves.some(([id, move]) => id === piece.id && move === t.move), t.id + ' is not part of ' + t.relay);
        for (const guest of [t.calls||[]].flat()) bad(scene.pieces.some(p => p.id === guest && p.travels), t.id + ' calls ' + guest + ', which does not travel');
        bad(!Array.isArray(t.calls) || t.calls.length === t.turns?.length, t.id + ' needs somebody to call for every turn');
        bad(!t.busy || piece.moves[t.busy], t.id + ' has no move called ' + t.busy);
      }
      // Something that pretends. It is on no list, so only its spoken name is text.
      for (const s of piece.secrets||[]) {
        known([s.rest, s.after, ...s.taps.map(tap => tap.show)], s.id);
        short(s.name, 32, s.id + ' name');
        for (const move of [s.again, ...s.taps.map(tap => tap.move)]) bad(piece.moves[move], s.id + ' has no move called ' + move);
        bad(!s.line && !s.hint && !s.riddle, s.id + ' is a secret and says nothing');
        bad(sets[scene.small]?.layers.some(l => l.id === s.prize.picture), s.id + ' has no small picture of its treasure');
        bad(s.prize.size > 0 && s.prize.path.every((p, i, all) => !i ? p.at === 0 : p.at > all[i-1].at), s.id + ' needs a path with rising times for its treasure');
      }
      // A soft limb is its own picture. The body behind it is another one, painted whole.
      for (const b of piece.bends||[]) {
        known([b.layer], 'a bend');
        const owner = piece.characters.find(c => c.layers.includes(b.layer));
        bad(owner && owner.layers.some(id => !piece.bends.some(other => other.layer === id)), b.layer + ' bends but has no body behind it');
        bad(b.pivot?.length === 2 && b.joint > 0 && b.swing > 0, b.layer + ' needs a pivot, a joint and a swing');
        bad(b.swing*1.5*(1+Math.abs(b.side||0)) <= 1.2, b.layer + ' bends too far to look soft');
      }
      for (const s of piece.steam||[]) bad(s.size > 0 && (!s.when || s.when === 'moving' || piece.moves[s.when]), piece.id + ' has steam without a size, or a move called ' + s.when);
      if (piece.travels) {
        const {path: way, every, wheels = []} = piece.travels;
        bad(way.length > 1 && way.every((p, i) => !i || p.at > way[i-1].at), piece.id + ' needs a path with rising times');
        const asked = scene.ending.call === piece.id || scene.pieces.some(p => p.toys?.some(t => [t.calls].flat().includes(piece.id)));
        bad(every >= way[way.length-1].at-way[0].at || !every && asked, piece.id + ' sets off again before it has left, or never comes');
        for (const p of [way[0], way[way.length-1]]) bad(p.x >= W || p.y >= H || p.x+set.width*piece.scale <= 0 || p.y+set.height*piece.scale <= 0, piece.id + ' starts or ends its trip in full view');
        known(wheels.map(w => w.layer), piece.id);
        for (const task of scene.tasks) bad(!piece.characters.some(c => c.id === task.find), task.find + ' is part of the story but travels');
      }
      for (const [name, move] of Object.entries(piece.moves)) for (const step of [...move.steps, ...move.show||[], ...move.hide||[], ...move.keep||[]]) {
        known([...step.layers || [step.layer], ...[step.with||[], step.without||[]].flat()], name);
        bad(step.at+(step.for||0) <= move.length, name + ' has a step that outlasts it');
      }
      for (const t of piece.toys) bad(!t.turns || t.turns[0] === t.move && t.turns.every(move => piece.moves[move]), t.id + ' takes turns with a move that does not exist');
      for (const frame of piece.frames||[]) {known(frame.layers, 'a frame');bad(frame.width > 0 && frame.height > 0, piece.id + ' has a frame without a size');}
      known(Object.keys(piece.lasting||{}), 'what the ending leaves');
      bad(!piece.moves.habit, piece.id + ' has a move called habit, which is a word of its own');
      for (const {id, habit} of piece.characters) if (habit) {
        bad(habit.every > 0 && habit.steps.every(step => step.at >= 0 && step.at+step.for <= habit.every), id + ' has a habit that outlasts itself');
        known(habit.steps.flatMap(step => step.layers), id);
      }
      for (const [name, move] of Object.entries(piece.moves)) for (const step of move.steps) if (step.do === 'ride')
        bad(step.amount?.[0]?.at === 0 && step.amount[step.amount.length-1].at === 1 && step.amount.every((p, i, all) => !i || p.at > all[i-1].at), name + ' needs a ride with times rising from 0 to 1');
      if (1/piece.scale > 3) notes.push(scene.id + ': ' + piece.id + ' is painted ' + (1/piece.scale).toFixed(1) + ' times larger than it is shown');
      for (const [name, move] of Object.entries(piece.moves)) for (const next of move.then||[])
        bad(next.at >= 0 && scene.pieces.some(p => p.id === next.piece && p.moves[next.move]), name + ' goes on with a move that does not exist');
    }
    const mb = n => (n/1048576).toFixed(1) + ' MB';
    const known = [...people, ...scene.pieces.map(p => p.id)];
    const trips = scene.pieces.flatMap(p => (p.toys||[]).filter(t => t.look).map(t => [t.id, t.look]));
    for (const [name, stops] of [['ending', scene.ending.look], ['party', scene.party?.look], ...trips]) for (const [i, stop] of (stops||[]).entries()) {
      bad(!i || stop.at > stops[i-1].at, 'the ' + name + ' camera needs rising times');
      bad(stop.follow ? known.includes(stop.follow) : stop.x >= 0 && stop.x <= W && stop.y >= 0 && stop.y <= H, 'the ' + name + ' camera looks at nothing');
    }
    bad(!scene.ending.call || scene.pieces.some(p => p.id === scene.ending.call && p.travels), 'the ending calls something that does not travel');
    for (const next of scene.ending.then||[]) bad(next.at >= 0 && scene.pieces.some(p => p.id === next.piece && p.moves[next.move]), 'the ending goes on with a move that does not exist');
    for (const step of scene.steps||[]) {
      bad(scene.pieces.some(p => p.finds.some(f => f.id === step.find)) && scene.pieces.some(p => p.id === step.piece && p.moves[step.move]), 'a step of the story needs a find and a move');
      short(step.line, 36, step.find + ' line');short(scene.waits, 36, 'the line for an early find');
    }
    for (const cue of scene.ending.cues) if (cue.line) {bad(people.includes(cue.guest), 'nobody is called ' + cue.guest);short(cue.line, 36, 'a line of the ending');}
    bad(!scene.ending.calm || scene.pieces.some(p => p.toys.some(t => t.id === scene.ending.calm && t.turns?.length % 2 === 0)), 'the ending puts back a toy that does not go there and back');
    if (scene.ending.dusk) bad(sets[scene.small]?.layers.some(l => l.id === scene.ending.dusk.lantern.picture), 'the evening needs a picture of a lantern');
    if (scene.ending.dusk && !scene.ending.dusk.beam) bad(scene.ending.dusk.lantern.from?.length === 2 && scene.ending.dusk.lantern.for > 0 && scene.ending.dusk.lantern.at >= 0, 'an evening without a beam needs from, at and for on its lantern');
    if (scene.ending.wear) bad(sets[scene.small]?.layers.some(l => l.id === scene.ending.wear.picture) && scene.ending.wear.size > 0 && scene.ending.wear.at >= 0, 'what everybody wears needs a small picture, a size and a time');
    if (scene.lights) {
      bad(sets[scene.small]?.layers.some(l => l.id === scene.lights.picture) && scene.lights.size > 0 && scene.lights.from?.length === 2, 'light pictures need a small dot picture, a size and a start point');
      for (const [id, show] of Object.entries(scene.lights.shows||{})) {
        const [part, name] = id.split('/'), move = scene.pieces.find(p => p.id === part)?.moves?.[name];
        bad(!!move, 'light picture ' + id + ' needs a move that exists');
        bad(show.dots?.length > 0 && show.dots.every(dot => dot[0] >= 0 && dot[0] <= W && dot[1] >= 0 && dot[1] <= H), 'light picture ' + id + ' needs dots inside the world');
        bad(!show.missing || (show.missing.length === 2 && show.missing[0] >= 0 && show.missing[0] <= W && show.missing[1] >= 0 && show.missing[1] <= H), 'light picture ' + id + ' has a missing dot outside the world');
        bad(show.at >= 0 && show.draw >= 1 && show.leave >= 1 && (!move || show.at+show.draw+(show.hold||0)+(show.act||0)+show.leave <= move.length+1e-6), 'light picture ' + id + ' needs smooth timing inside its move');
      }
    }
    if (scene.arrival?.plays) bad(scene.pieces.some(p => p.toys.some(t => t.id === scene.arrival.plays.toy)) && scene.arrival.plays.at >= 0, 'the arrival plays a toy that does not exist');
    for (const l of scene.lookalikes||[]) bad(!l.toy || scene.pieces.some(p => p.toys.some(t => t.id === l.toy)), 'a lookalike plays a toy that does not exist');
    if (scene.party) bad(scene.party.look?.length && scene.party.duration > 4, 'the party needs a camera path and more than 4 seconds');
    for (const [name, relay] of Object.entries(scene.relays||{})) bad(relay.every > 0 && [...relay.moves, ...relay.last ? [relay.last] : []].every(([id, move]) => scene.pieces.some(p => p.id === id && p.moves[move])), name + ' passes on a move that does not exist');
    // A world in parts is never in memory all at once, so its total says nothing.
    if (big) {
      const sizes = measure(scene, sets), most = parts.limits;
      const pictured = (sets[scene.small]?.layers||[]).map(l => l.id);
      for (const id of [...scene.pieces.flatMap(p => p.finds.map(f => f.id)), ...scene.tasks.map(t => t.find)]) bad(pictured.includes(id), id + ' has no small picture');
      bad(sizes.always <= most.always, 'always keeps ' + mb(sizes.always) + ' in memory');
      for (const part of sizes.list) bad(part.bytes <= most.part, part.id + ' needs ' + mb(part.bytes) + ' of memory');
      for (const [name, w] of Object.entries(sizes.worst)) bad(w.bytes <= most.screen, 'the worst ' + name + ' screen needs ' + mb(w.bytes) + ' of memory, at ' + w.x + ', ' + w.y);
      bad(sizes.opening <= most.first, 'the first pictures are ' + mb(sizes.opening) + ' to download');
      bad(sizes.download <= most.download, 'pictures are ' + mb(sizes.download) + ' to download');
      notes.push(scene.id + ': always ' + mb(sizes.always) + ' in memory, ' + sizes.list.length + ' parts of up to ' + mb(Math.max(...sizes.list.map(p => p.bytes))) +
        ' (' + mb(sizes.always+sizes.list.reduce((n, p) => n+p.bytes, 0)) + ' if all at once)');
      notes.push(scene.id + ': worst screen ' + Object.entries(sizes.worst).map(([name, w]) => name + ' ' + mb(w.bytes)).join(', '));
      notes.push(scene.id + ': first pictures ' + mb(sizes.opening) + ', whole download ' + mb(sizes.download));
      continue;
    }
    bad(pixels*4 < 60*1048576, 'layers need ' + mb(pixels*4) + ' of memory');
    bad(bytes < 8*1048576, 'layers are ' + mb(bytes) + ' to download');
    notes.push(scene.id + ': layers use ' + mb(pixels*4) + ' of memory and ' + mb(bytes) + ' of download');
  }
  return {problems, notes};
}

module.exports = {check, load, webpSize};

if (require.main === module) {
  const {problems, notes} = check(addCorner(load()));
  for (const note of notes) console.log('note  ' + note);
  for (const problem of problems) console.log('FIX   ' + problem);
  console.log(problems.length ? problems.length + ' to fix' : 'All scenes pass');
  process.exitCode = problems.length ? 1 : 0;
}
