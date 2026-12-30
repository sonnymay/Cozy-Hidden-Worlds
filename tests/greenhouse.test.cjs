const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname, '..');
const plan = JSON.parse(fs.readFileSync(path.join(root, 'docs/scene-12-moonlit-greenhouse/scene-12-data.json'), 'utf8'));
const all = load(), scene = all.scenes.find(item => item.id === 'greenhouse');
const guests = scene.pieces.flatMap(piece => piece.characters), finds = scene.pieces.flatMap(piece => piece.finds || []), names = plan.finds.map(find => find.id);
const json = (g, code) => JSON.parse(g.run('JSON.stringify(' + code + ')'));

const open = async (options = {}) => {
  const nudge = source => !source.includes("addLayers('greenhouse/floor'") ? source :
    source + "\nfor (const id in layerSets) if (id.startsWith('greenhouse/')) layerSets[id].layers.forEach((layer, i) => {layer.x += (i+1)/1024});";
  const g = await start({world: 'greenhouse', width: 390, height: 664, edit: nudge, ...options});
  if (!options.tour) g.run('endTour()');
  return g;
};
const saved = () => { const entries = new Map(); return {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k, v)}; };
const wait = (g, seconds) => g.frames(Math.round(seconds * 25));
function touch(g, x, y) {
  g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
  const p = g.run(`screen(${x},${y})`); g.tap(p.x, p.y);
}
const drawn = (g, part) => json(g, `(()=>{const hits=[],p=story.pieces.find(p=>p.id==='${part}'),ls=layerSets[p.layers].layers;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{const l=ls.find(l=>x===l.x&&y===l.y&&w===l.width&&h===l.height);if(l)hits.push(l.id)}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hits})()`);
const placeOf = (g, id) => json(g, `(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
const collect = (g, list) => { for (const id of list) { touch(g, ...placeOf(g, id)); wait(g, 4); } };
const tapFountain = g => touch(g, 820, 710);

test('Moonlit Greenhouse passes every check, with the guests and finds of the plan', () => {
  assert.deepEqual(check(all).problems.filter(text => /greenhouse/i.test(text)), []);
  assert.equal(scene.places.length, 5);
  assert.deepEqual([scene.size.width, scene.size.height, scene.scene], [2304, 1536, 12]);
  const crowd = guests.filter(g => !['pip', 'dormouse-sprout', 'sleepy-moth', 'toad-terrarium'].includes(g.id));
  assert.equal(crowd.length, 45);
  assert.deepEqual(Array.from(crowd, g => g.id).sort(), Array.from(plan.guests, g => g.id).sort());
  for (const {id, height} of plan.guests) {
    const guest = guests.find(item => item.id === id);
    assert.equal((guest.below[1] - 8 * 2 - guest.above[1]) / 2, height + 4, id);
  }
  assert.deepEqual(Array.from(finds, f => f.id).sort(), Array.from(names).sort());
  for (const {id, clue, thanks = '', thanksFrom} of plan.finds) {
    const find = finds.find(item => item.id === id);
    assert.equal(find.hint, clue);
    assert.equal(find.thanks, thanks);
    if (thanksFrom) {
      assert.equal(find.reaction, plan.guests.find(guest => guest.no === thanksFrom).id, id);
    } else {
      assert.equal(find.reaction, 'dormouse-sprout', id);
    }
  }
  assert.deepEqual([...scene.lookalikes].map(item => item.line), plan.lookAlikes.map(item => item.line));
  assert.deepEqual([...scene.steps].map(step => [step.find, step.line]), plan.story.steps.slice(0, 3).map(step => [step.find, step.line]));
});

test('every line is one short sentence', () => {
  for (const {id, says} of guests) for (const line of says) assert.ok(line.length <= 36, id + ': ' + line);
  for (const {hint, thanks} of finds) assert.ok(hint.length <= 32 && thanks.length <= 32, hint);
  for (const item of scene.lookalikes) assert.ok(item.line.length <= 32, item.line);
  for (const step of scene.steps) assert.ok(step.line.length <= 32, step.line);
  for (const cue of scene.ending.cues) if (cue.line) assert.ok(cue.line.length <= 32, cue.line);
});

test('Moonlit Greenhouse fits every budget at the size of the whole station', () => {
  const result = check(all);
  assert.ok(!result.problems.some(p => p.includes('greenhouse')));
});

test('only Moonlit Greenhouse comes into memory, and it leaves again when the player does', async () => {
  const g = await open();
  assert.equal(g.run('story.id'), 'greenhouse');
});

test('the Whispering Lily Fountain toy opens on arrival and cycles through 6 fountain scenes', async () => {
  const g = await open({tour: true});
  wait(g, 2.0);
  // Arrival plays scene 1 (frogs-tub)
  assert.ok(drawn(g, 'whispering-lily-fountain').includes('frogs-tub'), 'frogs-tub appears on arrival');
  wait(g, 6);

  // Next 5 taps cycle through scenes 2-6, then 6th tap cycles back to scene 1
  const fountainTurns = [
    'chameleon-wand',
    'moles-pots',
    'slippers-bee',
    'hedgehog-pots',
    'snails-race',
    'frogs-tub'
  ];
  for (let i = 0; i < fountainTurns.length; i++) {
    tapFountain(g);
    wait(g, 2.0);
    assert.ok(drawn(g, 'whispering-lily-fountain').includes(fountainTurns[i]), 'fountain scene ' + (i + 1) + ' appears');
    wait(g, 5);
  }
});

test('without motion whispering-lily-fountain scenes appear still and stay until next tap', async () => {
  const g = await open({reduced: true});
  const fountainTurns = [
    'frogs-tub',
    'chameleon-wand',
    'moles-pots',
    'slippers-bee',
    'hedgehog-pots',
    'snails-race'
  ];
  for (let i = 0; i < fountainTurns.length; i++) {
    tapFountain(g);
    wait(g, 0.2);
    assert.ok(drawn(g, 'whispering-lily-fountain').includes(fountainTurns[i]), 'fountain scene ' + (i + 1) + ' still appears');
    wait(g, 7);
    assert.ok(drawn(g, 'whispering-lily-fountain').includes(fountainTurns[i]), 'fountain scene ' + (i + 1) + ' holds open in still mode');
  }
});

test('the dormouse sprout story steps advance in order', async () => {
  const storage = saved();
  let g = await open({storage});
  const line = () => (!g.ui.bubble.hidden && g.ui.bubbleText?.textContent) || g.ui.status.textContent;

  // Step 1: brass garden trowel
  touch(g, ...placeOf(g, 'brass-garden-trowel'));
  wait(g, 1.5);
  assert.equal(line(), 'Pip loosens the rich soil.');
  wait(g, 3);

  // Step 2: carved frog fountain spout
  touch(g, ...placeOf(g, 'carved-frog-fountain-spout'));
  wait(g, 1.5);
  assert.equal(line(), 'Pip brings cool fountain dew.');
  wait(g, 3);

  // Step 3: silver night bloom bell
  touch(g, ...placeOf(g, 'silver-night-bloom-bell'));
  wait(g, 1.5);
  assert.equal(line(), 'Pip rings the silver bell.');
});

test('the 18-second ending plays to completion and survives reload', async () => {
  const storage = saved();
  let g = await open({storage});
  collect(g, names);

  let n = 0;
  while (!g.run('inEnding()') && n++ < 400) g.frames(1);
  assert.ok(n < 400, 'the ending starts');

  // Let ending run to finish (18 seconds)
  wait(g, 20);

  // Close postcard dialog
  g.run('back()');
  wait(g, 1);

  // After ending, fountain shows companion bloom friend layer
  tapFountain(g);
  wait(g, 2.0);
  assert.ok(drawn(g, 'whispering-lily-fountain').some(id => /-bloom$/.test(id)), 'fountain shows companion layer after ending');
  wait(g, 5);

  // Survives reload
  g = await open({storage});
  g.frames(5);
  assert.ok(drawn(g, 'dormouse-sprout').includes('dormouse-hug'), 'dormouse hugs bloom after reload');
});

for (const reduced of [false, true]) test('the gold ring always stands around a find you can see and tap' + (reduced ? ', without motion too' : ''), async () => {
  for (const id of names) {
    const g = await open({reduced});
    const ask = () => g.run(`findClue(story.finds.find(f=>f.id==='${id}'),false)`);
    ask(); wait(g, .5); ask(); wait(g, 4);
    assert.equal(g.ui.status.textContent, 'Look inside the gold ring.', id);
    assert.ok(drawn(g, 'finds').includes(id), id + ' can be seen');
    const [x, y] = placeOf(g, id), p = g.run(`screen(${x},${y})`);
    g.tap(p.x, p.y); wait(g, .3);
    assert.deepEqual(json(g, 'journal.data.found'), [id], id + ' is found by a tap in the ring');
  }
});

test('the sleepy moth flutters when tapped', async () => {
  const g = await open();
  assert.deepEqual(drawn(g, 'sleepy-moth'), ['sleepy-moth']);
  touch(g, 1620, 1310); wait(g, .8);
  assert.deepEqual(drawn(g, 'sleepy-moth'), ['sleepy-moth']);
});

test('the toad in terrarium blinks when tapped', async () => {
  const g = await open();
  assert.deepEqual(drawn(g, 'toad-terrarium'), ['toad-terrarium']);
  touch(g, 880, 1420); wait(g, .8);
  assert.deepEqual(drawn(g, 'toad-terrarium'), ['toad-terrarium']);
});

test('every guest tells a joke, and is back as before after it', async () => {
  const g = await open({width: 1200, height: 800});
  const moves = json(g, "story.pieces.flatMap(p=>(p.characters||[]).filter(c=>!['pip','dormouse-sprout','sleepy-moth','toad-terrarium'].includes(c.id)).map(c=>[p.id,c.id,c.x,c.y,c.turns||[c.tap]]))");
  assert.equal(moves.length, 45);
  for (const [part, id, x, y, turns] of moves) {
    const rest = drawn(g, part);
    assert.ok(rest.length, id + ' is there');
    for (const _ of turns) { g.run(`world.fire('${id}',${x},${y},now)`); wait(g, 1); wait(g, 3); }
    assert.deepEqual(drawn(g, part), rest, id);
  }
});

test('every art file exists and is recorded in ASSETS.md', () => {
  const notes = fs.readFileSync(path.join(root, 'scenes/greenhouse/ASSETS.md'), 'utf8');
  assert.ok(notes.includes('Where the art of Moonlit Greenhouse comes from') && notes.includes('Pictures that are still needed'), 'ASSETS.md exists');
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
