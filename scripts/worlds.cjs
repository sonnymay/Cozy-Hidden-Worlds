// What the scripts and tests need to know about worlds: which folders hold one,
// where the builder's test corner is, and what a big world costs a phone.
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

// The builder's test corner. It is never shipped, and only ever added to a page
// that asks for it, but it is checked like any scene.
const corner = ['tests/fixtures/test-corner/layers.js', 'tests/fixtures/test-corner/scene.js'];
const withCorner = html => html.replace('<script src="src/saves.js"></script>',
  tag => corner.map(file => '<script src="' + file + '"></script>\n').join('') + tag);
function addCorner(found) {
  const box = vm.createContext({addScene: data => found.scenes.push(data), addLayers: (id, set) => {found.sets[id] = set}});
  for (const file of corner) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), box);
  return found;
}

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

module.exports = {webpSize, corner, withCorner, addCorner, worldFolders, measure, life, parts};
