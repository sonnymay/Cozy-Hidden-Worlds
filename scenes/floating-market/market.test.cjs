const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {start, memory, replay} = require('../../tests/harness.cjs');
const load = name => fs.readFileSync(path.join(__dirname,name));
const [d, people, art, life] = Function(['market.js','people.js','art.js','life.js'].map(load).join('\n')+'\nreturn [MARKET,MARKET_PEOPLE,MARKET_ART,marketLife]')();
const market = options => start({world:'floating-market',...options});
const phone = {width:390,height:556}, wide = {width:844,height:390}, desk = {width:1536,height:1024};
const json = (g, code) => JSON.parse(g.run(`JSON.stringify(${code})`));
// Put something in the middle of the screen at walking size, then tap it.
function go(g, code) {
  g.run(`{const [x,y]=${code};goal={x,y,s:normal};constrain(goal);cam={...goal}}`);
  const p = json(g,`screen(...${code})`);
  g.tap(p.x,p.y);
}
const find = id => `(f=>[f.x,f.y])(story.finds.find(f=>f.id==='${id}'))`;
const guest = id => `world.center(['${id}'])`;
// Every number the picture is drawn with, without the loose bits.
const picture = (g, time) => g.run(`(()=>{const out=[];const c=new Proxy({},{get:(o,k)=>(...a)=>{if(['translate','rotate','scale','transform','drawImage'].includes(k))out.push(k+a.filter(n=>typeof n==='number').map(n=>n.toFixed(2)));return {addColorStop(){}}},set:()=>true});world.draw(c,${time},state);return out.join('|')})()`);

test('the file list covers each market image and supporting file once',()=>{
  const manifest = load('FILES.md').toString();
  const files = [...manifest.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)$/gm)].map(([,label,file])=>{
    assert.equal(label,file);
    assert.ok(fs.statSync(path.join(__dirname,file)).isFile(),file);
    return file;
  });
  assert.equal(files.length,new Set(files).size);
  const pictures = files.filter(file=>['market.webp','backdrop.webp'].includes(file)||(file.includes('/') && file.endsWith('.webp')));
  assert.ok(manifest.includes('**'+files.length+' tracked files**'),files.length+' files');
  assert.ok(manifest.includes('**'+pictures.length+' market art files**'),pictures.length+' pictures');
  for (const file of fs.readdirSync(__dirname,{recursive:true})) {
    if (/\.(webp|md|html|json|c?js)$/.test(file)) assert.ok(files.includes(file.split(path.sep).join('/')),file);
  }
});

test('every picture is listed once, exists, and all 47 guests have a life',()=>{
  const files = Object.values(art);
  assert.equal(new Set(files).size,files.length);
  for (const [name,file] of Object.entries(art)) {
    assert.ok(fs.existsSync(path.join(__dirname,'../..',file)),file);
    if (name!=='source') assert.equal(file,'scenes/floating-market/'+name+'.webp');
  }
  const ids = [...d.actors.map(a=>a[0]),...d.boats.flatMap(b=>b[5].map(c=>c[0])),d.bath[0],'noodle-otter','noodle-goose'];
  assert.equal(new Set(ids).size,47);
  assert.deepEqual(Object.keys(people).sort(),[...ids].sort());
  for (const id of ids) if (!id.startsWith('noodle-')) {
    assert.ok(life.acts[people[id].act[0]],id+' has an act');
    for (const p of people[id].parts||[]) assert.ok((p.outline?.length>2 || p.wheel) && (p.pin || p.toss || p.wheel),id);
  }
  for (const f of d.finds) if (f.helper!=='noodle-otter') assert.equal(people[f.helper].hold?.length,3,f.helper+' needs a place to keep the '+f.name);
});

test('all the words stay short',async ()=>{
  const g = await market();
  for (const f of d.finds) for (const text of [f.riddle,f.tip,f.thanks]) assert.ok(text.length<=32,text);
  for (const t of g.run('story.tasks')) for (const text of [t.label,t.clue,t.tip]) assert.ok(text.length<=32,text);
  for (const {says,after=[]} of Object.values(people)) for (const line of [...says,...after]) {
    for (const text of Array.isArray(line) ? [line[0],line[2]] : [line]) assert.ok(text.length<=24,text);
    if (Array.isArray(line)) assert.ok(people[line[1]],line[1]);
  }
  for (const l of g.run('story.lookalikes')) {assert.ok(l.line.length<=32,l.line);assert.ok(people[l.guest],l.guest)}
});

test('find labels match the painted landmarks, including both stretches of the canal',()=>{
  // Independent of camera spots. Rectangles follow the art, left/top/right/bottom.
  const areas = {
    'Canal boats': [[280,535,710,795],[1160,1190,2304,1536]],
    'Dock stalls': [[0,120,540,520],[0,520,235,785]],
    'Upstairs windows': [[1290,120,2280,445]],
    'Kite bridge': [[0,1040,790,1480]],
    'Kite workshop': [[795,470,1510,945]]
  };
  assert.deepEqual(d.places.map(p=>p[0]),Object.keys(areas));
  for (const {id,x,y,place} of d.finds) {
    const matches = Object.keys(areas).filter(name=>areas[name].some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b));
    assert.deepEqual(matches,[d.places[place][0]],id);
  }
  for (let i=0;i<5;i++) assert.equal(d.finds.filter(f=>f.place===i).length,3);
  // Each camera spot stands inside the area it is named after.
  for (const [name,...spots] of d.places) for (let i=0;i<spots.length;i+=2)
    assert.ok(areas[name].some(([l,t,r,b])=>spots[i]>=l&&spots[i]<=r&&spots[i+1]>=t&&spots[i+1]<=b),name);
  // The duck really sits in the bowl on the noodle boat.
  const {width,height,hidingPlace:{center:[u,v]}} = JSON.parse(load('corner/layers.json'));
  const [cx,cy,w] = d.noodle, duck = d.finds[0];
  assert.ok(Math.hypot(duck.x-(cx+(u-width/2)*w/width),duck.y-(cy+(v-height/2)*w/width))<2);
});

test('the market is played from Pip to the photo, with all 15 finds, on every kind of screen',async ()=>{
  for (const [size,reduced,offline] of [[phone,false,false],[wide,false,false],[desk,false,false],[phone,true,false],[phone,false,'floating-market']]) {
    const storage = memory(), g = await market({...size,reduced,offline,storage});
    g.frames(200);
    for (const [i,f] of d.finds.entries()) {
      go(g,find(f.id));g.frames(50);
      assert.equal(g.ui.findCount.textContent,i+1+' / 15',f.name);
      assert.ok([g.ui.bubbleText.textContent,g.ui.status.textContent].some(t=>t.includes(f.thanks)),f.name+' is thanked');
      g.frames(70);
    }
    assert.equal(g.run('world.celebrating'),!reduced);
    g.frames(220);
    assert.equal(g.run('world.celebrating'),false);
    for (const [i,id] of ['pip','bath-otter','kite-twins-a','noodle-goose'].entries()) {
      assert.equal(g.run('state.stage'),i);
      go(g,guest(id));g.frames(5);
    }
    assert.equal(g.ui.tag.title,'One long noodle');
    g.frames(260);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'One long noodle');
    // Coming back keeps everything. Playing again clears it.
    const again = await market({...size,reduced,offline,storage});
    assert.equal(again.ui.findCount.textContent,'15 / 15');
    assert.equal(again.run('delivered'),true);
    replay(again);
    assert.equal(again.run('state.stage'),0);
    assert.equal(again.ui.findCount.textContent,'0 / 15');
    assert.equal(again.run("world.exchangeStage('bath-duck')"),'waiting');
  }
});

test('nothing stands still: every guest and every boat moves, unless the player asks for calm',async ()=>{
  const g = await market(desk);
  g.frames(250);
  const names = Object.keys(people).filter(id=>!id.startsWith('noodle-'));
  // Follow the drawing of one guest at a time.
  const seen = Array.from({length:40},(_,i)=>picture(g,20+i*.17));
  assert.equal(new Set(seen).size,40,'every frame is different');
  for (const id of names) {
    const [act,pace] = people[id].act;
    const poses = Array.from({length:40},(_,i)=>JSON.stringify(life.acts[act](i*.17*pace)));
    assert.ok(new Set(poses).size>12,id);
  }
  const places = Array.from({length:30},(_,i)=>{picture(g,40+i*.5);return json(g,"['pip','potter','owl','monkey','florist','postie','bath-otter','courier-duck','kingfisher'].map(id=>world.center([id]))")});
  places[0].forEach((_,n)=>{
    const far = Math.max(...places.map(p=>Math.hypot(p[n][0]-places[0][n][0],p[n][1]-places[0][n][1])));
    assert.ok(far>5,n+' only moved '+far);
  });
  g.run('world.quiet(true)');
  assert.equal(picture(g,20),picture(g,27.3),'still means still');
});

test('the shop boats bump into each other and rock apart',()=>{
  const at = s=>life.bump(s,1.7);
  assert.equal(at(-3).push,0);assert.ok(at(0).push>.95);assert.ok(at(3).push<.05);
  assert.ok(Math.max(...[.1,.2,.3].map(s=>Math.abs(at(s).rock)))>.5);
  const boat = name=>d.boats.find(b=>b[0]===name), [a,b] = [boat('flowers'),boat('parcels')];
  assert.ok(b[1]-b[3]/2-(a[1]+a[3]/2)<60,'close enough to touch');
});

test('Pip rows in while the player looks around, and only on the first visit',async ()=>{
  const storage = memory(), g = await market({...phone,storage});
  const pip = game=>json(game,guest('pip'))[0];
  const early = pip(g);g.frames(110);
  assert.ok(pip(g)-early>120,'the taxi glides in');
  g.frames(100);
  go(g,guest('pip'));
  assert.equal(g.run('state.stage'),1);
  const back = await market({...phone,storage}), first = pip(back);
  back.frames(60);
  assert.ok(Math.abs(pip(back)-first)<30,'no second arrival');
});

test('taps get a silly answer, toys stay wordless and the helper gives the plain clue',async ()=>{
  const g = await market(desk);
  g.frames(320);
  for (const toy of g.run('story.toys')) {
    const clue = g.ui.status.textContent;
    g.run(`activate(${toy.x},${toy.y})`);
    assert.equal(g.run(`world.toyActive('${toy.id}')`),true,toy.id);
    assert.equal(g.ui.status.textContent,clue,toy.id);
    g.frames(50);
  }
  const f = d.finds.find(f=>f.id==='pearl-button'), item = `story.finds.find(f=>f.id==='pearl-button')`;
  g.run(`findClue(${item},false)`);
  go(g,guest('tailor'));
  assert.equal(g.ui.bubbleText.textContent,f.tip);
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.ui.findCount.textContent,'0 / 15');
});

test('every guest and find can be reached, and padding never steals a neighbour',async ()=>{
  const g = await market({...phone,reduced:true});
  for (const f of d.finds) for (const [dx,dy] of [[0,0],[14,0],[-14,0],[0,14],[0,-14]]) {
    assert.equal(g.run(`story.findAt(${f.x+dx},${f.y+dy},normal,world)?.id`),f.id,f.id+' '+dx+','+dy);
  }
  for (const id of Object.keys(people)) {
    const [x,y] = json(g,guest(id));
    assert.equal(g.run(`story.findAt(${x},${y},normal,world)`),null,id+' is not a find');
    assert.equal(g.run(`nearest(${x},${y})[0]`),id);
    assert.equal(g.run(`story.toys.some(t=>Math.abs(${x}-t.x)<=t.width/2&&Math.abs(${y}-t.y)<=t.height/2)||story.lookalikes.some(t=>Math.abs(${x}-t.x)<=t.width/2&&Math.abs(${y}-t.y)<=t.height/2)`),false,id+' is under something');
  }
});

// A canvas that really holds pixels, just enough of one for parts.js.
function sheet(width, height) {
  const data = new Uint8ClampedArray(4*width*height);
  let path = [], clip = null;
  const inside = (points, x, y) => {let hit = false;for (let i=0,j=points.length-1;i<points.length;j=i++) {const [a, b] = points[i], [e, f] = points[j];if (b>y!==f>y && x<(e-a)*(y-b)/(f-b)+a) hit = !hit}return hit};
  const each = (w, h, f) => {for (let y=0;y<h;y++) for (let x=0;x<w;x++) f(x,y)};
  const picture = {width, height, data};
  const c = {canvas: picture, globalCompositeOperation: 'source-over',
    save() {}, restore() {clip = null;c.globalCompositeOperation = 'source-over'}, closePath() {}, beginPath() {path = []},
    moveTo(x, y) {path.push([x,y])}, lineTo(x, y) {path.push([x,y])}, quadraticCurveTo() {}, stroke() {}, clip() {clip = path},
    fill() {each(width,height,(x, y) => {if (inside(path,x+.5,y+.5)) data[4*(y*width+x)+3] = 255})},
    drawImage(from, dx, dy) {dx = Math.round(dx);dy = Math.round(dy);each(from.width,from.height,(x, y) => {
      const X = x+dx, Y = y+dy, i = 4*(y*from.width+x), j = 4*(Y*width+X);
      if (X<0 || Y<0 || X>=width || Y>=height || !from.data[i+3] || (clip && !inside(clip,X+.5,Y+.5))) return;
      if (c.globalCompositeOperation==='destination-over' && data[j+3]) return;
      data.set(from.data.subarray(i,i+4),j);
    })},
    createImageData: (w, h) => ({width: w, height: h, data: new Uint8ClampedArray(4*w*h)}),
    getImageData(x, y, w, h) {const out = c.createImageData(w,h);each(w,h,(a, b) => {const i = 4*((b+y)*width+a+x);out.data.set(data.subarray(i,i+4),4*(b*w+a))});return out},
    putImageData(from, x, y) {each(from.width,from.height,(a, b) => {if (a+x<0 || b+y<0 || a+x>=width || b+y>=height) return;const i = 4*(b*from.width+a);data.set(from.data.subarray(i,i+4),4*((b+y)*width+a+x))})}
  };
  picture.getContext = () => c;
  return picture;
}

test('a waving arm bends out of its joint without a gap, and lifting a piece leaves paint behind',()=>{
  const marketParts = Function(load('parts.js')+'\nreturn marketParts')();
  // A pale block for a body with a pale arm sticking out to the right.
  const guest = sheet(100,100), on = (x, y) => (x<50 && y>10) || (x<95 && y>=40 && y<60);
  for (let y=0;y<100;y++) for (let x=0;x<100;x++) if (on(x,y)) guest.data.set([230,200,160,255],4*(y*100+x));
  const cut = marketParts(guest,[{outline:[[5,3.5],[10,3.5],[10,6.5],[5,6.5]],pin:[5.5,5],joint:1.4,swing:.3}],sheet);
  const [arm] = cut.front, solid = (pose, x, y) => {
    x = Math.round(x);y = Math.round(y);
    const a = x-pose.left, b = y-pose.top;
    return cut.body.data[4*(y*100+x)+3]>200 || (a>=0 && b>=0 && a<pose.picture.width && b<pose.picture.height && pose.picture.data[4*(b*pose.picture.width+a)+3]>200);
  };
  assert.ok(arm.poses.length>4);
  assert.ok(Math.abs(arm.poses[0].angle+.45)<1e-9 && Math.abs(arm.poses.at(-1).angle-.45)<1e-9);
  for (const pose of arm.poses) for (let r=0;r<38;r++) {
    // Follow the middle of the bent arm from shoulder to paw.
    const still = 14*.8, u = Math.min(1,Math.max(0,(r-still)/(14*1.7))), a = pose.angle*u*u*(3-2*u);
    assert.ok(solid(pose,55+r*Math.cos(a),50+r*Math.sin(a)),pose.angle+' at '+r);
  }
  const patched = marketParts(guest,[{outline:[[1,3],[4,3],[4,7],[1,7]],whole:true,toss:1,mend:[{area:[[.5,2.5],[4.5,2.5],[4.5,7.5],[.5,7.5]],from:[0,2]}]}],sheet);
  const bare = marketParts(guest,[{outline:[[1,3],[4,3],[4,7],[1,7]],whole:true,toss:1}],sheet);
  const holes = body => {let n = 0;for (let y=12;y<98;y++) for (let x=0;x<50;x++) if (!body.data[4*(y*100+x)+3]) n++;return n};
  assert.equal(holes(patched.body),0);
  assert.ok(holes(bare.body)>100);
});

test('mends borrow paint from inside the same guest, and ears on a cheek swing one way',()=>{
  for (const [id, {parts = []}] of Object.entries(people)) for (const part of parts) {
    if (part.side) assert.equal(Math.abs(part.side),1,id);
    if (part.wheel) assert.ok(part.stick,id);
    for (const {area, from} of part.mend||[]) for (const [x, y] of area) for (const n of [x,y,x+from[0],y+from[1]]) assert.ok(n>=0 && n<=10,id+' '+n);
  }
  // These hide a cheek or a chin, so they need something painted behind them.
  for (const id of ['juggler','breezy','tailor','kingfisher']) assert.ok(people[id].parts.some(part => part.mend),id);
  for (const id of ['musician','tea-pig','florist','clapper']) assert.ok(people[id].parts.some(part => part.side),id);
});

test('the cook keeps the ladle arm on the shoulder, even in the tug of war',async ()=>{
  const g = await market(phone);
  g.frames(60);
  // Record where the body and the ladle arm put the same shoulder.
  g.run(`globalThis.shoulders = time => {
    let m = [1,0,0,1,0,0];const kept = [], seen = {};
    const times = (a, b) => [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
    const real = {save: () => kept.push(m), restore: () => {m = kept.pop()}, translate: (x, y) => {m = times(m,[1,0,0,1,x,y])}, scale: (x, y) => {m = times(m,[x,0,0,y,0,0])},
      rotate: a => {m = times(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])}, transform: (...a) => {m = times(m,a)},
      drawImage: (image, x, y, w, h) => {const at = [m[0]*1065+m[2]*770+m[4],m[1]*1065+m[3]*770+m[5]];if (w===1176) seen.body = at;if (w===677) seen.arm = at}};
    world.draw(new Proxy({},{get: (o, k) => real[k] || (() => ({addColorStop() {}})),set: () => true}),time,state);
    return seen;
  }`);
  const apart = time => {const {body, arm} = json(g,`shoulders(${time})`);return Math.hypot(body[0]-arm[0],body[1]-arm[1])};
  for (let t=20;t<34;t+=.23) assert.ok(apart(t)<1,'apart at '+t);
  g.run('state.stage=story.tasks.length;state.endingAt=40');
  for (let t=40;t<49;t+=.17) assert.ok(apart(t)<1,'ending, apart at '+t);
});

test('steam and butterflies are painted pictures, not flat shapes',()=>{
  const code = load('world.js').toString();
  assert.match(code.match(/ steam\(b, u\) \{.*\}/)[0],/drawImage\(wisp/);
  const flutter = code.slice(code.indexOf('function drawButterflies'),code.indexOf('// Petals drift'));
  assert.ok(flutter.includes('drawImage') && !/oval|fill/.test(flutter));
  for (const [, colour] of code.matchAll(/\[\d+,\d+,'(gold|blue|pink)'\]/g)) assert.ok(art['props/butterfly-'+colour]);
});
