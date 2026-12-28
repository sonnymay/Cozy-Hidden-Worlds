const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/platform/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const room = async options => {
  const g = await start({world: 'platform', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:3900,y:500,s:normal};cam={...goal}');await settle(g);
  g.run(look(1720,1800));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='platform')});
const plan = () => JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [x/2,1590+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();
const spots = {'gold-whistle': [3140,408], 'tiny-umbrella': [4934,560], 'lemon-drop': [2692,553]};
const saved = () => {const entries = new Map();return {entries, storage: {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}}};

// The corners of every picture of one guest, on the page, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>(p.characters||[]).some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('the platform stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), {layers} = plan();
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  assert.equal(ours.length,layers.length);
  ours.forEach(({piece, ...mine}, i) => {
    const layer = layers[i];
    assert.equal(mine.id,layer.id,'same order, back to front');assert.equal(piece.id,'platform-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[0,1590,.5,1.5]);
  });
});

test('six guests and three finds, and every line is one short sentence',() => {
  const {scene} = found(), {characters} = plan();
  assert.deepEqual([...scene.pieces.flatMap(p => (p.characters||[]).map(c => c.id))].sort(),[...characters].sort());
  assert.deepEqual([...scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id))].sort(),['gold-whistle','lemon-drop','tiny-umbrella']);
  const lines = [...scene.pieces.flatMap(p => [...(p.characters||[]).flatMap(c => c.says),...(p.finds||[]).flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the art notes are kept: the frog’s hands are over the tuba, and nobody stands on the footbridge',() => {
  const {layers} = plan(), at = id => {const i = layers.findIndex(l => l.id===id);assert.ok(i>=0,id);return i}, box = id => layers[at(id)];
  for (const [under, over] of [['tuba-frog','tuba'],['tuba','frog-hand-far'],['tuba','frog-hand-near'],['hen-drum','drum-hen'],['accordion-goat','accordion'],['late-cheetah','scarf-collar'],['weepy-hippo','hanky'],['beater','mouse-paw-near']]) assert.ok(at(under)<at(over),under+' is under '+over);
  const bridge = box('footbridge'), all = found().scene.pieces.flatMap(p => (p.characters||[]).map(c => c.layers)).flat();
  assert.equal(bridge.y+bridge.height,840,'it goes on over the tracks');
  for (const id of all) {const l = box(id);assert.ok(l.x>bridge.x+bridge.width || l.x+l.width<bridge.x,id+' is on the footbridge')}
  // Feet are on the planks: over the stone edge, under the fence.
  for (const c of found().scene.pieces.flatMap(p => p.characters||[])) {const feet = Math.max(...c.layers.map(id => box(id).y+box(id).height));assert.ok(feet>700 && feet<800,c.id+' stands at '+feet)}
});

test('the room fits every budget at the size of the whole station',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,8);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<limits.part,part.id);
  assert.ok(sizes.screen<24*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('only this room comes into memory, and it leaves again when the player does',async () => {
  const g = await room();
  assert.ok(json(g,'world.memory.loaded').length>=3);
  g.run('goal={x:3900,y:500,s:normal};cam={...goal}');await settle(g);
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

test('whoever gets a find stands close enough to be seen with it on a phone',() => {
  const {scene} = found(), guests = scene.pieces.flatMap(p => p.characters||[]);
  for (const f of scene.pieces.flatMap(p => p.finds||[])) assert.ok(Math.abs(guests.find(c => c.id===f.reaction).x-f.x)/2<300,f.id);
});

test('the finds are kept after a reload, and a new game hides them again',async () => {
  const {entries, storage} = saved();
  let g = await room({storage});
  for (const spot of Object.values(spots)) {await touch(g,...spot);g.frames(230)}
  g = await room({storage});
  assert.equal(drawn(g,'platform-5',['bubble-left','whistle-peeking']),'bubble-left');
  g.run(look(1346,1867));await settle(g);assert.equal(drawn(g,'platform-4',['dark-light','lemon-light']),'dark-light');
  g.run(look(2467,1870));await settle(g);assert.equal(drawn(g,'platform-7',['flag-small','umbrella-rolled']),'flag-small');
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:platform'))),['stage','found','opened','postcard','group']);
  g.run('reset()');await settle(g);g.run('endTour();'+look(1720,1800));await settle(g);
  assert.equal(drawn(g,'platform-5',['bubble-left','whistle-peeking']),'whistle-peeking');
});

test('the umbrella is in one place at a time, and the yellow light is gone once it is eaten',async () => {
  const g = await room();let open = 0;
  await touch(g,...spots['tiny-umbrella']);
  for (let i=0;i<330;i++) {g.frames(1);if (drawn(g,'platform-6',['umbrella-up'])) {open++;assert.equal(drawn(g,'platform-7',['umbrella-rolled']),'')}}
  assert.ok(open>100);
  await touch(g,...spots['lemon-drop']);g.frames(60);
  assert.equal(drawn(g,'platform-4',['lemon-light','dark-light']),'dark-light');
});

test('the departure board swaps its four pictures and puts them back',async () => {
  const g = await room(), four = ['panel-1','panel-2','panel-3','panel-4'], next = four.map(n => n.replace('panel','next'));
  await touch(g,1890,700);
  g.frames(60);assert.equal(drawn(g,'platform-3',[...four,...next]),next.join());
  g.frames(260);assert.equal(drawn(g,'platform-3',[...four,...next]),four.join());
});

test('the hen finds an egg under her for a moment, and never without getting up',async () => {
  const g = await room();let egg = 0;
  await touch(g,3680,570);
  for (let i=0;i<260;i++) {g.frames(1);if (drawn(g,'platform-5',['surprise-egg'])) egg++}
  assert.ok(egg>60);assert.equal(drawn(g,'platform-5',['surprise-egg']),'');
});

test('the round yellow sun on the board is a joke, not a find',async () => {
  const g = await room();
  await touch(g,1831,525);
  assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes('That lemon is the sun!'));
  assert.equal(g.ui.findCount.textContent,'0 / 3');
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*x,y:2*(y-1590)}))');
  assert.equal(toys.length,7);
  for (const {id, x, y} of toys) {
    await touch(g,x,id==='signal' ? 735 : id==='departure-board' ? 700 : y);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(260);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['late-cheetah','tuba-frog','drum-hen']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('finding the mouse brings the one note and the postcard, with or without motion',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced});let ting = 0;
    await touch(g,3985,640);
    for (let i=0;i<360 && !g.run('inCard');i++) {g.frames(1);if (drawn(g,'platform-6',['ting'])) ting++}
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'Ting!');
    assert.equal(ting>30,!reduced);
  }
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await room();
  let party = false;
  for (const spot of Object.values(spots)) {await touch(g,...spot);for (let i=0;i<170;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

test('all six guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), ids = json(g,'story.pieces.flatMap(p=>(p.characters||[]).map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
    assert.equal(ids.length,6);
    // The platform is long, so it is watched from its two ends.
    for (const [x, who] of [[900,ids.slice(0,2)],[1980,ids.slice(2)]]) {
      g.run(look(x,1800));await settle(g);
      for (let i=0;i<50;i++) {g.frames(5);for (const id of who) seen.get(id).push(corners(g,id))}
    }
    for (const [id, list] of seen) {
      const size = Math.min(...list.map(l => l.length)), far = Array.from({length: size}, (_, i) => Math.max(...list.map(l => l[i]))-Math.min(...list.map(l => l[i])));
      if (reduced) assert.ok(Math.max(...far)<.01,id+' moves although motion is off');
      else assert.ok(Math.max(...far)>14,id+' only moves '+Math.max(...far).toFixed(1));
    }
  }
});

test('everybody keeps their own time',() => {
  const {scene} = found(), habits = scene.pieces.flatMap(p => p.characters||[]).map(c => c.habit.every);
  assert.equal(new Set(habits).size,6);
});

test('the test file holds this room and nothing else',() => {
  const page = bundle('platform');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
