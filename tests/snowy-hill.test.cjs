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
const calm = ['ear-left','ear-right','arm-left','arm-right','snow-body'];
const extras = ['squirrel-fisher','hamster-peddler'], hug = ['bear-cub','polar-bear','ermine','raccoon-hug','mouse'];
const meet = g => {touch(g,1030,1010);wait(g,1);touch(g,735,1190);wait(g,1)};
const collect = (g, list) => {for (const id of list) {touch(g,...placeOf(g,id));wait(g,4)}};

test('the village passes every check, with the guests and finds of the plan',() => {
  assert.deepEqual(check(all).problems.filter(text => /snowy/i.test(text)),[]);
  assert.deepEqual([...guests].map(guest => guest.id).sort(),[...plan.guests.map(guest => guest.id),...plan.mainCharacters.map(guest => guest.id),...extras].sort());
  assert.equal(plan.guests.length,45);
  for (const id of extras) assert.deepEqual([...guests.find(guest => guest.id===id).says],[],id+' has no words');
  for (const {id, height} of plan.guests) {const guest = guests.find(item => item.id===id);assert.equal((guest.below[1]-8*2-guest.above[1])/2,height+4,id)}
  assert.deepEqual([...finds].map(find => find.id).sort(),[...names].sort());
  for (const {id, clue, thanks = '', thanksFrom} of plan.finds) {
    const find = finds.find(item => item.id===id);
    assert.equal(find.hint,clue);assert.equal(find.thanks,thanks);
    if (thanksFrom) assert.equal(find.reaction,plan.guests.find(guest => guest.no===thanksFrom).id,id);
  }
  assert.deepEqual([...scene.lookalikes].map(item => item.line),plan.lookAlikes.map(item => item.line));
  assert.deepEqual([...scene.steps].map(step => [step.find,step.line]),plan.story.steps.slice(0,3).map(step => [step.find,step.line]));
  assert.ok(!scene.pieces.some(piece => /stand-in/i.test(JSON.stringify(all.sets[piece.layers]))),'no stand-ins are left');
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
  wait(g,9);assert.deepEqual(drawn(g,'snowball'),[]);assert.deepEqual(drawn(g,'cub-ball'),['small-ball']);
  wait(g,3);assert.deepEqual(drawn(g,'snow-bunny'),calm);
});

test('six taps, six endings, and he always ends as the big snow bunny',async () => {
  const g = await open(), marks = ['cold-arms','tummy-raccoon','upside-down','ear-3','tiny-5','face-sleepy'];
  for (let n = 0; n < 7; n++) {
    roll(g);
    const now = new Set();
    for (let i = 0; i < 60; i++) {wait(g,.2);for (const part of ['snow-bunny','front']) for (const id of drawn(g,part)) now.add(id)}
    assert.deepEqual(marks.filter(id => now.has(id)),[marks[n%6]],'ending '+(n+1));
    // He wears nothing that he was not given yet, not even upside down.
    assert.ok(![...now].some(id => /^(warm|hold|hug|upside-m|upside-h)/.test(id)));
    assert.deepEqual(drawn(g,'snow-bunny'),calm);
    assert.deepEqual([...drawn(g,'snowball'),...drawn(g,'cub-ball'),...drawn(g,'front')],['small-ball']);
  }
});

test('upside down he keeps on what he was given',async () => {
  const g = await open();
  meet(g);collect(g,['ear-muffs']);wait(g,6);
  for (let n = 0; n < 2; n++) {roll(g);wait(g,12)}
  roll(g);wait(g,4);
  assert.deepEqual(drawn(g,'snow-bunny'),['upside-down','upside-muffs']);
});

test('there is always a ball or a bunny, and a second tap piles nothing up',async () => {
  const g = await open();
  for (let n = 0; n < 6; n++) {
    roll(g);
    for (let i = 0; i < 110; i++) {
      g.frames(2);
      if (i===20) roll(g);
      assert.ok(drawn(g,'snow-bunny').includes('snow-body') || drawn(g,'snowball').includes('ball') || drawn(g,'snow-bunny').includes('upside-down') || drawn(g,'front').includes('snow-cloud'),'ending '+(n+1)+', moment '+i);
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
      const him = drawn(g,'snow-bunny');
      assert.ok(!drawn(g,'snowball').includes('ball') && drawn(g,'cub-ball').includes('small-ball'));
      assert.notEqual(him.includes('snow-body'),him.includes('upside-down'));
      [...him,...drawn(g,'front')].forEach(id => poses.add(id));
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
  const warm = g => ['warm-ear-muffs','warm-bottle'].every(id => drawn(g,'snow-bunny').includes(id)) && drawn(g,'snow-bunny').includes('hold-left');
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
    const him = drawn(g,'snow-bunny');
    for (const id of ['pip-in-arms','hug-arm-left','hug-arm-right',...hug.map(id => 'hug-'+id),...hug.map(id => 'hug-ears-'+id)]) assert.ok(him.includes(id),id);
    for (const id of ['arm-left','arm-right','arm-left-out','arm-right-out','warm-mitten','hold-left','warm-bottle','pip-hugs-tummy']) assert.ok(!him.includes(id),'not '+id);
    for (const id of hug) assert.ok(!drawn(g,id).includes(id),id+' is not in two places');
    assert.deepEqual(drawn(g,'pip'),['pip-sled']);
  };
  hugged(g);
  g = await open({storage});g.frames(5);hugged(g);
  roll(g);wait(g,12);hugged(g);
});

for (const reduced of [false,true]) test('the gold ring always stands around a find you can see and tap'+(reduced ? ', without motion too' : ''),async () => {
  for (const id of names) {
    const g = await open({reduced});
    meet(g);
    // No snowball was rolled. Two taps on the picture in the list bring the ring.
    const ask = () => g.run(`findClue(story.finds.find(f=>f.id==='${id}'),false)`);
    ask();wait(g,.5);ask();wait(g,4);
    assert.equal(g.ui.status.textContent,'Look inside the gold ring.',id);
    assert.ok(drawn(g,{snowshoe: 'track', domino: 'wall-find'}[id]||'finds').includes(id),id+' can be seen');
    const [x, y] = placeOf(g,id), p = g.run(`screen(${x},${y})`);
    g.tap(p.x,p.y);wait(g,.3);
    assert.deepEqual(json(g,'journal.data.found'),[id],id+' is found by a tap in the ring');
  }
});

test('Dragon Egg 4 takes three taps, and is on no list',async () => {
  const g = await open();
  for (const state of ['egg-coat','egg-peek','egg-crumbs']) {touch(g,324,1096);wait(g,.8);assert.deepEqual(drawn(g,'egg').filter(id => id!=='egg-cloud'),[state])}
  assert.deepEqual(json(g,'journal.data.secrets'),['snowy-egg']);
  assert.ok(!scene.tasks.some(task => /egg/.test(task.find)) && !names.some(id => /egg/.test(id)));
});

test('every guest tells a joke, and is back as before after it',async () => {
  const g = await open({width: 1200, height: 800});
  const moves = json(g,"story.pieces.flatMap(p=>(p.characters||[]).filter(c=>c.id!=='snow-bunny').map(c=>[p.id,c.id,c.x,c.y,c.turns||[c.tap]]))");
  assert.equal(moves.length,48);
  for (const [part, id, x, y, turns] of moves) {
    const rest = drawn(g,part);
    assert.ok(rest.length,id+' is there');
    for (const _ of turns) {g.run(`world.fire('${id}',${x},${y},now)`);wait(g,1);wait(g,5)}
    assert.deepEqual(drawn(g,part),rest,id);
  }
});

test('the hamster has two hats, and one tap changes them',async () => {
  const g = await open(), hats = () => drawn(g,'hamster-peddler').filter(id => /hat$/.test(id));
  assert.deepEqual(hats(),['red-hat']);
  g.run("world.fire('hamster-peddler',0,0,now)");wait(g,3);assert.deepEqual(hats(),['old-hat']);
  g.run("world.fire('hamster-peddler',0,0,now)");wait(g,3);assert.deepEqual(hats(),['red-hat']);
});

test('the art has its line, the finds have none, and every file is there',() => {
  // The line was made once and is in the pictures. These are the numbers.
  const notes = fs.readFileSync(path.join(root,'scenes/snowy-hill/ASSETS.md'),'utf8');
  for (const word of ['#552F17','2 scene pixels','95%','No line on finds','chef hat']) assert.ok(notes.includes(word),word);
  assert.ok(!/stand-in|still needed/i.test(notes));
  for (const name of [...scene.pieces.map(piece => piece.layers),scene.small]) for (const layer of all.sets[name].layers) assert.ok(fs.existsSync(path.join(root,layer.file)),layer.file);
  for (const piece of scene.pieces) for (const find of piece.finds||[]) {
    const layer = all.sets[piece.layers].layers.find(one => one.id===find.layer);
    assert.ok(Math.hypot(layer.x+layer.width/2-find.x,layer.y+layer.height/2-find.y)<find.r/2+2,find.id+' is where its picture is');
    assert.ok(all.sets[scene.small].layers.some(one => one.id===find.id),find.id+' has an icon');
  }
});
