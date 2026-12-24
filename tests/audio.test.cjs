const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start} = require('./harness.cjs');

test('three volume settings are independent and survive offline reload, including zero',async()=>{
  let text;
  const storage={getItem:()=>text,setItem:(_,s)=>{text=s}};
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
