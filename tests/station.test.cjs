const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start, replay} = require('./harness.cjs');
const root = path.resolve(__dirname,'..');
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
const station = async options => {
  const g = await start({world: 'station', width: 390, height: 556, ...options});
  g.run('endTour()');await settle(g,3);return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='station')});
async function touch(g, x, y) {
  g.run('endTour();'+look(x,y));await settle(g,2);
  const p = g.run(`screen(${x},${y})`);g.tap(p.x,p.y);
}
const ids = (g, code) => [...g.run(code)];
const saved = data => {const entries = new Map(data ? [['cozy-hidden-worlds:v1:station',JSON.stringify(data)]] : []);return {entries, getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}};
const rooms = ['platform','ticket-hall','train-station','cafe-corner','flower-arcade','station-waiting-room','station-post-office','station-clock-roof','station-far-platform','station-sleeper'];
const says = scene => Object.fromEntries(scene.pieces.flatMap(p => (p.characters||[]).map(c => [c.id,c.says])));

test('ten rooms make one station, with every guest, find, toy and joke of the rooms',() => {
  const {all, scene} = found();
  assert.deepEqual([...scene.rooms],rooms);
  const report = check(all);
  assert.deepEqual(report.problems,[]);
  const parts = rooms.map(id => all.scenes.find(s => s.id===id));
  for (const key of ['characters','finds','secrets']) {
    const inside = parts.flatMap(room => room.pieces.flatMap(p => (p[key]||[]).map(item => item.id)));
    const here = scene.pieces.flatMap(p => (p[key]||[]).map(item => item.id));
    for (const id of inside) assert.ok(here.includes(id),id);
  }
  assert.equal(scene.pieces.flatMap(p => p.finds||[]).length,30,'the telescope was dropped, and every room has three');
  assert.equal(scene.places.length,10);
  for (const room of parts) for (const piece of room.pieces) {
    const same = scene.pieces.find(p => p.id===piece.id);
    assert.deepEqual([same.x,same.y,same.scale,same.layers],[piece.x,piece.y,piece.scale,piece.layers],piece.id+' stays where it was');
  }
  const toys = scene.pieces.flatMap(p => (p.toys||[]).map(t => t.id));
  assert.equal(new Set(toys).size,toys.length);
  assert.ok(toys.includes('ticket-hall/west-lamp') && toys.includes('cafe-corner/west-lamp'));
  assert.ok(!toys.includes('ticket-hall/picture-board') && toys.includes('surprise-board'));
  // Nothing of a room's own story is left behind in it.
  assert.ok(!scene.pieces.some(p => p.lasting || (p.characters||[]).some(c => c.later) || (p.idle||[]).some(i => i.tillEnding)));
});

test('the rooms stay the worlds they were',() => {
  const {all} = found(), llama = all.scenes.find(s => s.id==='ticket-hall');
  assert.ok(llama.pieces.some(p => p.lasting),'joining copies, it never changes a room');
  assert.ok(llama.pieces.some(p => (p.toys||[]).some(t => t.id==='picture-board')));
  assert.equal(all.scenes.find(s => s.id==='platform').pieces.flatMap(p => p.characters||[]).find(c => c.id==='weepy-hippo').says.length,1);
});

test('the walrus welcomes the player with the six lines of the words pack',async () => {
  const {scene} = found();
  assert.deepEqual([...says(scene)['station-walrus']],['Welcome in, little Pip.','Take your time looking around.','Every train waits for friends.','Mind the puddles by the door.','There is tea in the café.','Glad to see your bright eyes.']);
  const g = await station();
  assert.equal(g.ui.status.textContent,'Tap the walrus.');
  await touch(g,2340,1890);
  assert.equal(g.run('state.stage'),1);
  assert.equal(g.ui.bubbleText.textContent,'Welcome in, little Pip.');
  g.frames(90);
  assert.equal(g.ui.status.textContent,'Who stamps all the tickets?','the next clue waits for him to finish');
});

test('the painted walrus stands clear of the hippo and the umbrella, with his key behind the paw',async () => {
  const {all, scene} = found(), piece = scene.pieces.find(p => p.id==='stationmaster'), layers = all.sets[piece.layers].layers;
  assert.deepEqual([...layers.map(l => l.id)],['walrus-shadow','brass-key','station-walrus'],'key first, body on top');
  const box = id => {const l = layers.find(l => l.id===id);return [piece.x+l.x*piece.scale,piece.y+l.y*piece.scale,piece.x+(l.x+l.width)*piece.scale,piece.y+(l.y+l.height)*piece.scale]};
  const key = box('brass-key'), body = box('station-walrus');
  assert.ok(Math.abs(body[3]-1998)<4,'feet where the stand-in stood');
  assert.ok(key[0]>2400,'the key is on the far side from the hippo');
  const g = await station(), umbrella = ids(g,"(f=>[f.x,f.y])(story.finds.find(f=>f.id==='tiny-umbrella'))");
  await touch(g,...umbrella);
  assert.ok(ids(g,'journal.data.found').includes('tiny-umbrella'),'he never blocks the find beside him');
  const swing = piece.idle.find(i => i.layers.includes('brass-key'));
  assert.ok(swing.sway>.05 && swing.sway<=8*Math.PI/180,'the paw covers the ring up to 8 degrees');
  assert.ok(!scene.pieces.some(p => [...p.finds||[],...p.secrets||[]].some(f => /brass-key/.test(f.id))),'his key is not a find');
});

test('the guests keep their own first line and then say one from the words pack',() => {
  const {scene} = found(), lines = says(scene);
  assert.deepEqual([...lines['weepy-hippo']],['Goodbye, whoever you are!','I packed six pillows just in case.']);
  assert.deepEqual([...lines['tuba-frog']],['Want to hear my cozy low note?']);
  for (const id of Object.keys(scene.says)) assert.ok(lines[id],id+' is in the station');
  const spoken = [...Object.values(lines).flat(2),...scene.tasks.flatMap(t => [t.clue,t.tip]),scene.words.start,scene.words.ending];
  for (const line of spoken) assert.ok(line.length<=36,line);
  for (const line of spoken) assert.doesNotMatch(line,/'/,'curly apostrophes');
});

test('nobody answers through a floor',async () => {
  const g = await station();
  assert.equal(g.run('story.apart(2170,1500,2170,1640)'),true,'hall and platform');
  assert.equal(g.run('story.apart(2170,1110,2300,1200)'),false);
});

test('the board calls a different painted train every time, and the view goes there and back',async () => {
  const g = await station(), train = "['milk-train','sheep-train','snail-train'].filter(id=>{const v=world.follow([{at:0,follow:id}],0);return v.x>0&&v.x<4600})";
  g.run(look(2170,1110));await settle(g,3);
  assert.deepEqual(ids(g,train),[],'no train comes by itself');
  for (const id of ['milk-train','sheep-train','snail-train','milk-train']) {
    await touch(g,2170,1115);
    assert.equal(g.run('world.tripView(now)!==null'),true);
    await settle(g,250);
    assert.deepEqual(ids(g,train),[id]);
    assert.ok(g.run('cam.y')>1900,'the view follows it down to the rails');
    // A second tap flutters the flaps and never sends two trains.
    g.run("world.playToy(story.toys.find(t=>t.id==='surprise-board'),now)");
    await settle(g,190);
    assert.deepEqual(ids(g,train),[],'it leaves again');
    assert.ok(Math.abs(g.run('goal.x')-2170)<2 && Math.abs(g.run('goal.y')-1115)<2,'and the view is home');
  }
});

test('any touch takes the view back from the train',async () => {
  const g = await station();
  await touch(g,2170,1115);await settle(g,60);
  g.drag(200,300,120,300);
  const x = g.run('goal.x');
  await settle(g,300);
  assert.ok(Math.abs(g.run('goal.x')-x)<1);
});

test('without motion the called train is simply there, and leaves later',async () => {
  const g = await station({reduced: true}), here = "world.follow([{at:0,follow:'milk-train'}],0).x";
  assert.ok(g.run(here)>4600);
  await touch(g,2170,1115);g.frames(3);
  assert.ok(g.run(here)<2600);assert.equal(g.run('world.tripView(now)'),null);
  g.frames(420);
  assert.ok(g.run(here)>4600);
});

test('all thirty finds can be tapped in any order, and only the last one starts the ending',async () => {
  const storage = saved(), g = await station({storage});
  const list = ids(g,'story.finds.map(f=>f.id)');
  assert.equal(list.length,30);
  for (const [i, id] of list.reverse().entries()) {
    assert.equal(g.run('inEnding()'),false);
    const [x, y] = ids(g,`(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
    await touch(g,x,y);
    assert.equal(g.run('journal.data.found.length'),i+1,id);
    if (i<29) await settle(g,30);
  }
  assert.equal(g.ui.findCount.textContent,'30 / 30');
  assert.equal(g.run('inEnding()'),false,'the last thank you comes first');
  for (let i=0;i<400 && !g.run('inEnding()');i++) await settle(g,1);
  assert.equal(g.run('inEnding()'),true,'without a single story step');
  // The suitcase sleeps, peeks, runs and is caught.
  const shown = async at => {while (g.run('now-state.endingAt')<at) await settle(g,1);return ids(g,`(()=>{const seen=new Set(),names=['suitcase','runaway','last-train'];
    const all=names.flatMap(id=>layerSets['station/'+id].layers);const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{for(const l of all)if(l.x===x&&l.y===y&&l.width===w&&l.height===h)seen.add(l.id)}:()=>({addColorStop(){}}),set:()=>true});
    world.draw(c,now,state,null);return [...seen]})()`)};
  assert.ok((await shown(1)).includes('case-asleep'));
  assert.ok((await shown(4.6)).includes('case-peeking') && !(await shown(4.6)).includes('case-asleep'));
  assert.ok((await shown(7)).includes('case-running'));
  const caught = await shown(9.6);
  assert.ok(caught.includes('case-caught') && caught.includes('pip-glad') && !caught.includes('case-running'));
  for (let i=0;i<400 && !g.run('inCard');i++) await settle(g,1);
  assert.equal(g.ui.headline.textContent,'Warm steam rises on the tracks.');
  assert.deepEqual(g.ui.postcardText.textContent.split('\n'),['Every bench holds a quiet friend.','A whistle hums in the golden air.','Room for one more.']);
  const kept = JSON.parse(storage.entries.get('cozy-hidden-worlds:v1:station'));
  assert.equal(kept.stage,4);assert.equal(kept.postcard,true);
  replay(g);
  assert.equal(g.run('state.stage'),0);assert.equal(g.run('journal.data.found.length'),0);
});

test('the suitcase cannot be tapped into the ending, and the last clue helps with the finds',async () => {
  const g = await station({storage: saved({stage: 3, found: ['lemon-drop']})});
  await touch(g,2610,1950);
  assert.equal(g.run('state.stage'),3);
  g.frames(120);
  assert.equal(g.ui.tag.title,'Find all the little things. Tap for a hint.');
  g.ui.hint.onclick();
  assert.match(g.ui.status.textContent,/^(?!Lemon drop).+ · /);
});

test('a visit closed during the last thank you still gets its ending',async () => {
  const {scene} = found(), all = scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id));
  for (const reduced of [false,true]) {
    const g = await station({reduced, storage: saved({stage: 1, found: all})});
    g.frames(150);
    assert.ok(g.run('inEnding()||inCard'));
    g.frames(420);
    assert.equal(g.run('inCard'),true);
  }
});

test('the station file opens the station, once with its music and without the maps of its rooms',async () => {
  const page = bundle('station');
  assert.ok(page.length<24*1048576);
  assert.equal(page.split('data:audio/mpeg').length-1,1,'one tune, once');
  for (const room of ['platform','ticket-hall','station-sleeper']) assert.ok(page.includes(`scenes/${room}/whole.webp`),room+' keeps its map outside');
  const g = await start({offline: 'station', width: 390, height: 556});
  assert.equal(g.run('story.id'),'station');
  const outside = ids(g,"[...Object.values(story.art),story.postcard.image,story.melody,...story.pieces.flatMap(p=>layerSets[p.layers].layers.map(l=>l.file))].filter(file=>!file.startsWith('data:'))");
  assert.deepEqual(outside,[],'every picture is inside the file');
});

test('the art is all there and its sources are written down',() => {
  const folder = path.join(root,'scenes/train-station/station');
  const {all, scene} = found(), listed = Object.entries(all.sets).filter(([id]) => id.startsWith('station/') && id!=='station/all-small').flatMap(([, set]) => set.layers.map(l => l.file));
  const here = fs.readdirSync(folder,{recursive: true}).filter(f => f.endsWith('.webp')).map(f => 'scenes/train-station/station/'+f);
  assert.deepEqual([...new Set([...listed,scene.whole,scene.postcard.image])].sort(),here.sort());
  assert.doesNotMatch(fs.readFileSync(path.join(folder,'ASSETS.md'),'utf8'),/stand-in/i);
});
