const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/ticket-hall/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const hall = async options => {
  const g = await start({world: 'ticket-hall', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:600,y:2700,s:normal};cam={...goal}');await settle(g);
  g.run(look(2170,1110));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='ticket-hall')});
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [1420+x/2,680+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();

test('the hall stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), plan = JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  const order = plan.layers.filter(l => !plan.finds.some(f => f.layer===l.id)), names = new Set(order.map(l => l.id));
  for (const layer of order) {
    const {piece, ...mine} = ours.find(l => l.id===layer.id);
    assert.equal(piece.id,'hall-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[1420,680,.5,1.5]);
  }
  const floorFirst = list => [...list.filter(l => l.ground),...list.filter(l => !l.ground)].map(l => l.id);
  assert.deepEqual(floorFirst(ours.filter(l => names.has(l.id))),floorFirst(order),'same order, back to front');
  // Anything listed again is one of the same paintings.
  for (const extra of ours.filter(l => !names.has(l.id))) assert.ok(plan.layers.some(l => folder+l.file===extra.file),extra.id);
});

test('nine guests, three finds, and no hedgehog yet',() => {
  const {all, scene} = found(), plan = JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
  assert.deepEqual([...scene.pieces.flatMap(p => p.characters.map(c => c.id))].sort(),plan.characters.map(c => c.id).sort());
  assert.deepEqual([...scene.pieces.flatMap(p => p.finds.map(f => f.id))].sort(),['blue-ticket','little-gear','pencil-stub']);
  assert.ok(!/hedgehog|detective/i.test(JSON.stringify([scene,scene.pieces.map(p => all.sets[p.layers])])));
  assert.ok(!scene.pieces.some(p => p.toys.some(t => /brush/i.test(t.id))));
});

test('every line is one short sentence',() => {
  const {scene} = found(), lines = [...scene.pieces.flatMap(p => [...p.characters.flatMap(c => c.says),...p.finds.flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the hall fits every budget at the size of the whole station',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,3);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<limits.part,part.id);
  assert.ok(sizes.screen<22*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('a picture listed for four flaps is kept once',async () => {
  const {all, scene} = found(), piece = {...scene.pieces[1]}, set = all.sets[piece.layers];
  assert.ok(parts.weight(piece,set,true)<parts.weight(piece,set)-.4*parts.MB);
  const g = await hall();
  assert.equal(g.run(`(()=>{const seen=new Set(),p=story.pieces[1],twins=layerSets[p.layers].layers.filter(l=>l.file.endsWith('picture-otter.webp'));
    const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y)=>{if(twins.some(l=>l.x===x&&l.y===y))seen.add(i)}:()=>({addColorStop(){}}),set:()=>true});
    for(let i=0;i<2;i++){world.playToy(story.toys.find(t=>t.id==='picture-board'),now);world.draw(c,now+2,state,null);world.draw(c,now+9,state,null);now+=9}return seen.size})()`),1);
});

test('only the hall comes into memory, and it leaves again when the player does',async () => {
  const g = await hall();
  assert.equal(json(g,'world.memory.loaded').length,3);
  g.run('goal={x:3900,y:2700,s:normal};cam={...goal}');await settle(g);
  assert.deepEqual(json(g,'world.memory.loaded'),[]);
});

test('the big board shows something new on every tap, on all four flaps',async () => {
  const g = await hall(), names = ['dachshund','otter','bun','penguin','hats','duckling'];
  for (const name of [...names,names[0]]) {
    await touch(g,1500,870);
    assert.equal(g.run('state.stage'),0);
    g.frames(60);
    const four = name==='bun' ? [2,1,3,4].map(i => 'picture-bun-'+i).sort() : ['picture-'+name,...[2,3,4].map(i => `picture-${name}-${i}`)];
    assert.equal(drawn(g,'hall-2',four).split(',').length,4,name);
    assert.equal(drawn(g,'hall-2',['picture-engine','picture-hat','picture-strawberry']),'');
    g.frames(90);
    assert.equal(drawn(g,'hall-2',['picture-engine','picture-hat','picture-strawberry']),'picture-engine,picture-hat,picture-strawberry');
  }
  assert.equal(g.ui.bubble.hidden,true,'no words');
});

test('three finds open with one tap and get their own thank you',async () => {
  const g = await hall();
  for (const [i, f] of json(g,'story.finds.map(({id,x,y,riddle,hint,thanks,reaction})=>({id,x,y,riddle,hint,thanks,reaction}))').entries()) {
    g.run('findClue(story.finds['+i+'],false)');
    assert.ok(g.ui.status.textContent.includes(f.riddle));
    assert.equal(g.run(`helpLine('${f.reaction}')`),f.hint);
    await touch(g,2*(f.x-1420),2*(f.y-680));
    assert.equal(g.ui.findCount.textContent,i+1+' / 3');
    let waited = 0;
    while (g.ui.bubbleText.textContent!==f.thanks && waited<110) {g.frames(1);waited++}
    assert.ok(waited<110,f.id+' is never thanked for');
    g.frames(130);
  }
});

test('the map snaps shut around the llama, and opens again',async () => {
  const g = await hall(), state = () => drawn(g,'hall-1',['giant-map','sea-fold-closed','sea-fold-open','map-snapped']);
  assert.equal(state(),'giant-map,sea-fold-closed');
  await touch(g,860,1440);g.frames(20);
  assert.equal(state(),'giant-map,sea-fold-open');
  g.frames(50);assert.equal(state(),'map-snapped');
  g.frames(110);assert.equal(state(),'giant-map,sea-fold-open');
});

test('the clock and the papers close again behind their finds, also after a reload',async () => {
  const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
  let g = await hall({storage});
  await touch(g,1500,360);g.frames(10);
  assert.equal(drawn(g,'hall-2',['hub-flower-closed','hub-flower-open']),'hub-flower-open');
  g.frames(90);assert.equal(drawn(g,'hall-2',['hub-flower-closed','hub-flower-open']),'hub-flower-closed');
  await touch(g,2560,1400);g.frames(10);
  assert.equal(drawn(g,'hall-3',['newspapers-closed','newspapers-open']),'newspapers-open');
  g.frames(90);assert.equal(drawn(g,'hall-3',['newspapers-closed','newspapers-open']),'newspapers-closed');
  g = await hall({storage});
  assert.equal(drawn(g,'hall-2',['hub-flower-closed','hub-flower-open']),'hub-flower-closed');
  assert.equal(g.ui.findCount.textContent,'2 / 3');
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:ticket-hall'))),['stage','found','opened','postcard','group']);
});

test('ticket, counter, nose: the marks come one by one and stay',async () => {
  for (const reduced of [false,true]) {
    const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
    let g = await hall({storage,reduced});
    const marks = () => drawn(g,'hall-3',['ticket-imprint','counter-imprint','nose-imprint']);
    assert.equal(marks(),'');
    await touch(g,2620,700);
    const seen = new Set();
    for (let i=0;i<330 && !g.run('inCard');i++) {g.frames(1);seen.add(marks())}
    assert.equal(g.run('inCard'),true);
    if (!reduced) assert.deepEqual([...seen],['','ticket-imprint','ticket-imprint,counter-imprint','ticket-imprint,counter-imprint,nose-imprint']);
    assert.equal(g.ui.headline.textContent,'Stamp! Stamp! Stamp!');
    g = await hall({storage,reduced});
    assert.equal(marks(),'ticket-imprint,counter-imprint,nose-imprint');
    g.run('reset()');await settle(g);
    assert.equal(marks(),'');
  }
});

test('the ticket seller’s arm goes into the sleeve and comes out of the cuff',() => {
  const {all, scene} = found(), names = all.sets[scene.pieces[2].layers].layers.map(l => l.id);
  assert.deepEqual([...names].slice(names.indexOf('stamp-sleeve'),names.indexOf('stamp-sleeve')+3),['stamp-sleeve','stamp-arm','stamp-sleeve-front']);
  assert.deepEqual([...scene.pieces[2].characters[0].layers].slice(-3),['stamp-sleeve','stamp-arm','stamp-sleeve-front']);
});

test('the ticket seller jumps for joy without leaving the window',() => {
  const {scene} = found(), {spring, above, below} = scene.pieces[2].characters[0];
  assert.ok(spring<(below[1]-above[1])/300);
});

test('the little train never leaves its map',async () => {
  const g = await hall(), {scene} = found(), {x, y, width, height} = scene.pieces[0].frames[0];
  await touch(g,450,750);g.frames(70);
  assert.equal(g.run(`(()=>{let box=null,ok=false;const l=layerSets['ticket-hall/hall-1'].layers.find(l=>l.id==='map-train'),stack=[];
    const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='save'?()=>{stack.push(box)}:k==='restore'?()=>{box=stack.pop()}:k==='rect'?(...a)=>{box=a.join()}:k==='drawImage'?(i,x,y)=>{if(x===l.x&&y===l.y)ok=box}:()=>({addColorStop(){}}),set:()=>true});
    world.draw(c,now,state,null);return ok})()`),[x,y,width,height].join());
});

test('the gear on the poster is a joke, and the poster winks as well',async () => {
  const g = await hall();
  await touch(g,492,1086);
  assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes('That gear is only a daisy.'));
  assert.equal(g.run("world.toyActive('poster')"),true);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await hall(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-1420),y:2*(y-680)}))');
  assert.equal(toys.length,14);
  // The middle of the clock is a hiding place, and the middle of the poster a joke.
  const aim = {'big-clock': [1500,190], 'poster': [492,1010]};
  for (const {id, x, y} of toys) {
    await touch(g,...aim[id]||[x,y]);
    assert.equal(g.run(id==='picture-board' ? "world.toyActive('picture-board')" : `world.toyActive('${id}')`),true,id);
    g.frames(190);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['shoe-shine-magpie','sleepy-basset','ducklings-in-a-coat','photo-crab','tall-giraffe']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await hall();
  let party = false;
  for (const [x, y] of [[860,1440],[1500,360],[2560,1400]]) {await touch(g,x,y);for (let i=0;i<150;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

// The corners of every picture of one guest, in station pixels, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>p.characters.some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('all nine guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await hall({reduced}), ids = json(g,'story.pieces.flatMap(p=>p.characters.map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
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
  const {scene} = found(), guests = scene.pieces.flatMap(p => p.characters), different = list => new Set(list).size===list.length;
  assert.ok(different(guests.map(c => c.act+c.pace)));
  const habits = guests.filter(c => c.habit).map(c => c.habit.every);
  assert.equal(habits.length,7,'the ducklings and the crab go for walks');
  assert.ok(different(habits));
});

test('a habit makes room while a tap plays',async () => {
  // Side by side: one magpie with a habit, one without.
  const both = [await hall(),await hall()];
  both[1].run("story.pieces[0].characters[0].habit.steps.length=0");
  const apart = () => {const [a, b] = both.map(g => corners(g,'shoe-shine-magpie'));return Math.max(...a.map((n, i) => Math.abs(n-b[i])))};
  let far = 0;
  for (let i=0;i<30;i++) {for (const g of both) g.frames(5);far = Math.max(far,apart())}
  assert.ok(far>3,'the habit is there');
  for (const g of both) {await touch(g,194,1440);g.frames(10)}
  for (let i=0;i<8;i++) {assert.ok(apart()<.01,'the tap plays alone');for (const g of both) g.frames(4)}
});

test('the checker notices mistakes in what the hall taught it',() => {
  const problems = change => {const {all, scene} = found();change(scene);return check(all).problems.join('\n')};
  assert.match(problems(s => {s.pieces[1].toys[0].turns[2] = 'show-whale'}),/takes turns with a move that does not exist/);
  assert.match(problems(s => {s.pieces[0].frames[0].layers = ['map-boat']}),/missing layer: map-boat/);
  assert.match(problems(s => {s.pieces[2].lasting = {'ear-imprint': 1}}),/missing layer: ear-imprint/);
  assert.match(problems(s => {s.pieces[0].moves['line-ride'].steps[0].amount[3].at = 0}),/times rising from 0 to 1/);
  assert.match(problems(s => {s.ending.then[0].move = 'fly'}),/goes on with a move that does not exist/);
  assert.match(problems(s => {s.pieces[2].characters[0].habit.every = 2}),/habit that outlasts itself/);
  assert.match(problems(s => {s.lookalikes[0].toy = 'painting'}),/plays a toy that does not exist/);
});

test('the test file holds the hall and nothing else, and the player build leaves it out',() => {
  const page = bundle('ticket-hall');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
