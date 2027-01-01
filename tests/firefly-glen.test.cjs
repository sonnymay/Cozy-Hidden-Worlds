const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..');
const plan = JSON.parse(fs.readFileSync(path.join(root,'docs/scene-6-firefly-glen/scene-6-data.json'),'utf8'));
const all = load(), scene = all.scenes.find(item => item.id==='firefly-glen');
const guests = scene.pieces.flatMap(piece => piece.characters), finds = scene.pieces.flatMap(piece => piece.finds||[]), names = plan.finds.map(find => find.id);
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));

const open = async (options = {}) => {
  const nudge = source => !source.includes("addLayers('firefly-glen/floor'") ? source :
    source+"\nfor (const id in layerSets) if (id.startsWith('firefly-glen/')) layerSets[id].layers.forEach((layer, i) => {layer.x += (i+1)/1024});";
  const g = await start({world: 'firefly-glen', width: 390, height: 664, edit: nudge, ...options});
  if (!options.tour) g.run('endTour()');
  return g;
};
const saved = () => {const entries = new Map();return {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}};
const wait = (g, seconds) => g.frames(Math.round(seconds*25));
function touch(g, x, y) {
  g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
  const p = g.run(`screen(${x},${y})`);g.tap(p.x,p.y);
}
// All layers of a piece drawn right now.
const drawn = (g, part) => json(g,`(()=>{const hits=[],p=story.pieces.find(p=>p.id==='${part}'),ls=layerSets[p.layers].layers;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{const l=ls.find(l=>x===l.x&&y===l.y&&w===l.width&&h===l.height);if(l)hits.push(l.id)}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hits})()`);
// Centers of every firefly dot currently drawn by lightPicture() (normal size 26 or filled gap size 29.9).
const skyDots = g => json(g,`(()=>{const hits=[];
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{
    if(i.width===64&&i.height===64&&(Math.abs(w-26)<.2||Math.abs(w-29.9)<.2))hits.push([Math.round(x+w/2),Math.round(y+h/2),w>28?'gap':'dot']);
  }:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hits})()`);
// Count small pictures painted at exact height (lantern = 38) or by image size (sunglasses = 120x52).
const painted = (g, high) => g.run(`(()=>{let n=0;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(h&&Math.abs(h-${high})<.05)n++}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return n})()`);
const shadesCount = g => g.run(`(()=>{let n=0;
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i)=>{if(i.width===120&&i.height===52)n++}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return n})()`);
const placeOf = (g, id) => json(g,`(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
const tapJar = g => touch(g,1135,880);
const meet = g => {touch(g,1135,700);wait(g,.5);touch(g,930,890);wait(g,.5)};
const collect = (g, list) => {for (const id of list) {touch(g,...placeOf(g,id));wait(g,2)}};

test('Firefly Glen passes every check, with the exact guests, finds and lookalikes of the plan',() => {
  assert.deepEqual(check(all).problems.filter(text => /firefly/i.test(text)),[]);
  assert.deepEqual([...guests].map(g => g.id).sort(),[...plan.guests.map(g => g.id),...plan.mainCharacters.map(g => g.id),'coat-penguin'].sort());
  assert.equal(plan.guests.length,45);
  assert.deepEqual([...guests.find(g => g.id==='coat-penguin').says],[],'penguin has no words');
  assert.deepEqual([...finds].map(f => f.id).sort(),[...names].sort());
  for (const {id, clue, thanks = '', thanksFrom} of plan.finds) {
    const find = finds.find(item => item.id===id);
    assert.equal(find.hint,clue);assert.equal(find.thanks,thanks);
    if (thanksFrom) assert.equal(find.reaction,plan.guests.find(guest => guest.no===thanksFrom).id,id);
  }
  assert.deepEqual([...scene.lookalikes].map(item => item.line),plan.lookAlikes.map(item => item.line));
  assert.deepEqual([...scene.steps].map(step => [step.find,step.line]),plan.story.steps.slice(0,3).map(step => [step.find,step.line]));
  for (const name of [...scene.pieces.map(piece => piece.layers),scene.small]) for (const layer of all.sets[name].layers) assert.ok(fs.existsSync(path.join(root,layer.file)),layer.file);
  for (const find of finds) assert.ok(all.sets[scene.small].layers.some(l => l.id===find.id),find.id+' has an icon');
});

test('the checker catches broken light pictures',() => {
  const copy = load(), s = copy.scenes.find(item => item.id==='firefly-glen');
  s.lights = {picture: 'missing-dot', size: 26, from: [1135,820], shows: {'big-jar/nope': {at: 0, draw: .4, leave: .5, dots: [[3000,100]], missing: [-5,10]}}};
  const problems = check(copy).problems.join('\n');
  assert.match(problems,/light pictures need a small dot/);
  assert.match(problems,/needs a move that exists/);
  assert.match(problems,/dots inside the world/);
  assert.match(problems,/missing dot outside the world/);
  assert.match(problems,/smooth timing/);
});

test('every line a player reads is short',() => {
  for (const {id, says} of guests) for (const line of says) assert.ok(line.length<=32,id+': '+line);
  for (const {hint, thanks} of finds) assert.ok(hint.length<=32 && thanks.length<=32,hint);
  for (const {line} of scene.lookalikes) assert.ok(line.length<=32,line);
  for (const {line} of scene.steps) assert.ok(line.length<=32,line);
});

test('the first light picture (whale) plays by itself on arrival, with one missing dot',async () => {
  const g = await open({tour: true});
  assert.equal(skyDots(g).length,0);
  wait(g,3.0);
  const dots = skyDots(g);
  assert.equal(dots.length,scene.lights.shows['big-jar/show-whale'].dots.length,'whale dots without missing eye');
  assert.ok(!dots.some(([, , kind]) => kind==='gap'),'missing dot is empty before ending');
  wait(g,5.0);
  assert.equal(skyDots(g).length,0,'picture returns to the jar');
});

test('six taps on the jar draw six different pictures, and a second tap while active does not pile up',async () => {
  const g = await open();
  meet(g);
  const shows = ['show-whale','show-cat','show-bunny','show-train','show-mixup','show-bear'];
  const shapes = [];
  for (let i = 0; i < 6; i++) {
    tapJar(g);
    wait(g,2.2);
    const dots = skyDots(g);
    assert.equal(dots.length,scene.lights.shows['big-jar/'+shows[i]].dots.length,shows[i]);
    // Tap again mid-picture: jar wobbles, nothing piles up, same picture continues.
    tapJar(g);
    wait(g,.2);
    assert.equal(skyDots(g).length,dots.length,'no pile-up on '+shows[i]);
    shapes.push(dots.map(([x, y]) => Math.round(x/20)+','+Math.round(y/20)).sort().join(';'));
    wait(g,4.2);
    assert.equal(skyDots(g).length,0,'finished '+shows[i]);
  }
  assert.equal(new Set(shapes).size,6,'all six pictures have different shapes');
});

test('without motion, light pictures appear still and stay until the next tap',async () => {
  const g = await open({reduced: true});
  meet(g);
  assert.equal(skyDots(g).length,0);
  const seen = [];
  for (let i = 0; i < 6; i++) {
    tapJar(g);
    wait(g,.2);
    const first = skyDots(g);
    assert.ok(first.length>20,'picture '+(i+1)+' appears immediately');
    wait(g,7);
    assert.deepEqual(skyDots(g),first,'stays still until next tap');
    seen.push(first.map(([x, y]) => x+','+y).join(';'));
  }
  assert.equal(new Set(seen).size,6,'six distinct still pictures');
});

test('story finds play in order: candle, battery, mirror ball',async () => {
  const g = await open();
  meet(g);
  collect(g,['mirror-ball']);
  assert.equal(g.ui.status.textContent,scene.waits,'mirror ball waits for its turn');
  collect(g,['birthday-candle']);
  assert.ok(g.ui.status.textContent.includes('Pfff! Out it went.') || drawn(g,'little-firefly').includes('prop-candle'));
  collect(g,['battery']);
  wait(g,8);
  assert.ok(drawn(g,'little-firefly').includes('firefly-lamp-dark'),'still dark before the giggle');
});

for (const reduced of [false,true]) test('the gold ring always shows a find you can see and tap'+(reduced ? ', without motion too' : ''),async () => {
  for (const id of names) {
    const g = await open({reduced});
    meet(g);
    const ask = () => g.run(`findClue(story.finds.find(f=>f.id==='${id}'),false)`);
    ask();wait(g,.5);ask();wait(g,4);
    assert.equal(g.ui.status.textContent,'Look inside the gold ring.',id);
    assert.ok(drawn(g,'finds').includes(id),id+' is visible');
    const [x, y] = placeOf(g,id), p = g.run(`screen(${x},${y})`);
    g.tap(p.x,p.y);wait(g,.3);
    assert.deepEqual(json(g,'journal.data.found'),[id],id+' is collected');
  }
});

test('all 15 found: active sky picture finishes first, then ending lights her up, everybody wears shades, and every sky picture is whole',async () => {
  const storage = saved();
  let g = await open({storage});
  meet(g);
  collect(g,names.slice(0,14));
  // Start a sky picture right before collecting the 15th find.
  tapJar(g);
  wait(g,1.5);
  assert.ok(skyDots(g).length>0,'whale is in the sky');
  touch(g,...placeOf(g,names[14]));
  wait(g,2.0);
  assert.equal(g.run('inEnding()'),false,'ending waits for the sky picture to finish');
  let n = 0;while (!g.run('inEnding()') && n++<300) g.frames(1);
  assert.ok(n<300,'ending starts once the sky picture returns');
  // During the heart beat (~7.6s into ending), the missing dot is filled!
  wait(g,7.6);
  assert.ok(skyDots(g).some(([, , kind]) => kind==='gap'),'little firefly fills the missing dot in the sky heart');
  wait(g,12);
  assert.equal(g.run('inCard'),true,'postcard opens at the end');
  g.run('back()');
  // Stay lit, clown nose kept, lanterns and sunglasses on everybody!
  assert.ok(drawn(g,'little-firefly').includes('firefly-lamp-lit'),'her lamp stays lit');
  assert.ok(!drawn(g,'little-firefly').includes('firefly-lamp-dark'),'dark lamp is gone');
  assert.ok(drawn(g,'pip').includes('pip-clown-nose'),'Pip keeps the clown nose');
  assert.equal(painted(g,38),46,'lanterns beside Pip and all 45 guests');
  assert.equal(shadesCount(g),47,'everybody wears sunglasses (45 guests + Pip + little firefly)');
  // After the ending, every light picture now includes its missing dot!
  tapJar(g);
  wait(g,2.2);
  const after = skyDots(g);
  assert.equal(after.length,scene.lights.shows['big-jar/show-cat'].dots.length+1,'no dot is missing after the ending');
  assert.ok(after.some(([, , kind]) => kind==='gap'),'she sits right in the gap');
  // Survives a reload too!
  g = await open({storage});g.frames(5);
  assert.ok(drawn(g,'little-firefly').includes('firefly-lamp-lit'),'stays lit after reload');
  assert.equal(shadesCount(g),47,'sunglasses stay after reload');
});

for (const reduced of [false,true]) test('Dragon Egg 5 takes three taps, is on no list'+(reduced ? ', without motion too' : ''),async () => {
  const g = await open({reduced});
  for (const state of ['egg-mushroom','egg-peek','egg-cap']) {
    touch(g,1608,160);
    wait(g,.8);
    assert.deepEqual(drawn(g,'egg'),[state]);
  }
  assert.deepEqual(json(g,'journal.data.secrets'),['glen-egg']);
  assert.ok(!scene.tasks.some(task => /dragon|glen-egg/.test(task.find)) && !names.some(id => /dragon|glen-egg/.test(id)));
});

test('every guest plays a joke and returns to rest',async () => {
  const g = await open({width: 1200, height: 800});
  const moves = json(g,"story.pieces.flatMap(p=>(p.characters||[]).map(c=>[p.id,c.id,c.x,c.y]))");
  assert.equal(moves.length,48);
  for (const [part, id, x, y] of moves) {
    const rest = drawn(g,part);
    assert.ok(rest.length,id+' is drawn');
    g.run(`world.fire('${id}',${x},${y},now)`);
    wait(g,4);
    assert.deepEqual(drawn(g,part),rest,id);
  }
});
