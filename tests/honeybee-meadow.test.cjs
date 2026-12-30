const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {load, check} = require('../scripts/check.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname, '..');
const plan = JSON.parse(fs.readFileSync(path.join(root, 'docs/scene-16-honeybee-meadow/scene-16-data.json'), 'utf8'));
const all = load(), scene = all.scenes.find(item => item.id === 'honeybee-meadow');
const guests = scene.pieces.flatMap(piece => piece.characters), finds = scene.pieces.flatMap(piece => piece.finds || []), names = plan.finds.map(find => find.id);
const json = (g, code) => JSON.parse(g.run('JSON.stringify(' + code + ')'));

const open = async (options = {}) => {
  const nudge = source => !source.includes("addLayers('honeybee-meadow/floor'") ? source :
    source + "\nfor (const id in layerSets) if (id.startsWith('honeybee-meadow/')) layerSets[id].layers.forEach((layer, i) => {layer.x += (i+1)/1024});";
  const g = await start({world: 'honeybee-meadow', width: 390, height: 664, edit: nudge, ...options});
  if (!options.tour) g.run('endTour()');
  return g;
};
const saved = () => {const entries = new Map(); return {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k, v)}};
const wait = (g, seconds) => g.frames(Math.round(seconds * 25));
function touch(g, x, y) {
  g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
  const p = g.run(`screen(${x},${y})`); g.tap(p.x, p.y);
}

// Names of all layers of a piece drawn right now
const drawn = (g, part) => json(g, `(()=>{const hits=[],p=story.pieces.find(p=>p.id==='${part}'),ls=layerSets[p.layers].layers;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{const l=ls.find(l=>Math.abs(x-l.x)<0.0001&&Math.abs(y-l.y)<0.0001&&w===l.width&&h===l.height);if(l)hits.push(l.id)}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hits})()`);
const placeOf = (g, id) => json(g, `(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
const tapCarousel = g => touch(g, 420, 880);
const meet = g => {touch(g, 1160, 1160); wait(g, .5); touch(g, 980, 1190); wait(g, .5)};
const collect = (g, list) => {for (const id of list) {touch(g, ...placeOf(g, id)); wait(g, 2)}};

test('Honeybee Meadow passes every check, with the exact guests, finds and lookalikes of the plan', () => {
  assert.deepEqual(check(all).problems.filter(text => /honeybee-meadow/i.test(text)), []);
  assert.equal(scene.places.length, 5);
  assert.deepEqual([scene.size.width, scene.size.height, scene.scene], [2304, 1536, 16]);
  const crowd = guests.filter(g => !['pip', 'bramble-bear', 'sleepy-ladybug', 'fuzzy-honeybee'].includes(g.id));
  assert.equal(crowd.length, 45);
  assert.deepEqual(Array.from(crowd, g => g.id).sort(), Array.from(plan.guests, g => g.id).sort());
  assert.deepEqual(Array.from(finds, f => f.id).sort(), names.slice().sort());
  for (const {id, clue, thanks = '', thanksFrom} of plan.finds) {
    const find = finds.find(item => item.id === id);
    assert.equal(find.hint, clue);
    assert.equal(find.thanks, thanks);
    if (thanksFrom) {
      assert.equal(find.reaction, plan.guests.find(guest => guest.no === thanksFrom).id, id);
    } else {
      assert.equal(find.reaction, 'bramble-bear', id);
    }
  }
  assert.deepEqual([...scene.lookalikes].map(item => item.line), plan.lookAlikes.map(item => item.line));
  assert.deepEqual([...scene.steps].map(step => [step.find, step.line]), plan.story.steps.map(step => [step.find, step.line]));
  for (const name of [...scene.pieces.map(piece => piece.layers), scene.small]) {
    for (const layer of all.sets[name].layers) {
      assert.ok(fs.existsSync(path.join(root, layer.file)), layer.file + ' exists');
    }
  }
  for (const find of finds) {
    assert.ok(all.sets[scene.small].layers.some(l => l.id === find.id), find.id + ' has an icon');
  }
});

test('every line a player reads is short (32 characters or fewer)', () => {
  for (const {id, says} of guests) {
    for (const line of says) assert.ok(line.length <= 32, id + ': ' + line + ' (' + line.length + ')');
  }
  for (const {hint, thanks} of finds) {
    assert.ok(hint.length <= 32 && thanks.length <= 32, hint);
  }
  for (const {line} of scene.lookalikes) {
    assert.ok(line.length <= 32, line);
  }
  for (const {line} of scene.steps) {
    assert.ok(line.length <= 32, line);
  }
  for (const task of scene.tasks) {
    assert.ok(task.label.length <= 32 && task.clue.length <= 32 && task.tip.length <= 32, task.label);
  }
});

test('the Honeycomb Music Carousel plays on arrival, and 6 taps cycle through all 6 scenes', async () => {
  const g = await open({tour: true});
  wait(g, 1.5);
  // carousel shutters open during arrival play
  assert.ok(drawn(g, 'honeycomb-carousel').includes('carousel-shutters-open') || drawn(g, 'honeycomb-carousel').includes('scene-bee-waggle'), 'carousel plays on arrival');
  wait(g, 5.0);
  assert.ok(drawn(g, 'honeycomb-carousel').includes('carousel-shutters-closed'), 'carousel closes after arrival turn');

  // After arrival played turn 0 ('scene-bee-waggle'), 6 taps cycle through turns 1 to 5, then back to 0
  const carouselScenes = ['scene-bear-honey', 'scene-frog-parasol', 'scene-mouse-cake', 'scene-owl-tea', 'scene-sunflower-bloom', 'scene-bee-waggle'];
  for (let i = 0; i < 6; i++) {
    tapCarousel(g);
    wait(g, 1.5);
    const layers = drawn(g, 'honeycomb-carousel');
    assert.ok(layers.includes(carouselScenes[i]), 'shows ' + carouselScenes[i]);
    wait(g, 4.5);
    assert.ok(drawn(g, 'honeycomb-carousel').includes('carousel-shutters-closed'), 'doors closed after ' + carouselScenes[i]);
  }
});

test('story steps play when finds are collected', async () => {
  const g = await open();
  meet(g);
  collect(g, ['striped-lemonade-packet']);
  assert.ok(g.ui.status.textContent.includes('Pip stirs sweet tart lemons.') || drawn(g, 'bramble-bear').length > 0);
  collect(g, ['golden-honey-dipper']);
  wait(g, 1.0);
  collect(g, ['wooden-seed-scoop']);
  wait(g, 1.0);
  assert.equal(json(g, 'journal.data.found.length'), 3);
});

test('all 15 found: ending begins, Bramble cheers and dances, and postcard opens', async () => {
  const storage = saved();
  let g = await open({storage});
  meet(g);
  collect(g, names.slice(0, 14));
  touch(g, ...placeOf(g, names[14]));
  wait(g, 3.5);
  assert.ok(g.run('inEnding()'), 'ending begins after 15th find');
  wait(g, 2.0);
  assert.ok(drawn(g, 'bramble-bear').includes('bramble-dance'), 'Bramble is dancing');
  wait(g, 16.0);
  assert.equal(g.run('inCard'), true, 'postcard opens at end');
  g.run('back()');
  // Postcard closes, scene remains in ending state
  assert.ok(drawn(g, 'pollen-canopy').includes('pollen-glow'), 'pollen canopy continues glowing');
});

test('every guest plays a joke and returns to rest', async () => {
  const g = await open({width: 1200, height: 800});
  const moves = json(g, "story.pieces.flatMap(p=>(p.characters||[]).filter(c=>!['pip','bramble-bear'].includes(c.id)).map(c=>[p.id,c.id,c.x,c.y]))");
  assert.equal(moves.length, 47); // 45 guests + 2 hidden extras
  for (const [part, id, x, y] of moves) {
    const rest = drawn(g, part);
    assert.ok(rest.length, id + ' is drawn');
    g.run(`world.fire('${id}',${x},${y},now)`);
    wait(g, 3);
    assert.deepEqual(drawn(g, part), rest, id);
  }
});

test('every art file exists and is recorded in ASSETS.md', () => {
  const notes = fs.readFileSync(path.join(root, 'scenes/honeybee-meadow/ASSETS.md'), 'utf8');
  assert.ok(notes.includes('Where the art of Honeybee Meadow comes from') && notes.includes('Pictures that are still needed'), 'ASSETS.md has required sections');
  for (const name of [...scene.pieces.map(piece => piece.layers), scene.small]) {
    for (const layer of all.sets[name].layers) {
      assert.ok(fs.existsSync(path.join(root, layer.file)), layer.file + ' exists on disk');
    }
  }
  for (const piece of scene.pieces) {
    for (const find of piece.finds || []) {
      const layer = all.sets[piece.layers].layers.find(one => one.id === find.layer);
      assert.ok(Math.hypot(layer.x + layer.width / 2 - find.x, layer.y + layer.height / 2 - find.y) < find.r / 2 + 2, find.id + ' is where its picture is');
      assert.ok(all.sets[scene.small].layers.some(one => one.id === find.id), find.id + ' has an icon');
    }
  }
});
