const {test}=require('node:test');
const assert=require('node:assert/strict');
const {start,deliver,replay,collectHidden}=require('./harness.cjs');
const LONG=1500; // One minute of play.
const text=g=>g.ui.status.textContent;
const showing=g=>g.ui.status.classList.contains('on');
const memory=()=>{let value=null;return {getItem:()=>value,setItem:(k,v)=>{value=v},read:()=>JSON.parse(value)}};
const at=(g,x,y)=>{const p=g.run(`screen(${x},${y})`);g.tap(p.x,p.y)};
async function finished(options){
  const g=await start(options);
  g.tap(885,514);g.tap(214,285);g.frames(10);g.tap(214,285);g.tap(628,546);
  g.frames(100);deliver(g);g.frames(146);
  assert.equal(g.run('inCard'),true);
  return g;
}

test('playing again asks first, names what is cleared and starts on the safe button',async()=>{
  const storage=memory(), g=await finished({storage});
  const before=JSON.stringify(storage.read());
  const {again,ask,askText,cardText,keep,restart,keeper}=g.ui;
  again.onclick();
  assert.equal(askText.textContent,'This clears the story and your 2 of 15 little finds. Your postcard and settings stay.');
  assert.equal(ask.hidden,false);assert.equal(cardText.hidden,true);
  assert.equal(keeper['aria-labelledby'],'askTitle');
  assert.equal(g.run('document.activeElement.id'),'keep');
  assert.equal(JSON.stringify(storage.read()),before);
  // Every way out keeps the save: the button, Escape and a tap outside the card.
  for(const leave of [()=>keep.onclick(),()=>g.handlers.keydown({key:'Escape'}),()=>keeper.onclick({target:keeper})]){
    if(ask.hidden)again.onclick();
    leave();
    assert.equal(ask.hidden,true);assert.equal(cardText.hidden,false);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.run('document.activeElement.id'),'again');
    assert.equal(JSON.stringify(storage.read()),before);
  }
  again.onclick();restart.onclick();
  assert.equal(g.run('inCard'),false);
  const {stage,found,opened,postcard}=storage.read();
  assert.deepEqual({stage,found,opened,postcard},{stage:0,found:[],opened:[],postcard:true});
  g.ui.souvenir.onclick();
  assert.equal(ask.hidden,true,'the postcard never opens on the question');
  again.onclick();
  assert.equal(askText.textContent,'This clears the story. Your postcard and settings stay.');
});

test('Tab stays on the question and both of its buttons',async()=>{
  const g=await finished();
  g.ui.again.onclick();
  const seen=[];
  for(let i=0;i<4;i++){
    g.handlers.keydown({key:'Tab',preventDefault(){}});
    seen.push(g.run('document.activeElement.id'));
  }
  assert.deepEqual(seen,['restart','save','keep','restart']);
});

test('the hint button keeps giving hints after the story and never clears progress',async()=>{
  const storage=memory();
  let g=await finished({storage});
  for(const reload of [false,true]){
    if(reload)g=await start({storage,offline:true});else g.ui.explore.onclick();
    assert.match(g.ui.hint.title,/^Hint/);
    g.ui.hint.onclick();
    assert.match(text(g),/^Blue sock .*clothesline/);
    g.handlers.keydown({key:'h'});
    assert.equal(text(g),'Look inside the gold ring.');
    assert.equal(g.run('state.findHint.item.id'),'sock');
    assert.equal(storage.read().stage,4);
    assert.equal(storage.read().found.length,2);
    g.ui.tag.onclick();
    assert.equal(g.run('inCard'),true,'the tag still opens the postcard');
    g.ui.explore.onclick();
  }
  g.tap(714,166);g.tap(700,529);g.frames(150);
  g.run("story.finds.filter(f=>f.cover).forEach(f=>{if(!journal.data.found.includes(f.id)){collectFind(f,f.x,f.y);justOpened=null;if(!journal.data.found.includes(f.id))collectFind(f,f.x,f.y)}})");
  assert.equal(storage.read().found.length,15);
  g.ui.hint.onclick();
  assert.equal(text(g),'All 15 found! The hotel thanks you.');
  assert.equal(storage.read().found.length,15);
});

test('a story clue waits for the player and returns after guests, jokes and missed taps',async()=>{
  for(const reduced of [false,true]){
    const g=await start({reduced});
    g.tap(1311,461);
    const clue='Pip needs jam for a breakfast surprise.';
    g.frames(LONG);
    assert.ok(showing(g));assert.equal(text(g),clue);
    g.tap(25,600);g.frames(5);
    assert.equal(text(g),clue,'a missed tap keeps the clue');
    g.tap(147,491);
    assert.equal(g.ui.bubble.hidden,false);
    assert.equal(showing(g),false,'one voice at a time');
    g.frames(250);
    assert.ok(showing(g));assert.equal(text(g),clue);
    g.tap(543,725);assert.match(text(g),/^Boo/);
    g.frames(150);assert.equal(text(g),clue);
    g.ui.hint.onclick();g.frames(LONG);
    assert.match(text(g),/Try the jars.*Ask again/);
    g.ui.hint.onclick();g.frames(LONG);
    assert.equal(text(g),'Look inside the gold ring.');
    assert.ok(g.run('state.hint')>0);
    at(g,772,897);
    assert.equal(text(g),'Who can bake a warm croissant?');
    assert.equal(g.run('state.hint'),0);
  }
});

test('a find clue stays through opening until the prize is collected, then the story clue returns',async()=>{
  const g=await start({reduced:true});
  g.tap(1311,461);
  const button=g.ui.findItems.children[3];
  button.onclick();g.frames(LONG);
  assert.match(text(g),/^Sealed letter .*suitcase/);
  button.onclick();g.frames(LONG);
  assert.match(text(g),/^Open the trunk/);
  // Moving the picture puts the ring away and brings back the written clue.
  g.drag(600,500,560,500);g.frames(3);
  assert.match(text(g),/^Sealed letter .*suitcase/);
  g.handlers.resize();g.frames(3);
  assert.match(text(g),/^Sealed letter .*suitcase/,'turning the phone keeps it');
  at(g,214,285);g.frames(LONG);
  assert.equal(text(g),'Sealed letter! Select it to collect.');
  at(g,214,285);
  g.frames(200);
  assert.equal(text(g),'Pip needs jam for a breakfast surprise.');
});

test('tapping the clue or pressing Escape puts it away until a hint is asked for',async()=>{
  const g=await start();
  g.tap(1311,461);
  assert.ok(g.ui.status.classList.contains('clue'));
  g.ui.status.onclick({detail:0});g.frames(LONG);
  assert.equal(showing(g),false);
  g.ui.hint.onclick();
  assert.match(text(g),/Try the jars/);
  g.ui.hint.onclick();
  g.handlers.keydown({key:'Escape'});g.frames(100);
  assert.equal(showing(g),false);
  assert.equal(g.run('state.hint'),0,'the ring goes with it');
  g.tap(543,725);
  assert.equal(g.ui.status.classList.contains('clue'),false);
  g.ui.status.onclick({detail:0});
  assert.match(text(g),/^Boo/);assert.ok(showing(g),'a short message is not a clue');
});

test('no clue is left behind during the ending, on the postcard or after starting over',async()=>{
  const g=await start();
  collectHidden(g);
  g.ui.hint.onclick();
  deliver(g);g.frames(60);
  assert.equal(showing(g),false);
  g.frames(90);g.ui.explore.onclick();g.frames(200);
  assert.equal(showing(g),false);
  g.ui.tag.onclick();replay(g);g.frames(200);
  assert.equal(showing(g),false);
  assert.equal(g.run('storyNote||findNote'),null);
});

test('the end of the tap that reveals a clue cannot close it',async()=>{
  const g=await start();
  g.tap(1311,461);
  // The browser sends this click to whatever is now under the finger.
  g.ui.status.onclick({detail:1});g.frames(LONG);
  assert.ok(showing(g));
  assert.equal(text(g),'Pip needs jam for a breakfast surprise.');
});
