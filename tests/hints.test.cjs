const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, targets, memory} = require('./harness.cjs');

// Canvas sizes inside the side controls or above the portrait clue shelf.
function turn(g,width,height){
  g.ui.game.getBoundingClientRect=()=>({left:0,top:0,width,height});
  g.handlers.resize();
  g.frames(2);
}

test('before breakfast the bulb and H follow a riddle even with the pictures folded',async()=>{
  const g=await start({width:390,height:736,reduced:true,offline:true});
  const {findNext,findItems,findToggle,hint,status}=g.ui;
  findNext.onclick();
  findItems.children[4].onclick();
  assert.match(status.textContent,/rolled under a snack/);
  findToggle.onclick();
  hint.onclick({type:'click'});
  assert.match(status.textContent,/under the fruit in the attic/);
  assert.equal(g.run('state.findHint'),null);
  g.handlers.keydown({key:'h'});
  assert.equal(status.textContent,'Open the fruit basket.');
  assert.equal(g.run('state.findHint?.item.id'),'yarn');
  assert.ok(findItems.hidden);
  assert.equal(g.ui.findCount.textContent,'0 / 15');
  const {x,y}=g.run('screen(...world.findCenter(state.findHint.item))');
  g.tap(x,y);
  assert.deepEqual(Array.from(g.run('journal.data.found')),['yarn']);
  hint.onclick();
  assert.match(status.textContent,/Pip is reading/);
  assert.equal(g.run('state.stage'),0);
});

test('the album keeps the selected riddle, plain clue and ring through all three exits',async()=>{
  for(const options of [{width:1200,height:800},{width:390,height:736,reduced:true,offline:true}]){
    const storage=memory('{"stage":4,"group":true}');
    const g=await start({...options,storage});
    const {tag,flip,explore,keeper,findNext,findItems,hint,status}=g.ui;
    const view=()=>g.run('JSON.stringify(goal)');
    g.ui.zoom.onclick();g.frames(50);g.drag(290,345,135,290);
    const room=view();
    findNext.onclick();
    findItems.children[4].onclick();
    assert.match(status.textContent,/rolled under a snack/);
    tag.onclick();flip.onclick();explore.onclick();g.frames(100);
    assert.equal(view(),room);
    assert.match(status.textContent,/rolled under a snack/);
    g.handlers.keydown({key:'h'});
    assert.match(status.textContent,/under the fruit in the attic/);
    tag.onclick();g.handlers.keydown({key:'Escape'});g.frames(100);
    hint.onclick();g.frames(50);
    assert.equal(status.textContent,'Open the fruit basket.');
    const ring=view();
    tag.onclick();keeper.onclick({target:keeper});g.frames(100);
    assert.equal(g.run('state.findHint?.item.id'),'yarn');
    assert.equal(view(),ring);
    const {x,y}=g.run('screen(...world.findCenter(state.findHint.item))');
    g.tap(x,y);
    assert.deepEqual(storage.read().found,['yarn']);
    assert.equal(view(),room,'collecting still returns to the original zoom and pan');
  }
});

test('a saved photo during replay respects a phone turn, canceled restart and dismissed clue',async()=>{
  const storage=memory('{"postcard":true,"stage":1}');
  const g=await start({storage,width:390,height:736,reduced:true});
  const {souvenir,hint,again,keep,explore,status}=g.ui;
  hint.onclick();
  assert.match(status.textContent,/Try the jars/);
  souvenir.onclick();again.onclick();keep.onclick();
  turn(g,480,320);
  explore.onclick();g.frames(100);
  assert.match(status.textContent,/Try the jars/);
  hint.onclick();
  assert.equal(status.textContent,'Look inside the gold ring.');
  g.handlers.keydown({key:'Escape'});
  souvenir.onclick();explore.onclick();g.frames(100);
  assert.equal(status.classList.contains('on'),false,'a dismissed hint stays dismissed');
  assert.equal(storage.read().stage,1);
});

test('a turn inside the album puts the jam ring above the returning checklist',async()=>{
  const g=await start({storage:memory('{"postcard":true,"stage":1}'),width:390,height:736,reduced:true});
  const {finds,hint,souvenir,explore}=g.ui;
  finds.getBoundingClientRect=()=>finds.hidden?{left:0,right:0,top:0,bottom:0}:{left:86,right:394,top:262,bottom:316};
  hint.onclick();hint.onclick();
  souvenir.onclick();
  turn(g,480,320);
  explore.onclick();
  const {x,y}=g.run('screen(story.tasks[1].x,story.tasks[1].y)');
  assert.ok(y+g.run('ringRadius*cam.s')<262);
  g.tap(x,y);
  assert.equal(g.run('state.stage'),2);
});

test('the tag can switch straight back to the next breakfast hint from a find ring',async()=>{
  const g=await start();
  g.tap(...targets[0]);
  g.ui.hint.onclick();
  assert.match(g.ui.status.textContent,/Try the jars/);
  g.ui.findItems.children[1].onclick();
  g.ui.findNext.onclick();
  g.ui.hint.onclick();
  g.frames(30);
  assert.equal(g.run('state.findHint?.item.id'),'camera');
  g.ui.tag.onclick();
  assert.equal(g.run('state.findHint'),null);
  assert.ok(g.run('state.hint')>0);
  g.frames(30);
  const {x,y}=g.run('screen(story.tasks[1].x,story.tasks[1].y)');
  g.tap(x,y);
  assert.equal(g.run('state.stage'),2);
  assert.equal(g.ui.findCount.textContent,'0 / 15');
});

test('H follows the latest picture and returns to the story after Escape',async()=>{
  const g=await start();
  const press=key=>g.handlers.keydown({key});
  g.ui.findItems.children[0].onclick();
  g.ui.findItems.children[2].onclick();
  press('H');
  assert.equal(g.run('state.findHint?.item.id'),'teddy');
  press('Escape');
  press('h');
  assert.match(g.ui.status.textContent,/Pip is reading/);
  assert.equal(g.run('state.findHint'),null);
});

test('turning a phone keeps the breakfast ring on screen and tappable',async()=>{
  for(const reduced of [false,true]){
    const g=await start({width:480,height:320,reduced,storage:memory('{"stage":2}')});
    g.ui.hint.onclick();g.ui.hint.onclick();
    g.frames(reduced?2:30);
    turn(g,390,736);
    assert.equal(g.ui.status.textContent,'Look inside the gold ring.');
    const {x,y}=g.run('screen(story.tasks[2].x,story.tasks[2].y)');
    assert.ok(x>40 && x<350 && y>70 && y<696,'the baker stays in reach');
    g.tap(x,y);
    assert.equal(g.run('state.stage'),3);
  }
});

test('turning after a written clue costs no tap and keeps the selected picture after breakfast',async()=>{
  const g=await start({width:480,height:320,storage:memory('{"stage":4}'),reduced:true});
  for(let page=1;page<5;page++)g.ui.findNext.onclick();
  g.ui.findItems.children[13].onclick();
  assert.match(g.ui.status.textContent,/Mint macaron/);
  turn(g,320,460);
  assert.equal(g.run('state.findHint'),null);
  g.ui.hint.onclick();
  assert.equal(g.ui.status.textContent,'Open the pastry drawer.');
  assert.equal(g.run('state.findHint?.item.id'),'macaron');
});

test('a find ring survives repeated turns and returns to the earlier place at the new scale',async()=>{
  for(const reduced of [false,true]){
    const g=await start({width:480,height:320,reduced,offline:true});
    const picture=g.ui.findItems.children[3];
    g.ui.findNext.onclick();
    picture.onclick();picture.onclick();
    const startTime=g.run('state.findHint.start');
    // Turn mid-glide, then resize again as browser controls move.
    turn(g,390,556);turn(g,390,736);
    assert.equal(g.run('state.findHint?.start'),startTime);
    assert.equal(g.ui.status.textContent,'Open the trunk.');
    const {x,y}=g.run('screen(214,285)');
    assert.ok(x>35 && x<355 && y>70 && y<700);
    g.tap(x,y);
    assert.equal(g.ui.findCount.textContent,'1 / 15');
    assert.equal(g.run('state.findHint'),null);
    assert.equal(g.run('goal.s'),g.run('normal'));
    assert.equal(g.run('goal.x'),768);
  }
});

test('a turn never brings back a find ring the player put away by dragging',async()=>{
  const g=await start({width:480,height:320,reduced:true});
  const picture=g.ui.findItems.children[1];
  picture.onclick();picture.onclick();
  g.drag(180,130,210,130);g.frames(2);
  turn(g,390,556);
  assert.equal(g.run('state.findHint'),null);
  assert.match(g.ui.status.textContent,/Travel camera/);
  picture.onclick();
  assert.equal(g.run('state.findHint?.item.id'),'camera');
  g.ui.status.onclick({detail:0});
  turn(g,480,320);
  assert.equal(g.run('state.findHint'),null);
  assert.ok(!g.ui.status.classList.contains('on'));
});

test('the harbor coin stays uncovered and tappable when the checklist moves below the ring',async()=>{
  const g=await start({world:'harbor',width:390,height:556,reduced:true});
  const coin=g.ui.findItems.children[g.run("story.finds.findIndex(f=>f.id==='gold-coin')")];
  coin.onclick();coin.onclick();
  g.ui.finds.getBoundingClientRect=()=>({left:86,right:394,top:262,bottom:316});
  turn(g,480,320);
  g.frames(105); // Let the water settle.
  assert.equal(g.run('state.findHint?.item.id'),'gold-coin');
  const {x,y}=g.run('screen(...world.findCenter(state.findHint.item))');
  assert.ok(y+g.run('ringRadius*cam.s')<262);
  g.tap(x,y);
  assert.deepEqual(Array.from(g.run('journal.data.found')),['gold-coin']);
});

test('two hints bring every breakfast target into reach on a phone, even above the checklist', async () => {
  const g = await start({width:390, height:844, reduced:true, offline:true});
  // Reserve the real height of a bottom checklist and home indicator.
  g.ui.finds.getBoundingClientRect = () => ({left:58, right:332, top:752, bottom:810});
  const rings = [];
  g.ui.game.getContext().arc = (x,y,r) => rings.push([x,y,r]);
  for (const [step,[wx,wy]] of targets.entries()) {
    const before = g.run('JSON.stringify(cam)');
    g.ui.tag.onclick();
    assert.equal(g.run('JSON.stringify(cam)'),before);
    assert.equal(/Ask again/.test(g.ui.status.textContent),step===0,'the second tap is explained once');
    g.ui.hint.onclick();
    assert.equal(g.run('state.stage'),step);
    assert.equal(g.run('JSON.stringify(cam)'),g.run('JSON.stringify(goal)'));
    const {x,y} = g.run('screen('+wx+','+wy+')');
    assert.ok(x>35 && x<355 && y>70 && y<752);
    assert.equal(g.ui.status.classList.contains('top'),y>844*.88);
    g.frames(2);
    const first = rings.at(-1);
    assert.deepEqual(first.slice(0,2),[wx,wy]);
    assert.ok(y+(first[2]+4)*g.run('cam.s') < 752,'whole ring clears the panel');
    g.frames(10);
    assert.deepEqual(rings.at(-1),first,'reduced motion keeps the ring still');
    g.tap(x,y);
    assert.equal(g.run('state.stage'),step+1);
  }
});

test('a light tap during a pan lets the hint finish, a real drag takes control', async () => {
  for (const optional of [true,false]) {
    const g = await start({width:390, height:844});
    g.drag(60,400,650,400);
    const hint = optional ? g.ui.findItems.children[1] : g.ui.hint;
    hint.onclick(); hint.onclick();
    const finish = g.run('goal.x');
    g.frames(1);
    assert.ok(Math.abs(g.run('cam.x')-finish)>100);
    g.tap(25,12);
    g.frames(25);
    assert.ok(Math.abs(g.run('cam.x')-finish)<1);
    assert.equal(g.run('state.stage'),0);
    assert.equal(g.ui.findCount.textContent,'0 / 15');
    g.drag(60,400,650,400);
    hint.onclick(); hint.onclick();
    g.frames(2);
    g.drag(130,300,220,300);
    const dragged = g.run('cam.x');
    g.frames(25);
    assert.equal(g.run('cam.x'),dragged);
    assert.ok(Math.abs(dragged-finish)>50);
  }
});

test('pinching follows a moving midpoint and lifting both fingers never taps',async () => {
  const g = await start();
  const finger = (type,id,x,y) => g.handlers[type]({...g.point(x,y),pointerId:id,type});
  finger('pointerdown',1,650,512);
  finger('pointerdown',2,886,512);
  finger('pointermove',1,610,480);
  finger('pointermove',2,1000,480);
  const p = g.run('screen(768,512)');
  assert.ok(Math.abs(p.x-805)<.01 && Math.abs(p.y-480)<.01);
  assert.ok(g.run('cam.s')>1.5);
  finger('pointerup',1,610,480);
  finger('pointerup',2,1000,480);
  assert.equal(g.ui.findCount.textContent,'0 / 15');
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.run('points.size'),0);
});
