const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {replay, start, targets} = require('./harness.cjs');
const {worldFolders} = require('../scripts/worlds.cjs');
const root = path.resolve(__dirname,'..');

test('the shared game never names a world or its characters',() => {
  const names = fs.readdirSync(path.join(root,'scenes')).flatMap(id => [id,id.split('-')[0]]);
  const hotel = ['hotel','pip','fox','sock','pilot','breakfast','croissant'];
  const pattern = new RegExp('\\b('+[...names,...hotel].join('|')+')','i');
  for(const file of fs.readdirSync(path.join(root,'src')).filter(f => f.endsWith('.js') && f!=='icons.js')){
    const code = fs.readFileSync(path.join(root,'src',file),'utf8');
    assert.doesNotMatch(code,pattern,file);
  }
});

test('every shipped world has all the parts the game needs',async () => {
  const g = await start();
  const worlds = g.run('worlds');
  const scene = g.run('world');
  // A folder with only a sketch is a plan, not a world. See scripts/worlds.cjs.
  assert.deepEqual(Array.from(worlds,w => w.id).sort(),worldFolders().sort());
  for(const w of worlds){
    assert.ok(fs.existsSync(path.join(root,'scenes',w.id)),w.id+' matches its folder');
    assert.equal(w.size.width/w.size.height,1.5,'the page layout expects a 3:2 scene');
    for(const file of [...Object.values(w.art),w.postcard.image,w.melody]) assert.ok(fs.existsSync(path.join(root,file)),file);
    assert.ok(w.art.source,'the page background uses the source picture');
    for(const key of ['loading','start','instructions','wholeView','ending','allFound','allThanks']) assert.ok(w.words[key],key);
    for(const key of ['alt','headline','text','download']) assert.ok(w.postcard[key],key);
    for(const key of ['build','drawTag','matches','findAt','reply','gone','opensPostcard']) assert.equal(typeof w[key],'function',key);
    for(const task of w.tasks) assert.ok(task.label && task.clue && task.tip && task.chime.length && w.guests.some(guest => guest[0]===task.pic));
    for(const find of w.finds) assert.ok(w.guests.some(guest => guest[0]===find.reaction),find.id);
    const times = Array.from(w.ending.cues,cue => cue.at);
    assert.deepEqual(times,[...times].sort((a,b) => a-b),'cues play in order');
    assert.ok(w.ending.quietStart<w.ending.duration);
  }
  for(const key of ['draw','fire','quiet','reset','center','findCenter','icon','startExchange','exchangeStage']) assert.equal(typeof scene[key],'function',key);
});

test('a new world plays from first clue to replay without changing the shared game',async () => {
  for(const offline of [false,true]) for(const reduced of [false,true]){
    const entries = new Map([['cozy-hidden-worlds:v1:breadbox-hotel','{"stage":3}']]);
    const storage = {getItem:k => entries.get(k) ?? null, setItem:(k,v) => entries.set(k,v)};
    const open = () => start({world:'pond',width:600,height:400,storage,offline,reduced});
    let g = await open();
    assert.equal(g.run('document.title'),'Cozy Hidden Worlds · Scene 2 · Quiet Pond');
    assert.equal(g.ui.headline.textContent,'Room for one');
    assert.equal(g.ui.photo.src,'pond-card.webp');
    assert.equal(g.ui.tag.title,'Find the frog. Tap for a hint.');
    assert.equal(g.run('state.stage'),0,'the hotel save stays separate');
    g.run('var heard=[];chord=notes=>{heard.push(notes.join())}');
    g.tap(300,200);
    assert.equal(g.ui.bubbleText.textContent,'Mind the boot.');
    g.tap(300,350);
    assert.equal(g.ui.status.textContent,'Found it! The pond thanks you.');
    g.ui.hint.onclick();g.ui.hint.onclick();
    assert.ok(g.run('state.hint')>0);
    g.frames(30);
    const frog = g.run('screen(100,100)');g.tap(frog.x,frog.y);
    assert.match(g.ui.status.textContent,/wants a seat/);
    g.frames(30);
    g = await open();
    assert.equal(g.run('state.stage'),1);
    assert.equal(g.ui.findCount.textContent,'1 / 1');
    g.run('var heard=[];chord=notes=>{heard.push(notes.join())}');
    g.tap(500,300);
    assert.equal(g.ui.tag.title,'Splash');
    g.frames(30);
    assert.equal(g.run('inCard'),true);
    assert.equal(g.run('heard.join()'),reduced?'62,72':'62,70,72');
    replay(g);
    assert.equal(g.run('state.stage'),0);
    assert.equal(entries.get('cozy-hidden-worlds:v1:breadbox-hotel'),'{"stage":3}');
    assert.equal(JSON.parse(entries.get('cozy-hidden-worlds:v1:pond')).postcard,true);
  }
});

test('an unknown world address opens the first world',async () => {
  const g = await start({world:'nowhere'});
  assert.equal(g.run('story.id'),'breadbox-hotel');
  g.tap(...targets[0]);
  assert.equal(g.run('state.stage'),1);
});
