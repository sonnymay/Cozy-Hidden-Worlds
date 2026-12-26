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
