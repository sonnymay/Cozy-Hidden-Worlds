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
  for (const word of ['#4A2A14','2 scene pixels','95%','No line on finds','chef hat']) assert.ok(notes.includes(word),word);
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
  const twins = plan.lookAlikes.map(item => item.id==='wind-up-key' ? 'toy-wind-up-key' : item.id), g = await harbor();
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
  assert.ok(drawn(g,'rescue','boat-foam'),'foam around his empty boat');
  plug(g);assert.ok(drawn(g,'rescue','empty-boat') && !drawn(g,'rescue','boat-foam'),'no foam on dry sand');
  plug(g);assert.ok(drawn(g,'rescue','boat-foam'));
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
  assert.ok(!wet() && sand('whale') && sand('tea-crab') && !sand('bed') && drawn(g,'basset-hound','big-plug'));
  assert.ok(!drawn(g,'narwhal','narwhal-water') && !drawn(g,'flamingo','flamingo-water'));
  wait(g,30);assert.ok(!wet(),'it stays empty until the next tap');
  touch(g,2170,1450);wait(g,1);
  plug(g);assert.ok(wet() && !sand('whale') && !drawn(g,'basset-hound','big-plug') && drawn(g,'narwhal','narwhal-water'));
  g.run("statusNode.textContent=''");
  touch(g,2030,860);g.frames(2);
  assert.notEqual(g.ui.status.textContent,'Oops, he pulled the plug!');
  wait(g,4);assert.ok(!wet() && sand('bed') && !sand('tea-crab'));
});

test('six surprises on the sand, one per pull, and each has a joke',async () => {
  const order = [['tea','tea-crab'],['bed','bed'],['socks','socks'],['tub','tub'],['clams','clam-3'],['shrimp','shrimp']];
  assert.equal(plan.pullThePlug.surprisePictures.length,order.length);
  const g = await harbor(), sand = () => order.filter(([, layer]) => drawn(g,'below',layer)).map(([name]) => name).join();
  for (const [name] of [...order,order[0]]) {
    plug(g);wait(g,6);assert.equal(sand(),name);
    touch(g,1675,1450);g.frames(4);
    assert.equal(g.run(`world.toyActive('sand-${name}')`),true,'a tap plays it');
    assert.equal(g.run('state.stage'),0,'a surprise is only for fun');
    plug(g);assert.equal(sand(),'','the water hides it');
    assert.ok(!drawn(g,'rescue','boat-foam'),'no boat, no foam');
  }
  const {moves} = scene.pieces.find(piece => piece.id==='below');
  const hops = moves['joke-clams'].steps, one = hops.filter(step => step.at<2).sort((a, b) => a.at-b.at);
  assert.deepEqual([...one.map(step => step.layers[0])],[1,2,3,4,5].map(n => 'clam-'+n),'one after the other');
  assert.equal(hops.filter(step => step.at===2).length,5,'and then all together');
});

test('the water turns into the drain, and never over a post',async () => {
  const g = await harbor(), shows = id => drawn(g,'water',id);
  assert.ok(!shows('swirl') && !shows('swirl-edge'));
  touch(g,2117,770);wait(g,1.6);assert.ok(shows('swirl') && shows('swirl-edge'));
  wait(g,3);assert.ok(!shows('swirl') && !shows('swirl-edge'));
  touch(g,2117,770);wait(g,1.4);assert.ok(shows('swirl') && !drawn(g,'basset-hound','line-rings'),'no rings while it turns');
  wait(g,3);assert.ok(!shows('swirl') && drawn(g,'basset-hound','line-rings'));
  const calm = await harbor({reduced: true});
  touch(calm,2117,770);
  for (let i=0;i<60;i++) {calm.frames(1);assert.ok(!drawn(calm,'water','swirl'),'a swirl that cannot turn stays away')}
});

test('Pip has her yellow suitcase, and only the suitcase swings',() => {
  const piece = scene.pieces.find(item => item.id==='pip'), layers = all.sets['harbor/pip'].layers.map(layer => layer.id);
  assert.deepEqual([...layers],['pip-case','pip'],'her paw is on top of the handle');
  assert.deepEqual([...piece.moves.wave.steps.find(step => step.do==='shake').layers],['pip-case']);
  const {wiring} = plan.mainCharacters.find(item => item.id==='pip');
  const [x, y] = [482,640].map((n, i) => 2*(wiring.canvasTopLeft[i]+n*wiring.canvasScale)), {pivot} = piece.moves.wave.steps[1];
  assert.ok(Math.hypot(pivot[0]-x,pivot[1]-y)<1);
});

test('every guest gets a lantern where the plan says, and the lead three do not',() => {
  for (const {id, lanternSpot: [x, y]} of plan.guests) assert.deepEqual([...guests.find(guest => guest.id===id).lantern],[2*x,2*y],id);
  for (const id of leads) assert.equal(guests.find(guest => guest.id===id).lantern,false,id);
});

test('the rod shakes harder when only the coin is left',async () => {
  // How far the rod is turned when it is drawn.
  const turned = g => g.run(`(()=>{let turn=0,seen=0;const kept=[],l=layerSets['harbor/basset-hound'].layers.find(l=>l.id==='basset-rod');
    const own={save:()=>kept.push(turn),restore:()=>{turn=kept.pop()},rotate:a=>{turn+=a},drawImage:(i,x,y,w)=>{if(x===l.x&&y===l.y&&w===l.width)seen=turn}};
    world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:own[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return seen})()`);
  const widest = g => {let most = 0;for (let i=0;i<240;i++) {g.frames(1);most = Math.max(most,Math.abs(turned(g)))}return most};
  const g = await harbor(), calm = widest(g);
  meet(g);plug(g);
  for (const id of names.filter(id => id!=='gold-coin')) {touch(g,...placeOf(g,id));wait(g,.3)}
  wait(g,4);assert.ok(widest(g)>1.6*calm);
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

// Everything that is drawn, in order, with the box it fills on the artboard.
const painted = g => json(g,`(()=>{const all=[],kept=[];let alpha=1;
  const own={save:()=>kept.push(alpha),restore:()=>{alpha=kept.pop()},drawImage:(i,x,y,w,h)=>{if(w)all.push({x,y,w,h,alpha})}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?alpha:own[k]||(()=>({addColorStop(){}})),set:(o,k,v)=>{if(k==='globalAlpha')alpha=v;return true}}),now,state,null);return all})()`);
// What may lie on top of the middle of a find: only its own little front piece.
const fronts = {'blue-marble': ['ice-cubes'], 'gold-coin': ['coin-sand'], 'message-in-a-bottle': ['bottle-foam'], 'feather-duster': ['flower-leaf']};
const covering = (g, id) => {
  const layers = json(g,"Object.entries(layerSets).filter(([id])=>id.startsWith('harbor/')&&id!=='harbor/small').flatMap(([set,s])=>s.layers.map(l=>({set,id:l.id,x:l.x,y:l.y,w:l.width,h:l.height})))");
  const own = layers.find(layer => layer.id===id), [x, y] = [own.x+own.w/2,own.y+own.h/2];
  const over = l => l.x<x && l.x+l.w>x && l.y<y && l.y+l.h>y, same = (a, b) => ['x','y','w','h'].every(k => Math.abs(a[k]-b[k])<.01);
  // The name of everything painted at the middle of the find, from the bottom to the top.
  const pile = painted(g).filter(b => b.alpha>.02 && over(b)).flatMap(b => {
    const one = layers.find(l => same(l,b));
    if (one) return one.id===id && b.alpha<1 ? [] : one.id;
    // Neighbours that never move are painted together.
    for (let i=0;i<layers.length;i++) for (let j=i+1;j<layers.length && layers[j].set===layers[i].set;j++) {
      const some = layers.slice(i,j+1), left = Math.min(...some.map(l => l.x)), top = Math.min(...some.map(l => l.y));
      const box = {x: left, y: top, w: Math.max(...some.map(l => l.x+l.w))-left, h: Math.max(...some.map(l => l.y+l.h))-top};
      if (same(box,b)) return some.filter(over).map(l => l.id);
    }
    return 'something unknown';
  });
  return pile.includes(id) ? pile.slice(pile.lastIndexOf(id)+1).filter(name => !fronts[id]?.includes(name)) : ['not drawn'];
};

for (const reduced of [false,true]) test('the gold ring always stands around a find you can see and tap'+(reduced ? ', without motion too' : ''),async () => {
  for (const id of names) {
    const g = await harbor({reduced});
    meet(g);
    // The player never touched the plug. Two taps on the picture in the list bring the ring.
    const ask = () => g.run(`findClue(story.finds.find(f=>f.id==='${id}'),false)`);
    ask();wait(g,.5);ask();wait(g,4);
    assert.equal(g.ui.status.textContent,'Look inside the gold ring.',id);
    assert.deepEqual(covering(g,id),[],id+' is under something');
    const [x, y] = placeOf(g,id), p = g.run(`screen(${x},${y})`);
    g.tap(p.x,p.y);wait(g,.3);
    assert.deepEqual(json(g,'journal.data.found'),[id],id+' is found by a tap in the ring');
  }
});

test('the ring stays good when the water comes back, and without a hint the coin waits under water',async () => {
  const g = await harbor(), coin = () => covering(g,'gold-coin');
  meet(g);
  assert.notDeepEqual(coin(),[],'the test sees that water hides it');
  const ask = () => g.run("findClue(story.finds.find(f=>f.id==='gold-coin'),false)");
  ask();wait(g,.5);assert.notDeepEqual(coin(),[],'the first clue keeps the secret');
  ask();wait(g,4);assert.deepEqual(coin(),[]);
  g.run("world.playToy(story.toys.find(t=>t.id==='plug'),now)");wait(g,9);
  assert.deepEqual(coin(),[],'out again, as long as the ring is there');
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
