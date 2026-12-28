const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {check, load} = require('../scripts/check.cjs');
const {measure, parts} = require('../scripts/worlds.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start} = require('./harness.cjs');
const root = path.resolve(__dirname,'..'), folder = 'scenes/train-station/waiting-room/';
const json = (g, code) => JSON.parse(g.run('JSON.stringify('+code+')'));
const settle = async (g, frames = 6) => {for (let i=0;i<frames;i++) {g.frames(1);await new Promise(setImmediate)}};
const look = (x, y) => `goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`;
// Several pictures share one place, so each one is nudged by a hair to tell them apart.
const room = async options => {
  const g = await start({world: 'station-waiting-room', width: 390, height: 556, ...options});
  g.run("for(const p of story.pieces)layerSets[p.layers].layers.forEach((l,i)=>{l.x+=(i+1)/1024})");
  g.run('endTour();goal={x:600,y:2700,s:normal};cam={...goal}');await settle(g);
  g.run(look(3745,680));await settle(g);
  return g;
};
const found = (all = load()) => ({all, scene: all.scenes.find(s => s.id==='station-waiting-room')});
const plan = () => JSON.parse(fs.readFileSync(path.join(root,folder,'placement.json'),'utf8'));
// Points are on the room's own artboard, as in placement.json.
const world = (x, y) => [2980+x/2,420+y/2];
async function touch(g, x, y) {
  const [wx, wy] = world(x,y);
  g.run('endTour();'+look(wx,wy));await settle(g,3);
  const p = g.run(`screen(${wx},${wy})`);g.tap(p.x,p.y);
}
const drawn = (g, part, names) => names.filter(name => g.run(`(()=>{let hit=false;const p=story.pieces.find(p=>p.id==='${part}'),l=layerSets[p.layers].layers.find(l=>l.id==='${name}');
  const c=new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:k==='drawImage'?(i,x,y,w,h)=>{if(x===l.x&&y===l.y&&w===l.width&&h===l.height)hit=true}:()=>({addColorStop(){}}),set:()=>true});
  world.draw(c,now,state,null);return hit})()`)).join();
const spots = {'chess-horse': [640,360], 'pink-comb': [1640,840], 'candy-cane': [2740,550]};
const saved = () => {const entries = new Map();return {entries, storage: {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)}}};

// The corners of every picture of one guest, on the page, at one moment.
const corners = (g, id) => json(g,`(()=>{const p=story.pieces.find(p=>p.characters.some(c=>c.id==='${id}')),who=p.characters.find(c=>c.id==='${id}'),out=[];
  const own=layerSets[p.layers].layers.filter(l=>who.layers.includes(l.id)),stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{if(own.some(l=>l.x===x&&l.y===y&&l.width===w))for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])out.push(m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5])}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);

test('the waiting room stands at its planned place, and every painted layer is where the handoff puts it',() => {
  const {all, scene} = found(), {layers, finds} = plan();
  assert.deepEqual(check(all).problems,[]);
  assert.deepEqual([scene.size.width,scene.size.height],[4608,3072]);
  const ours = scene.pieces.flatMap(piece => all.sets[piece.layers].layers.map(layer => ({...layer, piece})));
  const order = layers.filter(l => !finds.some(f => f.layer===l.id)), names = new Set(order.map(l => l.id));
  for (const layer of order) {
    const {piece, ...mine} = ours.find(l => l.id===layer.id);
    assert.equal(piece.id,'room-'+layer.part);
    assert.deepEqual([mine.file,mine.x,mine.y,mine.width,mine.height,mine.detail,mine.visible],[folder+layer.file,layer.x,layer.y,layer.width,layer.height,layer.detail,layer.visible]);
    assert.deepEqual([piece.x,piece.y,piece.scale,piece.sharp],[2980,420,.5,1.5]);
  }
  for (const part of [1,2,3,4]) {
    const ids = list => list.map(l => l.id).join();
    assert.equal(ids(ours.filter(l => l.piece.id==='room-'+part && names.has(l.id))),ids(order.filter(l => l.part===part)),'same order, back to front');
  }
  // Anything listed again is one of the same paintings.
  for (const extra of ours.filter(l => !names.has(l.id))) assert.ok(layers.some(l => folder+l.file===extra.file),extra.id);
});

test('nine guests and three finds, and every line is one short sentence',() => {
  const {scene} = found(), {characters} = plan();
  assert.deepEqual([...scene.pieces.flatMap(p => p.characters.map(c => c.id))].sort(),characters.map(c => c.id).sort());
  assert.deepEqual([...scene.pieces.flatMap(p => (p.finds||[]).map(f => f.id))].sort(),['candy-cane','chess-horse','pink-comb']);
  const lines = [...scene.pieces.flatMap(p => [...p.characters.flatMap(c => c.says),...(p.finds||[]).flatMap(f => [f.riddle,f.hint,f.thanks])]),
    ...scene.tasks.flatMap(t => [t.label,t.clue,t.tip]),...scene.lookalikes.map(l => l.line),...Object.values(scene.words).filter(text => text!==scene.words.instructions),scene.postcard.headline,scene.postcard.text];
  for (const line of lines) assert.ok(line.length<=36,line);
});

test('the room fits every budget at the size of the whole station',() => {
  const {all, scene} = found(), sizes = measure(scene,all.sets), {limits, MB} = parts;
  assert.equal(sizes.list.length,4);
  assert.ok(sizes.always<11*MB && sizes.always<limits.always);
  for (const part of sizes.list) assert.ok(part.bytes<limits.part,part.id);
  assert.ok(sizes.screen<23*MB && sizes.opening<limits.first && sizes.download<limits.download);
});

test('only this room comes into memory, and it leaves again when the player does',async () => {
  const g = await room();
  assert.equal(json(g,'world.memory.loaded').length,4);
  g.run('goal={x:600,y:2700,s:normal};cam={...goal}');await settle(g);
  assert.deepEqual(json(g,'world.memory.loaded'),[]);
});

test('three finds open with one tap and get their own thank you',async () => {
  const g = await room();
  for (const [i, f] of json(g,'story.finds.map(({id,riddle,hint,thanks,reaction})=>({id,riddle,hint,thanks,reaction}))').entries()) {
    g.run('findClue(story.finds['+i+'],false)');
    assert.ok(g.ui.status.textContent.includes(f.riddle));
    assert.equal(g.run(`helpLine('${f.reaction}')`),f.hint);
    await touch(g,...spots[f.id]);
    assert.equal(g.ui.findCount.textContent,i+1+' / 3');
    let waited = 0;
    while (g.ui.bubbleText.textContent!==f.thanks && waited<110) {g.frames(1);waited++}
    assert.ok(waited<110,f.id+' is never thanked for');
    g.frames(130);
  }
});

test('the horse is put down on the board, stays there after a reload, and the hare falls over',async () => {
  const {entries, storage} = saved();
  let g = await room({storage});
  const board = () => drawn(g,'room-2',['knight-on-board']);
  assert.equal(board(),'');
  const rest = corners(g,'restless-hare');
  await touch(g,...spots['chess-horse']);
  assert.equal(board(),'','it still has to fly home');
  let far = 0;
  for (let i=0;i<150;i++) {g.frames(1);const now = corners(g,'restless-hare');far = Math.max(far,...now.map((n, k) => Math.abs(n-rest[k])))}
  assert.equal(board(),'knight-on-board');
  assert.ok(far>150,'the hare only moved '+far.toFixed());
  g = await room({storage});
  assert.equal(board(),'knight-on-board');
  assert.deepEqual(Object.keys(JSON.parse(entries.get('cozy-hidden-worlds:v1:station-waiting-room'))),['stage','found','opened','postcard','group']);
  g.run('reset()');await settle(g);
  assert.equal(board(),'');
});

test('the candy makes the meerkat twice as tall, and the whole view makes room for it',async () => {
  const g = await room(), height = () => {const c = corners(g,'lookout-meerkat').filter((_, i) => i%2);return Math.max(...c)-Math.min(...c)};
  const rest = height();
  await touch(g,...spots['candy-cane']);
  let tall = 0;
  for (let i=0;i<170;i++) {g.frames(1);tall = Math.max(tall,height())}
  assert.ok(tall>1.7*rest,tall+' of '+rest);
  const view = json(g,"story.finds.find(f=>f.id==='candy-cane').exchange.view");
  assert.ok(view.x-view.width/2<3752 && view.x+view.width/2>4350);
});

test('one tap sends a wave along the whole scarf, through three parts',async () => {
  const g = await room();
  await touch(g,1620,634);
  const seen = [];
  for (let i=0;i<60;i++) {
    g.frames(1);
    for (const toy of json(g,"story.toys.filter(t=>t.id.startsWith('scarf-')).map(t=>t.id)")) if (!seen.includes(toy) && g.run(`world.toyActive('${toy}')`)) seen.push(toy);
  }
  assert.equal(seen.length,6);
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.ui.bubble.hidden,true,'no words');
});

test('the cuckoo comes out and goes back in, and the cushion loses three feathers',async () => {
  const g = await room(), feathers = ['feather-1','feather-2','feather-3'];
  await touch(g,406,134);g.frames(40);
  assert.equal(drawn(g,'room-1',['forgetful-cuckoo']),'forgetful-cuckoo');
  g.frames(110);assert.equal(drawn(g,'room-1',['forgetful-cuckoo']),'');
  await touch(g,423,919);g.frames(20);
  assert.equal(drawn(g,'room-1',feathers),feathers.join());
  g.frames(110);assert.equal(drawn(g,'room-1',feathers),'');
});

test('the horse in the painting is a joke, not the find',async () => {
  const g = await room();
  await touch(g,758,142);
  assert.ok((g.ui.bubbleText.textContent+g.ui.status.textContent).includes('That horse never moves.'));
  assert.equal(g.run("world.toyActive('painting')"),true);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
});

test('every toy answers, and guests without words stay quiet',async () => {
  const g = await room(), toys = json(g,'story.toys.map(({id,x,y})=>({id,x:2*(x-2980),y:2*(y-420)}))');
  // The middle of the heater is a hiding place, and the painting is a joke first.
  const aim = {heater: [1530,900]};
  for (const {id, x, y} of toys.filter(t => t.id!=='painting')) {
    await touch(g,...aim[id]||[x,y]);
    assert.equal(g.run(`world.toyActive('${id}')`),true,id);
    g.frames(190);
  }
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for (const id of ['knitting-yak','restless-hare','sleeping-moose','coat-rack-opossum','yo-yo-lemur']) assert.equal(json(g,`story.guests.find(s=>s[0]==='${id}')[5]??null`),null,id);
});

test('the flowers fly when the player finds who brought them',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), flowers = Array.from({length: 9}, (_, i) => 'farewell-flowers-'+(i+1));
    assert.equal(drawn(g,'room-3',flowers),'');
    await touch(g,2060,660);
    let most = 0;
    for (let i=0;i<330 && !g.run('inCard');i++) {g.frames(1);most = Math.max(most,drawn(g,'room-3',flowers).split(',').filter(Boolean).length)}
    assert.equal(g.run('inCard'),true);
    if (!reduced) assert.equal(most,9);
    assert.equal(g.ui.headline.textContent,'Flowers everywhere!');
  }
});

test('all three found: everybody is happy once, and it ends',async () => {
  const g = await room();
  let party = false;
  for (const spot of Object.values(spots)) {await touch(g,...spot);for (let i=0;i<170;i++) {g.frames(1);party ||= g.run('world.celebrating')}}
  assert.equal(party,true);
  g.frames(200);assert.equal(g.run('world.celebrating'),false);
});

test('all nine guests visibly move with nobody tapped, and hold still when asked to',async () => {
  for (const reduced of [false,true]) {
    const g = await room({reduced}), ids = json(g,'story.pieces.flatMap(p=>p.characters.map(c=>c.id))'), seen = new Map(ids.map(id => [id,[]]));
    assert.equal(ids.length,9);
    for (let i=0;i<50;i++) {g.frames(5);for (const id of ids) seen.get(id).push(corners(g,id))}
    for (const [id, list] of seen) {
      const size = Math.min(...list.map(l => l.length)), far = Array.from({length: size}, (_, i) => Math.max(...list.map(l => l[i]))-Math.min(...list.map(l => l[i])));
      if (reduced) assert.ok(Math.max(...far)<.01,id+' moves although motion is off');
      else assert.ok(Math.max(...far)>14,id+' only moves '+Math.max(...far).toFixed(1));
    }
  }
});

test('the skunk’s paws hold the flowers in every pose',() => {
  const {all, scene} = found(), part = scene.pieces.find(p => p.id==='room-3'), who = part.characters.find(c => c.id==='skunk-with-flowers');
  const layers = all.sets[part.layers].layers, at = name => layers.findIndex(l => l.id===name), prop = 'bouquet', paws = 'skunk-paws';
  assert.equal(at(paws),at(prop)+1,'the paws lie right in front of what they hold');
  assert.ok(who.layers.includes(prop) && who.layers.includes(paws));
  let moves = 0;
  for (const {steps} of [who.habit,...Object.values(part.moves)]) for (const step of steps) {
    assert.equal(step.layers.includes(prop),step.layers.includes(paws));
    moves += step.layers.includes(prop);
  }
  assert.ok(moves>2);
  for (const list of [part.bends||[],part.idle||[]]) assert.ok(!list.some(item => [prop,paws].some(name => item.layer===name || item.layers?.includes(name))));
});

// Where each of the lion's pictures is drawn right now, as matrices.
const lionNow = g => json(g,`(()=>{const p=story.pieces.find(p=>p.id==='room-2'),own=layerSets[p.layers].layers.filter(l=>['shy-lion','lion-flat','lion-newspaper'].includes(l.id)),out={},stack=[];let m=[1,0,0,1,0,0];
  const by=(a,b,c,d,e,f)=>{const [A,B,C,D,E,F]=m;m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F]};
  const act={save:()=>{stack.push(m)},restore:()=>{m=stack.pop()},translate:(x,y)=>by(1,0,0,1,x,y),scale:(x,y)=>by(x,0,0,y,0,0),rotate:a=>by(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0),transform:by,
    drawImage:(i,x,y,w,h)=>{const l=own.find(l=>l.x===x&&l.y===y&&l.width===w);if(l)out[l.id]=m}};
  world.draw(new Proxy({},{get:(o,k)=>k==='globalAlpha'?1:act[k]||(()=>({addColorStop(){}})),set:()=>true}),now,state,null);return out})()`);
// The new lion has no front legs. The paper may go down or unfold, but his lap stays covered.
const lap = [[1006,313],[1006,370],[1026,390],[1070,396],[1127,397],[1184,396],[1226,390],[1247,370],[1247,313],[1127,313]];
const sheet = [[958,232],[1122,253],[1282,221],[1264,385],[1122,411],[977,388]];
const bare = m => {
  const cub = m['shy-lion']||m['lion-flat'], [a,b,c,d,e,f] = m['lion-newspaper'], det = a*d-b*c;
  return lap.filter(([x, y]) => {
    const X = cub[0]*x+cub[2]*y+cub[4]-e, Y = cub[1]*x+cub[3]*y+cub[5]-f, u = (d*X-c*Y)/det, v = (a*Y-b*X)/det;
    let inside = false;
    sheet.forEach(([x1, y1], i) => {const [x2, y2] = sheet[(i+1)%sheet.length];if (y1>v!==y2>v && u<(x2-x1)*(v-y1)/(y2-y1)+x1) inside = !inside});
    return !inside;
  }).length;
};
test('the newspaper covers the lion’s lap in every move, however high it goes',async () => {
  const g = await room(), seen = new Set();let frames = 0, tallest = 0;
  const watch = (n, what) => {for (let i=0;i<n;i++) {g.frames(3);const m = lionNow(g);assert.ok(m['lion-newspaper'],'the paper is always there');
    assert.equal(!!m['shy-lion']+!!m['lion-flat'],1,'one lion at a time');assert.equal(bare(m),0,what);frames++;
    const p = m['lion-newspaper'], c = m['shy-lion']||m['lion-flat'];tallest = Math.max(tallest,Math.hypot(p[2],p[3])/Math.hypot(c[2],c[3]));if (m['lion-flat']) seen.add('flat')}};
  watch(180,'a quiet moment');
  await touch(g,1103,221);watch(80,'a tap');
  await touch(g,...spots['pink-comb']);watch(170,'the comb');
  assert.ok(tallest>1.6,'he really hides');
  assert.ok(seen.has('flat') && frames>400);
});

test('the two lions swap without a jump, and the flat mane lasts one second before it poofs',async () => {
  const size = name => {const b = fs.readFileSync(path.join(root,folder,'actors',name));
    for (let at=12;at<b.length;at+=8+b.readUInt32LE(at+4)+b.readUInt32LE(at+4)%2) {const kind = b.toString('latin1',at,at+4), d = at+8;
      if (kind==='VP8X') return [1+b.readUIntLE(d+4,3),1+b.readUIntLE(d+7,3)];
      if (kind==='VP8L') {const v = b.readUInt32LE(d+1);return [1+(v&16383),1+(v>>>14&16383)]}}};
  assert.deepEqual(size('lion-body.webp'),[213,237]);assert.deepEqual(size('lion-flat.webp'),[213,237]);
  const layers = plan().layers, where = id => {const {x, y, width, height, detail} = layers.find(l => l.id===id);return [x,y,width,height,detail]};
  assert.deepEqual(where('lion-flat'),where('shy-lion'));
  const g = await room(), film = [];
  await touch(g,...spots['pink-comb']);
  for (let i=0;i<300;i++) {g.frames(1);const m = lionNow(g), flat = !!m['lion-flat'], c = m['lion-flat']||m['shy-lion'];film.push({at: g.run('now'), flat, tall: Math.hypot(c[2],c[3])})}
  const flat = film.filter(f => f.flat), first = film.indexOf(flat[0]), last = film.indexOf(flat.at(-1)), usual = film[0].tall;
  assert.equal(last-first+1,flat.length,'flat once');
  const lasts = film[last+1].at-film[first].at;assert.ok(lasts>.9 && lasts<1.15,'flat for '+lasts);
  assert.ok(Math.abs(film[last+1].tall/film[last].tall-1)<.06,'no jump at the swap');
  const poof = Math.max(...film.slice(last+1,last+45).map(f => f.tall))/usual;assert.ok(poof>1.1 && poof<1.3,'poof '+poof);
  assert.ok(Math.max(...film.slice(-90).map(f => f.tall))/usual<1.06,'and he settles');
});

test('everybody keeps their own time',() => {
  const {scene} = found(), guests = scene.pieces.flatMap(p => p.characters), habits = guests.map(c => c.habit.every);
  assert.equal(new Set(habits).size,9);
});

test('the checker notices mistakes in what this room taught it',() => {
  const problems = change => {const {all, scene} = found();change(scene);return check(all).problems.join('\n')};
  const part = (s, id) => s.pieces.find(p => p.id===id);
  assert.match(problems(s => {part(s,'room-1').moves['my-move'].then[0].move = 'fly'}),/my-move goes on with a move that does not exist/);
  assert.match(problems(s => {part(s,'room-1').finds[0].set = 'knight-on-moon'}),/put down on a layer that does not exist/);
  assert.match(problems(s => {part(s,'room-1').finds[0].watch = ['whale']}),/watches nobody called whale/);
  assert.match(problems(s => {part(s,'room-3').characters[2].hangs = ['kite']}),/something on a string/);
});

test('the test file holds this room and nothing else',() => {
  const page = bundle('station-waiting-room');
  assert.doesNotMatch(page,/(?:src|href)="(?:src|scenes)\//);
  assert.doesNotMatch(page,/Breadbox Hotel/);
  assert.ok(Buffer.byteLength(page)<6*1048576);
});
