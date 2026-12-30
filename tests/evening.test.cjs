// What an ending can leave on everybody, and a toy that shows itself on arrival.
// The harbor stands in: its scene is changed on the way in, never on disk.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {check, load} = require('../scripts/check.cjs');
const {start} = require('./harness.cjs');

const swap = (source, from, to) => {assert.ok(source.includes(from),'the harbor still has '+from);return source.replace(from,to)};
const beam = /beam: \{x: 297.*?\},\n/;
const changed = source => !source.includes("id: 'harbor',\n") ? source : swap(swap(swap(source,
  "lantern: {picture: 'lantern', size: 46, glow: 45}","lantern: {picture: 'lantern', size: 46, glow: 45, from: [297,122], at: 4, for: 3}").replace(beam,''),
  "calm: 'plug',","calm: 'plug', wear: {picture: 'gold-coin', size: 40, at: 8},"),
  'across: 1780}',"across: 1780, plays: {toy: 'plug', at: .6}}")
  .replace("{act: 'sway', pace: .8, r: 42, spring: .4, after:","{wears: [780,170,.1], act: 'sway', pace: .8, r: 42, spring: .4, after:");
const open = async (options = {}) => start({world: 'harbor', width: 390, height: 664, edit: changed, ...options});
const wait = (g, seconds) => g.frames(Math.round(seconds*25));
// Every small picture that is painted at its full height, with the place it stands on.
const painted = (g, id) => JSON.parse(g.run(`(()=>{const hits=[],high=${id==='lantern'?46:40};let m=[1,0,0,1,0,0];const stack=[];
  const times=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  const own={save(){stack.push(m)},restore(){m=stack.pop()},translate(x,y){m=times(m,[1,0,0,1,x,y])},scale(x,y){m=times(m,[x,0,0,y,0,0])},rotate(a){m=times(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])},transform(...n){m=times(m,n)},
    drawImage(i,x,y,w,h){if(h&&Math.abs(h-high)<.01&&Math.abs(w/h-i.width/i.height)<1e-6)hits.push([m[4]+m[0]*(x+w/2)+m[2]*(y+h),m[5]+m[1]*(x+w/2)+m[3]*(y+h)])}};
  const c=new Proxy(own,{get:(o,k)=>k==='globalAlpha'?1:o[k]||(()=>({addColorStop(){}})),set:()=>true});
  world.draw(c,now,state,null);return JSON.stringify(hits)})()`));
const finish = g => {g.run('endTour();for(const f of story.finds)if(!journal.data.found.includes(f.id))world.startExchange(f.id,true);state.stage=story.tasks.length;state.endingAt=now');};

test('the checker wants a lantern plan, a picture to wear and a toy that exists',() => {
  const all = load(), scene = all.scenes.find(item => item.id==='harbor'), was = {...scene.ending, dusk: {...scene.ending.dusk}};
  delete scene.ending.dusk.beam;scene.ending.wear = {picture: 'nothing', size: 40, at: 1};scene.arrival.plays = {toy: 'nobody', at: 1};
  const problems = check(all).problems.join('\n');
  assert.match(problems,/evening without a beam/);assert.match(problems,/what everybody wears/);assert.match(problems,/arrival plays a toy/);
  Object.assign(scene.ending,was);
});

test('the toy of the arrival plays once by itself, and a touch before that leaves it for the player',async () => {
  const playing = g => g.run("world.toyActive('plug')");
  let g = await open();
  wait(g,.3);assert.equal(playing(g),false);
  wait(g,.6);assert.equal(playing(g),true);
  wait(g,8);assert.equal(playing(g),false,'only once');
  g = await open();wait(g,.2);g.run('endTour()');wait(g,2);
  assert.equal(playing(g),false);
});

for (const reduced of [false,true]) test('lanterns come on without a beam, near ones first, and the gift stays on the head'+(reduced ? ', without motion too' : ''),async () => {
  const g = await open({reduced});
  finish(g);wait(g,4);
  assert.equal(painted(g,'lantern').length,0);
  wait(g,1.3);
  const some = painted(g,'lantern').length;
  assert.equal(painted(g,'gold-coin').length,0);
  wait(g,3.2);
  const every = painted(g,'lantern').length;
  assert.ok(some>0 && some<every,some+' then '+every);
  assert.equal(every,45);
  wait(g,1.5);
  const [[x, y], ...more] = painted(g,'gold-coin');
  assert.equal(more.length,0,'only the guest with a place for it');
  assert.ok(Math.hypot(x-390,y-85)<30,'on the head of the gull: '+[x,y]);
});

test('the gift moves with the head and is still there after a reload',async () => {
  const entries = new Map(), storage = {getItem: k => entries.get(k) ?? null, setItem: (k, v) => entries.set(k,v)};
  let g = await open({storage});
  finish(g);wait(g,11);
  const spots = new Set();
  for (let i = 0; i < 12; i++) {wait(g,.5);spots.add(painted(g,'gold-coin')[0].map(n => n.toFixed(1)).join())}
  assert.ok(spots.size>5,'it does not hang still in the air');
  g.run('journal.update({found:story.finds.map(f=>f.id),stage:story.tasks.length})');
  g = await open({storage});g.frames(5);
  assert.equal(painted(g,'gold-coin').length,1);assert.equal(painted(g,'lantern').length,45);
});
