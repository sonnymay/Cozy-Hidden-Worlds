const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, memory} = require('./harness.cjs');
const phone = {width:390,height:556};
// Roughly where the tag, the buttons, the checklist and the music question sit.
const market = async options => {
  const g = await start({world:'floating-market',...options}), {width=1536,height=1024} = options||{};
  const box = (id,left,top,right,bottom) => {g.ui[id].getBoundingClientRect = () => ({left,top,right,bottom,width:right-left,height:bottom-top})};
  box('tag',0,0,135,62);box('tools',width-185,8,width-8,54);box('finds',width/2-140,height+50,width/2+140,height+100);box('invite',0,0,0,0);
  return g;
};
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
    close(cam(g).x,1600,3);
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

// The question from the art review: do the place names fit where things hide, and
// does a clue really bring the player there? See scenes/floating-market/README.md.
test('every clue brings its hiding place into plain view, on every screen',async () => {
  for(const size of [{width:320,height:466},phone,{width:844,height:390},{width:768,height:916},{width:1366,height:768},{width:2560,height:1440}]) for(const reduced of [false,true]){
    const g = await settled({...size,reduced});
    for(const item of g.run('[...story.finds,...story.tasks]')){
      for(const [x,y] of [[1600,1230],[60,60],[2250,1500]]){
        g.run(`clearFindHint();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
        g.run('visit').call(null,item);
        g.frames(70);
        const p = g.run('screen').call(null,item.x,item.y), name = (item.id||item.pic)+' at '+size.width;
        // A basket at the very edge of the painting cannot come farther in.
        const k = g.run('normal'), [left,right,top,bottom] = [item.x,2304-item.x,item.y,1536-item.y].map(n => Math.min(28,n*k-1));
        assert.ok(p.x>=left && p.x<=size.width-right && p.y>=top && p.y<=size.height-bottom,name+': '+p.x+','+p.y);
        assert.ok(!(p.x<135 && p.y<62) && !(p.x>size.width-185 && p.y<54),name+' is under a button');
        close(cam(g).s,g.run('normal'),.01,name);
        assert.equal(g.run('state.findHint?.item?.id||null'),null,'no ring yet');
      }
    }
  }
});

test('a clue also moves away from the buttons that cover its target',async () => {
  const g = await settled(phone);
  const at = () => JSON.parse(g.run("JSON.stringify((()=>{const f=story.finds.find(f=>f.id==='gold-bell');return screen(f.x,f.y)})())"));
  g.run("goal={x:1435+(195-100)/normal,y:190+(278-45)/normal,s:normal};constrain(goal);cam={...goal}");
  assert.ok(at().x<135 && at().y<62,'starts under the tag');
  g.run("visit(story.finds.find(f=>f.id==='gold-bell'))");g.frames(70);
  assert.ok(at().x>149 || at().y>76);
});

test('the bath duck is a canal find: its clue goes to the noodle boat, not the far pier',async () => {
  const g = await settled(phone);
  const spot = id => JSON.parse(g.run(`JSON.stringify(story.placeOf(story.finds.find(f=>f.id==='${id}')))`));
  assert.equal(spot('bath-duck').name,'Canal boats');
  assert.deepEqual([spot('bath-duck').x,spot('bath-duck').y],[502,663]);
  assert.deepEqual([spot('brass-key').x,spot('brass-key').y],[1662,1267]);
  assert.equal(spot('gold-bell').name,'Upstairs windows');
});

test('after the riddle and the clue, only the ring points at the thing',async () => {
  const g = await settled(phone);
  const spool = "story.finds.find(f=>f.id==='blue-spool')";
  g.run(`findClue(${spool},false)`);
  assert.match(g.ui.status.textContent,/I keep string in a spin/);
  const before = cam(g);
  g.frames(20);
  assert.deepEqual(cam(g),before,'a riddle never moves the view');
  g.run(`findClue(${spool},false)`);g.frames(70);
  assert.match(g.ui.status.textContent,/Check the worktable basket/);
  g.run(`findClue(${spool},false)`);
  assert.equal(g.ui.status.textContent,'Open the basket.');
  assert.equal(g.run('state.findHint.item.id'),'blue-spool');
});

test('a clue does not move the view when its target is already on screen',async () => {
  const g = await settled(phone), before = cam(g);
  g.run("visit({...story.finds[0],x:cam.x+40,y:cam.y-30})");
  g.frames(40);
  assert.deepEqual(cam(g),before);
});

test('from far away a tap steps closer instead of guessing who was meant',async () => {
  const g = await settled(phone);
  g.run('zoomAt(fit)');g.frames(40);
  const [x,y] = g.run('(()=>{const p=screen(...world.center(["pip"]));return [p.x,p.y]})()');
  g.tap(x,y);
  assert.equal(g.run('state.stage'),0);
  g.frames(60);
  close(cam(g).s,g.run('normal'),.001);
  const p = g.run('screen(...world.center(["pip"]))');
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

test('guests out of view are not painted',async () => {
  const g = await settled(phone);
  const count = view => g.run(`(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='drawImage'?()=>n++:()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,${view});return n})()`);
  const all = count('{left:0,right:2304,top:0,bottom:1536}');
  assert.ok(all>150);
  assert.ok(count('{left:1190,right:1290,top:1150,bottom:1250}')<all/6,'open water is nearly free');
});

test('there is one camera: no world brings its own',() => {
  const fs = require('node:fs'), path = require('node:path'), scenes = path.join(__dirname,'..','scenes');
  for(const file of fs.readdirSync(scenes,{recursive:true})) if(file.endsWith('.js'))
    assert.doesNotMatch(fs.readFileSync(path.join(scenes,file),'utf8'),/addEventListener|requestAnimationFrame|placeCamera|toWorld|MarketHunt/,file);
});
