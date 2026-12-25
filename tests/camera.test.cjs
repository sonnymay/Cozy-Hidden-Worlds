const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, memory} = require('./harness.cjs');
const phone = {width:390,height:556};
const market = options => start({world:'market-walk',...options});
const settled = async options => {const g = await market(options);g.frames(200);return g};
const cam = g => JSON.parse(g.run('JSON.stringify(cam)'));
const close = (a, b, slack, text) => assert.ok(Math.abs(a-b)<=slack,`${text||''} ${a} is not near ${b}`);

test('guests are the same size in every world, and only the big one is seen from farther away',async () => {
  for(const size of [phone,{width:844,height:390},{width:1536,height:1024},{width:768,height:916}]){
    const small = await start(size), big = await settled(size);
    const zooms = g => JSON.parse(g.run('JSON.stringify([normal,closest,fit,full])'));
    const [a,b] = [zooms(small),zooms(big)];
    assert.equal(a[0],b[0],'normal');
    assert.ok(b[1]>=a[1]*.95,'close');
    assert.ok(b[2]<a[2],'far');
    assert.equal(a[0],a[3],'the first world keeps its one-screen view');
    close(cam(big).s,b[0],.001);
  }
});

test('arriving shows the whole market once and comes home to Pip',async () => {
  for(const size of [phone,{width:1536,height:1024}]){
    const g = await market(size), home = cam(g), seen = [];
    for(let i=0;i<170;i++){g.frames(1);seen.push(cam(g))}
    const [full,normal] = [g.run('full'),g.run('normal')];
    close(Math.min(...seen.map(v => v.s)),full,.01,'steps back');
    const left = Math.min(...seen.map(v => v.x-size.width/2/v.s)), right = Math.max(...seen.map(v => v.x+size.width/2/v.s));
    assert.ok(right-left>2304*.7,'sees most of the market: '+(right-left));
    for(let i=1;i<seen.length;i++) assert.ok(Math.hypot(seen[i].x-seen[i-1].x,seen[i].y-seen[i-1].y)*seen[i].s<40,'no jumps');
    g.frames(30);
    close(cam(g).s,normal,.001);close(cam(g).x,home.x,2);close(cam(g).y,home.y,2);
    assert.equal(g.ui.status.textContent,'Drag to explore. Tap Pip.');
    assert.equal(g.ui.invite.hidden,false,'the music question waits for the end');
  }
});

test('one tap or key ends the arrival without doing anything else',async () => {
  for(const act of [g => g.tap(200,300),g => g.handlers.keydown({key:'x'})]){
    const g = await market(phone);
    g.frames(40);
    assert.equal(g.run('!!tour'),true);
    act(g);
    assert.equal(g.run('!!tour'),false);
    assert.equal(g.run('state.stage'),0);
    assert.equal(g.ui.bubble.hidden,true);
    g.frames(60);
    close(cam(g).s,g.run('normal'),.01);
    close(cam(g).x,1640,3);
  }
});

test('scrolling during the arrival zooms from there',async () => {
  const g = await market(phone);
  g.frames(40);
  const before = cam(g).s;
  g.handlers.wheel({preventDefault(){},deltaY:0,clientX:195,clientY:278});
  assert.equal(g.run('!!tour'),false);
  g.frames(20);
  close(cam(g).s,before,.001);
});

test('the arrival is skipped without motion and on later visits',async () => {
  assert.equal((await market({reduced:true})).run('!!tour'),false);
  const storage = memory(), g = await settled({storage});
  g.run('collectFind(story.finds[0],story.finds[0].x,story.finds[0].y)');
  assert.equal((await market({storage})).run('!!tour'),false);
  assert.equal((await start()).run('!!tour'),false,'the first world never tours');
});

test('a clue glides to the right place, and only the ring points at the thing',async () => {
  for(const reduced of [false,true]){
    const g = await settled({...phone,reduced});
    for(const [i,place] of [[3,'rooms'],[1,'stalls'],[4,'workshop']]){
      g.run(`findClue(story.finds[${i}],false)`);
      g.frames(70);
      const at = JSON.parse(g.run(`JSON.stringify((()=>{const p=story.places.find(p=>p.id==='${place}'),v={x:p.x,y:p.y,s:normal};constrain(v);return v})())`));
      close(cam(g).x,at.x,2,place);close(cam(g).y,at.y,2,place);
      assert.equal(g.run('state.findHint?.item?.id||null'),null,'no ring yet');
      g.run(`findClue(story.finds[${i}],false)`);
      assert.equal(g.ui.status.textContent,'Look inside the gold ring.');
      g.frames(70);
      const p = JSON.parse(g.run(`JSON.stringify(screen(story.finds[${i}].x,story.finds[${i}].y))`));
      assert.ok(p.x>0 && p.x<390 && p.y>0 && p.y<556,'the ring is in view');
    }
  }
});

test('a clue does not move the view when its target is already on screen',async () => {
  const g = await settled(phone), before = cam(g);
  g.run('findClue(story.finds[0],false)');
  g.frames(40);
  assert.deepEqual(cam(g),before);
});

test('from far away a tap steps closer instead of guessing who was meant',async () => {
  const g = await settled(phone);
  g.run('zoomAt(fit)');g.frames(40);
  const [x,y] = g.run('(()=>{const p=screen(1100*1.5,770*1.5);return [p.x,p.y]})()');
  g.tap(x,y);
  assert.equal(g.run('state.stage'),0);
  g.frames(60);
  close(cam(g).s,g.run('normal'),.001);
  const p = g.run('screen(1100*1.5,770*1.5)');
  g.tap(p.x,p.y);
  assert.equal(g.run('state.stage'),1);
});

test('turning the phone keeps the place in a big world',async () => {
  const size = {left:0,top:0,...phone}, g = await settled(phone);
  g.run('goal={x:500,y:900,s:normal};constrain(goal);cam={...goal}');
  g.ui.game.getBoundingClientRect = () => ({...size,width:844,height:390});
  g.handlers.resize();g.frames(2);
  close(cam(g).x,844/2/g.run('normal')>500?844/2/g.run('normal'):500,1);
  close(cam(g).s,g.run('normal'),.001);
});

test('pieces out of view are not painted',async () => {
  const g = await settled(phone);
  const count = x => g.run(`(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='drawImage'?()=>n++:()=>{},set:()=>true});world.draw(c,now,state,{left:${x},right:${x}+300,top:500,bottom:900});return n})()`);
  assert.ok(count(420)>10);
  assert.equal(count(1700),1,'only the background');
});

test('the offline preview carries every piece it borrows',() => {
  const {bundle} = require('../scripts/build.cjs');
  const page = bundle('market-walk','floating-market/noodle-boat');
  for(const id of ['market-walk/sketch','floating-market/noodle-boat']) assert.ok(page.includes(`addLayers('${id}'`),id);
  assert.equal((page.match(/^addScene\(/gm)||[]).length,1);
  assert.doesNotMatch(bundle(),/market-walk|noodle-boat/);
});
