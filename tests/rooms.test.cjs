const {test}=require('node:test');
const assert=require('node:assert/strict');
const {replay, start,deliver,memory}=require('./harness.cjs');

test('old saves still name the same finds and the narrow book keeps a forgiving tap area',async()=>{
  const g=await start({reduced:true});
  assert.equal(g.run('story.id'),'breadbox-hotel');
  assert.deepEqual(Array.from(g.run('story.finds'),f=>f.id),
    ['sock','camera','teddy','letter','yarn','star','bee','moon','shell','key','quill','roll','butterfly','macaron','tea']);
  const book=g.run('story.finds.find(f=>f.id==="quill")');
  assert.ok(book.cover.width<=12 && book.cover.height<=30);
  g.tap(book.x+14,book.y-4);
  assert.deepEqual(Array.from(g.run('journal.data.found')),['quill']);
  assert.equal(g.run('state.stage'),0);
  const other=await start({reduced:true});
  other.tap(book.x-13,book.y);
  assert.deepEqual(Array.from(other.run('journal.data.found')),['quill']);
});

test('Pip crosses in front of the open towel basket and desk drawer',async()=>{
  // Saves from before one-tap finds can still hold open places.
  const g=await start({storage:{getItem:()=>'{"opened":["shell","key"]}',setItem(){}}});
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

function marked(g){
  const buttons=g.ui.findItems.children;
  return Array.from(g.run('story.finds'),f=>f.id).filter((id,i)=>buttons[i]['aria-current']==='true');
}

test('a different pickup keeps the picture being hunted in view as the page fills up',async()=>{
  const g=await start({reduced:true});
  const {findNext,findItems,status}=g.ui;
  findNext.onclick();
  const letter=findItems.children[3];
  letter.onclick();
  g.tap(885,514); // The camera was on an earlier page.
  g.frames(150);
  assert.deepEqual(pictures(g),['sock','teddy','letter']);
  assert.deepEqual(marked(g),['letter']);
  assert.match(status.textContent,/Sealed letter/);
  letter.onclick();
  assert.equal(status.textContent,'Open the trunk.');
  assert.deepEqual(marked(g),['letter']);
  const {x,y}=g.run('screen(214,285)');
  g.tap(x,y);
  assert.deepEqual(marked(g),[]);
  assert.deepEqual(pictures(g),['sock','teddy','yarn']);
  assert.equal(g.ui.findCount.textContent,'2 / 15');
});

test('browsing stays free until the next hint brings back the selected picture, even when folded',async()=>{
  const g=await start({reduced:true,offline:true,width:390,height:736,storage:memory('{"stage":1}')});
  const {findNext,findToggle,findItems,hint,status}=g.ui;
  findNext.onclick();
  findItems.children[4].onclick();
  assert.match(status.textContent,/rolled under a snack/);
  findNext.onclick();
  const elsewhere=pictures(g);
  const {x,y}=g.run('screen(885,514)');
  g.tap(x,y);g.frames(150);
  assert.equal(g.ui.findCount.textContent,'1 / 15');
  assert.ok(!pictures(g).includes('yarn'),'a pickup respects a deliberate page change');
  assert.ok(pictures(g).includes(elsewhere[1]));
  findToggle.onclick();
  g.handlers.keydown({key:'h'});
  assert.equal(findItems.hidden,true);
  assert.match(status.textContent,/under the fruit/);
  findToggle.onclick();
  assert.ok(pictures(g).includes('yarn'));
  assert.deepEqual(marked(g),['yarn']);
  findNext.onclick();
  hint.onclick();
  assert.equal(status.textContent,'Open the fruit basket.');
  assert.ok(pictures(g).includes('yarn'));
  assert.deepEqual(marked(g),['yarn']);
  g.handlers.keydown({key:'Escape'});
  assert.deepEqual(marked(g),[]);
});

test('only the current hint is marked, and returning to breakfast or replay clears it',async()=>{
  const g=await start({storage:memory('{"postcard":true,"stage":1}')});
  const {findItems,tag,souvenir,explore}=g.ui;
  assert.deepEqual(marked(g),[]);
  findItems.children[0].onclick();
  findItems.children[1].onclick();
  assert.deepEqual(marked(g),['camera']);
  tag.onclick();
  assert.deepEqual(marked(g),[]);
  findItems.children[2].onclick();
  souvenir.onclick();explore.onclick();
  assert.deepEqual(marked(g),['teddy']);
  souvenir.onclick();replay(g);
  assert.deepEqual(marked(g),[]);
  assert.deepEqual(pictures(g),['sock','camera','teddy']);
});

test('after breakfast the bulb returns to the first missing picture on a resumed hunt',async()=>{
  const g=await start({reduced:true,storage:memory('{"stage":4,"found":["sock"]}')});
  const {findNext,hint,findCount}=g.ui;
  findNext.onclick();
  assert.ok(!pictures(g).includes('camera'));
  hint.onclick();
  assert.deepEqual(marked(g),['camera']);
  assert.deepEqual(pictures(g),['camera','teddy','letter']);
  assert.equal(findCount.textContent,'1 / 15');
  g.tap(885,514);
  assert.deepEqual(marked(g),[]);
  g.frames(150);
  hint.onclick();
  assert.deepEqual(marked(g),['teddy']);
  assert.equal(findCount.textContent,'2 / 15');
});

test('collecting out of order fills gaps and cycles once through every missing picture',async()=>{
  const g=await start({reduced:true});
  const {findToggle,findNext,findPage}=g.ui;
  g.tap(885,514);
  assert.deepEqual(pictures(g),['sock','teddy','letter']);
  findNext.onclick();
  assert.deepEqual(pictures(g),['yarn','star','bee']);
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
  const storage=memory(JSON.stringify({found:ids.filter(id=>!['camera','quill'].includes(id)),opened:['quill']}));
  let g=await start({reduced:true,storage});
  assert.deepEqual(pictures(g),['camera','quill']);
  assert.equal(g.ui.findNext.hidden,true);
  g.tap(1426,418);
  g=await start({reduced:true,storage,offline:true});
  assert.deepEqual(pictures(g),['camera']);
  g.ui.findItems.children[1].onclick();
  assert.deepEqual(marked(g),['camera']);
  g.tap(885,514);
  assert.deepEqual(marked(g),[]);
  assert.equal(g.ui.findTitle.textContent,'All found!');
  assert.ok(g.ui.findNext.hidden);
  assert.ok(g.ui.findItems.children.filter(b=>!b.hidden).every(b=>b.classList.contains('found')));
  deliver(g);
  g.frames(146);
  replay(g);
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
  assert.deepEqual(Array.from(g.run('journal.data.found')),['moon']);
  g.tap(154,463);
  assert.equal(g.run('inCard'),true);
});
