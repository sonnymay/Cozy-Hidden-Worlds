// Cozy Hidden Worlds. Shared input, audio, camera and play loop.
const story = breadboxStory;
const {files, guests:stars} = story;
const journal=openSave(story);
// Two finds already have keyboard stops (camera and teddy). Put the sock
// immediately after the laundry, without changing the list of guest reactions.
const focusables = stars.flatMap(guest => {
  const item = story.finds.find(f => f.reaction===guest[0]);
  if (!item) return [guest];
  const stop = [item.id,item.x,item.y,item.r,item.name];
  return item.addStop ? [guest, stop] : [stop];
});
function focusCenter(entry) {
  const item = story.finds.find(f => f.id===entry[0]);
  return item ? world.findCenter(item) : world.center(entry);
}
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d',{alpha:false}),tag=$('tagcanvas').getContext('2d'),statusNode=$('status');
const createCanvas=(w,h)=>{let cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv};
const audioTrack=new Audio();audioTrack.loop=true;audioTrack.volume=.42;audioTrack.preload='none';
let ac,enabled=journal.data.sound;
function note(pitch=72,len=.45,level=.085,delay=0){
 if(!ac||!enabled)return;
 let at=ac.currentTime+delay;
 for(let [multiple,amount]of [[1,1],[2.002,.18],[3.009,.085]]){
  const osc=ac.createOscillator(),vol=ac.createGain();osc.frequency.value=440*2**((pitch-69)/12)*multiple;
  vol.gain.setValueAtTime(.00001,at);vol.gain.exponentialRampToValueAtTime(level*amount,at+.009);
  vol.gain.exponentialRampToValueAtTime(.00001,at+len/Math.sqrt(multiple));osc.connect(vol).connect(ac.destination);osc.start(at);osc.stop(at+len+.02)
 }
}
function chord(ns){ns.forEach((n,i)=>note(n,1.05,.067,i*.088))}
function tool(el,name,title){$(el).innerHTML=icons[name];$(el).title=title;$(el).setAttribute('aria-label',title)}
function startAudio(){
 try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}
 if(!audioTrack.src)audioTrack.src=files.melody;
 audioTrack.play().catch(()=>{if(!audioTrack.paused)return;enabled=false;updateSound()});
}
function music(){
 enabled=!enabled;
 if(enabled){startAudio();chord([65,69,72])}else audioTrack.pause();
 journal.update({sound:enabled});
 updateSound()
}
function updateSound(){tool('sound',enabled?'Volume2':'VolumeX',enabled?'Mute':'Play music and sound');$('sound').setAttribute('aria-pressed',String(enabled))}
const state={stage:0,delivery:-1,hint:0,hintLevel:0,findHint:null};
let finds, chats, lastClue = null, exchangeView = null, exchangeReply = null;
let world,art={},W=0,H=0,dpr=1,now=0,prev=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,delivered=false,inCard=false,focus=-1,lastHop=-1;
let goal={x:768,y:512,s:1},cam={...goal},fit=1,full=1,toastUntil=0,nextFrame=0,opener=null,lastUI=null;
const limit=(v,a,b)=>Math.max(a,Math.min(b,v)),crop=()=>Math.abs(W/H-1.5)>.05;
let clueTarget=null;
function message(txt,span=2.7,target=null){
 // A newer hint or guest reply takes priority over a pending thank-you.
 exchangeReply=null;
 chats?.hush();
 clueTarget=target;
 statusNode.textContent=txt;statusNode.classList.add('on');placeClue();toastUntil=performance.now()/1000+span;
}
function placeClue(){
 statusNode.classList.toggle('top',!!clueTarget && screen(clueTarget.x,clueTarget.y).y>H*.55);
}
// Guests speak from where they stand. Hints and story clues keep the toast.
function talk(guest){
 const [id]=guest, line=story.reply(guest,delivered,world.sockReturned);
 if(!story.chats[id] || story.gone(id,delivered)){message(line);return}
 exchangeReply=null;
 chats.say(id,line,delivered,now,wander);
}
// Bubbles follow the characters who travel, such as the pilot and the lift.
function wander(id){
 const guest=stars.find(g=>g[0]===id), [x,y]=world.center(guest);
 return [x-guest[1],y-guest[2]];
}
// Screen readers hear every line through the same live region as the toast.
function spoken(id,line,answering){
 statusNode.classList.remove('on');statusNode.textContent=line;
 if(!answering)return;
 const guest=stars.find(g=>g[0]===id);
 if(!paused)world.fire(id,...world.center(guest),now,false);
 note(voice(guest),.65,.05);
}
const voice=guest=>[60,62,64,65,67,69,72,74,76,77][stars.indexOf(guest)%10];
function controlAreas(){
 const frame=$('frame').getBoundingClientRect();
 return ['tag','tools','finds'].map(id=>$(id).getBoundingClientRect()).map(r=>({
  left:r.left-frame.left,right:r.right-frame.left,top:r.top-frame.top,bottom:r.bottom-frame.top}));
}
function constrain(v){
 v.s=limit(v.s,fit,Math.max(fit*2.6,full*1.92));
 const dx=Math.min(768,W/2/v.s),dy=Math.min(512,H/2/v.s);
 v.x=limit(v.x,dx,1536-dx);v.y=limit(v.y,dy,1024-dy)
}
function resize(){
 exchangeView=null;
 clearFindHint();
 const rect=$('frame').getBoundingClientRect();W=rect.width;H=rect.height;
 dpr=Math.min(2,window.devicePixelRatio||1,2304/Math.max(W,H));
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 fit=Math.min(W/1536,H/1024);full=Math.max(W/1536,H/1024);
 goal={x:768,y:512,s:full};cam={...goal};syncZoom()
}
function syncZoom(){
 const mode=goal.s>=full*1.16?'fit':(goal.s<=fit*1.05&&crop()?'in':'near');
 if(mode!==lastUI){tool('zoom',mode==='fit'?'Minimize2':'ZoomIn',mode==='fit'?'See the whole hotel':'Zoom in');lastUI=mode}
}
function zoomAt(f,x=W/2,y=H/2,immediate=false,point=toWorld(x,y)){
 exchangeView=null;
 state.findHint=null;
 let s=limit(f,fit,Math.max(fit*2.6,full*1.92));
 goal={x:point.x-(x-W/2)/s,y:point.y-(y-H/2)/s,s};constrain(goal);
 if(immediate)cam={...goal};syncZoom()
}
function zoom(){if(state.stage===4&&!delivered)return;
 let s=goal.s>=full*1.16?fit:(goal.s<=fit*1.05&&crop()?full:full*1.7);zoomAt(s);if(s>fit*1.12)message('Drag to explore',1.45)}
function toWorld(x,y){return {x:cam.x+(x-W/2)/cam.s,y:cam.y+(y-H/2)/cam.s}}
function screen(x,y){return {x:(x-cam.x)*cam.s+W/2,y:(y-cam.y)*cam.s+H/2}}
function label(){
 $('souvenir').hidden=!journal.data.postcard || state.stage===4;
 let i=delivered?5:state.stage;tag.setTransform(2,0,0,2,0,0);tag.clearRect(0,0,318,154);drawTag(tag,world,i);
 const text=delivered?'View postcard':(state.stage===4?'Breakfast delivery':world.task[i].label+'. Tap for a hint.');
 $('tag').title=text;$('tag').setAttribute('aria-label',text);
 $('tag').classList.remove('flash');void $('tag').offsetWidth;$('tag').classList.add('flash');
 if(delivered)tool('hint','RotateCcw','Play again');else tool('hint','Lightbulb','Hint (H)')
}
// Keep the ring above a bottom checklist, even close to the edge of the art.
function reveal(x,y,s){
 const panel=controlAreas()[2];
 const roomBelow=1024-y-58; // maximum ring radius including its outline
 if(panel.top>H/2 && roomBelow>0)s=Math.max(s,(H-panel.top+5)/roomBelow);
 goal={x,y,s};constrain(goal);
 if(paused)cam={...goal};
 syncZoom();
 message('Look inside the gold ring.',2.5,{x,y});
 chord([69,72]);
}
function hint(){
 exchangeView=null;
 if(delivered){postcard();return}
 if(state.stage>=4)return;
 clearFindHint(true);
 let target=world.task[state.stage];state.hintLevel++;
 if(state.hintLevel===1){message(target.tip+' Ask again for a gold ring.',4.5,target);note(72);return}
 focus=-1;
 state.hint=Math.max(now,.0001);
 reveal(target.x,target.y,Math.max(full,Math.min(.85,fit*1.65),cam.s*.75));
}
// A visual clue borrows the camera until the player finds the object or
// switches clues. A manual pan or zoom takes ownership of the view instead.
function clearFindHint(restoreView=false){
 const previous=state.findHint?.returnTo;
 state.findHint = null;
 lastClue = null;
 if(restoreView && previous){
   goal=previous;
   if(paused) cam={...goal};
   syncZoom();
 }
}
function findClue(item,done){
 if(inCard || (state.stage===4 && !delivered)) return;
 exchangeView=null;
 if(done){message(item.name+' already found.');return}
 state.hint=0;
 focus=-1;
 if(lastClue!==item.id){
   clearFindHint(true);
   lastClue=item.id;
   message(item.name+' · '+item.hint+' Tap again to see it.',4.5,item);
   note(72);
   return;
 }
 const [x,y]=world.findCenter(item);
 const returnTo=state.findHint?.returnTo || {...goal};
 state.findHint={item,start:now,returnTo};
 reveal(x,y,Math.max(full,fit*1.65));
}
// A phone or a zoomed-in view can crop out the other room. Temporarily
// frame both rooms without changing the player's chosen camera position.
function showExchange(item){
 world.startExchange(item.id);
 if(paused)return;
 const {x,y,width,height}=item.exchange.view;
 if(Math.abs(goal.x-x)+width/2<=W/(2*goal.s) &&
    Math.abs(goal.y-y)+height/2<=H/(2*goal.s))return;
 exchangeView={x,y,s:Math.min(goal.s,W/width,H/height)};
 constrain(exchangeView);
}
function collectFind(item,x,y){
 const first=finds.collect(item);
 if(lastClue===item.id) clearFindHint(true);
 if(item.exchange){
   if(first) showExchange(item);
 }else if(!paused)world.fire(item.reaction,x,y,now,first);
 if(first){
   const complete=finds.complete;
   if(!item.exchange||!paused)chord(complete?[65,69,72,77]:[72,76]);
   if(item.exchange){
     const prefix=complete?'All three found! ':'';
     message(prefix+(paused?item.exchange.thanks:item.exchange.launch),3.6);
     if(!paused)exchangeReply=item.exchange.thanks;
   }else message(complete?'All three found! The hotel thanks you.':item.name+' found!',complete?3.6:2.2,world.task[state.stage]);
 }else{
   const guest=stars.find(g=>g[0]===item.reaction);
   talk(guest);
 }
}
function nearest(x,y){
 let score=Infinity,best=null;
 for(const item of stars){const [gx,gy]=world.center(item);let d=Math.hypot(x-gx,y-gy);if(d<item[3]+8&&d<score){score=d;best=item}}
 return best
}
function activate(x,y){
 if(inCard||!world)return;
 if(state.stage===4&&!delivered)return;
 exchangeView=null;
 if(delivered&&x>60&&x<302&&y>404&&y<578){postcard();return}
 const match=story.findAt(x,y,cam.s,world.findCenter,world.exchange.pilot);
 if(match){collectFind(match,x,y);return}
 const target=story.matches(state.stage,x,y,cam.s);
 let item=nearest(x,y);
 if(target){
  clearFindHint();
  let id=state.stage,k=world.task[id].pic;
  world.fire(k,x,y,now,true);chord([[72,76,79],[65,69,72],[69,72,77],[79,84]][id]);state.stage++;
  journal.update({stage:state.stage});
  state.hint=0;state.hintLevel=0;focus=-1;
  if(state.stage===4){
   exchangeReply=null;chats.hush();
   finds.hidden=true;
   state.delivery=now;lastHop=-1;statusNode.classList.remove('on');$('hint').hidden=true;
   if(paused)state.delivery=now-4.38;
  }else{
   message(world.task[state.stage].clue,2.9,world.task[state.stage]);
   if(goal.s>full*1.01){goal.s=full;constrain(goal);syncZoom()}
  }
  label();return
 }
 if(item){
  const [k]=item;world.fire(k,x,y,now,false);
  if(k==='bell')chord([79,84]);else if(k==='kittens')chord([76,72,69]);else if(k==='duck'||k==='bath'){note(74,.17,.044);note(81,.16,.041,.085)}
  else note(voice(item),.65,.065);
  talk(item)
 }else{world.fire('',x,y,now,false);note(65,.41,.028)}
}
function finish(){
 delivered=true;state.hint=0;$('hint').hidden=false;label();postcard()
}
// While the postcard is open, Tab stays on its buttons.
function trapTab(e){
 const stops=['save','again','explore'].map($), at=stops.indexOf(document.activeElement);
 const next=e.shiftKey?(at<1?stops.length-1:at-1):(at+1)%stops.length;
 e.preventDefault();stops[next].focus();
}
function postcard(){
 opener=[$('tag'),$('hint'),$('souvenir')].find(el=>el===document.activeElement)||canvas;canvas.inert=true;
 exchangeView=null;exchangeReply=null;
 clearFindHint();finds.hidden=true;chats.hush();
 $('keeper').classList.add('open');$('game').setAttribute('aria-hidden','true');$('tag').inert=true;$('tools').inert=true;inCard=true;$('explore').focus({preventScroll:true});
}
function back(recenter=delivered){
 const returnTo=inCard?opener:null;canvas.inert=false;
 finds.hidden=false;
 $('keeper').classList.remove('open');$('game').removeAttribute('aria-hidden');$('tag').inert=false;$('tools').inert=false;inCard=false;
 if(recenter){goal={x:768,y:512,s:full};syncZoom();focus=-1}
 returnTo?.focus({preventScroll:true});
}
function reset(){
 exchangeView=null;exchangeReply=null;
 clearFindHint();finds.reset();chats.reset();
 journal.update({stage:0,found:[]});
 back(true);delivered=false;state.stage=0;state.delivery=-1;state.hint=0;state.hintLevel=0;world.reset();label();statusNode.classList.remove('on');note(65);
}
function toggleMotion(){
 if(paused&&exchangeView){exchangeView=null;cam={...goal}}
 world.quiet(paused);tool('motion',paused?'Play':'Pause',paused?'Resume motion':'Pause motion');
 if(paused&&state.stage===4&&!delivered)state.delivery=now-4.38
}
function draw(ms){
 requestAnimationFrame(draw);
 // Draw at most 60 times a second on average. The deadline moves in fixed steps
 // and allows for timer jitter, so a 60 Hz screen never skips every other frame.
 if(ms<nextFrame-2)return;
 nextFrame=Math.max(nextFrame,ms-1000/60)+1000/60;
 const dt=prev?limit((ms-prev)/1000,0,.1):0;prev=ms;
 if(inCard)return;now+=dt;
 if(ms*.001>=toastUntil){
  statusNode.classList.remove('on');
  if(journal.notice && $('bubble').hidden && !exchangeReply){
   message(journal.notice,5);journal.notice='';
  }
 }
 if(state.stage===4&&!delivered){
  const d=now-state.delivery,g=world.hopState(d);
  if(!paused&&d<4.33){goal.s=full;goal.x=g.x;goal.y=512;constrain(goal);
   let n=Math.floor((d-.28)/.45);
   if(n>=0&&n!==lastHop){lastHop=n;note(48+7*(n%2),.19,.043)}}
  if(d>=4.33&&lastHop!==20){chord([69,72,77,81]);lastHop=20}
  if(d>=5.57){finish();return}
 }
 if(exchangeView&&world.exchange.phase==='home')exchangeView=null;
 const view=exchangeView||goal;
 const k=paused?1:1-Math.exp(-10*dt);for(const p of ['s','x','y'])cam[p]+=(view[p]-cam[p])*k;constrain(cam);
 if(clueTarget && statusNode.classList.contains('on'))placeClue();
 ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle='#583c2d';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.setTransform(cam.s*dpr,0,0,cam.s*dpr,(W/2-cam.x*cam.s)*dpr,(H/2-cam.y*cam.s)*dpr);
 world.draw(ctx,now,state);
 chats.update(now);
 if(exchangeReply && world.sockReturned)message(exchangeReply,2.8);
 if(focus!==-1){
  const obj=focusables[focus], [gx,gy]=focusCenter(obj);ctx.strokeStyle='#ffee86';ctx.lineWidth=4/cam.s;ctx.shadowColor='#734b20';ctx.shadowBlur=5;ctx.beginPath();ctx.arc(gx,gy,Math.min(68,obj[3]),0,2*Math.PI);ctx.stroke();ctx.shadowBlur=0
 }
}
const points=new Map();let drag,pinch;
function local(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function two(){let [a,b]=points.values();return {d:Math.hypot(b.x-a.x,b.y-a.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function listen(){
 // A remembered sound preference still requires a gesture to start playback.
 if(enabled){
  const resume=e=>{
   if(enabled && !audioTrack.src && !e.target.closest?.('#sound') && e.key?.toLowerCase()!=='m')startAudio();
  };
  for(const event of ['pointerup','keydown'])document.addEventListener(event,resume,{capture:true,once:true});
 }
 $('motion').onclick=()=>{paused=!paused;toggleMotion();journal.update({paused})};$('sound').onclick=music;
 $('zoom').onclick=zoom;$('tag').onclick=hint;$('hint').onclick=()=>delivered?reset():hint();
 $('souvenir').onclick=postcard;
 $('explore').onclick=()=>{back();message(delivered?'Tap any guest. The tag opens your photo.':world.task[state.stage].clue,3.2,world.task[state.stage])};
 $('again').onclick=reset;$('keeper').onclick=e=>{if(e.target===$('keeper'))back()};
 $('save').onclick=()=>{const a=document.createElement('a');a.href=files.postcard;a.download='Pip-and-Fox.webp';a.click()};
 canvas.addEventListener('pointerdown',e=>{
  if(e.button>0)return;
  focus=-1;canvas.setPointerCapture(e.pointerId);let p=local(e);points.set(e.pointerId,p);
  if(points.size===1)drag={...p,moved:false};
  if(points.size===2){pinch=two();drag.moved=true}
 });
 canvas.addEventListener('pointermove',e=>{
  const p=local(e);
  if(!points.has(e.pointerId))return;
  points.set(e.pointerId,p);
  if(points.size===2&&pinch){let v=two();zoomAt(cam.s*v.d/Math.max(.1,pinch.d),v.x,v.y,true,toWorld(pinch.x,pinch.y));pinch=v;drag.moved=true;return}
  if(points.size!==1||!drag)return;
  let dx=p.x-drag.x,dy=p.y-drag.y;
  // A tap during a hint must not leave the camera halfway to the target.
  if(!drag.moved && Math.hypot(dx,dy)<=6)return;
  if(!drag.moved){drag.moved=true;drag.cx=cam.x;drag.cy=cam.y;goal={...cam}}
  exchangeView=null;
  state.findHint=null;
  canvas.classList.add('panning');goal.x=drag.cx-dx/cam.s;goal.y=drag.cy-dy/cam.s;constrain(goal);cam={...goal}
 });
 function up(e){
  if(!points.has(e.pointerId))return;
  let p=local(e),q=toWorld(p.x,p.y);points.delete(e.pointerId);
  if(points.size===0){
   if(e.type==='pointerup'&&drag&&!drag.moved&&Math.hypot(p.x-drag.x,p.y-drag.y)<7)activate(q.x,q.y);
   drag=null;pinch=null;canvas.classList.remove('panning')
  }else if(points.size===1){let a=points.values().next().value;drag={...a,moved:true,cx:cam.x,cy:cam.y}}
 }
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 canvas.addEventListener('wheel',e=>{e.preventDefault();let p=local(e);zoomAt(cam.s*Math.exp(-.0018*e.deltaY),p.x,p.y,true)},{passive:false});
 window.addEventListener('keydown',e=>{
  if(inCard){if(e.key==='Escape')back();else if(e.key==='Tab')trapTab(e);return}
  if(e.ctrlKey || e.metaKey || e.altKey)return;
  const key=e.key.toLowerCase();
  if(key==='h')hint();else if(key==='m')music();else if(key==='z')zoom();
  if(document.activeElement!==canvas)return;
  if(key==='tab'||key.startsWith('arrow')){state.findHint=null;exchangeView=null}
  if(key==='tab'&&!(focus===focusables.length-1&&!e.shiftKey)&&!(focus<1&&e.shiftKey)){
   e.preventDefault();focus=(focus+(e.shiftKey?-1:1)+focusables.length)%focusables.length;
   const [x,y]=focusCenter(focusables[focus]), name=focusables[focus][4];goal.x=x;goal.y=y;constrain(goal);message(name,1.7);
  }else if(key==='tab')focus=-1;
  if((key==='enter'||key===' ')&&focus!==-1){e.preventDefault();activate(...focusCenter(focusables[focus]))}
  if(key.startsWith('arrow')){goal.x+=({arrowleft:-130,arrowright:130}[key]||0)/cam.s;goal.y+=({arrowup:-130,arrowdown:130}[key]||0)/cam.s;constrain(goal)}
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)audioTrack.pause();else if(enabled&&audioTrack.src)audioTrack.play().catch(()=>{})});
 window.addEventListener('resize',resize)
}
async function init(){
 tool('save','Download','Save the postcard');
 updateSound();
 await Promise.all(['source','clean','postcard','pip'].map(async k=>{let img=new Image();img.src=files[k];await img.decode();art[k]=img}));
 // Some browsers restrict local fonts under file URLs. The game can use fallback fonts.
 await Promise.allSettled([document.fonts.load('bold 40px Caveat'),document.fonts.load('bold 15px Nunito')]);
 world=Breadbox(art,createCanvas,Path2D,story.tasks);
 const saved=journal.data;
 state.stage=saved.stage;
 delivered=state.stage===story.tasks.length;
 if(delivered)state.delivery=-6; // Render the completed breakfast without replaying the hops.
 paused=paused || saved.paused;
 for(const id of saved.found)world.startExchange(id,true);
 finds=createFinds(story.finds,world,findClue,journal);
 chats=createChats(story.chats,{screen,size:()=>({width:W,height:H}),controls:controlAreas,spoken});
 resize();toggleMotion();label();listen();
 $('mat').style.backgroundImage='url('+files.source+')';$('photo').src=$('thumbnail').src=files.postcard;
 $('loading').hidden=true;requestAnimationFrame(draw);
 if(delivered)message('Welcome back! Tap the tag for your postcard.',4);
 else if(state.stage || saved.found.length)message('Welcome back! '+world.task[state.stage].clue,4,world.task[state.stage]);
 else if(crop())message('Drag to explore. Tap Pip to begin.',4.5)
}
init().catch(e=>{console.error(e);$('loading').querySelector('small').textContent='Open in a browser to play.'});
