const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {check, load: loadShipped} = require('../scripts/check.cjs');
const {addCorner, measure, parts, worldFolders} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {holes, allowed} = require('../scripts/pink.cjs');
const {start} = require('./harness.cjs');
const load = () => addCorner(loadShipped());
const phone = {width: 390, height: 556}, desk = {width: 1536, height: 1024};
const corner = options => start({world: 'test-corner', ...options});
const close = (a, b, slack, text) => assert.ok(Math.abs(a-b)<=slack,`${text||''} ${a} is not near ${b}`);
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
// Let pictures that are on their way arrive, then draw.
async function settle(g, frames = 6) {
  for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}
}
async function visit(g, x, y, s = 'normal') {
  g.run(`endTour();goal={x:${x},y:${y},s:${s}};constrain(goal);cam={...goal}`);
  await settle(g);
}
async function tapFind(g, id) {
  const {x, y} = json(g,`(({x,y})=>({x,y}))(story.finds.find(f=>f.id==='${id}'))`);
  await visit(g,x,y);
  const p = g.run(`screen(${x},${y})`);
  g.tap(p.x,p.y);
}
const cornerScene = all => all.scenes.find(scene => scene.id==='test-corner');
const problems = change => {const all = load();change(cornerScene(all),all.sets);return check(all).problems.join('\n')};

test('a folder with only a sketch is not a world yet',() => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(),'worlds-'));
  const put = (file, text) => {fs.mkdirSync(path.dirname(path.join(folder,file)),{recursive: true});fs.writeFileSync(path.join(folder,file),text)};
  try {
    put('sketch-only/README.md','A plan. Later it calls addScene({');
    put('sketch-only/layout.webp','picture');
    put('layers-only/room/layers.js',"addLayers('room',{});");
    put('from-data/scene.js',"// Data.\naddScene({id: 'from-data'});");
    put('by-hand/code/story.js',"addWorld((() => ({id: 'by-hand'}))());");
    assert.deepEqual(worldFolders(folder).sort(),['by-hand','from-data']);
  } finally {fs.rmSync(folder,{recursive: true})}
});

test('the test corner has the size of the big world and stays inside every budget',() => {
  const all = load(), scene = cornerScene(all), sizes = measure(scene,all.sets), {MB, limits} = parts;
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  assert.equal(sizes.list.length,36);
  assert.equal(scene.pieces.flatMap(piece => piece.finds||[]).length,30);
  assert.deepEqual({...limits},{always: 20*MB, part: 4*MB, screen: 60*MB, first: 6*MB, download: 16*MB});
  assert.ok(sizes.always+sizes.list.reduce((sum, part) => sum+part.bytes,0)>100*MB,'far too much to load at once');
  assert.ok(sizes.screen<=limits.screen && sizes.screen>45*MB,'a real test of the limit: '+sizes.screen/MB);
});

test('npm run check covers the test corner',() => {
  const told = require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,'..','scripts','check.cjs')],{encoding: 'utf8'});
  assert.match(told,/test-corner: worst screen upright phone/);assert.match(told,/All scenes pass/);
});

test('the checker stops a big world that is over any budget',() => {
  const {MB, limits} = parts, kept = {...limits};
  const tight = (key, value) => {try {limits[key] = value;return check(load()).problems.join()} finally {limits[key] = kept[key]}};
  assert.match(tight('always',12*MB),/always keeps 12\.\d MB/);
  assert.match(tight('part',3*MB),/part-\d+ needs [34]\.\d MB/);
  assert.match(tight('screen',50*MB),/worst computer screen needs 5\d\.\d MB/);
  assert.match(tight('first',MB/2),/first pictures are/);
  assert.match(tight('download',MB),/pictures are .* to download/);
  assert.doesNotMatch(tight('screen',50*MB),/upright phone/,'every kind of screen is measured by itself');
});

test('the checker notices mistakes in the new abilities',() => {
  const piece = scene => scene.pieces[0], engine = scene => scene.pieces.find(item => item.id==='red-engine');
  assert.match(problems(s => {piece(s).finds[0].riddle = 'x'.repeat(33)}),/riddle is missing or longer/);
  assert.match(problems(s => {piece(s).finds[0].cover.open = 'lid-gone'}),/missing layer: lid-gone/);
  assert.match(problems(s => {piece(s).finds[0].place = 'b'}),/outside its own place/);
  assert.match(problems(s => {piece(s).characters[0].act = 'fly'}),/no everyday movement called fly/);
  assert.match(problems(s => {const {layers} = piece(s).characters[0];piece(s).characters[0].layers = layers.filter(id => !id.endsWith('body'))}),/has no body behind it/);
  assert.match(problems(s => {piece(s).bends[0].swing = 1}),/bends too far/);
  assert.match(problems(s => {piece(s).steam[0].when = 'boil'}),/a move called boil/);
  assert.match(problems(s => {engine(s).travels.path[0].x = 900}),/starts or ends its trip in full view/);
  assert.match(problems(s => {engine(s).travels.every = 5}),/sets off again before it has left/);
  assert.match(problems(s => {s.tasks[0].find = 'rider'}),/part of the story but travels/);
  assert.match(problems(s => {s.party.look[1].at = -1}),/party camera needs rising times/);
  assert.match(problems(s => {s.ending.look[0].follow = 'nobody'}),/ending camera looks at nothing/);
  assert.match(problems((s, sets) => {sets[s.small].layers = sets[s.small].layers.slice(1)}),/has no small picture/);
});

test('a big world opens with the parts in view and nothing else',async () => {
  for (const size of [phone,desk]) {
    const asked = [], g = await corner({...size, slow: async src => {asked.push(src)}});
    const memory = json(g,'world.memory');
    assert.ok(memory.loaded.includes('part-36'));
    assert.ok(memory.loaded.length<=4,memory.loaded.join());
    assert.ok(new Set(asked.filter(src => /room-/.test(src))).size<8,'only nearby rooms are fetched');
    assert.equal(g.run('art.source.width'),1536,'the small picture of everything is always there');
  }
});

test('only nearby parts stay in memory, everywhere and on every screen',async () => {
  const {limits} = parts;
  for (const size of [phone,{width: 844, height: 390},{width: 820, height: 1000},desk]) {
    const g = await corner(size), total = 36;
    for (const [x, y] of [[430,2720],[2170,1330],[3700,1200],[2300,1500],[700,1200],[4300,2700],[2170,400],[900,1900]]) {
      await visit(g,x,y);
      const {always, parts: used, loaded} = json(g,'world.memory');
      assert.ok(always+used<=limits.screen,size.width+' at '+x+','+y);
      assert.ok(loaded.length<total/2,loaded.length+' parts');
      // Everything on screen is sharp.
      const missing = json(g,`(()=>{const v=viewOf(cam);return story.pieces.filter(p=>!sceneParts.stays(p)&&sceneParts.meets(sceneParts.box(p,layerSets[p.layers]),v)).map(p=>p.id).filter(id=>!world.memory.loaded.includes(id))})()`);
      assert.deepEqual(missing,[],size.width+' at '+x+','+y);
    }
    assert.ok(g.run('world.memory.peak')<=limits.screen);
    // The far view needs no new parts.
    const before = json(g,'world.memory.loaded');
    await visit(g,2304,1536,'fit');
    assert.deepEqual(json(g,'world.memory.loaded'),before);
  }
});

test('a slow part shows the soft picture first, and a broken one is tried again',async () => {
  let gate = null, fail = 0;
  const g = await corner({...phone, slow: src => /room-e-/.test(src) ? (fail-->0 ? Promise.reject(Error('offline')) : gate) : null});
  let open;gate = new Promise(done => {open = done});
  await visit(g,3700,700);
  assert.ok(!g.run("world.memory.loaded.includes('part-14')"));
  const painted = () => g.run(`(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='drawImage'?i=>{if(i===art.source)n++}:()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,viewOf(cam));return n})()`);
  assert.equal(painted(),1);
  // The hidden things can already be opened.
  await tapFind(g,'green-ball');
  assert.ok(g.run("journal.data.found.includes('green-ball')"));
  open();await settle(g);
  assert.ok(g.run("world.memory.loaded.includes('part-14')"));
  await visit(g,430,2720);await visit(g,2170,2900);
  assert.ok(!g.run("world.memory.loaded.includes('part-14')"));
  gate = null;fail = 9;
  await visit(g,3700,700);
  assert.ok(!g.run("world.memory.loaded.includes('part-14')"));
  fail = 0;g.frames(110);await settle(g);
  assert.ok(g.run("world.memory.loaded.includes('part-14')"));
});

test('guests carry on by the clock while their part is away',async () => {
  const [a, b] = [await corner(phone),await corner(phone)];
  for (const g of [a,b]) await visit(g,430,2720);
  await visit(a,3700,1200);await visit(a,430,2720);
  await visit(b,430,2720);await visit(b,430,2720);
  const where = g => json(g,"stars.map(guest=>world.center(guest).map(Math.round))");
  assert.equal(a.run('now'),b.run('now'));
  assert.deepEqual(where(a),where(b));
  a.frames(60);
  assert.notDeepEqual(where(a),where(b),'walkers do walk');
});

test('one tap opens a hiding place: a treasure flies home, a hidden guest stays',async () => {
  const g = await corner(phone);
  await visit(g,1600,400);
  const stage = id => g.run(`world.exchangeStage('${id}')`);
  // Riddle, plain clue, and the guest who misses it helps.
  const star = "story.finds.find(f=>f.id==='red-star')";
  g.run(`findClue(${star},false)`);
  assert.match(g.ui.status.textContent,/I shine, but not at night/);
  assert.equal(g.run('helpLine(story.finds[0].reaction)'),'Open the gift by sign 1.');
  assert.equal(g.run("helpLine('guest-1-1')"),null);
  assert.equal(stage('red-star'),'waiting');
  await tapFind(g,'red-star');
  assert.equal(stage('red-star'),'playing');
  g.frames(25);assert.equal(stage('red-star'),'playing');
  g.frames(25);assert.equal(stage('red-star'),'thanks');
  g.frames(60);assert.equal(stage('red-star'),'done');
  await tapFind(g,'red-mouse');
  g.frames(26);assert.equal(stage('red-mouse'),'thanks');
  // An emptied place is only a place.
  assert.equal(g.run("story.findAt(story.finds[0].x,story.finds[0].y,cam.s,world)"),null);
  const shown = g.run(`(()=>{const seen=[],c=new Proxy({},{get:(o,k)=>k==='drawImage'?i=>seen.push(i):()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,null);return seen.length})()`);
  assert.ok(shown>20);
});

test('thirty finds end in a party that leads the camera, and then a photo of everybody',async () => {
  for (const size of [phone,desk]) {
    const g = await corner(size), ids = json(g,'story.finds.map(f=>f.id)');
    assert.equal(ids.length,30);
    for (const [i, id] of ids.entries()) {
      await tapFind(g,id);
      assert.equal(g.ui.findCount.textContent,i+1+' / 30',id);
      if (i<29) assert.equal(g.run('world.celebrating'),false);
    }
    assert.equal(g.run('world.celebrating'),true);
    const seen = [];
    for (let i=0;i<330 && !g.run('inCard');i++) {g.frames(1);seen.push(json(g,'({x:cam.x,s:cam.s/normal})'))}
    assert.ok(seen.some(v => Math.abs(v.x-2170)<40 && Math.abs(v.s-1)<.05),'goes to the middle');
    assert.ok(seen.some(v => Math.abs(v.x-3250)<90),'then along the rooms');
    assert.ok(seen[seen.length-1].s<.5,'and steps back');
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'All thirty!');
  }
});

test('a touch takes the camera back from the party, and without motion there is no ride',async () => {
  const last = async options => {
    const g = await corner({...phone,...options});
    g.run("for(const f of story.finds.slice(0,29)){finds.collect(f);world.startExchange(f.id,true)}");
    await tapFind(g,'white-mouse');g.frames(75);
    return g;
  };
  let g = await last();
  assert.equal(g.run('!!world.partyView(now)'),true);
  g.drag(200,300,260,300);
  const {x} = json(g,'goal');
  g.frames(50);
  assert.equal(json(g,'goal').x,x);
  assert.equal(g.run('world.celebrating'),true,'the party itself goes on');
  g = await last({reduced: true});
  g.frames(40);
  assert.equal(g.run('world.celebrating'),false);
  assert.equal(g.ui.findCount.textContent,'30 / 30');
});

test('the story ends with the camera on the traveller that was called',async () => {
  for (const reduced of [false,true]) {
    const g = await corner({...phone,reduced});
    for (let i=0;i<4;i++) {
      const {x, y} = json(g,'(({x,y})=>({x,y}))(story.tasks[state.stage])');
      await visit(g,x,y);
      const p = g.run('screen(story.tasks[state.stage].x,story.tasks[state.stage].y)');
      g.tap(p.x,p.y);
      assert.equal(g.run('state.stage'),i+1);
    }
    const seen = [];
    for (let i=0;i<300 && !g.run('inCard');i++) {g.frames(1);seen.push(json(g,'({x:cam.x,y:cam.y,s:cam.s/normal})'))}
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'It all works');
    if (reduced) {assert.ok(seen.length<60);continue}
    assert.ok(seen.some(v => v.s>1.1),'starts close');
    assert.ok(seen.filter(v => Math.abs(v.y-2067)<30).length>60,'follows the engine');
    assert.ok(seen[seen.length-1].s<.6,'ends with everything in view');
  }
});

test('a traveller comes in, waits, leaves, and never overshoots',async () => {
  const g = await corner(phone);
  const trip = t => json(g,`sceneLife.trip([{at:0,x:-850,y:10},{at:7,x:1150,y:10},{at:14,x:1150,y:10},{at:23,x:4700,y:10}],${t})`);
  assert.equal(trip(0).away,true);assert.equal(trip(23).away,true);
  let last = -850;
  for (let t=.1;t<23;t+=.1) {const {x, y} = trip(t);assert.ok(x>=last-1e-6 && x<4700.001,'at '+t);close(y,10,1e-9);last = x}
  for (const t of [7,10,13.9]) {close(trip(t).x,1150,1e-6);assert.equal(trip(t).moving,false)}
  assert.ok(trip(7).x-trip(6.9).x<3,'brakes softly');assert.ok(trip(14.1).x-trip(14).x<3,'sets off softly');
  // Both tracks and the balloon keep their own timetable, in opposite directions.
  const ride = (id, t) => json(g,`(()=>{const p=story.pieces.find(p=>p.id==='${id}'),{path,every,first}=p.travels;return sceneLife.trip(path,(${t}-first)%every)})()`);
  assert.ok(ride('red-engine',6).x<ride('red-engine',8).x);
  assert.ok(ride('blue-engine',15).x>ride('blue-engine',20).x);
  assert.equal(ride('red-engine',35).away,true);
  // A guest on board travels too, and a toy can call the engine back.
  const rider = () => json(g,"world.center(['rider'])")[0];
  g.frames(120);const one = rider();g.frames(20);assert.ok(rider()>one+50);
  while (g.run('now')<30) g.frames(5);
  const gone = rider();assert.ok(gone>4600);
  g.run("world.playToy(story.toys.find(t=>t.id==='tea-36'),now)");g.frames(100);
  assert.ok(rider()<2000);
  // Without motion it waits at its stop.
  g.run('paused=true;toggleMotion()');g.frames(1);
  close(rider(),1265,1);
});

test('everyday movement starts and ends softly, and still mode holds still',async () => {
  const g = await corner(phone);
  for (const act of ['walk','hop','sway','doze']) {
    let last = null, moved = 0;
    for (let t=0;t<12;t+=.04) {
      const m = {dy: 0, turn: 0, lean: 0, tall: 1, wide: 1, ...json(g,`sceneLife.acts.${act}(${t})`)};
      if (last) {assert.ok(Math.abs(m.dy-last.dy)<6 && Math.abs(m.turn-last.turn)<.05 && Math.abs(m.tall-last.tall)<.08,act+' jumps at '+t);moved += Math.abs(m.dy-last.dy)+Math.abs(m.turn-last.turn)+Math.abs(m.tall-last.tall)}
      last = m;
    }
    assert.ok(moved>.2,act);
  }
  const turned = `(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='rotate'?a=>{if(a)n++}:()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,viewOf(cam));return n})()`;
  assert.ok(g.run(turned)>5);
  const wisps = `(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='drawImage'?(i,x,y,w)=>{if(i.width===96)n++}:()=>({addColorStop(){}}),set:()=>true});world.draw(c,now,state,viewOf(cam));return n})()`;
  const calm = g.run(wisps);assert.ok(calm>0,'the teapot steams');
  g.run("world.playToy(story.toys.find(t=>t.id==='tea-36'),now)");g.frames(10);
  assert.ok(g.run(wisps)>calm,'more when it is tapped');
  g.run('paused=true;toggleMotion()');
  assert.equal(g.run(turned),0);assert.equal(g.run(wisps),0);
});

// Real pixels, so a bent limb and the pink check can be looked at without a browser.
function sheet(width, height) {
  const data = new Uint8ClampedArray(4*width*height);
  const c = {
    createImageData: (w, h) => ({width: w, height: h, data: new Uint8ClampedArray(4*w*h)}),
    getImageData: () => ({width, height, data}),
    putImageData(from, dx, dy) {
      for (let y=0;y<from.height;y++) for (let x=0;x<from.width;x++) {
        const X = x+dx, Y = y+dy;
        if (X>=0 && Y>=0 && X<width && Y<height) for (let k=0;k<4;k++) data[4*(Y*width+X)+k] = from.data[4*(y*from.width+x)+k];
      }
    }
  };
  return {width, height, data, getContext: () => c};
}
const fill = (picture, inside) => {
  for (let y=0;y<picture.height;y++) for (let x=0;x<picture.width;x++) if (inside(x,y)) picture.data.set([200,120,80,255],4*(y*picture.width+x));
  return picture;
};
const over = (below, above, left, top) => {
  const out = sheet(below.width,below.height);out.data.set(below.data);
  for (let y=0;y<above.height;y++) for (let x=0;x<above.width;x++) {
    const X = x+left, Y = y+top, i = 4*(y*above.width+x);
    if (above.data[i+3]>60 && X>=0 && Y>=0 && X<out.width && Y<out.height) out.data.set(above.data.subarray(i,i+4),4*(Y*out.width+X));
  }
  return out;
};

test('limbs bend softly, and the pink check finds a body with a hole behind its arm',async () => {
  const g = await corner(phone), life = g.run('sceneLife');
  // An arm 20 wide and 70 long that hangs from a shoulder at 60, 40 on the body.
  const arm = fill(sheet(20,70),(x, y) => Math.hypot(x-10,y-10)<=10 || (y>=10 && y<70 && x<20)), bend = {joint: 12, swing: .35};
  const poses = Array.from(life.plan(20,70,10,10,bend)), paint = life.bender(arm,10,10,sheet), made = poses.map(paint);
  assert.ok(poses.length>=3);
  for (const pose of made) {
    // The shoulder does not move at all, and the paw swings all the way.
    const at = (x, y) => {const X = Math.round(x-pose.left), Y = Math.round(y-pose.top);return X<0||Y<0||X>=pose.picture.width||Y>=pose.picture.height ? 0 : pose.picture.data[4*(Y*pose.picture.width+X)+3]};
    assert.ok(at(10,10)>240 && at(10,3)>240);
    assert.ok(at(10-52*Math.sin(pose.angle),10+52*Math.cos(pose.angle))>200,'the paw is where the angle says');
  }
  const planned = poses.reduce((sum, p) => sum+p.width*p.height,0), used = made.reduce((sum, p) => sum+p.picture.width*p.picture.height,0);
  assert.ok(used<=planned,'the memory sum is never too small');

  const whole = fill(sheet(120,160),(x, y) => ((x-60)/45)**2+((y-80)/65)**2<=1);
  const cut = fill(sheet(120,160),(x, y) => ((x-60)/45)**2+((y-80)/65)**2<=1 && !(x>=52 && x<68 && y>=34 && y<98));
  for (const [body, good] of [[whole,true],[cut,false]]) {
    const rest = over(body,arm,50,30);
    for (const pose of [made[0],made[made.length-1]]) {
      const count = holes(rest.data,over(body,pose.picture,50+pose.left,30+pose.top).data,120,160,[[60,40,12]]);
      assert.equal(count<=allowed,good,(good ? 'whole' : 'cut')+' body: '+count);
    }
  }
});

test('small worlds may use every ability too, and load the way they always did',async () => {
  const g = await corner(phone);
  g.run(`{const data={...story,id:'small-corner',whole:undefined,small:undefined,size:{width:4608,height:3072},pieces:story.pieces.filter(p=>['part-1','part-3','part-22','red-engine'].includes(p.id)),
    tasks:[{find:'flag-frog'}]};
    data.pieces=data.pieces.map(p=>({...p,finds:p.finds.map(f=>({...f,layer:'teapot'}))}));addScene(data);
    var little=worlds.find(w=>w.id==='small-corner'),pictures=Object.fromEntries(Object.keys(little.art).map(k=>[k,new Image()])),built=little.build(pictures,{createCanvas})}`);
  assert.equal(g.run('built.ready'),undefined);
  assert.equal(g.run('built.memory'),null);
  assert.ok(g.run("!!little.art['part-1/ground']"),'everything loads at the start');
  g.run(`built.draw(ctx,5,{stage:0,endingAt:-1});built.startExchange('red-star');built.draw(ctx,5.5,{stage:0,endingAt:-1});built.icon(ctx,'red-star',0,0,80);built.draw(ctx,9,{stage:0,endingAt:-1})`);
  assert.equal(g.run("built.exchangeStage('red-star')"),'done');
});

test('the test corner is never part of the game',() => {
  for (const html of [bundle(),bundle('floating-market')]) assert.doesNotMatch(html,/test-corner|cornerArt/);
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),/fixtures/);
  const html = bundle('test-corner');
  assert.match(html,/cornerArt/);
  assert.doesNotMatch(html,/["']tests\/fixtures\/[\w/.-]+\.webp["']/,'nothing left to download');
});
