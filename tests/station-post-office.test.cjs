const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/post-office/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const room = async options => {
  const g = await start({world: 'station-post-office', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:3900,y:2500,s:normal};cam={...goal}');await settle(g);
  g.run(look(710,680));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='station-post-office')});
const plan = () => JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [60+x/2,420+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();
const spots = {'tiny-stamp': [1157, 474], 'red-wax': [798, 598], 'gold-clip': [1076, 523]};
const covers = [['post-office-3', 'stamp-in-hole', 'heart-letter', 1157, 474], ['post-office-2', 'wax-in-jar', 'plain-jar', 798, 598], ['post-office-2', 'clip-on-scale', 'clip-gone', 1076, 523]];
const saved = () => {const entries = new Map();return {entries, storage: {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}}};

// The corners of every picture of one guest, on the page, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>(p.characters||[]).some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('the post office stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), {layers} = plan();
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  assert.equal(ours.length,layers.length);
  ours.forEach(({piece, ...mine}, i) => {
    const layer = layers[i];
    assert.equal(mine.id,layer.id,'same order, back to front');assert.equal(piece.id,'post-office-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[60,420,.5,1.5]);
  });
});

test('seven guests and three finds, and every line is one short sentence',() => {
  const {scene} = found(), {characters} = plan();
  assert.deepEqual([...scene.pieces.flatMap(p => (p.characters||[]).map(c => c.id))].sort(),[...characters].sort());
  assert.deepEqual([...scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id))].sort(),['gold-clip', 'red-wax', 'tiny-stamp']);
  const lines = [...scene.pieces.flatMap(p => [...(p.characters||[]).flatMap(c => c.says),...(p.finds||[]).flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the art notes are kept: one scale, the fixed stamp, and hands over what they hold',() => {
  const {layers} = plan(), at = id => {const i = layers.findIndex(l => l.id===id);assert.ok(i>=0,id);return i}, box = id => layers[at(id)];
  for (const [under, over] of [['writing-ferret','love-letter'],['love-letter','ferret-thumb'],['cat-box','box-cat'],['box-cat','cat-box-front'],['letter-scale','proud-guinea'],['big-stamp','licking-calf']]) assert.ok(at(under)<at(over),under+' is under '+over);
  // The painted gold scale is at 687 to 812, 405 to 495 of the 2000 wide painting. The guinea pig and the scale stand over it.
  assert.equal(layers.filter(l => /-scale$/.test(l.id) && l.id!=='clip-on-scale').length,1);
  const scale = box('letter-scale'), pig = box('proud-guinea'), k = 1.3;
  assert.ok(scale.x<=740*k && scale.x+scale.width>=760*k && pig.y<405*k && scale.y+scale.height>=495*k,'only one scale shows');
  // The find is not the beaver's any more. The mice have the flying letters.
  assert.equal(found().scene.pieces.flatMap(p => p.finds || []).find(f => f.id==='gold-clip').reaction,'mail-mice');
  assert.doesNotMatch(JSON.stringify(found().scene),/beaver/i);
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
  assert.ok(json(g,'world.memory.loaded').length>=3);
  g.run('goal={x:3900,y:2500,s:normal};cam={...goal}');await settle(g);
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
  for (const [part, closed, open, x, y] of covers) {g.run(look(...world(x,y)));await settle(g);assert.equal(drawn(g,part,[closed,open]),open)}
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:station-post-office'))),['stage','found','opened','postcard','group']);
  g.run('reset()');await settle(g);g.run('endTour();'+look(710,680));await settle(g);
  for (const [part, closed, open, x, y] of covers) {g.run(look(...world(x,y)));await settle(g);assert.equal(drawn(g,part,[closed,open]),closed)}
});

test('the stamp sticks to the stork, the paws stay a while, and the letters become one pile',async () => {
  const g = await room();let stamp = 0, paws = 0, pile = 0;
  await touch(g,...spots['tiny-stamp']);
  for (let i=0;i<330;i++) {g.frames(1);if (drawn(g,'post-office-2',['stamp-forehead'])) stamp++}
  await touch(g,...spots['red-wax']);
  for (let i=0;i<330;i++) {g.frames(1);if (drawn(g,'post-office-1',['paw-1','paw-2','paw-3'])==='paw-1,paw-2,paw-3') paws++}
  await touch(g,...spots['gold-clip']);
  for (let i=0;i<330;i++) {g.frames(1);const now = drawn(g,'post-office-3',['letter-1','letter-pile']);assert.doesNotMatch(now,/,/);if (now==='letter-pile') pile++}
  assert.ok(stamp>60 && paws>30 && pile>30,[stamp,paws,pile].join());
  assert.equal(drawn(g,'post-office-1',['paw-1','paw-2','paw-3'])+drawn(g,'post-office-2',['stamp-forehead'])+drawn(g,'post-office-3',['letter-1','letter-pile']),'');
});

test('the letter slot sneezes three letters, and only when it is tapped',async () => {
  const g = await room(), letters = ['letter-1','letter-2','letter-3'];let out = 0;
  assert.equal(drawn(g,'post-office-3',letters),'');
  await touch(g,1549,750);
  for (let i=0;i<260;i++) {g.frames(1);if (drawn(g,'post-office-3',letters)===letters.join()) out++}
  assert.ok(out>40);assert.equal(drawn(g,'post-office-3',letters),'');
});

test('the red crayon is a joke, not a find',async () => {
  const g = await room();
  await touch(g,1162,630);
  assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes('Just a crayon. I tasted it.'));
  assert.equal(g.ui.findCount.textContent,'0 / 3');
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-60),y:2*(y-420)}))');
  assert.equal(toys.length,5);
  for (const {id, x, y} of toys) {
    await touch(g,x,y);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(260);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['box-cat', 'proud-guinea', 'mail-mice', 'licking-calf']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('finding the odd present brings the postcard, with or without motion',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced});
    await touch(g,1300,800);
    for (let i=0;i<330 && !g.run('inCard');i++) g.frames(1);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'Surprise!');
  }
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await room();
  let party = false;
  for (const spot of Object.values(spots)) {await touch(g,...spot);for (let i=0;i<170;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

test('all seven guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), ids = json(g,'story.pieces.flatMap(p=>(p.characters||[]).map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
    assert.equal(ids.length,7);
    // Watched from two ends, so every part is in memory.
    for (const [x, y] of [[400, 690], [1010, 690]]) {
      g.run(look(x,y));await settle(g);
      const near = ids.filter(id => corners(g,id).length);
      for (let i=0;i<50;i++) {g.frames(5);for (const id of near) seen.get(id).push(corners(g,id))}
    }
    for (const id of ids) assert.ok(seen.get(id).length,id+' is never on screen');
    for (const [id, list] of seen) {
      const size = Math.min(...list.map(l => l.length)), far = Array.from({length: size}, (_, i) => Math.max(...list.map(l => l[i]))-Math.min(...list.map(l => l[i])));
      if (reduced) assert.ok(Math.max(...far)<.01,id+' moves although motion is off');
      else assert.ok(Math.max(...far)>14,id+' only moves '+Math.max(...far).toFixed(1));
    }
  }
});

test('everybody keeps their own time',() => {
  const {scene} = found(), habits = scene.pieces.flatMap(p => p.characters||[]).map(c => c.habit.every);
  assert.equal(new Set(habits).size,7);
});

test('the test file holds this room and nothing else',() => {
  const page = bundle('station-post-office');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
