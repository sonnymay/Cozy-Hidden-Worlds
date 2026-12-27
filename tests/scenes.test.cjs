const {test} = require('node:test');
const assert = require('node:assert/strict');
const {check, load} = require('../scripts/check.cjs');
const {bundle} = require('../scripts/build.cjs');
const {start, replay, memory} = require('./harness.cjs');
const hotelSlot = 'cozy-hidden-worlds:v1:breadbox-hotel', cornerSlot = 'cozy-hidden-worlds:v1:noodle-corner';
const shared = 'cozy-hidden-worlds:settings:v1';
const boat = options => start({world:'noodle-corner',...options});

test('every data scene passes the checker, and the checker notices mistakes',() => {
  assert.deepEqual(check().problems,[]);
  const spoil = change => {const all = load();change(all.scenes.find(s => s.pieces.some(p => p.layers==='floating-market/noodle-boat')),all.sets['floating-market/noodle-boat']);return check(all).problems.join()};
  assert.match(spoil(s => {s.pieces[0].finds[0].thanks = 'x'.repeat(60)}),/longer than/);
  assert.match(spoil(s => {s.pieces[0].moves.tug.steps[0].layers = ['gosling']}),/missing layer: gosling/);
  assert.match(spoil((s,set) => {set.layers[3].width++}),/not the listed size/);
  assert.match(spoil(s => {s.tasks[0].find = 'cat'}),/nobody is called cat/);
  assert.match(spoil(s => {s.pieces[0].finds[1].x = s.pieces[0].finds[0].x;s.pieces[0].finds[1].y = s.pieces[0].finds[0].y}),/overlap/);
});

test('the test corner plays from first clue to photo from data alone',async () => {
  for(const reduced of [false,true]) for(const width of [390,1536]){
    const storage = memory(), g = await boat({storage,reduced,width,height:width===390?664:1024});
    const go = id => {const [x,y] = g.run(`(()=>{const f=[...story.finds,...story.tasks.map(t=>({...t,id:t.pic}))].find(f=>f.id==='${id}');goal={x:f.x,y:f.y,s:full};constrain(goal);cam={...goal};const p=screen(f.x,f.y);return [p.x,p.y]})()`);g.tap(x,y);};
    for(const [i,[id,line]] of [['egg','Sunny side soup!'],['shrimp','I was saving that.'],['chili','Careful. It bites!']].entries()){
      go(id);g.frames(6);
      assert.equal(g.ui.findCount.textContent,i+1+' / 3');
      // The words go to the clue bar when the speaker is out of view.
      if(i<2) assert.equal(g.ui.bubble.hidden?g.ui.status.textContent:g.ui.bubbleText.textContent,line);
      g.frames(100);
    }
    go('otter');
    assert.equal(g.ui.status.textContent,'Hey! Who has my noodle?');
    g.frames(30);
    go('goose');
    g.frames(110);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.ui.headline.textContent,'One long noodle');
    replay(g);
    assert.equal(g.run('state.stage'),0);
    assert.equal(g.ui.findCount.textContent,'0 / 3');
  }
});

test('moving a piece moves everybody, every find and every speech bubble with it',async () => {
  const g = await boat();
  g.run(`{const data={};addScene=(old=>d=>old(d))(addScene)}
    layerSets.copy=layerSets['floating-market/noodle-boat'];
    addScene({id:'moved',scene:9,title:'Moved',size:{width:2304,height:1536},words:{},places:[],postcard:{},
      tasks:[{find:'cook'}],ending:{duration:2},
      pieces:[{id:'b',layers:'copy',x:600,y:900,scale:.12,moves:{},finds:[{id:'bun',x:1000,y:500,r:100,reaction:'cook'}],
        characters:[{id:'cook',name:'Cook',x:1180,y:640,r:470,above:[1200,170],below:[1200,900],says:['Hi']}]}]});
    var moved=worlds.find(w=>w.id==='moved')`);
  const at = code => JSON.parse(g.run(`JSON.stringify(${code}.map(n=>Math.round(n*10)/10))`));
  assert.deepEqual(at('moved.guests[0].slice(1,4)'),[741.6,976.8,56.4]);
  assert.deepEqual(at('[moved.finds[0].x,moved.finds[0].y,moved.finds[0].r]'),[720,960,12]);
  assert.deepEqual(at('moved.chats.cook.top'),[744,920.4]);
  assert.equal(g.run('moved.matches(0,741.6,976.8)'),true);
});

test('taps play short moves that finish, toys stay silent and still mode holds still',async () => {
  for(const reduced of [false,true]){
    const g = await boat({reduced});
    g.frames(520);
    const clue = g.ui.status.textContent;
    for(const toy of g.run('story.toys')){
      g.tap(toy.id==='pot'?770:toy.x,toy.id==='pot'?655:560);
      assert.equal(g.run(`world.toyActive('${toy.id}')`),true,toy.id);
      assert.equal(g.ui.bubble.hidden,true);
      assert.equal(g.ui.status.textContent,clue);
      g.frames(50);
      assert.equal(g.run(`world.toyActive('${toy.id}')`),false);
    }
    const turned = `(()=>{let n=0;const c=new Proxy({},{get:(o,k)=>k==='rotate'?a=>{if(a)n++}:()=>{},set:()=>true});world.draw(c,now,state);return n})()`;
    assert.equal(g.run(turned)>0,!reduced);
  }
});

test('each build holds exactly one world, with all of its pictures',() => {
  const game = bundle(), market = bundle('floating-market');
  assert.doesNotMatch(game,/FloatingMarket|scenes\/floating-market/);
  assert.doesNotMatch(market,/function Breadbox\(/);
  for(const html of [game,market]){
    assert.doesNotMatch(html,/<script src=/);
    assert.doesNotMatch(html,/addScene\(\{\n/,'the worked example is never shipped');
    assert.doesNotMatch(html,/['"]scenes\/[\w/.-]+\.(webp|mp3)['"]/,'nothing left to download');
  }
});

test('the second world remembers volume, motion and lessons from an old hotel save',async () => {
  const old = {stage:3,found:['sock','moon'],opened:['key'],postcard:true,group:false,folded:true,paused:true,sound:true,invited:true,taught:['clue','ring','goal'],music:35,room:0,effects:60};
  const storage = memory(JSON.stringify(old));
  const settings = '[enabled,paused,journal.data.folded,journal.data.invited,journal.data.taught.join(),journal.data.music,journal.data.room,journal.data.effects].join("|")';
  const expected = 'true|true|true|true|clue,ring,goal|35|0|60';
  let g = await boat({storage});
  assert.equal(g.run(settings),expected);
  assert.equal(g.run('state.stage'),0,'progress is not shared');
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  assert.equal(storage.entries.size,1,'looking changes nothing');
  // Change one setting in the new world. The hotel's own save is left alone.
  const slider = g.ui.musicLevel;slider.value = '20';slider.oninput();
  assert.equal(storage.getItem(hotelSlot),JSON.stringify(old));
  g = await start({storage});
  assert.equal(g.run(settings),expected.replace('35','20'));
  assert.equal(g.run('state.stage'),3);
  assert.equal(g.ui.findCount.textContent,'2 / 15');
  assert.deepEqual(Array.from(g.run('journal.data.opened')),['key']);
  assert.equal(g.run('journal.data.postcard'),true);
  // The next save splits progress from settings and loses nothing.
  g.run("journal.update({})");
  assert.deepEqual(JSON.parse(storage.getItem(hotelSlot)),{stage:3,found:['sock','moon'],opened:['key'],postcard:true,group:false});
  assert.equal(JSON.parse(storage.getItem(shared)).music,20);
  assert.equal(JSON.parse(storage.getItem(cornerSlot)).stage,0);
});

test('the oldest quiet volumes are raised once, and a broken world save keeps its settings',async () => {
  const storage = memory('{"stage":1,"music":42,"room":60}');
  let g = await start({storage});
  assert.equal(g.run('journal.data.music'),100);
  g.run('journal.update({})');
  for(let i=0;i<2;i++){g = await start({storage});g.run('journal.update({})')}
  assert.equal(g.run('journal.data.music'),100);
  assert.equal(g.run('state.stage'),1);
  storage.setItem(hotelSlot,'{broken');
  storage.setItem(shared,JSON.stringify({...JSON.parse(storage.getItem(shared)),music:15}));
  g = await start({storage});
  assert.equal(g.run('journal.data.music'),15);
  storage.setItem(shared,'{broken');
  assert.equal((await start({storage})).run('journal.data.music'),80,'unreadable settings start fresh');
});
