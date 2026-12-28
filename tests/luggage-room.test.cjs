const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load, webpSize} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/luggage-room/';
const room = async options => {
  const g = await start({world: 'train-station', width: 390, height: 556, ...options});
  nudge(g);
  // Leave and come back, so the parts load with their nudged places.
  g.run('endTour();goal={x:3900,y:2500,s:normal};cam={...goal}');await settle(g);
  g.run('goal={x:710,y:1260,s:normal};constrain(goal);cam={...goal}');await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='train-station')});
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
// Points are on the room's own artboard, as in placement.json.
async function touch(g, x, y) {
  const [wx, wy] = [60+x/2,980+y/2];
  g.run(`endTour();goal={x:${wx},y:${wy},s:normal};constrain(goal);cam={...goal}`);
  await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
// Which pictures of a part are being drawn right now. Four of them share one place, so
// the test nudges each picture by a hair before the parts load.
const nudge = g => g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`));

test('the room stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), plan = JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => [layer.id,{...layer, piece}])), by = new Map(ours);
  const loose = new Set([...plan.finds.map(f => f.layer),plan.secret.loose,'yawn-mouth']); // Kept once, as small pictures, or listed for all eight.
  const order = plan.layers.filter(l => !loose.has(l.id));
  for (const layer of order) {
    const {piece, ...mine} = by.get(layer.id);
    assert.equal(piece.id,'luggage-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[plan.bounds.x,plan.bounds.y,plan.scale,plan.sharp]);
  }
  // Every floor is drawn before anything that stands on one.
  const names = new Set(order.map(l => l.id)), floorFirst = list => [...list.filter(l => l.ground),...list.filter(l => !l.ground)].map(l => l.id);
  assert.deepEqual(floorFirst(ours.map(([, l]) => l).filter(l => names.has(l.id))),floorFirst(order),'same order, back to front');
  assert.deepEqual([...scene.pieces.flatMap(p => p.characters.map(c => c.id))].sort(),plan.characters.map(c => c.id).sort());
});

test('the room wears its smoothed pieces, and every original is still beside them',() => {
  const {all, scene} = found(), pixels = file => webpSize(path.join(root,file));
  const files = [...new Set(scene.pieces.flatMap(p => all.sets[p.layers].layers.map(l => l.file)))];
  assert.ok(files.length>100);
  for (const file of [...files,scene.whole,scene.postcard.image,'scenes/train-station/luggage-room-smooth.webp']) {
    assert.match(file,/-smooth\.webp$/);
    const before = file.replace('-smooth.webp','.webp');
    assert.ok(fs.existsSync(path.join(root,before)),before);
    assert.deepEqual(pixels(file),pixels(before),file+' keeps its size');
  }
});

test('the room fits every budget at the size of the whole world',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,3);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<3.75*MB,part.id);
  assert.ok(sizes.screen<22*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('only the room comes into memory, and it leaves again when the player does',async () => {
  const g = await room();
  g.run('endTour()');await settle(g);
  assert.ok(json(g,'world.memory.loaded').length>=2);
  g.run('goal={x:3900,y:2500,s:normal};cam={...goal}');await settle(g);
  assert.deepEqual(json(g,'world.memory.loaded'),[]);
  g.run('goal={x:710,y:1260,s:normal};constrain(goal);cam={...goal}');await settle(g);
  assert.equal(json(g,'world.memory.loaded').length,3);
});

test('a yawn goes once round all eight sleepers and skips the one that pretends',async () => {
  const g = await room(), {scene} = found();
  const cases = scene.pieces.flatMap(p => p.toys.filter(t => t.relay));
  assert.equal(cases.length,8);
  for (const {id} of [cases[0],cases[6]]) {
    g.run("goal={x:710,y:1260,s:normal};constrain(goal);cam={...goal}");await settle(g);
    const toy = cases.find(t => t.id===id);
    await touch(g,toy.x,toy.y);
    const yawned = new Set();
    let last = 0;
    for (let i=0;i<200;i++) {
      g.frames(1);
      const now = [1,2].flatMap(n => drawn(g,'luggage-'+n,cases.filter(t => scene.pieces[n-1].toys.some(own => own.id===t.id)).map(t => t.move)));
      for (const name of now) {yawned.add(name);last = i}
      if (i<8) assert.ok(now.length<=1,'one after the other');
    }
    assert.equal(yawned.size,8);
    assert.ok(last<150,'and then everybody sleeps again');
  }
});

test('the old suitcase pretends twice and gives up the egg on the third tap',async () => {
  for (const reduced of [false,true]) {
    const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
    let g = await room({storage,reduced});
    const looks = ['old-case-peek','old-case-closed','old-case-open','old-case-empty'], look = () => drawn(g,'luggage-1',looks).join();
    const saved = () => JSON.parse(entries.get('cozy-hidden-worlds:v1:train-station')||'{}');
    g.run('endTour()');await settle(g);
    assert.equal(look(),'old-case-peek');
    await touch(g,280,300);g.frames(2);
    assert.equal(look(),'old-case-closed');
    // The end of a double tap does not count, and there is no hurry.
    const p = g.run('screen(200,1130)');g.tap(p.x,p.y);
    assert.equal(g.run("surprises.length"),1);
    g.frames(500);
    assert.equal(look(),'old-case-closed');
    await touch(g,280,300);g.frames(30);
    assert.equal(look(),'old-case-closed');
    assert.ok(!saved().secrets?.length);
    await touch(g,280,300);g.frames(2);
    assert.equal(look(),'old-case-open');
    g.frames(60);
    assert.equal(look(),reduced ? 'old-case-open' : 'old-case-empty');
    // It is a treasure. No counter, no list, no words.
    assert.deepEqual(saved().secrets,['old-suitcase']);
    assert.deepEqual(saved().found,[]);
    assert.equal(g.ui.findCount.textContent,'0 / 3');
    assert.ok(!json(g,'story.finds.map(f=>f.id)').some(id => /egg|case/.test(id)));
    assert.doesNotMatch(g.ui.status.textContent+g.ui.bubbleText.textContent,/egg/i);
    g = await room({storage,reduced});g.run('endTour()');await settle(g);
    assert.equal(look(),'old-case-empty','nobody has to find it twice');
    g.run('reset()');await settle(g);
    assert.equal(look(),'old-case-peek','a new game may play the joke again');
    assert.deepEqual(saved().secrets,['old-suitcase'],'but the egg stays remembered');
  }
});

test('the other worlds save exactly what they saved before',async () => {
  for (const world of [undefined,'floating-market']) {
    const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
    const g = await start({storage,world});
    g.run('journal.update({})');
    assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:'+(world||'breadbox-hotel')))),['stage','found','opened','postcard','group']);
  }
});

test('three finds open with one tap, and each guest has their own joke',async () => {
  const g = await room(), jokes = {'little-globe': null, 'compass': 'dizzy', 'heart-padlock': 'locked'};
  for (const [i, f] of json(g,'story.finds.map(({id,x,y,riddle,hint,thanks,reaction})=>({id,x,y,riddle,hint,thanks,reaction}))').entries()) {
    g.run('findClue(story.finds['+i+'],false)');
    assert.ok(g.ui.status.textContent.includes(f.riddle));
    assert.equal(g.run(`helpLine('${f.reaction}')`),f.hint);
    await touch(g,2*(f.x-60),2*(f.y-980));
    assert.equal(g.ui.findCount.textContent,i+1+' / 3');
    g.frames(43);
    const move = jokes[f.id];
    if (move) assert.ok(g.run(`(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='scale'?(a,b)=>{if(a!==b)n++}:k==='rotate'?a=>{if(a)n++}:()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,null);return n})()`)>0,move);
    let waited = 0;
    while (g.ui.bubbleText.textContent!==f.thanks && waited<80) {g.frames(1);waited++}
    assert.ok(waited<80,f.id+' is never thanked for');
    g.frames(100);
  }
  assert.ok(g.run("story.finds.every(f=>world.exchangeStage(f.id)==='done')"));
});

test('toys swap their pictures and put them back, and guests without words stay quiet',async () => {
  const g = await room();
  g.run('goal={x:1000,y:1300,s:normal};constrain(goal);endTour()');await settle(g);
  const look = names => drawn(g,'luggage-3',names).join();
  await touch(g,2136,779);g.frames(25);
  assert.equal(look(['umbrella-closed','umbrella-open']),'umbrella-open');
  g.frames(80);assert.equal(look(['umbrella-closed','umbrella-open']),'umbrella-closed');
  await touch(g,1520,1004);g.frames(25);
  assert.equal(look(['rolling-armadillo','armadillo-ball']),'armadillo-ball');
  assert.equal(g.ui.bubble.hidden,true);
  g.frames(100);assert.equal(look(['rolling-armadillo','armadillo-ball']),'rolling-armadillo');
  await touch(g,2113,995);
  assert.equal(g.ui.bubbleText.textContent,'Round, but no oceans.');
  // Every tap answers, with the sound on as well. There are more toys than guests.
  for (const toy of json(g,'story.toys.map(({x,y})=>[x,y])')) {
    assert.ok(Number.isFinite(g.run(`voice(stars[story.toys.findIndex(t=>t.x===${toy[0]}&&t.y===${toy[1]})%stars.length])`)));
  }
});

test('the trunk goes up, the porter comes out and stays out',async () => {
  for (const reduced of [false,true]) {
    const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
    let g = await room({storage,reduced});
    g.run('endTour()');await settle(g);
    const out = () => drawn(g,'luggage-3',['shrew-porter','porter-out']).join();
    assert.equal(out(),'shrew-porter');
    await touch(g,1836,1030);
    for (let i=0;i<160 && !g.run('inCard');i++) g.frames(1);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'So that’s who!');
    g.run('back()');await settle(g);
    assert.equal(out(),'porter-out');
    // And answers taps in the new place.
    assert.deepEqual(json(g,"world.center(stars.find(s=>s[0]==='shrew-porter')).map(Math.round)"),[1041,1514]);
    g = await room({storage,reduced});await settle(g);
    assert.equal(out(),'porter-out');
    g.run('reset()');await settle(g);
    assert.equal(out(),'shrew-porter');
  }
});

test('the checker notices mistakes in what the room taught it',() => {
  const problems = change => {const {all, scene} = found();change(scene);return check(all).problems.join('\n')};
  assert.match(problems(s => {s.pieces[0].secrets[0].taps[0].move = 'sing'}),/no move called sing/);
  assert.match(problems(s => {s.pieces[0].secrets[0].line = 'An egg!'}),/is a secret and says nothing/);
  assert.match(problems(s => {s.pieces[0].secrets[0].prize.path[2].at = 0}),/rising times for its treasure/);
  assert.match(problems(s => {s.relays.yawns.moves[0][1] = 'gone'}),/passes on a move that does not exist/);
  assert.match(problems(s => {s.pieces[2].finds[0].glad = 'fly'}),/does not have/);
  assert.match(problems(s => {s.pieces[2].characters[0].later.layers = ['ostrich']}),/layers of its own for later/);
  assert.match(problems(s => {s.pieces[2].moves.umbrella.hide[0].layer = 'parasol'}),/missing layer: parasol/);
});

// How far something is moved right now, in parts of its size.
const stirs = (g, part, name) => g.run(`(()=>{let depth=[],now0=0,out=0;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='save'?()=>{depth.push(now0);now0=0}:k==='restore'?()=>{now0=depth.pop()||0}:k==='rotate'?a=>{now0+=Math.abs(a)}:k==='scale'?(a,b)=>{if(a!==b)now0+=Math.abs(a-b)}:
    k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)out=now0}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return out})()`);

test('the first tap already plays, and then the story asks its question',async () => {
  const g = await start({world: 'train-station', width: 390, height: 556});
  g.frames(5);
  assert.equal(g.run('!!tour'),true);
  const p = g.run('screen(60+1112/2,980+500/2)');g.tap(p.x,p.y);
  assert.equal(g.run('!!tour'),false);
  assert.equal(g.run("world.toyActive('case-blue')"),true,'the first touch is not swallowed');
  g.frames(4);
  assert.equal(g.ui.status.textContent,'Whose feet are under that trunk?');
});

test('everything that looks touchable answers, and the wrong tags only swing',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-60),y:2*(y-980)}))');
  assert.equal(toys.filter(t => /^hook/.test(t.id)).length,5);
  for (const {id, x, y} of toys) {
    // The middle of the trunk is the compass lock, so tap a sticker.
    await touch(g,...id==='big-trunk' ? [1690,760] : [x,y]);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(110);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  assert.equal(g.run('state.stage'),0);
});

test('a sleeper yawns alone now and then, and the pretender notices too late',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), sleepers = found().scene.relays.yawns.moves;
    let alone = 0, most = 0;
    for (let i=0;i<700;i++) {
      g.frames(1);
      if (i%8) continue;
      const n = [1,2].reduce((sum, k) => sum+drawn(g,'luggage-'+k,sleepers.filter(([part]) => part==='luggage-'+k).map(([, move]) => move)).length,0);
      alone += n;most = Math.max(most,n);
    }
    assert.equal(alone>0,!reduced);
    assert.ok(most<=1,'only a tap starts them all');
  }
  const g = await room();
  await touch(g,1112,500);
  g.frames(100);const before = stirs(g,'luggage-1','old-case-peek');
  g.frames(20);
  assert.equal(before,0);
  assert.ok(stirs(g,'luggage-1','old-case-peek')>0);
});

test('a tap on the sketch leads back to the finished room',async () => {
  for (const s of ['normal','fit']) {
    const g = await room();
    g.run(`goal={x:2600,y:2300,s:${s}};constrain(goal);cam={...goal}`);await settle(g,3);
    const p = g.run('screen(2600,2300)');g.tap(p.x,p.y);g.frames(80);
    assert.deepEqual(json(g,'[goal.x,goal.s===normal]'),[1010,true]);
  }
});

test('the armadillo rolls a strike, and the trunk rests once nobody carries it',async () => {
  const g = await room();
  g.run('goal={x:1000,y:1300,s:normal};constrain(goal);cam={...goal}');await settle(g);
  assert.ok(stirs(g,'luggage-3','sticker-trunk')>0);
  assert.equal(stirs(g,'luggage-3','blue-bowling-ball'),0);
  await touch(g,1520,1004);g.frames(28);
  assert.ok(stirs(g,'luggage-3','blue-bowling-ball')>0);
  assert.ok(stirs(g,'luggage-3','ostrich-case-front')>0);
  g.frames(90);
  await touch(g,1836,1030);
  for (let i=0;i<160 && !g.run('inCard');i++) g.frames(1);
  g.run('back()');await settle(g);g.frames(5);
  assert.equal(stirs(g,'luggage-3','sticker-trunk'),0);
});

test('the phone file holds everything, and the game itself holds none of it',() => {
  const html = bundle('train-station');
  assert.doesNotMatch(html,/["']scenes\/[\w/.-]+\.(webp|mp3)["']/);
  assert.ok(html.length<6*1048576);
  assert.doesNotMatch(bundle(),/luggage-1|old-suitcase/);
});

test('an arm turns inside its sleeve and comes out below it',() => {
  const {scene} = found(), sets = load().sets;
  for (const [who, name] of [['rhino-porter','rhino'],['kangaroo-clerk','kangaroo']]) {
    const piece = scene.pieces.find(p => p.characters.some(c => c.id===who)), list = sets[piece.layers].layers;
    const at = id => list.findIndex(l => l.id===id), [body, arm, sleeve] = [who,name+'-arm',name+'-sleeve'].map(id => list[at(id)]);
    assert.deepEqual([at(name+'-arm'),at(name+'-sleeve')],[at(who)+1,at(who)+2],who);
    const [x, y] = piece.bends.find(b => b.layer===arm.id).pivot;
    // The shoulder stays well inside the sleeve, so no swing brings its round top out.
    assert.ok(x>sleeve.x+15 && x<sleeve.x+sleeve.width-15 && y>sleeve.y+15 && y<sleeve.y+sleeve.height-15,who);
    assert.ok(sleeve.y<arm.y-10 && sleeve.y+sleeve.height<arm.y+arm.height-15,who);
    // The sleeve is worn: it moves with the body in everything the whole guest does.
    for (const move of Object.values(piece.moves)) for (const step of move.steps)
      if (step.layers.includes(body.id)) assert.ok(step.layers.includes(arm.id) && step.layers.includes(sleeve.id),who);
  }
});
