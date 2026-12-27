const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/cafe-corner/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const room = async options => {
  const g = await start({world: 'cafe-corner', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:600,y:2700,s:normal};cam={...goal}');await settle(g);
  g.run(look(3745,1260));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='cafe-corner')});
const plan = () => JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [2980+x/2,980+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();
const spots = {marshmallow: [740,800], cherry: [2040,200], cookie: [2640,840]};
const saved = () => {const entries = new Map();return {entries, storage: {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}}};

// The corners of every picture of one guest, on the page, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>p.characters.some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('the café stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), {layers, finds} = plan();
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  const order = layers.filter(l => !finds.some(f => f.layer===l.id)), names = new Set(order.map(l => l.id));
  for (const layer of order) {
    const {piece, ...mine} = ours.find(l => l.id===layer.id);
    assert.equal(piece.id,'cafe-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[2980,980,.5,1.5]);
  }
  for (const part of [1,2,3,4,5,6]) {
    const ids = list => list.map(l => l.id).join();
    assert.equal(ids(ours.filter(l => l.piece.id==='cafe-'+part && names.has(l.id))),ids(order.filter(l => l.part===part)),'same order, back to front');
  }
  // Anything listed again is one of the same paintings.
  for (const extra of ours.filter(l => !names.has(l.id))) assert.ok(layers.some(l => folder+l.file===extra.file),extra.id);
});

test('nine guests and three finds, and every line is one short sentence',() => {
  const {scene} = found(), {characters} = plan();
  assert.deepEqual([...scene.pieces.flatMap(p => (p.characters||[]).map(c => c.id))].sort(),characters.map(c => c.id).sort());
  assert.deepEqual([...scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id))].sort(),['cherry','cookie','marshmallow']);
  const lines = [...scene.pieces.flatMap(p => [...(p.characters||[]).flatMap(c => c.says),...(p.finds||[]).flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the room fits every budget at the size of the whole station',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,6);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<limits.part,part.id);
  assert.ok(sizes.screen<24*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('only this room comes into memory, and it leaves again when the player does',async () => {
  const g = await room();
  assert.equal(json(g,'world.memory.loaded').length,6);
  g.run('goal={x:600,y:2700,s:normal};cam={...goal}');await settle(g);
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

test('no counter or awning of one part is painted over the guests of the next',() => {
  const {all, scene} = found(), layers = scene.pieces.flatMap(p => all.sets[p.layers].layers);
  const built = layers.filter(l => /^(ground|counter|canopy)-\d$/.test(l.id));
  assert.equal(built.length,18);
  for (const layer of built) assert.equal(layer.ground,true,layer.id);
  // And no wall covers the end of the counter before it.
  for (const wall of built.filter(l => l.id.startsWith('ground-'))) for (const front of built.filter(l => !l.id.startsWith('ground-') && l.id.slice(-1)<wall.id.slice(-1)))
    assert.ok(front.x+front.width<=wall.x,wall.id+' covers '+front.id);
});

test('every prize ends up with its guest, and is still there after a reload',async () => {
  const kept = {marshmallow: ['cafe-1','marshmallow-in-cocoa'], cherry: ['cafe-3','cherry-on-shake'], cookie: ['cafe-5','other-cheek']};
  const {entries, storage} = saved();
  let g = await room({storage});
  for (const [id, [part, layer]] of Object.entries(kept)) {
    assert.equal(drawn(g,part,[layer]),'',id);
    await touch(g,...spots[id]);
    assert.equal(drawn(g,part,[layer]),'','it still has to fly home');
    g.frames(230);
    assert.equal(drawn(g,part,[layer]),layer);
  }
  g = await room({storage});
  for (const [part, layer] of Object.values(kept)) assert.equal(drawn(g,part,[layer]),layer);
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:cafe-corner'))),['stage','found','opened','postcard','group']);
  g.run('reset()');await settle(g);
  for (const [part, layer] of Object.values(kept)) assert.equal(drawn(g,part,[layer]),'');
});

test('the cherry is slurped up and comes back out, and the view goes there',async () => {
  const g = await room(), steps = [];
  await touch(g,...spots.cherry);
  for (let i=0;i<230;i++) {g.frames(1);const there = drawn(g,'cafe-3',['cherry-on-shake'])!=='';if (steps.at(-1)!==there) steps.push(there)}
  assert.equal(steps.join(),'false,true,false,true');
  const view = json(g,"story.finds.find(f=>f.id==='cherry').exchange.view");
  assert.ok(view.x-view.width/2<3490 && view.x+view.width/2>3990);
});

test('the coasters close again, so none hangs in the air',async () => {
  const g = await room();
  await touch(g,...spots.cookie);g.frames(5);
  assert.equal(drawn(g,'cafe-6',['top-coaster-closed','top-coaster-open']),'top-coaster-open');
  g.frames(200);
  assert.equal(drawn(g,'cafe-6',['top-coaster-closed','top-coaster-open']),'top-coaster-closed');
});

test('a tap brings the chameleon out from under the cloth without its loose eyes',async () => {
  const g = await room(), left = () => Math.min(...corners(g,'checkered-chameleon').filter((_, i) => !(i%2))), rest = left();
  assert.equal(drawn(g,'cafe-4',['searching-eyes']),'searching-eyes');
  await touch(g,1857,935);g.frames(60);
  assert.equal(drawn(g,'cafe-4',['searching-eyes']),'');
  assert.ok(left()<rest-80);
  g.frames(130);
  assert.equal(drawn(g,'cafe-4',['searching-eyes']),'searching-eyes');
});

test('a tap turns the smile in the foam into a wink',async () => {
  const g = await room();
  await touch(g,200,300);g.frames(60);
  assert.equal(drawn(g,'cafe-1',['foam-face','foam-wink']),'foam-wink');
  g.frames(80);
  assert.equal(drawn(g,'cafe-1',['foam-face','foam-wink']),'foam-face');
});

test('one tap sends a wave along the wool balls, through all six parts',async () => {
  const g = await room(), seen = new Set();
  await touch(g,255,205);
  for (let i=0;i<150;i++) {g.frames(1);for (let n=1;n<7;n++) if (g.run(`world.toyActive('awning-${n}')`)) seen.add(n)}
  assert.equal(seen.size,6);
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.ui.bubble.hidden,true,'no words');
});

test('the sugar and the red knob are jokes, not finds',async () => {
  for (const [x, y, line] of [[843,532,'Just sugar. Very square.'],[2964,932,'That cherry opens a door!']]) {
    const g = await room();
    await touch(g,x,y);
    assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes(line));
    assert.equal(g.ui.findCount.textContent,'0 / 3');
  }
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-2980),y:2*(y-980)}))');
  for (const {id, x, y} of toys.filter(t => t.id!=='sugar')) {
    await touch(g,x,y);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(150);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['octopus-waiter','two-parakeets','counter-snail','checkered-chameleon','pancake-puffin']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('all eight cups go wherever their arms go',() => {
  const {scene} = found();
  const part = scene.pieces.find(p => p.id==='cafe-3'), waiter = part.characters.find(c => c.id==='octopus-waiter');
  for (const {steps} of [waiter.habit,...Object.values(part.moves)]) for (const step of steps) for (const id of step.layers.filter(id => id.startsWith('arm-')))
    assert.ok(step.layers.includes(id.replace('arm','cup')),id);
  for (const bend of part.bends.filter(b => b.layer.startsWith('arm-'))) assert.ok(part.bends.some(b => b.layer===bend.layer.replace('arm','cup') && b.pivot.join()===bend.pivot.join() && b.swing===bend.swing && b.every===bend.every));
});

test('finding the waiter brings the postcard, with or without motion',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced});
    await touch(g,1256,392);
    for (let i=0;i<330 && !g.run('inCard');i++) g.frames(1);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'Eight cups, no spills!');
  }
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await room();
  let party = false;
  for (const spot of Object.values(spots)) {await touch(g,...spot);for (let i=0;i<170;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

test('all nine guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), ids = json(g,'story.pieces.flatMap(p=>p.characters.map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
    assert.equal(ids.length,9);
    for (let i=0;i<50;i++) {g.frames(5);for (const id of ids) seen.get(id).push(corners(g,id))}
    for (const [id, list] of seen) {
      const size = Math.min(...list.map(l => l.length)), far = Array.from({length: size}, (_, i) => Math.max(...list.map(l => l[i]))-Math.min(...list.map(l => l[i])));
      if (reduced) assert.ok(Math.max(...far)<.01,id+' moves although motion is off');
      else assert.ok(Math.max(...far)>14,id+' only moves '+Math.max(...far).toFixed(1));
    }
  }
});

test('everybody keeps their own time',() => {
  const {scene} = found(), guests = scene.pieces.flatMap(p => p.characters||[]), habits = guests.map(c => c.habit.every);
  assert.equal(new Set(habits).size,9);
});

test('the test file holds this room and nothing else',() => {
  const page = bundle('cafe-corner');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
