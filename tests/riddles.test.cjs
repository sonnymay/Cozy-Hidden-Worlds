const {test}=require('node:test');
const assert=require('node:assert/strict');
const {start,deliver,replay}=require('./harness.cjs');
const TRIAL=['yarn','moon','shell','roll','butterfly'];
const text=g=>g.ui.status.textContent;
const button=(g,id)=>g.ui.findItems.children[g.run(`story.finds.findIndex(f=>f.id==='${id}')`)];
const item=(g,id)=>JSON.parse(g.run(`JSON.stringify(story.finds.find(f=>f.id==='${id}'))`));
const ask=(g,id)=>g.run(`talk(stars.find(s=>s[0]==='${id}'))`);
const said=g=>g.ui.bubbleText.textContent;

test('five finds offer a riddle, then the plain clue, then the ring',async()=>{
  for(const options of [{},{width:390,height:664,reduced:true,offline:true}]){
    const g=await start(options);
    assert.deepEqual(JSON.parse(g.run('JSON.stringify(story.finds.filter(f=>f.riddle).map(f=>f.id))')),TRIAL);
    for(const id of TRIAL){
      const {name,riddle,hint,cover}=item(g,id);
      button(g,id).onclick();
      assert.equal(text(g),name+' · '+riddle+' Tap again for a clue.');
      assert.ok(!riddle.includes(cover.name),'a riddle does not name the hiding place');
      assert.equal(g.run('state.findHint'),null);
      g.frames(1500);
      assert.equal(text(g),name+' · '+riddle+' Tap again for a clue.','it waits like any clue');
      button(g,id).onclick();
      assert.equal(text(g),name+' · '+hint+' Tap again to see it.');
      button(g,id).onclick();
      assert.equal(text(g),'Open the '+cover.name+' inside the gold ring.');
    }
  }
});

test('the other ten finds keep the plain clue first',async()=>{
  const g=await start();
  const ids=JSON.parse(g.run('JSON.stringify(story.finds.map(f=>f.id))')).filter(id=>!TRIAL.includes(id));
  assert.equal(ids.length,10);
  for(const id of ids){
    button(g,id).onclick();
    assert.equal(text(g),item(g,id).name+' · '+item(g,id).hint+' Tap again to see it.');
  }
});

test('a riddle is asked once, survives a turned phone and returns on replay',async()=>{
  const g=await start({width:390,height:664,reduced:true});
  button(g,'shell').onclick();
  g.handlers.resize();g.frames(2);
  button(g,'shell').onclick();
  assert.match(text(g),/basket beside the bathtub/,'turning the phone does not cost a tap');
  button(g,'sock').onclick();
  button(g,'shell').onclick();
  assert.match(text(g),/basket beside the bathtub/,'a solved riddle is not asked again');
  g.run('story.tasks.forEach(t=>activate(t.x,t.y))');g.frames(100);
  replay(g);
  button(g,'shell').onclick();
  assert.match(text(g),/misses the sea/);
});

test('guests help with the riddle, then the clue comes back',async()=>{
  const g=await start();
  ask(g,'bath');
  assert.equal(said(g),'More bubbles!','nobody helps before the player is looking');
  button(g,'shell').onclick();
  const riddle=text(g);
  ask(g,'bath');
  assert.equal(said(g),'I hear the sea in my towels!');
  g.frames(200);
  assert.equal(text(g),riddle);
  ask(g,'penguin');
  assert.equal(said(g),'Who is in the bath?');
  // A second tap still brings the guest's own jokes.
  ask(g,'penguin');
  assert.doesNotMatch(said(g),/in the bath/);
  ask(g,'bell');
  assert.doesNotMatch(said(g),/in the bath/,'a bell cannot answer');
  button(g,'yarn').onclick();
  ask(g,'penguin');
  assert.match(said(g),/^Ask the kittens!$/,'help follows the picture the player chose');
  button(g,'sock').onclick();
  ask(g,'penguin');
  assert.doesNotMatch(said(g),/kittens|in the bath/,'other finds bring ordinary talk');
});

test('help ends when the place is open, and never comes from a guest who left',async()=>{
  const g=await start();
  button(g,'shell').onclick();
  const {x,y}=item(g,'shell');
  g.tap(x,y);
  assert.equal(text(g),'Pink seashell! Select it to collect.');
  ask(g,'penguin');
  assert.doesNotMatch(said(g),/in the bath/);
  g.frames(150);g.tap(x,y);
  assert.ok(g.run("journal.data.found.includes('shell')"));
  const later=await start();
  deliver(later);later.frames(146);later.ui.explore.onclick();
  button(later,'moon').onclick();
  ask(later,'pip');
  assert.match(text(later),/bookmark/);
});

test('every helpful line has a speaker with a bubble',async()=>{
  const g=await start();
  for(const id of TRIAL){
    for(const guest of JSON.parse(g.run(`JSON.stringify(Object.keys(breadboxRiddles.${id}.guests))`))){
      assert.ok(g.run(`stars.some(s=>s[0]==='${guest}')&&!!story.chats['${guest}']`),guest);
    }
  }
});

test('a riddle moves off the part of the picture where its answer hides',async()=>{
  const g=await start({width:390,height:664,reduced:true});
  for(const id of TRIAL){
    const {x,y}=item(g,id);
    button(g,id).onclick();
    g.run(`goal={x:${x},y:${y},s:full};constrain(goal);cam={...goal}`);g.frames(2);
    assert.equal(g.ui.status.classList.contains('top'),g.run(`screen(${x},${y}).y`)>664*.55,id);
  }
});

test('riddles and helpful lines stay one short sentence',async()=>{
  const g=await start();
  for(const [id,{riddle,others,guests}] of Object.entries(JSON.parse(g.run('JSON.stringify(breadboxRiddles)')))){
    for(const line of [riddle,others,...Object.values(guests)]){
      assert.ok(line.length<=36,id+' is too long: '+line);
      // A one-word sneeze or cheer may come first.
      assert.match(line.replace(/^\w+! /,''),/^[^.!?…]+[.!?…]$/,id+' has more than one sentence: '+line);
    }
  }
});
