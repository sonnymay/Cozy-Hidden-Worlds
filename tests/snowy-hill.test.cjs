const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..');
const plan = JSON.parse(fs.readFileSync(path.join(root,'docs/scene-5-snowy-hill-village/scene-5-data.json'),'utf8'));
const all = load(), scene = all.scenes.find(item => item.id==='snowy-hill');
const guests = scene.pieces.flatMap(piece => piece.characters), finds = scene.pieces.flatMap(piece => piece.finds||[]), names = plan.finds.map(find => find.id);
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));

const open = async (options = {}) => {
  // Some pictures share one place, so each one is nudged by a hair to tell them apart.
  const nudge = source => !source.includes("addLayers('snowy-hill/floor'") ? source :
    source+"\nfor (const id in layerSets) if (id.startsWith('snowy-hill/')) layerSets[id].layers.forEach((layer, i) => {layer.x += (i+1)/1024});";
  const g = await start({world: 'snowy-hill', width: 390, height: 664, edit: nudge, ...options});
  if (!options.tour) g.run('endTour()');
  return g;
};
const saved = () => {const entries = new Map();return {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}};
const wait = (g, seconds) => g.frames(Math.round(seconds*25));
function touch(g, x, y) {
  g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
  const p = g.run(`screen(${x},${y})`);g.tap(p.x,p.y);
}
// The names of all layers of a piece that are painted right now.
const drawn = (g, part) => json(g,`(()=>{const hits=[],p=story.pieces.find(p=>p.id==='${part}'),ls=layerSets[p.layers].layers;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{const l=ls.find(l=>x===l.x&&y===l.y&&w===l.width&&h===l.height);if(l)hits.push(l.id)}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hits})()`);
const placeOf = (g, id) => json(g,`(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
const roll = g => touch(g,400,265);
const calm = ['ear-left','ear-right','snow-body','snow-head'];
const meet = g => {touch(g,1030,1010);wait(g,1);touch(g,735,1190);wait(g,1)};
const collect = (g, list) => {for (const id of list) {touch(g,...placeOf(g,id));wait(g,4)}};

test('the village passes every check, with the guests and finds of the plan',() => {
  assert.deepEqual(check(all).problems.filter(text => /snowy/i.test(text)),[]);
  assert.deepEqual([...guests].map(guest => guest.id).sort(),[...plan.guests,...plan.mainCharacters].map(guest => guest.id).sort());
  for (const {id, height} of plan.guests) {const guest = guests.find(item => item.id===id);assert.equal((guest.below[1]-8*2-guest.above[1])/2,height+4,id)}
  assert.deepEqual([...finds].map(find => find.id).sort(),[...names].sort());
  for (const {id, clue, thanks = '', thanksFrom} of plan.finds) {
    const find = finds.find(item => item.id===id);
    assert.equal(find.hint,clue);assert.equal(find.thanks,thanks);
    if (thanksFrom) assert.equal(find.reaction,plan.guests.find(guest => guest.no===thanksFrom).id,id);
  }
  assert.deepEqual([...scene.lookalikes].map(item => item.line),plan.lookAlikes.map(item => item.line));
  assert.deepEqual([...scene.steps].map(step => [step.find,step.line]),plan.story.steps.slice(0,3).map(step => [step.find,step.line]));
});

test('every line is one short sentence',() => {
  for (const {id, says} of guests) for (const line of says) assert.ok(line.length<=36,id+': '+line);
  for (const {hint, thanks} of finds) assert.ok(hint.length<=32 && thanks.length<=32,hint);
});

test('the first snowball rolls by itself, and shows the snowshoe',async () => {
  const g = await open({tour: true});
  assert.ok(!drawn(g,'track').includes('snowshoe'));
  wait(g,2);assert.ok(drawn(g,'snowball').includes('ball'));
  wait(g,1);assert.ok(drawn(g,'track').includes('snowshoe'));
  wait(g,9);assert.deepEqual(drawn(g,'snowball'),['small-ball']);assert.deepEqual(drawn(g,'snow-bunny'),calm);
});

test('six taps, six endings, and he always ends as the big snow bunny',async () => {
  const g = await open(), seen = [];
  for (let n = 0; n < 7; n++) {
    roll(g);
    const now = new Set();
    for (let i = 0; i < 50; i++) {wait(g,.2);for (const part of ['behind','snow-bunny','front']) for (const id of drawn(g,part)) if (!calm.includes(id) && id!=='snow-cloud') now.add(id.replace(/-\d$/,''))}
    seen.push([...now].join());
    assert.deepEqual(drawn(g,'snow-bunny'),calm);assert.deepEqual(drawn(g,'arms'),['arm-left','arm-right']);
    assert.deepEqual(drawn(g,'snowball'),['small-ball']);
  }
  assert.deepEqual(seen,['','tummy-raccoon','upside-down','ear','tiny','face-sleepy','']);
});

test('there is always a ball or a bunny, and a second tap piles nothing up',async () => {
  const g = await open();
  for (let n = 0; n < 6; n++) {
    roll(g);
    for (let i = 0; i < 110; i++) {
      g.frames(2);
      if (i===20) roll(g);
      assert.ok(drawn(g,'snow-bunny').includes('snow-body') || drawn(g,'snowball').includes('ball') || drawn(g,'front').includes('upside-down'),'ending '+(n+1)+', moment '+i);
    }
  }
  assert.equal(g.run("world.toyActive('roll')"),false);
});

test('without motion nothing rolls, and he never disappears',async () => {
  const g = await open({reduced: true}), poses = new Set();
  for (let n = 0; n < 6; n++) {
    roll(g);
    for (let i = 0; i < 45; i++) {
      wait(g,.2);
      const front = drawn(g,'front');
      assert.ok(!drawn(g,'snowball').includes('ball') && drawn(g,'snowball').includes('small-ball'));
      assert.notEqual(drawn(g,'snow-bunny').includes('snow-body'),front.includes('upside-down'));
      front.forEach(id => poses.add(id));
    }
  }
  assert.ok(poses.has('upside-down') && poses.has('tummy-raccoon') && poses.has('tiny-5'));
});

test('warm things come in order, and stay on after a roll and after closing the game',async () => {
  const storage = saved();
  let g = await open({storage});
  meet(g);
  collect(g,['hot-water-bottle']);
  assert.ok(!drawn(g,'snow-bunny').includes('warm-bottle'),'the bottle waits for its turn');
  collect(g,['ear-muffs']);
  assert.ok(drawn(g,'snow-bunny').includes('warm-ear-muffs') && !drawn(g,'snow-bunny').includes('warm-bottle'));
  collect(g,['red-mitten']);wait(g,5);
  const warm = g => ['warm-ear-muffs','warm-bottle'].every(id => drawn(g,'snow-bunny').includes(id)) && drawn(g,'arms').includes('warm-mitten');
  assert.ok(warm(g));
  for (let n = 0; n < 6; n++) {roll(g);wait(g,10);assert.ok(warm(g),'after roll '+(n+1))}
  g = await open({storage});g.frames(5);
  assert.ok(warm(g),'after a reload');
});

test('the heart waits for all 15, then everybody hugs him and stays there',async () => {
  const storage = saved();
  let g = await open({storage});
  meet(g);roll(g);wait(g,9);
  collect(g,['knitted-heart']);
  assert.ok(!drawn(g,'snow-bunny').includes('warm-heart'));
  collect(g,names.filter(id => id!=='knitted-heart'));
  let n = 0;while (!g.run('inEnding()') && n++<400) g.frames(1);
  assert.ok(n<400,'the ending starts');
  wait(g,20);
  const hugged = g => {
    assert.ok(drawn(g,'snow-bunny').includes('warm-heart'));
    assert.deepEqual(drawn(g,'hug').sort(),['hug-cub','hug-ears','hug-ermine','hug-mouse','hug-pip','hug-polar-bear','hug-raccoon']);
    assert.deepEqual(drawn(g,'arms'),['arm-left-hug','arm-right-hug']);
    for (const id of ['bear-cub','ermine','polar-bear','mouse','raccoon-hug']) assert.deepEqual(drawn(g,id),[],id+' is not in two places');
    assert.deepEqual(drawn(g,'pip'),['pip-sled']);
  };
  hugged(g);
  g = await open({storage});g.frames(5);hugged(g);
  roll(g);wait(g,10);hugged(g);
});

for (const reduced of [false,true]) test('the gold ring always stands around a find you can see and tap'+(reduced ? ', without motion too' : ''),async () => {
  for (const id of names) {
    const g = await open({reduced});
    meet(g);
    // No snowball was rolled. Two taps on the picture in the list bring the ring.
    const ask = () => g.run(`findClue(story.finds.find(f=>f.id==='${id}'),false)`);
    ask();wait(g,.5);ask();wait(g,4);
    assert.equal(g.ui.status.textContent,'Look inside the gold ring.',id);
    assert.ok(drawn(g,id==='snowshoe' ? 'track' : 'finds').includes(id),id+' can be seen');
    const [x, y] = placeOf(g,id), p = g.run(`screen(${x},${y})`);
    g.tap(p.x,p.y);wait(g,.3);
    assert.deepEqual(json(g,'journal.data.found'),[id],id+' is found by a tap in the ring');
  }
});

test('Dragon Egg 4 takes three taps, and is on no list',async () => {
  const g = await open();
  for (const state of ['egg-coat','egg-peek','egg-crumbs']) {touch(g,248,1084);wait(g,.8);assert.deepEqual(drawn(g,'egg'),[state])}
  assert.deepEqual(json(g,'journal.data.secrets'),['snowy-egg']);
  assert.ok(!scene.tasks.some(task => /egg/.test(task.find)) && !names.some(id => /egg/.test(id)));
});
