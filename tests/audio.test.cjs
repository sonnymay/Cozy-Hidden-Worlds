const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, memory} = require('./harness.cjs');

test('three volume settings are independent and survive offline reload, including zero',async()=>{
  const storage=memory();
  const g=await start({storage});
  g.ui.sound.onclick();
  assert.equal(g.ui.mixer.hidden,false);
  for(const [kind,value] of [['room',28],['music',0],['effects',43]]){
    const slider=g.ui[kind+'Level'];
    slider.value=String(value);slider.oninput();
    assert.equal(g.ui[kind+'Value'].textContent,value+'%');
  }
  const reload=await start({storage,offline:true});
  assert.equal(reload.run('audioTrack.muted'),true);
  assert.equal(reload.run('mixer.effects'),.43);
  assert.equal(reload.ui.roomLevel.value,'28');
  assert.ok(!reload.run('audioTrack.src'));
  reload.handlers.keydown({key:'v'});
  assert.equal(reload.run('document.activeElement.id'),'musicLevel');
  reload.handlers.keydown({key:'Escape'});
  assert.equal(reload.ui.mixer.hidden,true);
});

test('music rotates, room changes play once and mute and pause silence the room',async()=>{
  const g=await start();
  g.run(`const clips=[]; Audio.prototype.play=function(){this.paused=false;clips.push(this.src);return Promise.resolve()};
    Audio.prototype.pause=function(){this.paused=true}`);
  g.tap(100,180);
  assert.equal(g.run('clips.length'),0);
  g.ui.sound.onclick();
  g.run('audioTrack.onended();audioTrack.onended()');
  g.tap(100,180);g.tap(110,175);g.tap(154,463);g.tap(422,740);
  assert.deepEqual(Array.from(g.run('clips'),p=>p.split('/').pop()),
    ['melody.mp3','morning.mp3','melody.mp3','sparrows.mp3','clock.mp3','oven.mp3']);
  g.ui.motion.onclick();g.tap(154,463);
  g.ui.motion.onclick();g.ui.sound.onclick();g.tap(154,463);
  assert.equal(g.run('clips.length'),6);
  const other=await start({world:'pond'});
  assert.equal(other.ui.roomRow.hidden,true);
  assert.equal(other.run('audioTrack.loop'),true);
});

// Capture the actual mono samples and their volume, leaving the older chimes
// out of the recording. Tests decide when the short sound has ended.
function recordOpenings(g) {
  const plays=[];
  g.run('note=()=>{}');
  g.run('window').AudioContext=class {
    destination={};
    resume() {}
    createGain() {return {gain:{},connect(to){this.output=to}}}
    createBuffer(channels,length,sampleRate) {
      assert.equal(channels,1);
      const samples=new Float32Array(length);
      return {samples,sampleRate,getChannelData:()=>samples};
    }
    createBufferSource() {
      return {
        connect(to){this.volume=to},
        start(){plays.push(this)},
        stop(){this.stopped=true}
      };
    }
  };
  g.ui.sound.onclick();
  return plays;
}

test('all twelve covers and three repeatable jokes use the sound of their material',async()=>{
  const g=await start(), plays=recordOpenings(g);
  const materials={
    knock:['blankets','letter','star','key','roll','macaron'],
    rustle:['mail','yarn','bee','moon','shell','quill'],
    pop:['flour','butterfly','tea']
  };
  const sounds=new Map();
  for(const item of g.run('[...surprises,...story.finds.filter(f=>f.cover)]')){
    const before=plays.length;
    g.tap(item.x,item.y);
    assert.equal(plays.length,before+1,item.id);
    const source=plays.at(-1), kind=item.cover?.sound||item.sound;
    assert.ok(materials[kind]?.includes(item.id),item.id);
    assert.equal(source.volume.output,g.run('ac.destination'));
    if(sounds.has(kind))assert.equal(source.buffer,sounds.get(kind));
    sounds.set(kind,source.buffer);
    g.tap(item.x,item.y);
    assert.equal(plays.length,before+1,'no overlapping sound on a double tap');
    source.onended();
  }
  assert.equal(plays.length,15);
  assert.equal(g.ui.findCount.textContent,'12 / 15');
  assert.deepEqual([...sounds.keys()].sort(),['knock','pop','rustle']);
  assert.equal(new Set(sounds.values()).size,3);
  for(const {samples,sampleRate} of sounds.values()){
    assert.ok(samples.length/sampleRate<=.2);
    assert.ok(Math.abs(samples[0])+Math.abs(samples.at(-1))<1e-6);
    const rms=Math.sqrt(samples.reduce((sum,s)=>sum+s*s,0)/samples.length);
    assert.ok(rms>.005 && rms<.03,'audible samples with a gentle level');
  }
});

test('opening sounds follow Effects independently of Rooms and Music, mute and pause',async()=>{
  const g=await start({fixedVolume:true}), plays=recordOpenings(g);
  function set(input,value){input.value=String(value);input.oninput()}
  set(g.ui.musicLevel,0);
  set(g.ui.roomLevel,0);
  set(g.ui.effectsLevel,40);
  const chest=()=>g.tap(709,295);
  chest();
  assert.equal(plays[0].volume.gain.value,.4);
  set(g.ui.effectsLevel,0);
  assert.equal(plays[0].volume.gain.value,0);
  plays[0].onended();
  chest();
  g.tap(214,285);
  assert.equal(plays.length,1);
  assert.equal(g.ui.findCount.textContent,'1 / 15');
  set(g.ui.effectsLevel,72);
  chest();
  assert.equal(plays[1].volume.gain.value,.72);
  g.ui.sound.onclick();
  assert.ok(plays[1].stopped);
  chest();
  assert.equal(plays.length,2);
  g.ui.sound.onclick();
  chest();
  g.ui.motion.onclick();
  assert.ok(plays[2].stopped);
  chest();
  g.tap(804,283);
  assert.equal(plays.length,3);
  assert.equal(g.ui.findCount.textContent,'2 / 15');
});

test('restored openings, hints and uncovered prizes skip the opening effect',async()=>{
  const storage=memory(JSON.stringify({opened:['letter'],found:['key']}));
  const g=await start({storage}), plays=recordOpenings(g);
  g.ui.findNext.onclick();
  g.ui.findItems.children[3].onclick();
  g.tap(214,285);
  g.tap(714,166);
  assert.equal(g.ui.findCount.textContent,'3 / 15');
  assert.equal(plays.length,0);
  g.tap(804,283);
  assert.equal(plays.length,1);
});

test('offline keyboard openings stay quiet with reduced motion and work on resume',async()=>{
  const g=await start({width:390,height:844,offline:true,reduced:true}), plays=recordOpenings(g);
  const key=key=>g.handlers.keydown({key,preventDefault(){}});
  g.ui.game.focus();
  for(let i=0;i<g.run('focusables.length');i++){
    key('Tab');
    if(g.run('focusables[focus][0]')==='letter')key('Enter');
    if(g.run('focusables[focus][0]')==='mail')break;
  }
  key(' ');
  assert.match(g.ui.status.textContent,/Express delivery/);
  assert.equal(g.ui.findCount.textContent,'1 / 15');
  assert.equal(plays.length,0);
  g.ui.motion.onclick();
  key('Enter');
  assert.equal(plays.length,1);
});
