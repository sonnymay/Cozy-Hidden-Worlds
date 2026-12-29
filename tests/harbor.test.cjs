const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start, replay} = require('./harness.cjs');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const plan = JSON.parse(read('docs/scene-4-seaside-harbor/scene-4-data.json'));
const all = load(), scene = all.scenes.find(item => item.id==='harbor');
const guests = scene.pieces.flatMap(piece => piece.characters), leads = ['pip','harbor-master','lost-pup'];

const names = plan.finds.map(find => find.id);

const harbor = async (options = {}) => {
  // Some pictures share one place, so each one is nudged by a hair to tell them apart.
  const nudge = source => !source.includes("addLayers('harbor/floor'") ? source :
    source+"\nfor (const id in layerSets) if (id.startsWith('harbor/')) layerSets[id].layers.forEach((layer, i) => {layer.x += (i+1)/1024});";
  const g = await start({world: 'harbor', width: 390, height: 664, edit: source => nudge(source), ...options});
  g.run('endTour()');return g;
};
const saved = () => {const entries = new Map();return {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}};
// Places are in pixels of the world.
function touch(g, x, y) {
  g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
  const p = g.run(`screen(${x},${y})`);g.tap(p.x,p.y);
}
const wait = (g, seconds) => g.frames(Math.round(seconds*25));
const drawn = (g, part, name) => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`);
const lamp = g => [1,2,3,4].filter(n => drawn(g,'lamp','lamp-'+n)).join();
const placeOf = (g, id) => json(g,`(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`);
const meet = g => {touch(g,390,130);wait(g,1);touch(g,990,1160);wait(g,1)};
const plug = g => {touch(g,2117,770);wait(g,4)};
const ends = g => {let n = 0;while (!g.run('inEnding()') && n++<400) g.frames(1);return n<400};

test('the harbor passes every check, with the size, places and guests of the plan',() => {
  assert.deepEqual(check(all).problems.filter(text => /harbor/i.test(text)),[]);
  assert.deepEqual([scene.size.width,scene.size.height,scene.scene],[2304,1536,4]);
  assert.equal(scene.places.length,5);
  assert.equal(guests.length,48);
  for (const id of leads) assert.ok(guests.some(guest => guest.id===id),id);
  assert.equal(guests.filter(guest => !leads.includes(guest.id)).length,45);
  assert.equal(new Set(guests.map(guest => guest.id)).size,48);
  for (const guest of guests) assert.ok(guest.tap || guest.id==='basset-hound',guest.id+' has a joke');
});

test('every line is one short sentence',() => {
  const {instructions, ...words} = scene.words;
  const lines = [...guests.flatMap(guest => [...guest.says,...guest.after||[]]),...scene.tasks.flatMap(task => [task.label,task.clue,task.tip]),...Object.values(words),
    scene.waits,...scene.lookalikes.map(item => item.line),...scene.steps.map(step => step.line),...scene.ending.cues.flatMap(cue => cue.line||[]),...scene.postcard.text.split('\n'),scene.postcard.headline];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the outline is on the guests, the lead three and their props, and on no find',() => {
  // The art was made once with the line in it. These are the pieces and the numbers.
  const notes = read('scenes/harbor/ASSETS.md');
  for (const word of ['#552F17','2 scene pixels','95%','No line on finds','chef hat']) assert.ok(notes.includes(word),word);
  for (const piece of scene.pieces) for (const layer of all.sets[piece.layers].layers) assert.ok(fs.existsSync(path.join(root,layer.file)),layer.file);
});

test('every find and lookalike of the plan is painted, and only the found ones go away',async () => {
  const finds = scene.pieces.flatMap(piece => (piece.finds||[]).map(item => ({...item, home: all.sets[piece.layers].layers})));
  assert.deepEqual([...finds.map(item => item.id)].sort(),[...names].sort());
  for (const item of finds) {
    const layer = item.home.find(one => one.id===item.layer);
    assert.ok(layer,item.id+' has a picture');
    // A tap on the middle of the picture counts, and the ring goes around it.
    assert.ok(Math.hypot(layer.x+layer.width/2-item.x,layer.y+layer.height/2-item.y)<item.r/2+2,item.id+' is where the picture is');
    assert.ok(all.sets['harbor/small'].layers.some(one => one.id===item.id),item.id+' has an icon');
  }
  const twins = plan.lookAlikes.map(item => item.id), g = await harbor();
  assert.equal(scene.lookalikes.length,5);
  for (const [i, id] of twins.entries()) {
    const twin = scene.lookalikes[i], layer = all.sets['harbor/finds'].layers.find(one => one.id===id);
    assert.ok(Math.abs(layer.x+layer.width/2-2*twin.x)<2 && Math.abs(layer.y+layer.height/2-2*twin.y)<2,id);
    touch(g,twin.x,twin.y);wait(g,1);
    assert.equal(g.run('journal.data.found.length'),0,id+' is not a find');
    // It never moves, so the game paints it together with others. It is no find's layer.
    assert.ok(layer.visible!==false && !finds.some(item => item.layer===id),id+' stays');
  }
  meet(g);touch(g,...placeOf(g,'ship-bell'));wait(g,3);
  assert.ok(!drawn(g,'finds','ship-bell') && drawn(g,'finds','fishing-float'));
});

test('the story plays from the gull to the ending, and stays bright after a reload',async () => {
  const storage = saved();
  let g = await harbor({storage});
  meet(g);
  assert.equal(g.run('state.stage'),2);
  plug(g);
  for (const id of names) {touch(g,...placeOf(g,id));wait(g,1)}
  assert.ok(ends(g),'the last find starts the ending');
  let slept = 0;
  for (let i=0;i<120;i++) {g.frames(5);if (drawn(g,'rescue','rescue-boat')) slept++}
  assert.equal(g.run('state.stage'),3);
  assert.equal(lamp(g),'4');
  assert.ok(slept>10,'the pup comes home asleep');
  assert.ok(drawn(g,'harbor-master','master-hug') && drawn(g,'rescue','empty-boat') && !drawn(g,'rescue','rescue-boat') && !drawn(g,'lost-pup','pup-sails'));
  g = await harbor({storage});g.frames(5);
  assert.equal(lamp(g),'4');
  assert.ok(drawn(g,'harbor-master','master-hug') && !drawn(g,'harbor-master','harbor-master'));
  assert.ok(drawn(g,'rescue','empty-boat') && !drawn(g,'capybara','lamp-plug'));
  replay(g);wait(g,1);
  assert.equal(g.run('state.stage'),0);
  assert.equal(lamp(g),'1','a new game is dark again');
  assert.ok(drawn(g,'lost-pup','pup-sails') && drawn(g,'capybara','lamp-plug') && !drawn(g,'harbor-master','master-hug'));
});

test('pull the plug: out, in, a new surprise, and the line only once',async () => {
  const g = await harbor(), wet = () => drawn(g,'water','harbor-water'), sand = id => drawn(g,'below',id);
  assert.ok(wet() && !sand('whale'));
  touch(g,2117,770);g.frames(2);
  assert.equal(g.ui.status.textContent,'Oops, he pulled the plug!');
  wait(g,4);
  assert.ok(!wet() && sand('whale') && sand('tea-crab-3') && !sand('socks') && drawn(g,'basset-hound','big-plug'));
  assert.ok(!drawn(g,'narwhal','narwhal-water') && !drawn(g,'flamingo','flamingo-water'));
  wait(g,30);assert.ok(!wet(),'it stays empty until the next tap');
  touch(g,2170,1450);wait(g,1);
  plug(g);assert.ok(wet() && !sand('whale') && !drawn(g,'basset-hound','big-plug') && drawn(g,'narwhal','narwhal-water'));
  g.run("statusNode.textContent=''");
  touch(g,2030,860);g.frames(2);
  assert.notEqual(g.ui.status.textContent,'Oops, he pulled the plug!');
  wait(g,4);assert.ok(!wet() && sand('socks') && !sand('tea-crab'));
});

test('all 15 finds: the lamp story keeps its order, and the coin needs an empty harbor',async () => {
  const g = await harbor();
  assert.equal(g.run('story.finds.length'),15);
  meet(g);
  touch(g,...placeOf(g,'gold-coin'));wait(g,.5);
  assert.equal(g.run('journal.data.found.length'),0,'the coin is under water');
  // The bulb is found first, so the gull has to wait for the duster and the crank.
  touch(g,...placeOf(g,'light-bulb'));wait(g,6);
  assert.equal(lamp(g),'1');
  touch(g,...placeOf(g,'crank-handle'));wait(g,6);
  assert.equal(lamp(g),'1');
  touch(g,...placeOf(g,'feather-duster'));wait(g,14);
  assert.equal(lamp(g),'3','clean, turned, and a new bulb');
  plug(g);
  const rest = names.filter(id => !['light-bulb','crank-handle','feather-duster','lamp-plug'].includes(id));
  for (const [i, id] of rest.entries()) {
    touch(g,...placeOf(g,id));wait(g,1);
    assert.equal(g.run('journal.data.found.length'),i+4,id);
    assert.ok(!g.run('inEnding()'));
  }
  touch(g,...placeOf(g,'lamp-plug'));
  assert.ok(ends(g));wait(g,2.6);
  assert.ok(drawn(g,'water','harbor-water'),'the water is back before the boat comes');
  wait(g,22);
  assert.equal(lamp(g),'4');
  assert.equal(g.run('state.stage'),3);
});

test('the lamp jobs that were done stay done after a reload',async () => {
  const storage = saved();
  let g = await harbor({storage});
  meet(g);
  for (const id of ['feather-duster','light-bulb']) {touch(g,...placeOf(g,id));wait(g,6)}
  assert.equal(lamp(g),'2');
  g = await harbor({storage});g.frames(5);
  assert.equal(lamp(g),'2','the bulb still waits for the crank');
});

test('the lamp stays lit when the duster is found last of all',async () => {
  const g = await harbor();
  meet(g);plug(g);
  for (const id of [...names].reverse()) {touch(g,...placeOf(g,id));wait(g,.2)}
  assert.ok(ends(g));wait(g,24);
  assert.equal(lamp(g),'4');
});

test('without motion the whole story still works',async () => {
  const g = await harbor({reduced: true});
  meet(g);plug(g);
  assert.ok(!drawn(g,'water','harbor-water') && drawn(g,'below','whale'));
  for (const id of names) {touch(g,...placeOf(g,id));wait(g,1)}
  assert.equal(g.run('journal.data.found.length'),15);
  assert.ok(ends(g) || g.run('state.stage')===3);wait(g,26);
  assert.equal(lamp(g),'4');
  assert.ok(drawn(g,'harbor-master','master-hug') && drawn(g,'water','harbor-water'));
});

test('jokes that change with every tap, and a zebra who hides twice',async () => {
  const g = await harbor(), oranges = () => [1,2,3,4,5].filter(n => drawn(g,'capybara','orange-'+n)).length;
  const counts = [];
  for (let i=0;i<5;i++) {touch(g,215,380);wait(g,4);counts.push(oranges())}
  assert.deepEqual(counts,[2,3,4,5,1],'one more each time, and then they all roll away');
  touch(g,2236,570);wait(g,2);
  assert.ok(drawn(g,'zebra','zebra-striped') && !drawn(g,'zebra','zebra'));
  touch(g,2236,570);wait(g,2);
  assert.ok(!drawn(g,'zebra','zebra-striped') && drawn(g,'zebra','zebra'));
});

test('the single file carries every picture of the harbor',() => {
  const file = bundle('harbor');
  assert.ok(!/["'(]scenes\/[^"')]+\.(webp|mp3)/.test(file),'nothing is left to fetch');
  assert.ok(file.length<9e6);
});
