const {test} = require('node:test');
const assert = require('node:assert/strict');
const {replay, start, deliver, collectHidden} = require('./harness.cjs');

const count = game => game.run('journal.data.found.length');
const phase = (game, id) => game.run('world.exchangeStage('+JSON.stringify(id)+')');
const celebrating = game => game.run('world.celebrating');
const opened = game => Array.from(game.run('journal.data.opened'));

test('one tap opens each of the twelve covers and collects its prize once', async () => {
  const g = await start();
  const items = g.run('story.finds');
  assert.deepEqual(Array.from(items.slice(0,3), f=>f.id), ['sock','camera','teddy']);
  assert.equal(new Set(items.map(item=>item.id)).size,15);
  const covers = items.filter(item=>item.cover);
  assert.equal(covers.length,12);
  for(const [i,{id,x,y}] of covers.reverse().entries()){
    g.tap(x,y);
    assert.equal(phase(g,id),'playing');
    assert.doesNotMatch(g.ui.status.textContent,/Select it/);
    g.tap(x,y);
    assert.equal(count(g),i+1,'no duplicate credit for '+id);
  }
  assert.deepEqual(opened(g),[]);
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.run('finds.complete'),false);
  g.frames(170);
  assert.equal(celebrating(g),false);
});

test('five picture pages wrap and fold, and hints distinguish a cover from its contents', async () => {
  const g=await start({reduced:true});
  const {findItems,findPage,findNext,findToggle,status}=g.ui;
  for(let page=0;page<5;page++){
    assert.equal(findPage.textContent,(page+1)+'/5');
    assert.deepEqual(findItems.children.filter(b=>!b.hidden),findItems.children.slice(page*3,page*3+3));
    findNext.onclick();
  }
  assert.equal(findPage.textContent,'1/5');
  findNext.onclick();
  findToggle.onclick();
  assert.ok(findNext.hidden && findItems.hidden);
  findToggle.onclick();
  assert.ok(!findNext.hidden && !findItems.hidden);
  assert.equal(findPage.textContent,'2/5');
  const button=findItems.children[3];
  button.onclick();
  assert.match(status.textContent,/suitcase/);
  button.onclick();
  assert.equal(status.textContent,'Open the trunk.');
  assert.deepEqual(opened(g),[]);
  assert.equal(count(g),0);
  const {x,y}=g.run('screen(214,285)');
  g.tap(x,y);
  assert.equal(count(g),1);
  assert.ok(button.classList.contains('found'));
  assert.equal(findPage.textContent,'2/5');
});

test('Tab reaches every prize, including multiple hiding places for one guest',async () => {
  const g=await start({width:390,height:844,reduced:true,offline:true});
  const press=key=>g.handlers.keydown({key,preventDefault(){}});
  const stops=g.run('focusables.length');
  g.ui.game.focus();
  for(let i=0;i<stops;i++){
    press('Tab');
    g.frames(1);
    const item=g.run('story.finds.find(f=>f.id===focusables[focus][0])');
    if(!item)continue;
    press(item.cover?'Enter':' ');
    assert.equal(phase(g,item.id),'done',item.id);
  }
  assert.equal(count(g),15);
  assert.equal(g.run('state.stage'),0);
  g.frames(1);
  assert.equal(celebrating(g),true);
});

test('every find has a return and a thank-you, then one finale after the last return', async () => {
  const g=await start();
  for(const [i,item] of g.run('story.finds').entries()){
    const {id,x,y,exchange}=item;
    assert.ok(exchange.thanks && exchange.view.width>0,id);
    assert.equal(exchange.launch,undefined);
    g.ui.status.textContent='';
    g.tap(x,y);
    assert.equal(count(g),i+1);
    assert.equal(phase(g,id),'playing');
    assert.equal(g.ui.status.textContent,i===14?'All 15 found!':'','no extra message comes first');
    g.frames(id==='sock'?90:item.cover?70:54);
    assert.equal(phase(g,id),'thanks',id);
    assert.equal(g.ui.status.textContent,exchange.thanks);
    assert.equal(g.ui.bubble.hidden,false,'the guest says it');
    assert.equal(g.ui.bubbleText.textContent,exchange.thanks);
    assert.equal(g.ui.status.classList.contains('on'),false);
    assert.equal(celebrating(g),false);
    g.frames(40);
    assert.equal(phase(g,id),'done',id);
    assert.equal(celebrating(g),i===14);
  }
  assert.equal(g.ui.findCount.textContent,'15 / 15');
  g.frames(135);
  assert.equal(celebrating(g),false);
  assert.equal(g.run('inCard'),true,'the party ends with the group photo');
  g.ui.explore.onclick();
  g.tap(885,514);
  g.frames(12);
  assert.equal(celebrating(g),false);
});

test('the finale waits for the longest concurrent return and replay resets it',async () => {
  const g=await start();
  collectHidden(g);
  g.tap(700,529);
  g.tap(714,166);
  g.tap(885,514);
  assert.equal(count(g),15);
  g.frames(95);
  assert.equal(phase(g,'camera'),'done');
  assert.equal(phase(g,'sock'),'thanks');
  assert.equal(celebrating(g),false);
  g.frames(35);
  assert.equal(celebrating(g),true);
  deliver(g);
  g.frames(160);
  replay(g);
  g.frames(3);
  assert.equal(celebrating(g),false);
  assert.equal(count(g),0);
  assert.deepEqual(opened(g),[]);
  g.tap(214,285);
  assert.equal(phase(g,'letter'),'playing');
  assert.equal(count(g),1);
});

test('pausing during the last exchange moves to a quiet finale without restarting it',async () => {
  const g=await start();
  g.tap(700,529);
  g.tap(885,514);
  collectHidden(g);
  g.tap(714,166);
  g.frames(12);
  assert.equal(celebrating(g),false);
  g.ui.motion.onclick();
  g.frames(1);
  assert.ok(g.run('story.finds.every(f=>world.exchangeStage(f.id)==="done")'));
  assert.equal(celebrating(g),true);
  assert.equal(g.run('exchangeView'),null);
  g.ui.motion.onclick();
  g.frames(135);
  assert.equal(celebrating(g),false);
  assert.equal(count(g),15);
});

test('a fast double tap collects once and starts no chat over the prize',async () => {
  for(const reduced of [false,true]){
    const g=await start({reduced});
    const {x,y}=g.run('screen(214,285)');
    g.tap(x,y);
    const heard=g.ui.status.textContent, bubble=g.ui.bubble.hidden;
    g.tap(x,y);
    assert.equal(count(g),1);
    assert.equal(g.ui.status.textContent,heard);
    assert.equal(g.ui.bubble.hidden,bubble);
    g.tap(1235,705);
    assert.equal(g.ui.bubbleText.textContent,'The tea is just right today.','other taps still work');
    assert.equal(count(g),1);
  }
});

test('each guest reacts once when the gift arrives, unless motion is paused',async () => {
  const g=await start();
  g.tap(214,285);
  g.frames(20);
  assert.ok(!(g.run("world.reactedAt('bird')")>0),'not before the letter lands');
  g.frames(50);
  const first=g.run("world.reactedAt('bird')");
  assert.ok(first>0);
  g.frames(60);
  assert.equal(g.run("world.reactedAt('bird')"),first);
  g.tap(628,546);
  g.ui.motion.onclick();g.frames(5);g.ui.motion.onclick();g.frames(80);
  assert.ok(!(g.run("world.reactedAt('cathead')")>0));
});
