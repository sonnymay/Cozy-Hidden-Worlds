// Check every data scene before anyone looks at it: npm run check
// Problems must be fixed. Notes are worth a look.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');

function webpSize(file) {
  const b = fs.readFileSync(file), kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8L') {const n = b.readUInt32LE(21);return [1 + (n & 0x3fff), 1 + (n >>> 14 & 0x3fff)];}
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

// The builder's test corner is never shipped, but it is checked like any scene.
const {corner} = require('./build.cjs');

// A folder is a playable world once one of its scripts defines one. A folder with
// only a sketch, notes or layers is a plan, and nothing expects it to play yet.
function worldFolders(folder = path.join(root, 'scenes')) {
  return fs.readdirSync(folder, {withFileTypes: true}).filter(entry => entry.isDirectory() &&
    fs.readdirSync(path.join(folder, entry.name), {recursive: true}).some(file => file.endsWith('.js') &&
      /^\s*add(World|Scene)\(/m.test(fs.readFileSync(path.join(folder, entry.name, file), 'utf8')))).map(entry => entry.name);
}

// The sums the game itself uses, so the checker and the game always agree.
const sums = vm.createContext({performance});
for (const file of ['src/life.js', 'src/parts.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sums);
const [life, parts] = [vm.runInContext('sceneLife', sums), vm.runInContext('sceneParts', sums)];

// What the usual screens show at normal size, in world pixels.
const screens = {'upright phone': [718, 1024], 'tablet': [840, 1024], 'sideways phone': [1536, 710], 'computer': [1536, 1024]};

// Memory and download of a world in parts: what is always there, every part, and
// the worst place to stand on every screen.
function measure(scene, sets) {
  const bytes = files => [...new Set(files)].reduce((sum, file) => sum+(fs.existsSync(path.join(root, file)) ? fs.statSync(path.join(root, file)).size : 0), 0);
  const files = set => set ? set.layers.map(layer => layer.file) : [];
  const whole = webpSize(path.join(root, scene.whole)), fixed = scene.pieces.filter(parts.stays);
  const always = 4*whole[0]*whole[1]+(sets[scene.small] ? parts.weight({scale: 1}, sets[scene.small]) : 0)+
    fixed.reduce((sum, piece) => sum+parts.weight(piece, sets[piece.layers]), 0);
  const opening = [scene.whole, scene.postcard.image, ...files(sets[scene.small]), ...fixed.flatMap(piece => files(sets[piece.layers]))];
  const list = scene.pieces.filter(piece => !parts.stays(piece)).map(piece => ({id: piece.id, piece, box: parts.box(piece, sets[piece.layers]), bytes: parts.weight(piece, sets[piece.layers])}));
  const here = (x, y, w, h) => {const view = {left: x, top: y, right: x+w, bottom: y+h};return list.filter(part => parts.meets(part.box, view, parts.margin))};
  const {width: W, height: H} = scene.size, start = scene.arrival || {x: W/2, y: H/2}, worst = {}, first = {}, step = 32;
  for (const [name, [w, h]] of Object.entries(screens)) {
    worst[name] = {bytes: 0};
    for (let x = 0; ; x = Math.min(W-w, x+step)) {
      for (let y = 0; ; y = Math.min(H-h, y+step)) {
        const on = here(x, y, w, h), sum = always+on.reduce((n, part) => n+part.bytes, 0);
        if (sum > worst[name].bytes) worst[name] = {bytes: sum, x, y, parts: on.length};
        if (y >= H-h) break;
      }
      if (x >= W-w) break;
    }
    const x = Math.min(W-w, Math.max(0, start.x-w/2)), y = Math.min(H-h, Math.max(0, start.y-h/2));
    first[name] = bytes([...opening, ...here(x, y, w, h).flatMap(part => files(sets[part.piece.layers]))]);
  }
  const all = [...opening, ...(scene.groupPhoto ? [scene.groupPhoto.image] : []), ...list.flatMap(part => files(sets[part.piece.layers]))];
  return {always, list, worst, first, download: bytes(all), screen: Math.max(...Object.values(worst).map(w => w.bytes)), opening: Math.max(...Object.values(first))};
}

// Read the scene files the page loads, in the same order.
function load() {
  const scenes = [], sets = {};
  const box = vm.createContext({addWorld() {}, addScene: data => scenes.push(data), addLayers: (id, set) => {sets[id] = set}});
  for (const [, file] of fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(scenes\/[^"]+)"/g)) {
    const code = fs.readFileSync(path.join(root, file), 'utf8');
    if (/^add(Scene|Layers)\(/m.test(code)) vm.runInContext(code, box);
  }
  for (const file of corner) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box);
  return {scenes, sets};
}

function check({scenes, sets} = load()) {
  const problems = [], notes = [];
  for (let scene of scenes) {
    const bad = (ok, text) => ok || problems.push(scene.id + ': ' + text);
    const {width: W, height: H} = scene.size, big = !!scene.whole;
    // Lists may be left out when a piece has none.
    scene = {...scene, pieces: scene.pieces.map(piece => ({characters: [], finds: [], toys: [], moves: {}, ...piece,
      ...(piece.travels ? (({x, y}) => ({x, y}))(life.waits(piece.travels.path)) : {})}))};
    bad(W/H === 1.5, 'size must be 3:2');
    bad(JSON.stringify(scene) && !JSON.stringify(scene, (k, v) => typeof v === 'function' ? '@@' : v).includes('@@'), 'only data, no functions');
    const people = scene.pieces.flatMap(p => p.characters.map(c => c.id));
    const ids = [...people, ...scene.pieces.flatMap(p => [...p.finds, ...p.toys].map(item => item.id))];
    bad(new Set(ids).size === ids.length, 'every id must be different');
    const short = (text, max, where) => bad(typeof text === 'string' && text.length <= max, where + ' is missing or longer than ' + max + ' letters');
    for (const task of scene.tasks) {
      bad(people.includes(task.find), 'nobody is called ' + task.find);
      for (const key of ['label', 'clue', 'tip']) short(task[key], 32, task.find + ' ' + key);
      bad(task.tag?.length === 2, task.find + ' needs two tag words');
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
        if (c.shadow) known([c.shadow], c.id);
        if (c.act) for (const layer of c.layers) {bad(!twice.has(layer), layer + ' belongs to two guests');twice.add(layer);}
        known(c.layers, c.id);
        bad(!c.tap || piece.moves[c.tap], c.id + ' has no move called ' + c.tap);
        for (const line of [...c.says, ...c.after||[]]) for (const part of Array.isArray(line) ? [line[0], line[2]] : [line]) short(part, 40, c.id + ' says "' + part + '", which');
      }
      for (const f of piece.finds) {
        if (f.layer || !f.cover) known([f.layer], f.id);
        bad(people.includes(f.reaction), f.id + ' is thanked by nobody');
        short(f.hint, 32, f.id + ' hint');short(f.thanks, 32, f.id + ' thanks');
        const x = piece.x+f.x*piece.scale, y = piece.y+f.y*piece.scale;
        bad(x > 0 && y > 0 && x < W && y < H, f.id + ' is outside the world');
        bad(!piece.travels, f.id + ' is on something that travels');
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
      for (const t of piece.toys) {
        bad(piece.moves[t.move], t.id + ' has no move called ' + t.move);
        bad(!t.calls || scene.pieces.some(p => p.id === t.calls && p.travels), t.id + ' calls ' + t.calls + ', which does not travel');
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
        bad(every >= way[way.length-1].at-way[0].at, piece.id + ' sets off again before it has left');
        for (const p of [way[0], way[way.length-1]]) bad(p.x >= W || p.y >= H || p.x+set.width*piece.scale <= 0 || p.y+set.height*piece.scale <= 0, piece.id + ' starts or ends its trip in full view');
        known(wheels.map(w => w.layer), piece.id);
        for (const task of scene.tasks) bad(!piece.characters.some(c => c.id === task.find), task.find + ' is part of the story but travels');
      }
      for (const [name, move] of Object.entries(piece.moves)) for (const step of [...move.steps, ...move.show||[]]) {
        known(step.layers || [step.layer], name);
        bad(step.at+step.for <= move.length, name + ' has a step that outlasts it');
      }
      if (1/piece.scale > 3) notes.push(scene.id + ': ' + piece.id + ' is painted ' + (1/piece.scale).toFixed(1) + ' times larger than it is shown');
    }
    const mb = n => (n/1048576).toFixed(1) + ' MB';
    const known = [...people, ...scene.pieces.map(p => p.id)];
    for (const [name, stops] of [['ending', scene.ending.look], ['party', scene.party?.look]]) for (const [i, stop] of (stops||[]).entries()) {
      bad(!i || stop.at > stops[i-1].at, 'the ' + name + ' camera needs rising times');
      bad(stop.follow ? known.includes(stop.follow) : stop.x >= 0 && stop.x <= W && stop.y >= 0 && stop.y <= H, 'the ' + name + ' camera looks at nothing');
    }
    bad(!scene.ending.call || scene.pieces.some(p => p.id === scene.ending.call && p.travels), 'the ending calls something that does not travel');
    if (scene.party) bad(scene.party.look?.length && scene.party.duration > 4, 'the party needs a camera path and more than 4 seconds');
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

if (require.main === module) {
  const {problems, notes} = check();
  for (const note of notes) console.log('note  ' + note);
  for (const problem of problems) console.log('FIX   ' + problem);
  console.log(problems.length ? problems.length + ' to fix' : 'All scenes pass');
  process.exitCode = problems.length ? 1 : 0;
}
module.exports = {check, load, measure, parts, worldFolders};
