const {test} = require('node:test');
const assert = require('node:assert/strict');
const {replay, start, deliver, memory} = require('./harness.cjs');

const said = g => g.ui.bubbleText.textContent;
const showing = g => !g.ui.bubble.hidden;
const spot = (g,id) => Array.from(g.run(`world.center(stars.find(s=>s[0]==='${id}'))`));
const seconds = n => Math.round(n*25);

test('every guest has a bubble inside the scene, and every answer comes from a real guest',async()=>{
  const g=await start();
  const chats=g.run('story.chats'), ids=Array.from(g.run('stars.map(s=>s[0])'));
  assert.deepEqual(Object.keys(chats).sort(),ids.sort());
  for(const [id,chat] of Object.entries(chats)){
    for(const [x,y] of [chat.top,chat.under]) assert.ok(x>0 && x<1536 && y>0 && y<1024,id);
    assert.ok(chat.more.length>0,id+' needs more than one line');
    for(const line of chat.more){
      if(typeof line==='string') continue;
      assert.equal(line.length,3,id);
      assert.ok(ids.includes(line[1]) && line[1]!==id,id);
    }
  }
});

test('a guest speaks from a bubble and screen readers hear the same line',async()=>{
  const g=await start();
  assert.equal(g.ui.bubble.hidden,true);
  g.tap(1235,705);
  assert.equal(showing(g),true);
  assert.equal(said(g),'The tea is just right today.');
  assert.equal(g.ui.status.textContent,said(g));
  assert.equal(g.ui.status.classList.contains('on'),false,'the toast must not repeat the line');
  g.frames(seconds(6));
  assert.equal(showing(g),false);
});

test('repeat taps cycle through new lines and a neighbour answers once',async()=>{
  const g=await start(), deer=[1235,705];
  g.tap(...deer);g.tap(...deer);
  assert.equal(said(g),'You have cream on your nose.');
  g.frames(seconds(3.5));
  assert.equal(said(g),'I am saving it.');
  assert.equal(g.ui.status.textContent,'I am saving it.');
  g.frames(seconds(8));
  assert.equal(showing(g),false);
  g.tap(...deer);assert.equal(said(g),'I came for one cup. That was spring.');
  g.tap(...deer);assert.equal(said(g),'The tea is just right today.');
});

test('hints, story progress and other guests cancel a waiting answer',async()=>{
  for(const interrupt of [g=>g.ui.hint.onclick(), g=>g.tap(1311,461), g=>g.tap(...spot(g,'clock'))]){
    const g=await start(), deer=[1235,705];
    g.ui.status.onclick({detail:0}); // Put the welcome clue away.
    g.tap(...deer);g.tap(...deer);
    interrupt(g);
    const heard=g.ui.status.textContent;
    g.frames(seconds(8));
    assert.equal(g.ui.status.textContent,heard);
    assert.equal(showing(g),false);
  }
});

test('nobody answers from a room outside the view',async()=>{
  const g=await start({width:390,height:844});
  // Hold the view on the bakery, where the lift is visible and the cake chef is not.
  g.run('goal={x:640,y:512,s:full};constrain(goal);cam={...goal}');
  const {x,y}=g.run("screen(...world.center(stars.find(s=>s[0]==='lift')))");
  g.tap(x,y);g.frames(1);
  const p=g.run("screen(...world.center(stars.find(s=>s[0]==='lift')))");
  g.tap(p.x,p.y);
  assert.equal(said(g),'Buns going up! Mouse going up!');
  assert.ok(g.run('screen(1080,648).x')>390);
  g.frames(seconds(8));
  // The waiting clue is back, so the unseen neighbour stayed silent.
  assert.equal(g.ui.bubble.hidden,true);
  assert.equal(g.ui.status.textContent,'Drag to explore. Tap Pip to begin.');
});

test('a bubble follows the pilot around the attic',async()=>{
  const g=await start();
  g.tap(...spot(g,'pilot'));
  for(let i=0;i<3;i++){
    g.frames(12);
    const [x]=spot(g,'pilot');
    assert.ok(Math.abs(parseFloat(g.ui.bubble.style.left)-x)<1);
  }
});

test('hints and replies fit between side controls on a short phone',async()=>{
  // The 548 x 320 window leaves 34 px on each side of a 480 px canvas.
  const g=await start({width:480,height:320,reduced:true});
  function rect(id,left,top,right,bottom) {
    g.ui[id].getBoundingClientRect=()=>({left,top,right,bottom});
  }
  rect('frame',34,0,514,320);
  rect('tag',5,3,95,48);
  rect('finds',5,52,61,310);
  rect('tools',499,59,543,261);
  rect('invite',0,0,0,0);
  const bubble=g.ui.bubble;
  bubble.offsetWidth=250;
  bubble.offsetHeight=40;
  function check() {
    assert.ok(showing(g));
    const left=parseFloat(bubble.style.left)+34;
    assert.ok(left>61 && left+bubble.offsetWidth<499,said(g));
  }
  g.tap(214/3.2,285/3.2);
  check();
  g.tap(54/3.2,282/3.2);
  assert.match(said(g),/letter/);
  check();
  assert.ok(bubble.classList.contains('under'),'stay near the bird, below the tag');
  g.tap(1426/3.2,418/3.2);
  g.tap(1415/3.2,499/3.2);
  assert.match(said(g),/quill/);
  check();
  g.ui.findNext.onclick();
  g.ui.findItems.children[4].onclick();
  g.tap(54/3.2,282/3.2);
  assert.equal(said(g),'Ask the kittens!');
  check();
});

test('turning a phone while a guest speaks refits the same line',async()=>{
  const g=await start({width:1200,height:800,reduced:true,storage:memory('{"found":["yarn","star"]}')});
  const {bubble,game}=g.ui;
  bubble.offsetWidth=265;
  bubble.offsetHeight=42;
  g.tap(790,145);
  const line=said(g);
  assert.match(line,/five mittens/);
  game.getBoundingClientRect=()=>({left:0,top:0,width:390,height:736});
  bubble.offsetWidth=240;
  g.handlers.resize();
  g.frames(2);
  assert.equal(said(g),line);
  assert.equal(bubble.style.visibility,'');
  assert.ok(parseFloat(bubble.style.left)+bubble.offsetWidth<=390);
});

test('news replaces small talk after breakfast, the postcard is quiet and replay starts fresh',async()=>{
  const g=await start({offline:true});
  const owl=spot(g,'owl');
  g.tap(...owl);g.tap(...owl);
  assert.match(said(g),/In my sleep/);
  deliver(g);
  assert.equal(showing(g),false);
  g.frames(145);
  assert.equal(g.run('inCard'),true);
  g.ui.explore.onclick();
  g.tap(...owl);
  assert.match(said(g),/saved Pip/);
  // The chair is empty now, so its note stays in the toast.
  g.tap(...spot(g,'pip'));
  assert.equal(showing(g),false);
  assert.match(g.ui.status.textContent,/bookmark/);
  g.tap(...owl);
  g.ui.tag.onclick();
  assert.equal(showing(g),false);
  replay(g);
  g.tap(...owl);
  assert.match(said(g),/eyes closed/);
});

test('answers arrive without sparkles when motion is paused',async()=>{
  for(const reduced of [true,false]){
    const g=await start({reduced}), deer=[1235,705];
    g.tap(...deer);g.tap(...deer);
    g.run('let fired=[];const fire=world.fire;world.fire=(k,...a)=>{fired.push(k);fire(k,...a)}');
    g.frames(seconds(3.5));
    assert.equal(said(g),'I am saving it.');
    assert.equal(g.run('fired.join()'),reduced?'':'badger');
  }
});
