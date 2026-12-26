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

// Read the scene files the page loads, in the same order, then the worked
// example, so the format always has something to check.
const example = ['scenes/floating-market/noodle-boat/layers.js', 'tests/fixtures/noodle-corner.js'];
function load() {
  const scenes = [], sets = {}, worlds = [];
  const box = vm.createContext({addWorld: world => worlds.push(world), addScene: data => scenes.push(data), addLayers: (id, set) => {sets[id] = set}});
  const listed = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="(scenes\/[^"]+)"/g)].map(m => m[1]);
  for (const file of new Set([...listed, ...example])) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box);
  return {scenes, sets, worlds};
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
    const {width: W, height: H} = scene.size;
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
        pixels += layer.width*layer.height*Math.min(1, piece.scale*(piece.sharp||1))**2;
        bad(webpSize(file).join() === [layer.width, layer.height].join(), layer.id + ' is ' + webpSize(file).join(' x ') + ', not the listed size');
        bad(layer.x >= 0 && layer.y >= 0 && layer.x+layer.width <= set.width && layer.y+layer.height <= set.height, layer.id + ' leaves the artboard');
      }
      for (const c of piece.characters) {
        known(c.layers, c.id);
        bad(!c.tap || piece.moves[c.tap], c.id + ' has no move called ' + c.tap);
        for (const line of [...c.says, ...c.after||[]]) for (const part of Array.isArray(line) ? [line[0], line[2]] : [line]) short(part, 40, c.id + ' says "' + part + '", which');
      }
      for (const f of piece.finds) {
        known([f.layer], f.id);
        bad(people.includes(f.reaction), f.id + ' is thanked by nobody');
        short(f.hint, 32, f.id + ' hint');short(f.thanks, 32, f.id + ' thanks');
        const x = piece.x+f.x*piece.scale, y = piece.y+f.y*piece.scale;
        bad(x > 0 && y > 0 && x < W && y < H, f.id + ' is outside the world');
        for (const g of piece.finds) if (g !== f) bad(Math.hypot(f.x-g.x, f.y-g.y) > f.r+g.r, f.id + ' and ' + g.id + ' overlap');
      }
      for (const t of piece.toys) bad(piece.moves[t.move], t.id + ' has no move called ' + t.move);
      for (const [name, move] of Object.entries(piece.moves)) for (const step of [...move.steps, ...move.show||[]]) {
        known(step.layers || [step.layer], name);
        bad(step.at+step.for <= move.length, name + ' has a step that outlasts it');
      }
      if (1/piece.scale > 3) notes.push(scene.id + ': ' + piece.id + ' is painted ' + (1/piece.scale).toFixed(1) + ' times larger than it is shown');
    }
    const mb = n => (n/1048576).toFixed(1) + ' MB';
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
module.exports = {check, load};
