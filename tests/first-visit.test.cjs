const {test}=require('node:test');
const assert=require('node:assert/strict');
const {start,targets,deliver,replay}=require('./harness.cjs');
const memory=value=>({getItem:()=>value??null,setItem:(k,v)=>{value=v},read:()=>value==null?null:JSON.parse(value)});
const seen=(g,x,y)=>g.run(`(()=>{const p=screen(${x},${y});return p.x>40&&p.x<W-40&&p.y>0&&p.y<H})()`);
const text=g=>g.ui.status.textContent;

test('a tall phone opens on the first goal, keeps it after a resize and shows it again on replay',async()=>{
  for(const [width,height] of [[390,664],[390,844],[320,568],[768,1024]]){
    const g=await start({width,height});
    assert.ok(seen(g,...targets[0]),width+'x'+height);
    assert.match(text(g),/^Drag to explore/);
    g.handlers.resize();g.frames(2);
    assert.ok(seen(g,...targets[0]));
  }
  const g=await start({width:390,height:664,reduced:true});
  g.run('story.tasks.forEach(t=>activate(t.x,t.y))');g.frames(100);
  assert.equal(g.run('inCard'),true);
  replay(g);g.frames(3);
  assert.ok(seen(g,...targets[0]));
  // A returning player is not shown the answer to a later clue.
  const back=await start({width:390,height:664,storage:memory('{"stage":1,"invited":true}')});
  assert.equal(back.run('goal.x'),768);
});

test('a whole picture also opens with a first message, and a world may leave its wording out',async()=>{
  const g=await start();g.frames(1500);
  assert.ok(g.ui.status.classList.contains('on'));
  assert.equal(text(g),'Tap Pip, the bunny in the strawberry hood, to begin.');
  g.tap(...targets[0]);
  assert.match(text(g),/jam/);
  assert.equal(text(await start({world:'pond',width:600,height:400})),'Tap the frog.');
});

test('the postcard says how many little finds are still hiding',async()=>{
  const g=await start();
  deliver(g);g.frames(146);
  assert.equal(g.ui.cardFinds.textContent,'15 little finds are still hiding.');
  g.ui.explore.onclick();
  g.tap(885,514);g.ui.tag.onclick();
  assert.equal(g.ui.cardFinds.textContent,'14 little finds are still hiding.');
  const ids=JSON.stringify(g.run('story.finds.map(f=>f.id)'));
  for(const [found,line] of [[JSON.parse(ids).slice(1),'1 little find is still hiding.'],[JSON.parse(ids),'All 15 found!']]){
    const later=await start({storage:memory(JSON.stringify({stage:4,found}))});
    later.ui.tag.onclick();
    assert.equal(later.ui.cardFinds.textContent,line);
  }
});

test('music is offered once on a first visit and never again after any answer',async()=>{
  const answers={
    yes:g=>g.ui.inviteYes.onclick(), no:g=>g.ui.inviteNo.onclick(), speaker:g=>g.ui.sound.onclick(),
    key:g=>g.handlers.keydown({key:'m'}), waiting:g=>g.frames(510), story:g=>g.tap(...targets[0]), find:g=>g.tap(885,514)
  };
  for(const [name,answer] of Object.entries(answers)){
    const storage=memory(), g=await start({storage});
    assert.equal(g.ui.invite.hidden,false);
    assert.equal(g.run('enabled'),false,'sound never starts by itself');
    answer(g);
    assert.equal(g.ui.invite.hidden,true,name);
    assert.equal(g.run('enabled'),['yes','speaker','key'].includes(name),name);
    assert.equal(storage.read().invited,true,name);
    storage.setItem('',JSON.stringify({...storage.read(),stage:0,found:[],sound:false}));
    assert.equal((await start({storage})).ui.invite.hidden,true,name);
  }
  // Someone already playing chose silence before this question existed.
  assert.equal((await start({storage:memory('{"stage":2}')})).ui.invite.hidden,true);
});

test('volume starts gently, older saves sound the same and a phone with fixed volume gets on/off switches',async()=>{
  const g=await start();
  assert.equal(g.run('audioTrack.volume'),.8);
  const old=await start({storage:memory('{"stage":1,"music":42,"room":0,"sound":false}')});
  assert.equal(old.run('journal.data.music'),100);
  assert.equal(old.run('journal.data.room'),0);
  const kept=await start({storage:memory('{"stage":1,"music":42,"invited":false}')});
  assert.equal(kept.run('journal.data.music'),42);

  const storage=memory(), phone=await start({storage,fixedVolume:true});
  phone.ui.sound.onclick();
  assert.equal(phone.ui.volumeNote.hidden,false);
  const {musicLevel,musicValue,effectsValue}=phone.ui;
  assert.equal(musicValue.textContent,'On');assert.equal(musicLevel.step,'100');
  assert.equal(effectsValue.textContent,'75%','tap sounds still have a real volume');
  musicLevel.value='0';musicLevel.oninput();
  assert.equal(musicValue.textContent,'Off');
  assert.equal(phone.run('audioTrack.muted'),true);
  g.ui.sound.onclick();
  assert.equal(g.ui.volumeNote.hidden,true);
});

test('a warning about saving is not held back by a waiting clue',async()=>{
  const g=await start({storage:{getItem:()=>null,setItem(){throw new Error('full')}}});
  g.tap(...targets[0]);g.frames(3);
  assert.match(text(g),/Saving is unavailable/);
  g.frames(150);
  assert.match(text(g),/jam/,'then the clue returns');
});
