const {test}=require('node:test');
const assert=require('node:assert/strict');
const {start,replay,deliver}=require('./harness.cjs');
const said=g=>g.ui.bubbleText.textContent;
const progress=g=>g.run('JSON.stringify(journal.data)');

test('every lookalike gets a short joke from a guest in the same room, never progress',async()=>{
  const g=await start();
  const spots=g.run('story.lookalikes');
  assert.ok(spots.length>=6);
  for(const {x,y,width,height,guest,line} of spots){
    assert.ok(line.length<=36 && /^[^.!?]+[.!?]$/.test(line),line);
    assert.ok(g.run(`!!story.chats['${guest}']`));
    assert.equal(g.run(`(([,x,y])=>story.roomAt(x,y))(stars.find(s=>s[0]==='${guest}'))`),g.run(`story.roomAt(${x},${y})`),line);
    for(const [dx,dy] of [[0,0],[.45,.45],[-.45,-.45],[.45,-.45]]){
      const px=x+dx*width, py=y+dy*height;
      // A real find, a joke spot or the next clue always comes first.
      if(g.run(`!!story.findAt(${px},${py},cam.s,world)||story.surprises.some(s=>Math.hypot(${px}-s.x,${py}-s.y)<40)`))continue;
      const before=progress(g);
      g.tap(px,py);
      assert.equal(said(g),line);
      assert.equal(g.ui.bubble.hidden,false);
      assert.equal(progress(g),before);
      g.frames(150);
    }
  }
});

test('the key wall is answered at the desk, not through the ceiling by the laundry',async()=>{
  const g=await start();
  for(const [x,y] of [[675,385],[630,430],[649,386]]){
    g.tap(x,y);
    assert.equal(said(g),'Too shiny to be copper!');
  }
  assert.ok(!(g.run("world.reactedAt('wash')")>0));
  g.tap(629,213);
  assert.ok(g.run("world.reactedAt('wash')")>0,'the laundry still answers in the attic');
});

test('the lookalike yarn stays a joke while the real yarn is wanted',async()=>{
  const g=await start();
  g.ui.findItems.children[4].onclick();
  g.ui.findItems.children[4].onclick();
  const clue=g.ui.status.textContent;
  g.tap(1040,250);
  assert.equal(said(g),'That one’s ours!');
  g.frames(200);
  assert.equal(g.ui.status.textContent,clue);
});

test('a find flies to the list with its check mark, or simply appears there without motion',async()=>{
  for(const reduced of [false,true]){
    const g=await start({reduced});
    const {flyer,finds}=g.ui;
    assert.equal(flyer.hidden,true);
    g.tap(214,285);
    assert.equal(flyer.hidden,false);
    assert.equal(flyer.classList.contains('fly'),!reduced);
    assert.equal(finds.classList.contains('bump'),!reduced);
    assert.equal(g.ui.findCount.textContent,'1 / 15','the count never waits for the animation');
    g.frames(50);
    assert.equal(flyer.hidden,true);
    assert.equal(finds.classList.contains('bump'),false);
    g.tap(885,514);
    assert.equal(flyer.hidden,false,'the next find flies too');
    deliver(g);
    assert.equal(flyer.hidden,true,'nothing flies over the ending');
  }
});

test('second taps are explained once, also after a reload and a replay',async()=>{
  let value=null;
  const storage={getItem:()=>value,setItem:(k,v)=>{value=v}};
  let g=await start({storage,reduced:true});
  g.ui.findItems.children[4].onclick();
  assert.match(g.ui.status.textContent,/Tap again for a clue\.$/);
  g.ui.findItems.children[4].onclick();
  assert.match(g.ui.status.textContent,/Tap again to see it\.$/);
  g.ui.hint.onclick();
  assert.match(g.ui.status.textContent,/Ask again/);
  const quiet=()=>{
    for(const n of [4,4,3]){
      g.ui.findItems.children[n].onclick();
      assert.doesNotMatch(g.ui.status.textContent,/again/);
    }
    g.ui.hint.onclick();
    assert.doesNotMatch(g.ui.status.textContent,/again/);
  };
  g=await start({storage,reduced:true});
  quiet();
  deliver(g);g.frames(146);replay(g);
  quiet();
});

test('clues and thank-you lines are short enough to take in at a glance',async()=>{
  const g=await start();
  for(const {id,hint,exchange} of g.run('story.finds')){
    for(const line of [hint,exchange.thanks]) assert.ok(line.length<=36,id+' is too long: '+line);
    assert.match(hint,/^[^.!?…]+[.!?]$/,id);
  }
});

test('a thank-you is still shown when its guest is outside the view',async()=>{
  const g=await start({width:390,height:844});
  g.tap(...Object.values(g.run('screen(700,529)')));
  g.frames(45);
  g.run('exchangeView=null;goal={x:1400,y:512,s:full};constrain(goal);cam={...goal}');
  g.frames(12);
  const {thanks}=g.run('story.finds[2].exchange');
  assert.equal(g.ui.status.textContent,thanks);
  assert.equal(g.ui.status.classList.contains('on'),g.ui.bubble.hidden);
});
