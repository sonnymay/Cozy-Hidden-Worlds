const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/flower-arcade/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const room = async options => {
  const g = await start({world: 'flower-arcade', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:600,y:600,s:normal};cam={...goal}');await settle(g);
  g.run(look(3820,1795));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='flower-arcade')});
const plan = () => JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [3080+x/2,1585+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();
const spots = {strawberry: [150,686], 'little-can': [1030,456], 'garden-glove': [2734,536]};
const saved = () => {const entries = new Map();return {entries, storage: {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}}};

// The corners of every picture of one guest, on the page, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>p.characters.some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('the flower arcade stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), {layers} = plan();
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  assert.equal(ours.length,layers.length);
  ours.forEach(({piece, ...mine}, i) => {
    const layer = layers[i];
    assert.equal(mine.id,layer.id,'same order, back to front');assert.equal(piece.id,'arcade-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[3080,1585,.5,1.5]);
  });
});

test('eight guests and three finds, and every line is one short sentence',() => {
  const {scene} = found(), {characters} = plan();
  assert.deepEqual([...scene.pieces.flatMap(p => (p.characters||[]).map(c => c.id))].sort(),[...characters].sort());
  assert.deepEqual([...scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id))].sort(),['garden-glove','little-can','strawberry']);
  const lines = [...scene.pieces.flatMap(p => [...(p.characters||[]).flatMap(c => c.says),...(p.finds||[]).flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the art notes are kept: what is on top, and what is never shown',() => {
  const {layers} = plan(), at = id => {const i = layers.findIndex(l => l.id===id);assert.ok(i>=0,id);return i}, box = id => layers[at(id)];
  // Cup, hanky and butterfly on top. The bottle under the poodle. Pot, hamster, front of the pot.
  for (const [under, over] of [['nervous-bull','teacup'],['sneezing-aardvark','checked-hanky'],['butterfly-donkey','big-butterfly'],['perfume-bottle','perfume-poodle'],['perfume-puff','perfume-poodle'],
    ['hamster-pot','flower-pot-hamster'],['flower-pot-hamster','hamster-pot-front'],['grazing-alpaca','alpaca-flower'],['bicycle-bulldog','bike-bell']]) assert.ok(at(under)<at(over),under+' is under '+over);
  assert.ok(box('bicycle-bulldog').height>1.4*box('grazing-alpaca').height,'the bicycle set is half as big again');
  // The real watering can is far from the hamster, whose pot stands by the fountain.
  const {scene} = found(), can = scene.pieces.flatMap(p => p.finds||[]).find(f => f.id==='little-can'), hamster = box('hamster-pot'), fountain = scene.pieces.flatMap(p => p.toys||[]).find(t => t.id==='fountain');
  assert.ok(hamster.x-can.x>100);assert.ok(fountain.x-fountain.width/2-(hamster.x+hamster.width)<30);
});

test('the room fits every budget at the size of the whole station',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,5);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<limits.part,part.id);
  assert.ok(sizes.screen<24*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('only this room comes into memory, and it leaves again when the player does',async () => {
  const g = await room();
  assert.equal(json(g,'world.memory.loaded').length,5);
  g.run('goal={x:600,y:600,s:normal};cam={...goal}');await settle(g);
  assert.deepEqual(json(g,'world.memory.loaded'),[]);
});

test('three finds open with one tap and get their own thank you',async () => {
  const g = await room();
  for (const [i, f] of json(g,'story.finds.map(({id,riddle,hint,thanks,reaction})=>({id,riddle,hint,thanks,reaction}))').entries()) {
    g.run('findClue(story.finds['+i+'],false)');
    assert.ok(g.ui.status.textContent.includes(f.riddle));
    assert.equal(g.run(`helpLine('${f.reaction}')`),f.hint);
    await touch(g,...spots[f.id]);
    assert.equal(g.ui.findCount.textContent,i+1+' / 3');
    let waited = 0;
    while (g.ui.bubbleText.textContent!==f.thanks && waited<110) {g.frames(1);waited++}
    assert.ok(waited<110,f.id+' is never thanked for');
    g.frames(130);
  }
});

test('the finds are kept after a reload, and a new game hides them again',async () => {
  const {entries, storage} = saved();
  let g = await room({storage});
  for (const spot of Object.values(spots)) {await touch(g,...spot);g.frames(230)}
  g = await room({storage});
  assert.equal(drawn(g,'arcade-1',['tulip-open','tulip-closed']),'tulip-open');
  assert.equal(drawn(g,'arcade-2',['pot-open','pot-closed']),'pot-open');
  assert.equal(drawn(g,'arcade-5',['cactus-open','cactus-closed']),'cactus-closed','the little cactus stands up again');
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:flower-arcade'))),['stage','found','opened','postcard','group']);
  g.run('reset()');await settle(g);
  assert.equal(drawn(g,'arcade-1',['tulip-open','tulip-closed']),'tulip-closed');
});

test('the hedgehog swaps between two pictures and is never doubled or gone',async () => {
  const g = await room(), poses = ['cactus-hedgehog','hedgehog-out','hedgehog-pot'], seen = new Set();
  await touch(g,2790,720);
  for (let i=0;i<110;i++) {g.frames(1);seen.add(drawn(g,'arcade-5',poses))}
  assert.deepEqual([...seen].sort(),['cactus-hedgehog','hedgehog-out,hedgehog-pot']);
  g.frames(200);seen.clear();
  await touch(g,...spots['garden-glove']);
  let hugs = 0;
  for (let i=0;i<260;i++) {g.frames(1);const pose = drawn(g,'arcade-5',poses);seen.add(pose);
    if (drawn(g,'arcade-5',['hug-cactus'])) {hugs++;assert.equal(pose,'hedgehog-out,hedgehog-pot','a hug needs both paws');assert.equal(drawn(g,'arcade-5',['cactus-closed','cactus-open']),'','one smallest cactus')}}
  assert.ok(hugs>60);assert.equal(seen.size,2);
});

test('the bell on the counter sends up every butterfly, without a word',async () => {
  const g = await room(), seen = new Set();
  await touch(g,1096,548);
  for (let i=0;i<120;i++) {g.frames(1);for (const id of ['counter-bell']) if (g.run(`world.toyActive('${id}')`)) seen.add(id)}
  assert.ok(seen.has('counter-bell'));
  assert.equal(g.run('state.stage'),0);assert.equal(g.ui.bubble.hidden,true,'no words');
});

test('the painted grey can and the red roses are jokes, not finds',async () => {
  for (const [x, y, line] of [[1048,716,'That one is much too big!'],[822,494,'Only roses. I ate one.']]) {
    const g = await room();
    await touch(g,x,y);
    assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes(line),line);
    assert.equal(g.ui.findCount.textContent,'0 / 3');
  }
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-3080),y:2*(y-1585)}))');
  assert.equal(toys.length,9);
  for (const {id, x, y} of toys) {
    await touch(g,x,y);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(260);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['perfume-poodle','bicycle-bulldog','butterfly-donkey']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('the bell stays on the bicycle, and the cactus stays in the hug',() => {
  const {scene} = found(), part = n => scene.pieces.find(p => p.id==='arcade-'+n);
  for (const {steps} of [part(4).characters.find(c => c.id==='bicycle-bulldog').habit,...Object.values(part(4).moves)]) for (const step of steps) if (step.layers.includes('bicycle-bulldog')) assert.ok(step.layers.includes('bike-bell'));
});

test('finding the aardvark brings the sneeze and the postcard, with or without motion',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced});let petals = 0;
    await touch(g,2545,655);
    for (let i=0;i<330 && !g.run('inCard');i++) {g.frames(1);if (drawn(g,'arcade-5',['storm-1'])) petals++}
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'Bless you!');
    assert.equal(petals>40,!reduced);
  }
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await room();
  let party = false;
  for (const spot of Object.values(spots)) {await touch(g,...spot);for (let i=0;i<170;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

test('all eight guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), ids = json(g,'story.pieces.flatMap(p=>p.characters.map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
    assert.equal(ids.length,8);
    for (let i=0;i<50;i++) {g.frames(5);for (const id of ids) seen.get(id).push(corners(g,id))}
    for (const [id, list] of seen) {
      const size = Math.min(...list.map(l => l.length)), far = Array.from({length: size}, (_, i) => Math.max(...list.map(l => l[i]))-Math.min(...list.map(l => l[i])));
      if (reduced) assert.ok(Math.max(...far)<.01,id+' moves although motion is off');
      else assert.ok(Math.max(...far)>14,id+' only moves '+Math.max(...far).toFixed(1));
    }
  }
});

test('everybody keeps their own time',() => {
  const {scene} = found(), habits = scene.pieces.flatMap(p => p.characters||[]).map(c => c.habit.every);
  assert.equal(new Set(habits).size,8);
});

test('the test file holds this room and nothing else',() => {
  const page = bundle('flower-arcade');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
