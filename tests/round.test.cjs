const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {start,replay,deliver,targets,collectHidden}=require('./harness.cjs');
const css=fs.readFileSync(path.join(__dirname,'..','src/styles.css'),'utf8');
const progress=g=>g.run('JSON.stringify(journal.data)');
const memory=value=>({getItem:()=>value??null,setItem:(k,v)=>{value=v},read:()=>JSON.parse(value)});
function findAll(g){g.tap(714,166);g.tap(885,514);g.tap(700,529);collectHidden(g)}

test('on an upright phone the clue has its own shelf and the picture ends above it',async()=>{
  const g=await start({width:390,height:664});
  // The camera measures the picture itself, not the whole screen.
  g.ui.game.getBoundingClientRect=()=>({left:0,top:0,width:390,height:556});
  g.handlers.resize();g.frames(2);
  assert.equal(g.run('H'),556);
  assert.ok(Math.abs(g.run('screen(0,1024).y')-556)<.01,'the grass meets the shelf');
  const shelf=css.slice(css.indexOf('@media (max-width: 880px) and (max-aspect-ratio: 1/1)'));
  assert.match(shelf,/#game \{height: calc\(100% - var\(--shelf\)\)\}/);
  assert.match(shelf,/#status, #status\.top, #status:not\(\.top\)/,'no clue position lies on the picture');
  assert.equal(g.ui.status.textContent,'Drag to explore. Tap Pip to begin.');
  g.frames(1500);
  assert.ok(g.ui.status.classList.contains('on'),'the clue still waits for the player');
});

test('a clue stays on the grass unless its target is down there',async()=>{
  const g=await start();
  for(const [y,top] of [[461,false],[743,false],[893,false],[940,true]]){
    g.run(`message('Hello',9,{x:700,y:${y}})`);
    assert.equal(g.ui.status.classList.contains('top'),top,String(y));
  }
});

test('every toy plays without words, points or saved progress, then settles',async()=>{
  for(const reduced of [false,true]){
    const g=await start({reduced});
    const toys=g.run('story.toys');
    assert.ok(toys.length>=7);
    assert.equal(new Set(toys.map(t=>t.id)).size,toys.length);
    g.frames(520); // The music invite has left by now.
    const clue=g.ui.status.textContent, before=progress(g);
    for(const {id,x,y} of toys){
      g.tap(x,y);
      assert.equal(g.run(`world.toyActive('${id}')`),true,id);
      assert.equal(g.ui.bubble.hidden,true,id+' says nothing');
      assert.equal(g.ui.status.textContent,clue,'the clue keeps waiting');
      g.frames(40);
      g.tap(x,y);
      g.frames(45);
      assert.equal(g.run(`world.toyActive('${id}')`),false,id+' is not restarted by a second tap');
    }
    assert.equal(progress(g),before);
  }
});

test('toys never take a tap from a find, a story target or a joke',async()=>{
  const g=await start();
  const inside=(t,s)=>Math.abs(t.x-s.x)<=t.width/2&&Math.abs(t.y-s.y)<=t.height/2;
  for(const toy of g.run('story.toys')){
    for(const s of [...g.run('story.finds'),...g.run('story.surprises'),...g.run('story.lookalikes')])
      assert.equal(inside(toy,s),false,toy.id+' covers '+(s.id||s.line));
  }
  targets.forEach(([x,y],i)=>{g.tap(x,y);assert.equal(g.run('state.stage'),i+1)});
});

test('the last find ends in the group photo, once, and the album keeps it',async()=>{
  for(const reduced of [false,true]){
    const storage=memory();
    let g=await start({storage,reduced});
    findAll(g);
    assert.equal(storage.read().group,true);
    assert.equal(g.run('inCard'),false,'the thank-yous come first');
    g.frames(300);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'The whole family');
    assert.match(g.ui.photo.src,/family\.webp$/);
    assert.equal(g.ui.flip.hidden,true,'there is only one photo so far');
    g.ui.explore.onclick();
    g.frames(200);
    assert.equal(g.run('inCard'),false,'it does not open twice');
    assert.equal(g.ui.souvenir.hidden,false);
    // Breakfast still works, and then both photos can be turned over.
    deliver(g);g.frames(146);
    assert.equal(g.ui.headline.textContent,'Breakfast for two');
    assert.equal(g.ui.flip.hidden,false);
    g.ui.flip.onclick();
    assert.equal(g.ui.headline.textContent,'The whole family');
    g.ui.flip.onclick();
    assert.equal(g.ui.headline.textContent,'Breakfast for two');
    replay(g);
    assert.equal(storage.read().group,true,'playing again keeps the photo');
    g=await start({storage,offline:true});
    g.frames(300);
    assert.equal(g.run('inCard'),false,'a reload does not replay the party');
    g.ui.souvenir.onclick();
    assert.equal(g.ui.flip.hidden,false);
  }
});

test('a hunt finished before this update already owns the group photo',async()=>{
  const ids=Array.from((await start()).run('story.finds'),f=>f.id);
  const g=await start({storage:memory(JSON.stringify({stage:1,found:ids}))});
  g.frames(200);
  assert.equal(g.run('inCard'),false);
  assert.equal(g.ui.souvenir.hidden,false);
  g.ui.souvenir.onclick();
  assert.equal(g.ui.headline.textContent,'The whole family');
});

test('Tab reaches the other photo when there are two',async()=>{
  const g=await start({reduced:true});
  findAll(g);g.frames(200);g.ui.explore.onclick();deliver(g);g.frames(146);
  const seen=[];
  for(let i=0;i<4;i++){g.handlers.keydown({key:'Tab',preventDefault(){}});seen.push(g.run('document.activeElement.id'))}
  assert.deepEqual(seen,['save','flip','again','explore']);
});

test('neighbours cheer as breakfast passes, in order, but not without motion',async()=>{
  for(const reduced of [false,true]){
    const g=await start({reduced});
    targets.slice(0,3).forEach(([x,y])=>g.tap(x,y));
    g.frames(60);
    const cheered=()=>['porter','camera','junior','bath'].map(id=>g.run(`world.reactedAt('${id}')`)||0);
    assert.ok(cheered().every(t=>t===0));
    g.tap(681,486);g.frames(130);
    const times=cheered();
    if(reduced)assert.ok(times.every(t=>t===0));
    else assert.ok(times.every((t,i)=>t>0&&(!i||t>times[i-1])),times.join());
  }
});
