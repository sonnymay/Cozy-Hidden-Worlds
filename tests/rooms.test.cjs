const {test}=require('node:test');
const assert=require('node:assert/strict');
const {start,deliver}=require('./harness.cjs');

test('old saves still name the same finds and the narrow book keeps a forgiving tap area',async()=>{
  const g=await start({reduced:true});
  assert.equal(g.run('story.id'),'breadbox-hotel');
  assert.deepEqual(Array.from(g.run('story.finds'),f=>f.id),
    ['sock','camera','teddy','letter','yarn','star','bee','moon','shell','key','quill','roll','butterfly','macaron','tea']);
  const book=g.run('story.finds.find(f=>f.id==="quill")');
  assert.ok(book.cover.width<=12 && book.cover.height<=30);
  g.tap(book.x+14,book.y-4);
  assert.deepEqual(Array.from(g.run('journal.data.opened')),['quill']);
  g.frames(10);
  g.tap(book.x-13,book.y);
  assert.deepEqual(Array.from(g.run('journal.data.found')),['quill']);
  assert.equal(g.run('state.stage'),0);
});

test('Pip crosses in front of the open towel basket and desk drawer',async()=>{
  const g=await start();
  for(const spot of g.run('story.finds.filter(f=>["shell","key"].includes(f.id))')){
    g.tap(spot.x,spot.y);
    g.frames(11);
  }
  deliver(g);
  g.run(`var order=[];
    ctx.drawImage=(image,...args)=>{
      if(image===art.source && args.length===8)order.push('room');
      if(image===art.pip)order.push('runner');
    }`);
  for(const frames of [65,30]){
    g.frames(frames-1);
    g.run('order.length=0');
    g.frames(1);
    const order=Array.from(g.run('order'));
    assert.ok(order.filter(layer=>layer==='room').length>=2);
    assert.ok(order.indexOf('runner')>order.lastIndexOf('room'));
  }
});

test('each floor has a repeatable joke with no reward, penalty or saved progress',async()=>{
  const g=await start();
  const extras=g.run('story.surprises');
  assert.equal(extras.length,3);
  assert.equal(new Set(extras.map(s=>s.line)).size,3);
  const visit=()=>{
    const snapshot=g.run('JSON.stringify(journal.data)');
    for(const s of extras){
      for(let i=0;i<2;i++){
        g.tap(s.x,s.y);
        g.frames(12);
        assert.equal(g.ui.status.textContent,s.line);
        assert.equal(g.run('JSON.stringify(journal.data)'),snapshot);
      }
    }
    assert.equal(g.ui.findCount.textContent,'0 / 15');
    assert.equal(g.run('world.celebrating'),false);
  };
  visit();
  deliver(g);
  g.frames(146);
  g.ui.explore.onclick();
  assert.equal(g.run('delivered'),true);
  visit();
});

test('Tab and Enter open all three jokes, still immediately with reduced motion, then close',async()=>{
  const g=await start({width:390,height:844,reduced:true,offline:true});
  const press=key=>g.handlers.keydown({key,preventDefault(){}});
  g.ui.game.focus();
  // Track only the borrowed lid and envelope pieces in the actual paint pass.
  g.run(`var pieces=[];
    ctx.drawImage=(image,...args)=>{
      if(image===art.source && args.length===8 && [688,724,530].includes(args[0]))pieces.push(args[0]);
    }`);
  const render=()=>{
    g.run('pieces.length=0');
    g.frames(1);
    return Array.from(g.run('pieces'));
  };
  const stops=g.run('focusables.length');
  const seen=[];
  for(let i=0;i<stops;i++){
    press('Tab');
    g.frames(1);
    const s=g.run('story.surprises.find(s=>s.id===focusables[focus][0])');
    if(!s)continue;
    press('Enter');
    assert.equal(g.ui.status.textContent,s.line);
    seen.push(...render());
  }
  assert.deepEqual(seen,[688,724,530]);
  g.frames(113);
  assert.deepEqual(render(),[]);
  assert.equal(g.run('state.stage'),0);
  assert.deepEqual(Array.from(g.run('journal.data.opened')),[]);
});

function pictures(g){
  const buttons=g.ui.findItems.children;
  return Array.from(g.run('story.finds'),f=>f.id).filter((id,i)=>!buttons[i].hidden);
}

test('collecting out of order fills gaps and cycles once through every missing picture',async()=>{
  const g=await start({reduced:true});
  const {findToggle,findNext,findPage}=g.ui;
  g.tap(885,514);
  assert.deepEqual(pictures(g),['sock','teddy','letter']);
  findNext.onclick();
  assert.deepEqual(pictures(g),['yarn','star','bee']);
  g.tap(1177,256);
  g.frames(10);
  assert.deepEqual(pictures(g),['yarn','star','bee'],'opening keeps a clue accessible');
  g.tap(1177,256);
  assert.deepEqual(pictures(g),['yarn','bee','moon']);
  findToggle.onclick();
  g.tap(700,529);
  assert.ok(findNext.hidden);
  findToggle.onclick();
  assert.deepEqual(pictures(g),['bee','moon','shell']);
  const first=findPage.textContent;
  const seen=[];
  for(let i=0;i<4;i++){
    seen.push(...pictures(g));
    findNext.onclick();
  }
  assert.deepEqual(seen,['bee','moon','shell','key','quill','roll','butterfly','macaron','tea','sock','letter','yarn']);
  assert.equal(findPage.textContent,first);
});

test('reload shows only the last missing pictures, then completion and replay restore the right list',async()=>{
  const ids=Array.from((await start()).run('story.finds'),f=>f.id);
  let value=JSON.stringify({found:ids.filter(id=>!['camera','quill'].includes(id)),opened:['quill']});
  const storage={getItem:()=>value,setItem:(key,s)=>{value=s}};
  let g=await start({reduced:true,storage});
  assert.deepEqual(pictures(g),['camera','quill']);
  assert.equal(g.ui.findNext.hidden,true);
  g.tap(1426,418);
  g=await start({reduced:true,storage,offline:true});
  assert.deepEqual(pictures(g),['camera']);
  g.tap(885,514);
  assert.equal(g.ui.findTitle.textContent,'All found!');
  assert.ok(g.ui.findNext.hidden);
  assert.ok(g.ui.findItems.children.filter(b=>!b.hidden).every(b=>b.classList.contains('found')));
  deliver(g);
  g.frames(146);
  g.ui.again.onclick();
  assert.deepEqual(pictures(g),['sock','camera','teddy']);
  assert.equal(g.ui.findPage.textContent,'1/5');
  assert.equal(g.ui.findNext.hidden,false);
});

test('the checked curtain still opens from its tie above the bed after breakfast',async()=>{
  const g=await start({reduced:true});
  deliver(g);
  g.frames(146);
  g.ui.explore.onclick();
  g.tap(82,424);
  assert.equal(g.run('inCard'),false);
  assert.deepEqual(Array.from(g.run('journal.data.opened')),['moon']);
  g.frames(10);
  g.tap(73,435);
  assert.deepEqual(Array.from(g.run('journal.data.found')),['moon']);
  g.tap(154,463);
  assert.equal(g.run('inCard'),true);
});
