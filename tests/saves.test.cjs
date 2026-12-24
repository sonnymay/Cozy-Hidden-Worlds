const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, targets, deliver, collectHidden} = require('./harness.cjs');

const slot = 'cozy-hidden-worlds:v1:breadbox-hotel';
function memory(value) {
  const entries = new Map();
  if (value !== undefined) entries.set(slot,value);
  return {
    getItem: key => entries.get(key) ?? null,
    setItem: (key,text) => entries.set(key,text),
    read: () => JSON.parse(entries.get(slot))
  };
}

test('a visit resumes from each clue and a sock in flight comes home without replaying', async () => {
  const storage = memory();
  let g = await start({storage});
  assert.equal(storage.getItem(slot),null,'opening the page does not overwrite storage');
  g.tap(714,166);
  assert.equal(g.run('world.exchange.phase'),'drift');
  for(const [index,xy] of targets.entries()){
    g = await start({storage,offline:index===1});
    assert.equal(g.run('state.stage'),index);
    assert.equal(g.ui.findCount.textContent,'1 / 15');
    assert.equal(g.run('world.exchange.phase'),'home');
    assert.deepEqual(Array.from(g.run('world.findCenter(story.finds[0])')),[475,270]);
    assert.equal(g.ui.souvenir.hidden,true);
    assert.equal(g.ui.tag.title,g.run('world.task[state.stage].label')+'. Tap for a hint.');
    g.tap(...xy);
  }
  assert.equal(g.run('inCard'),false);
  const finish = await start({storage});
  assert.equal(finish.run('delivered && !inCard'),true);
  assert.equal(finish.ui.tag.title,'View postcard');
  finish.ui.tag.onclick();
  assert.equal(finish.run('inCard'),true);
  finish.ui.explore.onclick();
  finish.tap(885,514);
  finish.tap(700,529);
  collectHidden(finish);
  assert.equal((await start({storage})).run('finds.complete'),true);
});

test('replay resets both hunts, keeps the postcard and lets you visit it mid-story', async () => {
  const storage = memory();
  const g = await start({storage});
  g.tap(885,514);
  g.ui.motion.onclick();
  deliver(g);
  g.frames(35);
  g.ui.again.onclick();
  const replay = await start({storage,offline:true});
  assert.equal(replay.run('state.stage'),0);
  assert.equal(replay.ui.findCount.textContent,'0 / 15');
  assert.equal(replay.ui.souvenir.hidden,false);
  assert.equal(replay.run('paused'),true);
  replay.tap(...targets[0]);
  replay.tap(700,529);
  replay.ui.zoom.onclick();
  replay.frames(2);
  replay.drag(500,300,250,240);
  const view = replay.run('JSON.stringify(cam)');
  replay.ui.souvenir.focus();
  replay.ui.souvenir.onclick();
  assert.equal(replay.run('inCard'),true);
  replay.ui.explore.onclick();
  replay.frames(2);
  assert.equal(replay.run('JSON.stringify(cam)'),view);
  assert.equal(replay.run('document.activeElement.id'),'souvenir');
  assert.equal(replay.run('state.stage'),1);
  assert.equal(replay.ui.findCount.textContent,'1 / 15');
  assert.equal(storage.read().postcard,true);
});

test('sound, manual pause and a folded checklist persist without autoplay',async () => {
  const storage = memory();
  const g = await start({storage});
  g.ui.sound.onclick();
  g.ui.motion.onclick();
  g.ui.findToggle.onclick();
  const resumed = await start({storage});
  assert.equal(resumed.ui.sound['aria-pressed'],'true');
  assert.ok(!resumed.run('audioTrack.src'));
  assert.equal(resumed.ui.motion.title,'Resume motion');
  assert.equal(resumed.ui.findItems.hidden,true);
  assert.equal(resumed.ui.findToggle['aria-expanded'],'false');
  resumed.ui.sound.onclick();
  resumed.ui.motion.onclick();
  resumed.ui.findToggle.onclick();
  const next = await start({storage,reduced:true});
  assert.equal(next.ui.sound['aria-pressed'],'false');
  assert.equal(next.ui.findItems.hidden,false);
  assert.equal(next.run('paused'),true,'a new system motion preference takes priority');
  assert.equal(storage.read().paused,false);
});

test('invalid data is isolated, known IDs survive once, and other save slots are untouched',async () => {
  const storage = memory('{broken');
  storage.setItem('cozy-hidden-worlds:v2:breadbox-hotel','future');
  const g = await start({storage});
  assert.equal(g.run('state.stage'),0);
  assert.match(g.ui.status.textContent,/read this save/);
  assert.equal(storage.getItem(slot),'{broken');
  g.tap(...targets[0]);
  assert.equal(storage.read().stage,1);
  assert.equal(storage.getItem('cozy-hidden-worlds:v2:breadbox-hotel'),'future');
  for(const stage of [-1,1.5,5,'4']){
    const bad = memory(JSON.stringify({stage,found:['camera','camera','removed',42],sound:'yes',postcard:1}));
    const game = await start({storage:bad});
    assert.equal(game.ui.findCount.textContent,'1 / 15');
    assert.equal(game.run('state.stage'),0);
    assert.equal(game.ui.souvenir.hidden,true);
    assert.equal(game.run('enabled'),false);
  }
});

test('denied reads or a full disk allow a complete visit, replay and an in-memory postcard',async () => {
  const fail = () => { throw new Error('Storage unavailable'); };
  for(const storage of [{getItem:fail},{getItem:()=>null,setItem:fail}]){
    const g = await start({storage});
    g.ui.findToggle.onclick();
    g.frames(2);
    assert.match(g.ui.status.textContent,/Saving is unavailable/);
    g.tap(885,514);
    deliver(g);
    g.frames(145);
    assert.equal(g.run('inCard'),true);
    g.ui.again.onclick();
    assert.equal(g.ui.souvenir.hidden,false);
    assert.equal(g.ui.findCount.textContent,'0 / 15');
    g.ui.souvenir.onclick();
    assert.equal(g.run('inCard'),true);
  }
});

test('the original completed hunt upgrades in place and an open hiding place survives reload',async () => {
  const storage=memory(JSON.stringify({stage:4,found:['sock','camera','teddy'],postcard:true}));
  let g=await start({storage});
  assert.equal(g.ui.findCount.textContent,'3 / 15');
  assert.equal(g.ui.findPage.textContent,'2/5');
  assert.equal(g.ui.tag.title,'View postcard');
  g.tap(214,285);
  assert.deepEqual(storage.read().opened,['letter']);
  // Reject unknown, already found, uncovered and duplicate entries.
  storage.setItem(slot,JSON.stringify({...storage.read(),opened:['sock','letter','letter','missing']}));
  g=await start({storage,offline:true});
  assert.deepEqual(Array.from(g.run('journal.data.opened')),['letter']);
  g.tap(214,285);
  assert.equal(g.ui.findCount.textContent,'4 / 15');
  assert.deepEqual(storage.read().opened,[]);
  for(const {x,y} of g.run('story.finds.slice(4)')){
    g.tap(x,y);
    g.frames(10);
    g.tap(x,y);
  }
  g.frames(85);
  assert.equal(g.run('world.celebrating'),true);
  g=await start({storage});
  g.frames(12);
  assert.ok(g.run('finds.complete && delivered && !world.celebrating'));
  assert.equal(g.run('story.finds.every(f=>world.exchangeStage(f.id)==="done")'),true);
  g.ui.tag.onclick();
  g.ui.again.onclick();
  assert.deepEqual(storage.read().found,[]);
  assert.equal(storage.read().postcard,true);
});
