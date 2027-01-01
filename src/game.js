// Cozy Hidden Worlds. Shared input, audio, camera and play loop.
// Everything about one world comes from its definition. See worlds.js.
const story = chooseWorld(window.location?.search);
const {guests:stars, words, ending} = story;
const {width:WW, height:WH} = story.size, middle = {x:WW/2,y:WH/2};
const journal=openSave(story,worlds);
// A find usually takes the keyboard stop of the guest who holds it. Finds marked
// addStop get their own, just after that guest.
const surprises = story.surprises || [];
const focusables = stars.flatMap(guest => {
  const items = story.finds.filter(f => f.reaction===guest[0]);
  const stops = items.map(f=>[f.id,f.x,f.y,f.r,f.name]);
  return items.every(f=>f.addStop) ? [guest,...stops] : stops;
}).concat(surprises.map(s=>[s.id,s.x,s.y,s.r,s.name]));
function focusCenter(entry) {
  const item = story.finds.find(f => f.id===entry[0]);
  return item ? world.findCenter(item) : world.center(entry);
}
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d',{alpha:false}),tag=$('tagcanvas').getContext('2d'),statusNode=$('status');
const createCanvas=(w,h)=>{let cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv};
const audioTrack=new Audio(), mixer=createMixer(story,journal,audioTrack,music);
let ac,enabled=journal.data.sound;
function note(pitch=72,len=.45,level=.085,delay=0){
 if(!ac||!enabled||!mixer.effects)return;
 level*=mixer.effects;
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
 if(!audioTrack.src)audioTrack.src=story.melody;
 audioTrack.play().catch(()=>{if(!audioTrack.paused||document.hidden)return;enabled=false;journal.update({sound:false});updateSound()});
}
function music(){
 enabled=!enabled;
 if(enabled){startAudio();chord([65,69,72])}else audioTrack.pause();
 journal.update({sound:enabled});
 updateSound()
}
function updateSound(){
 mixer.power(enabled);
 tool('sound',enabled?'Volume2':'VolumeX',enabled?'Mute and adjust volumes (V)':'Play music and adjust volumes (V)');
 $('sound').setAttribute('aria-pressed',String(enabled))
}
const state={stage:0,endingAt:-1,hint:0,hintLevel:0,findHint:null};
let finds, chats, lastClue = null, exchangeView = null, exchangeReply = null, justFound = null, holdUntil = 0;
let findNote = null, storyNote = null, clueShown = '', clued = new Set(); // The clue that is waiting, and what it says now.
const RING='Look inside the gold ring.', ringRadius=58; // Includes the outline.
// Explain a second tap once. After that the player knows.
function once(id,text){
 if(journal.data.taught.includes(id))return '';
 journal.update({taught:[...journal.data.taught,id]});
 return ' '+text;
}
let world,art={},W=0,H=0,dpr=1,now=0,prev=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,delivered=false,inCard=false,focus=-1,nextCue=0;
let goal={...middle,s:1},cam={...goal},fit=1,full=1,normal=1,closest=2,tour=null,partyFree=false,tripHome=null,toastUntil=0,nextFrame=0,opener=null,lastUI=null;
const limit=(v,a,b)=>Math.max(a,Math.min(b,v)),crop=()=>Math.abs(W/H-WW/WH)>.05 || vast;
// Guests are the same size on screen in every world. A world wider than this
// opens close to them and is seen whole only from far away.
const PAGE={width:1536,height:1024}, vast=WW>PAGE.width*1.05;
// On a tall phone the first goal may lie outside the middle of the picture.
const home=()=>{
 const fresh=!state.stage && !delivered && !journal.data.found.length;
 const {x,y}=vast?(fresh&&story.arrival)||story.tasks[state.stage]||story.tasks[0]:fresh&&crop()?story.tasks[0]:middle;
 return {x,y,s:normal};
};
const inEnding=()=>state.stage===story.tasks.length&&!delivered;
function play({chord:tones,notes=[]}){if(tones)chord(tones);notes.forEach(n=>note(...n))}
let clueTarget=null, lowerClueTop=0;
function message(txt,span=2.7,target=null){
 // A newer hint or guest reply takes priority over a pending thank-you.
 exchangeReply=null;
 chats?.hush();
 clueTarget=target;clueShown=span===Infinity?txt:'';
 statusNode.classList.toggle('clue',!!clueShown);
 statusNode.textContent=txt;statusNode.classList.add('on');placeClue(true);toastUntil=performance.now()/1000+span;
}
// A clue waits on screen until its object is found or the player taps it away.
// Short messages and speech may borrow its place, then it comes back.
function quietToast(){
 clueShown='';toastUntil=0;statusNode.classList.remove('on','clue');
}
function clueText(){
 const clue=findNote||storyNote;
 if(!clue)return '';
 return clue.ring && (clue===findNote?state.findHint:state.hint)?clue.ring:clue.text;
}
function showClue(){
 const text=clueText();
 if(!text)return;
 message(text,Infinity,(findNote||storyNote).target);
}
function dismissClue(){
 if(!clueShown)return false;
 clearFindHint();
 storyNote=null;state.hint=0;state.hintLevel=0;
 clueShown='';toastUntil=0;statusNode.classList.remove('on','clue');
 return true;
}
function storyClue(){
 const task=story.tasks[state.stage];
 storyNote={text:task.clue,target:task};
}
// Measure the lower position after the text wraps above the picture list.
// While the camera moves, only the target and the ring change.
function placeClue(measure=false){
 if(measure && clueTarget){
  statusNode.classList.remove('top');
  lowerClueTop=statusNode.offsetTop ?? H;
 }
 const edge=Math.min(H-Math.max(80,H*.12),lowerClueTop-Math.max(24,ringRadius*cam.s));
 statusNode.classList.toggle('top',!!clueTarget && screen(clueTarget.x,clueTarget.y).y>edge);
}
// While the player looks for a find, a guest may help instead of making small talk.
function helpLine(id){
 const sought=findNote?.id;
 if(!sought || journal.data.opened.includes(sought) || story.gone(id,delivered))return null;
 return story.help?.(id,sought);
}
// Guests speak from where they stand. Hints and story clues keep the toast.
function talk(guest){
 const [id]=guest, line=helpLine(id) || story.reply(guest,delivered,world);
 if(!line)return; // Some guests are funny without a word.
 if(!story.chats[id] || story.gone(id,delivered)){message(line);return}
 exchangeReply=null;
 chats.say(id,line,delivered,now,wander);
}
// Bubbles follow the characters who travel around the scene.
function wander(id){
 const guest=stars.find(g=>g[0]===id), [x,y]=world.center(guest);
 return [x-guest[1],y-guest[2]];
}
// Screen readers hear every line through the same live region as the toast.
function spoken(id,line,answering){
 statusNode.classList.remove('on','clue');statusNode.textContent=line;
 clueShown='';toastUntil=0;
 if(!answering)return;
 const guest=stars.find(g=>g[0]===id);
 if(!paused)world.fire(id,...world.center(guest),now,false);
 note(voice(guest),.65,.05);
}
const voice=guest=>[60,62,64,65,67,69,72,74,76,77][stars.indexOf(guest)%10];
function controlAreas(){
 const frame=$('frame').getBoundingClientRect();
 return ['tag','tools','finds','invite'].map(id=>$(id).getBoundingClientRect()).map(r=>({
  left:r.left-frame.left,right:r.right-frame.left,top:r.top-frame.top,bottom:r.bottom-frame.top}));
}
// A place at the very top may have a little more sky, so the buttons do not cover it.
// It comes with the zoom. The whole picture has none.
const skyAt=s=>story.sky?story.sky.height*limit((s-full)/(normal-full||1),0,1):0;
function constrain(v){
 v.s=limit(v.s,fit,closest);
 const dx=Math.min(middle.x,W/2/v.s),dy=Math.min(middle.y,H/2/v.s);
 v.x=limit(v.x,dx,WW-dx);v.y=limit(v.y,dy-skyAt(v.s),WH-dy)
}
let resized=false;
function resize(){
 exchangeView=null;tour=null;
 // A find borrows the view. Resize the place we will return to as well.
 const before=state.findHint?.returnTo || ((vast || inCard) && resized && goal);
 const near=before && before.s/normal;
 const rect=canvas.getBoundingClientRect();W=rect.width;H=rect.height; // An upright phone keeps a shelf below it.
 dpr=Math.min(2,window.devicePixelRatio||1,2304/Math.max(W,H));
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 fit=Math.min(W/WW,H/WH);full=Math.max(W/WW,H/WH);
 const page=[W/PAGE.width,H/PAGE.height];
 // Even a small phone needs room to bring a low ring above the checklist.
 normal=Math.max(full,...page);closest=Math.max(1,Math.min(...page)*2.6,normal*1.92);
 goal=before?{...before,s:near*normal}:home();resized=true;constrain(goal);
 if(state.findHint)state.findHint.returnTo=goal;
 // Wait to frame the ring until the checklist can be measured again.
 if(inCard)cardResized=true;
 else if(state.findHint || state.hint)frameRing();
 cam={...goal};syncZoom();
 if(clueTarget && statusNode.classList.contains('on'))placeClue(true);
}
function syncZoom(){
 const mode=goal.s>=normal*1.16?'fit':(goal.s<=fit*1.05&&crop()?'in':'near');
 if(mode!==lastUI){tool('zoom',mode==='fit'?'Minimize2':'ZoomIn',mode==='fit'?words.wholeView:'Zoom in');lastUI=mode}
}
function zoomAt(f,x=W/2,y=H/2,immediate=false,point=toWorld(x,y)){
 exchangeView=null;
 state.findHint=null;
 let s=limit(f,fit,closest);
 goal={x:point.x-(x-W/2)/s,y:point.y-(y-H/2)/s,s};constrain(goal);
 if(immediate)cam={...goal};syncZoom()
}
function zoom(){if(inEnding())return;
 let s=goal.s>=normal*1.16?fit:(goal.s<=fit*1.05&&crop()?normal:normal*1.7);zoomAt(s);if(s>fit*1.12)message('Drag to explore',1.45)}
function toWorld(x,y){return {x:cam.x+(x-W/2)/cam.s,y:cam.y+(y-H/2)/cam.s}}
// The visible part of the world, seen from a camera position.
const viewOf=v=>({left:v.x-W/2/v.s,right:v.x+W/2/v.s,top:v.y-H/2/v.s,bottom:v.y+H/2/v.s});
function screen(x,y){return {x:(x-cam.x)*cam.s+W/2,y:(y-cam.y)*cam.s+H/2}}
function label(){
 mixer.endInvite();
 showSouvenir();
 let i=state.stage+(delivered?1:0);tag.setTransform(2,0,0,2,0,0);tag.clearRect(0,0,318,154);story.drawTag(tag,world,i);
 const text=delivered?'View postcard':(inEnding()?words.ending:story.tasks[i].label+'. Tap for a hint.');
 $('tag').title=text;$('tag').setAttribute('aria-label',text);
 $('tag').classList.remove('flash');void $('tag').offsetWidth;$('tag').classList.add('flash');
 tool('hint','Lightbulb','Hint (H)')
}
// Keep the ring above a bottom checklist, even close to the edge of the art.
// In a big world the written clue also takes the player to the right place. It
// shows the neighbourhood, and only moves over far enough to have the thing in it.
function visit(item){
 const place=vast && story.placeOf?.(item);
 if(!place)return;
 const {x,y}=item, edge=40;
 const hidden=q=>controlAreas().some(r=>q.x>r.left-14&&q.x<r.right+14&&q.y>r.top-14&&q.y<r.bottom+14);
 const shown=v=>{
  const p={x:(x-v.x)*v.s+W/2,y:(y-v.y)*v.s+H/2};
  return v.s>=normal*.8 && p.x>edge && p.x<W-edge && p.y>edge && p.y<H-edge && !hidden(p);
 };
 // In view now, and still in view once the camera is back from a thank you.
 if(shown(cam) && shown(goal))return;
 // Leave the corners to the buttons and the clue.
 const side=(W/2-Math.min(110,W*.2))/normal, rise=(H/2-Math.min(120,H*.25))/normal;
 goal={x:limit(place.x,x-side,x+side),y:limit(place.y,y-rise,y+rise),s:normal};constrain(goal);
 if(paused)cam={...goal};
 syncZoom();
}
// The first visit to a big world. Start beside the new arrival, step back to take
// in everything, then come home. Any touch or key ends it.
function startTour(){
 const {x,y,across}=story.arrival;
 tour={start:now,plays:story.arrival.plays,stops:[[0,x,y,normal],[.9,x,y,normal],[2.9,x,middle.y,full],[4.7,across,middle.y,full],[6.9,x,y,normal]]};
}
function endTour(){
 partyFree=true; // Any touch or key also takes the view back from a party.
 if(!tour)return false;
 tour=null;goal={x:story.arrival.x,y:story.arrival.y,s:normal};constrain(goal);syncZoom();
 showClue();mixer.invite();
 return true;
}
function tourView(){
 const {stops,plays}=tour, age=now-tour.start, i=stops.findIndex(stop=>stop[0]>age);
 // The best toy of the world shows itself once.
 if(plays && age>=plays.at){tour.plays=null;world.playToy(story.toys.find(toy=>toy.id===plays.toy),now)}
 if(i<0){endTour();return goal}
 // Rest within the picture at both ends, so the glide never sticks to an edge.
 const [a,b]=[stops[i-1],stops[i]].map(([,x,y,s])=>{const v={x,y,s};constrain(v);return v});
 const u=(age-stops[i-1][0])/(stops[i][0]-stops[i-1][0]), k=u*u*(3-2*u), s=a.s*(b.s/a.s)**k;
 // Move with the zoom, so both seem to happen around one spot.
 const m=Math.abs(a.s-b.s)<1e-6?k:(1/a.s-1/s)/(1/a.s-1/b.s);
 return {x:a.x+(b.x-a.x)*m,y:a.y+(b.y-a.y)*m,s};
}
// A turn of the phone can reframe a ring without replaying the hint or its chime.
function frameRing(scale=normal){
 const {x,y}=state.findHint?findNote.target:story.tasks[state.stage];
 let s=state.findHint?Math.max(normal,fit*1.65):Math.max(normal,Math.min(.85,fit*1.65),vast?0:scale*.75);
 const panel=controlAreas()[2];
 const roomBelow=WH-y-ringRadius;
 if(panel.top>H/2 && roomBelow>0)s=Math.max(s,(H-panel.top+5)/roomBelow);
 goal={x,y,s};constrain(goal);
}
function reveal(){
 frameRing(cam.s);
 if(paused)cam={...goal};
 syncZoom();
 showClue();
 chord([69,72]);
}
function hint(source){
 exchangeView=null;
 if(inEnding())return;
 mixer.endInvite(); // The first-visit question shares the upper clue space.
 const target=story.tasks[state.stage];
 // The bulb and H follow the chosen picture. The tag asks about the story,
 // whose last step in some worlds is the hunt itself.
 if(delivered || target.all || (lastClue && source!=='tag')){
  const item=story.finds.find(f=>f.id===lastClue)||finds.firstMissing;
  if(item)findClue(item,false);
  else if(delivered)message(words.allFound+' '+words.allThanks,3.6);
  return;
 }
 clearFindHint(true);state.hintLevel++;
 if(state.hintLevel===1){
  storyNote={text:target.tip+once('goal','Ask again for a gold ring.'),target};
  visit(target);showClue();note(72);return
 }
 storyNote={text:target.tip,ring:RING,target};
 focus=-1;
 state.hint=Math.max(now,.0001);
 reveal();
}
// A visual clue borrows the camera until the player finds the object or
// switches clues. A manual pan or zoom takes ownership of the view instead.
function clearFindHint(restoreView=false){
 const previous=state.findHint?.returnTo;
 state.findHint = null;
 lastClue = null;
 findNote = null;
 if(restoreView && previous){
   goal=previous;
   if(paused) cam={...goal};
   syncZoom();
 }
}
function findClue(item,done){
 if(inCard || inEnding()) return;
 mixer.endInvite();
 exchangeView=null;
 if(done){message(item.name+' already found.');return}
 state.hint=0;
 focus=-1;
 const closed=item.cover && !journal.data.opened.includes(item.id);
 const plain=item.name+' · '+item.hint;
 const riddled=findNote?.id===item.id && findNote.riddle;
 if(lastClue!==item.id || riddled){
   clearFindHint(true);
   lastClue=item.id;
   // The riddle comes first, once. The next tap always gives the plain clue.
   if(item.riddle && closed && !riddled && !clued.has(item.id)){
     findNote={id:item.id,riddle:true,target:item,text:item.name+' · '+item.riddle+once('clue','Tap again for a clue.')};
     showClue();
     note(72);
     return;
   }
   clued.add(item.id);
   findNote={id:item.id,text:plain+once('ring','Tap again to see it.'),target:item};
   visit(item);
   showClue();
   note(72);
   return;
 }
 const [x,y]=world.findCenter(item);
 const returnTo=state.findHint?.returnTo || {...goal};
 state.findHint={item,start:now,returnTo};
 findNote={id:item.id,target:{x,y},text:plain,ring:closed?'Open the '+item.cover.name+'.':RING};
 reveal();
}
// A phone or a zoomed-in view can crop out part of a find's scene. Temporarily
// frame all of it without changing the player's chosen camera position.
function showExchange(item,keepView){
 world.startExchange(item.id);
 // A clue leaves the view alone, except in a world in parts: the guest may be far off.
 if(paused || keepView && !story.whole)return;
 const {x,y,width,height}=item.exchange.view;
 if(Math.abs(goal.x-x)+width/2<=W/(2*goal.s) &&
    Math.abs(goal.y-y)+height/2<=H/(2*goal.s))return;
 exchangeView={id:item.id,x,y,s:Math.min(goal.s,W/width,H/height)};
 constrain(exchangeView);
}
function collectFind(item,x,y){
 mixer.endInvite();
 // Collecting removes an already-open cover from an older save.
 const openingSound=journal.data.opened.includes(item.id)?null:item.cover?.sound;
 const [px,py]=world.findCenter(item), from=screen(px,py);
 const first=finds.collect(item);
 // Manual movement dismisses the ring but keeps the selected clue.
 const keepView=lastClue===item.id && !state.findHint;
 if(lastClue===item.id || findNote?.id===item.id) clearFindHint(true);
 if(item.exchange){
   if(first) showExchange(item,keepView);
 }else if(!paused)world.fire(item.reaction,x,y,now,first);
 if(first){
   const complete=finds.complete;
   finds.fly(item,from,paused,now);
   if(item.cover){
     if(openingSound && !paused)mixer.opening(ac,openingSound);
     // The end of a double tap must not start a chat over the prize.
     justFound={x,y,until:now+.8};
     if(!paused)holdUntil=now+.8;
   }
   if(!item.exchange||!paused)chord(complete?[65,69,72,77]:[72,76]);
   if(item.exchange){
     chats.hush();quietToast();
     // The last find also says the hunt is done, before the guest's thanks.
     if(!paused){if(complete)message(words.allFound,2.2);exchangeReply=item}
     else if(complete)message(words.allFound+' '+item.exchange.thanks,3.6);
     else thank(item);
   }else message(complete?words.allFound+' '+words.allThanks:item.name+' found!',complete?3.6:2.2,story.tasks[state.stage]);
 }else{
   const guest=stars.find(g=>g[0]===item.reaction);
   talk(guest);
 }
}
// The guest who gets the find says thank you, right where it happens.
function thank(item){
 tell(item.reaction,item.exchange.thanks,item);
}
function tell(id,line,target){
 exchangeReply=null;
 if(!story.chats[id] || story.gone(id,delivered) || !chats.tell(id,line,now,wander))message(line,2.8,target);
}
function nearest(x,y){
 let score=Infinity,best=null;
 for(const item of stars){const [gx,gy]=world.center(item);let d=Math.hypot(x-gx,y-gy);
  if(story.roomAt && story.roomAt(x,y)!==story.roomAt(gx,gy) || story.apart?.(x,y,gx,gy))continue; // Nobody answers through a floor.
  if(d<item[3]+8&&d<score){score=d;best=item}}
 return best
}
// Parts of a big world may still be a sketch. A tap out there leads back to the
// nearest finished place, so nobody gets lost where nothing answers.
function homeward(x,y){
 if(!story.whole || story.places.some(p=>Math.abs(x-p.x)<=p.width/2 && Math.abs(y-p.y)<=p.height/2))return null;
 const far=([a,b])=>Math.hypot(a-x,b-y);
 const [a,b]=story.places.flatMap(p=>p.spots||[[p.x,p.y]]).reduce((p,q)=>far(q)<far(p)?q:p);
 return {x:a,y:b};
}
// One step further in the story, or to its end.
function advance(to=state.stage+1){
 clearFindHint();
 state.stage=to;
 journal.update({stage:state.stage});
 state.hint=0;state.hintLevel=0;focus=-1;storyNote=null;
 if(inEnding()){
  exchangeReply=null;exchangeView=null;chats.hush();
  finds.hidden=true;
  state.endingAt=now;nextCue=0;statusNode.classList.remove('on','clue');clueShown='';toastUntil=0;$('hint').hidden=true;
  if(paused)state.endingAt=now-ending.quietStart;
 }else{
  storyClue();showClue();
  if(goal.s>normal*1.01){goal.s=normal;constrain(goal);syncZoom()}
 }
 label();
}
// Where the last step is the finds, the story ends when every one of them is home
// and the last thank you has been read, however far the other steps had come.
function allHome(){
 const last=story.tasks.length-1;
 return story.tasks[last].all && state.stage<=last && !delivered && finds.complete && !tour && !exchangeReply && !chats.talking &&
  now>=holdUntil && points.size===0 && story.finds.every(item=>world.exchangeStage(item.id)==='done');
}
function activate(x,y){
 if(inCard||!world)return;
 if(inEnding())return;
 if(justFound && now<justFound.until && Math.hypot(x-justFound.x,y-justFound.y)<48)return;
 const back=homeward(x,y);
 // From far away everyone is too small to touch, so step closer first.
 if(vast && cam.s<Math.min(.36,normal*.8)){goal={...back||{x,y},s:normal};constrain(goal);if(paused)cam={...goal};syncZoom();note(65,.3,.028);return}
 // The first tap has learned how to play. Now the story may begin.
 if(story.whole && storyNote?.start)storyClue();
 exchangeView=null;
 // A guest inside a postcard shortcut can help with a find. Keep the clue
 // active while the player asks around. The tag still opens the postcard.
 if(delivered && !findNote && story.opensPostcard(x,y)){postcard();return}
 if(enabled&&!paused)mixer.visit(x,y);
 const match=story.findAt(x,y,cam.s,world);
 if(match){collectFind(match,x,y);return}
 const target=story.matches(state.stage,x,y,cam.s);
 let item=nearest(x,y);
 if(target){
  const {pic,chime,talks}=story.tasks[state.stage];
  world.fire(pic,x,y,now,true);chord(chime);advance();
  if(talks && !inEnding())talk(stars.find(guest=>guest[0]===pic));
  return
 }
 // A room surprise is independent of both the story and the checklist.
 const extra=surprises.find(s=>Math.hypot(x-s.x,y-s.y)<=Math.max(s.r,Math.min(40,19/cam.s)));
 if(extra?.sound && !paused)mixer.opening(ac,extra.sound);
 if(extra){
  // Some keep a treasure. Nothing counts it, but it is remembered.
  if(world.openSurprise(extra,now) && !journal.data.secrets.includes(extra.id))journal.update({secrets:[...journal.data.secrets,extra.id]});
  if(extra.line)message(extra.line,4.5,extra);
  return;
 }
 const under=s=>Math.abs(x-s.x)<=s.width/2 && Math.abs(y-s.y)<=s.height/2;
 const double=story.lookalikes?.find(under);
 if(double){
  world.fire(double.guest,x,y,now,false);
  const own=story.toys?.find(t=>t.id===double.toy);
  if(own)world.playToy(own,now);
  tell(double.guest,double.line,double);
  return;
 }
 // Toys are silly for a moment and say nothing, so a waiting clue stays put.
 const toy=story.toys?.find(t=>under(t) && (!t.needs || world.awake(t)));
 if(toy){
  // It may show the way to what it has started, and back again.
  if(toy.look && !paused && !world.tripView(now)){tripHome={...goal};partyFree=false}
  world.playToy(toy,now);note(voice(stars[story.toys.indexOf(toy)%stars.length]),.5,.05);
  const line=toy.line && once(toy.id,toy.line); // Said the very first time only.
  if(line)message(line.trim(),2.7);
  return}
 if(item){
  const [k]=item;world.fire(k,x,y,now,false);
  if(story.sounds?.[k])play(story.sounds[k]);
  else note(voice(item),.65,.065);
  talk(item)
 }else{
  world.fire('',x,y,now,false);note(65,.41,.028);
  if(back){goal={...back,s:normal};constrain(goal);if(paused)cam={...goal};syncZoom()}
 }
}
// Photos the player has earned, newest story first. The toolbar keeps them close
// while the tag still has a clue to give.
const album=()=>[journal.data.postcard&&story.postcard,journal.data.group&&story.groupPhoto].filter(Boolean);
let photo=story.postcard, celebrated=false, showingReward=false, cardResized=false;
function showSouvenir(){
 $('souvenir').hidden=!album().length || state.stage===story.tasks.length;
 $('thumbnail').src=(album()[0]||story.postcard).image;
}
function showPhoto(next){
 photo=next;
 $('photo').src=photo.image;$('photo').alt=photo.alt;
 $('headline').textContent=photo.headline;$('postcardText').textContent=photo.text;
 const left=finds.missing;
 $('cardFinds').hidden=!story.finds.length || photo!==story.postcard;
 $('cardFinds').textContent=left?left+' little '+(left===1?'find is':'finds are')+' still hiding.':words.allFound;
 $('flip').hidden=album().length<2;
}
function flip(){
 const photos=album();
 showPhoto(photos[(photos.indexOf(photo)+1)%photos.length]);
}
function finish(){
 delivered=true;state.hint=0;$('hint').hidden=false;label();postcard(story.postcard)
}
// While the postcard is open, Tab stays on its buttons.
function trapTab(e){
 const extra=$('flip').hidden?[]:['flip'];
 const stops=['save',...extra,...(asking()?['keep','restart']:['again','explore'])].map($), at=stops.indexOf(document.activeElement);
 const next=e.shiftKey?(at<1?stops.length-1:at-1):(at+1)%stops.length;
 e.preventDefault();stops[next].focus();
}
// Starting over clears real progress, so the card always asks first.
const asking=()=>!$('ask').hidden;
function ask(on){
 $('ask').hidden=!on;$('cardText').hidden=on;
 $('keeper').setAttribute('aria-labelledby',on?'askTitle':'headline');
 if(on){
  const count=journal.data.found.length;
  $('askText').textContent='This clears the story'+(count?' and your '+count+' of '+story.finds.length+' little finds':'')+'. Your postcard and settings stay.';
  $('keeper').setAttribute('aria-describedby','askText');
  $('keep').focus({preventScroll:true});
 }else $('keeper').removeAttribute('aria-describedby');
}
function keepProgress(){ask(false);$('again').focus({preventScroll:true})}
// A visit to the album pauses the hunt. Only a newly earned photo ends a celebration.
function postcard(reward){
 showingReward=!!reward;cardResized=false;
 ask(false);
 mixer.endInvite();
 showPhoto(reward||album()[0]||story.postcard);
 mixer.hide();mixer.stopRoom();
 opener=[$('tag'),$('hint'),$('souvenir')].find(el=>el===document.activeElement)||canvas;canvas.inert=true;
 exchangeView=null;exchangeReply=null;
 quietToast();finds.hidden=true;chats.hush();
 $('keeper').classList.add('open');$('game').setAttribute('aria-hidden','true');$('tag').inert=true;$('tools').inert=true;inCard=true;$('explore').focus({preventScroll:true});
}
function back(recenter=showingReward && delivered){
 const returnTo=inCard?opener:null;canvas.inert=false;
 finds.hidden=false;
 $('keeper').classList.remove('open');$('game').removeAttribute('aria-hidden');$('tag').inert=false;$('tools').inert=false;inCard=false;
 if(!recenter){
  if(cardResized && (state.findHint || state.hint)){frameRing();cam={...goal};syncZoom()}
  showClue();
 }
 if(recenter){goal=vast?{...goal}:{...middle,s:full};syncZoom();focus=-1}
 returnTo?.focus({preventScroll:true});
}
function reset(){
 exchangeView=null;exchangeReply=null;celebrated=false;
 clearFindHint();finds.reset();chats.reset();clued.clear();
 journal.update({stage:0,found:[],opened:[]});
 back(true);delivered=false;state.stage=0;state.endingAt=-1;state.hint=0;state.hintLevel=0;world.reset();label();goal=home();constrain(goal);storyNote=null;clueShown='';toastUntil=0;statusNode.classList.remove('on','clue');note(65);
}
function toggleMotion(){
 if(paused)mixer.stopRoom();
 if(paused&&exchangeView){exchangeView=null;cam={...goal}}
 world.quiet(paused);tool('motion',paused?'Play':'Pause',paused?'Resume motion':'Pause motion');
 if(paused&&inEnding())state.endingAt=now-ending.quietStart
}
// Let the world's ending lead the camera and play its sounds on time. Without
// motion it joins near the end, and only cues marked always are heard.
function playEnding(){
 const elapsed=now-state.endingAt, look=paused?null:ending.view(world,elapsed);
 if(look){goal={x:look.x,y:look.y,s:look.near?normal*look.near:full};constrain(goal)}
 for(let cue;(cue=ending.cues[nextCue])&&elapsed>=cue.at;nextCue++)if(!paused||cue.always){play(cue);if(cue.line)tell(cue.guest,cue.line)}
 return elapsed>=ending.duration;
}
// The gold ring belongs to the hint system, so it looks the same in every world.
function drawHintRing(){
 const find=state.findHint, target=find?.item || (state.hint && story.tasks[state.stage]);
 const age=now-(find?.start ?? state.hint);
 if(!target)return;
 // The ring never stands around something nobody can see.
 if(find)world.uncover?.(target,now);
 const [x,y]=find?world.findCenter(target):[target.x,target.y];
 ctx.beginPath();ctx.arc(x,y,Math.min(50,target.r+7)+(paused?0:4*Math.sin(age*4)),0,2*Math.PI);
 ctx.lineWidth=8;ctx.strokeStyle='#86441f';ctx.stroke();
 ctx.lineWidth=5;ctx.strokeStyle='#fff3a0';ctx.stroke();
}
function draw(ms){
 requestAnimationFrame(draw);
 // Draw at most 60 times a second on average. The deadline moves in fixed steps
 // and allows for timer jitter, so a 60 Hz screen never skips every other frame.
 if(ms<nextFrame-2)return;
 nextFrame=Math.max(nextFrame,ms-1000/60)+1000/60;
 const dt=prev?limit((ms-prev)/1000,0,.1):0;prev=ms;
 if(inCard)return;now+=dt;
 if(now>20)mixer.endInvite(); // It covers a little of the picture, so it does not linger.
 // A save warning must not wait behind a clue that stays on screen.
 if(ms*.001>=toastUntil || (journal.notice && clueShown)){
  statusNode.classList.remove('on');
  if(journal.notice && $('bubble').hidden && !exchangeReply){
   message(journal.notice,5);journal.notice='';
  }else if(!chats.talking && !exchangeReply && !inEnding() && !tour)showClue();
 }
 // Moving the view puts the ring away, so go back to the written clue.
 else if(clueShown && clueShown!==clueText())showClue();
 if(allHome())advance(story.tasks.length);
 if(inEnding() && playEnding()){finish();return}
 // A party for the last find may lead the view, until the player takes over.
 const led=paused||inEnding()?null:world.partyView?.(now)||world.tripView?.(now);
 if(!led){
  if(tripHome && !partyFree && !inEnding() && !paused){goal=tripHome;constrain(goal);syncZoom()}
  tripHome=null;partyFree=false;
 }
 else if(!partyFree){goal={x:led.x,y:led.y,s:led.near?normal*led.near:full};constrain(goal);syncZoom()}
 if(exchangeView&&world.exchangeStage(exchangeView.id)==='done'&&!chats.talking)exchangeView=null;
 // Hold still while a prize pops out, then follow it.
 if(tour)cam=tourView();
 const view=tour||now<holdUntil?{...cam}:exchangeView||goal;
 // Glide gently between places. Fingers and small steps stay quick.
 const far=vast && Math.hypot(view.x-cam.x,view.y-cam.y)*cam.s>W*.5;
 const k=paused?1:1-Math.exp(-(far?4:10)*dt);for(const p of ['s','x','y'])cam[p]+=(view[p]-cam[p])*k;constrain(cam);
 if(clueTarget && statusNode.classList.contains('on'))placeClue();
 ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle='#583c2d';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.setTransform(cam.s*dpr,0,0,cam.s*dpr,(W/2-cam.x*cam.s)*dpr,(H/2-cam.y*cam.s)*dpr);
 if(story.sky){ctx.fillStyle=story.sky.color;ctx.fillRect(0,-story.sky.height-1,WW,story.sky.height+2)}
 world.draw(ctx,now,state,{...viewOf(cam),near:cam.s/normal,ahead:vast?viewOf(exchangeView||goal):null});
 drawHintRing();
 chats.update(now);
 if(exchangeReply && ['thanks','done'].includes(world.exchangeStage(exchangeReply.id)))thank(exchangeReply);
 finds.settle(now);
 if(focus!==-1){
  const obj=focusables[focus], [gx,gy]=focusCenter(obj);ctx.strokeStyle='#ffee86';ctx.lineWidth=4/cam.s;ctx.shadowColor='#734b20';ctx.shadowBlur=5;ctx.beginPath();ctx.arc(gx,gy,Math.min(68,obj[3]),0,2*Math.PI);ctx.stroke();ctx.shadowBlur=0
 }
 if(world.drawOverlay && !inEnding()){
  ctx.setTransform(dpr,0,0,dpr,0,0);
  world.drawOverlay(ctx,now,W,H);
  // The party ends with everyone in one picture.
  const party=world.celebrating;
  if(celebrated && !party && story.groupPhoto && finds.complete){celebrated=false;showSouvenir();postcard(story.groupPhoto);return}
  celebrated=party;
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
 $('motion').onclick=()=>{paused=!paused;toggleMotion();journal.update({paused})};
 for(const id of ['tag','tools','finds'])$(id).addEventListener('pointerdown',endTour);
 $('zoom').onclick=zoom;
 $('tag').onclick=()=>delivered?postcard():hint('tag');
 $('hint').onclick=()=>hint();
 // A clue can appear under the finger that just solved the last one. Only a tap
 // that starts on the clue may close it. Assistive clicks have no detail count.
 let onClue=false;
 document.addEventListener('pointerdown',e=>{onClue=e.target===statusNode},true);
 statusNode.onclick=e=>{if(onClue||!e.detail)dismissClue()};
 $('souvenir').onclick=()=>postcard();$('flip').onclick=flip;
 $('explore').onclick=()=>{
  back();
  if(!showingReward || storyNote)return;
  if(delivered)message('Tap any guest. The tag opens your photo.',3.2);
  else{storyClue();showClue()}
 };
 $('again').onclick=()=>ask(true);$('keep').onclick=keepProgress;$('restart').onclick=reset;
 $('keeper').onclick=e=>{if(e.target===$('keeper')){if(asking())keepProgress();else back()}};
 $('save').onclick=()=>{const a=document.createElement('a');a.href=photo.image;a.download=photo.download;a.click()};
 canvas.addEventListener('pointerdown',e=>{
  if(e.button>0)return;
  // A touch ends the tour. Close to home it already counts as a tap.
  if(endTour()){cam={...cam};if(!story.whole || cam.s<normal*.95)return;goal={...cam}}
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
 canvas.addEventListener('wheel',e=>{e.preventDefault();endTour();let p=local(e);zoomAt(cam.s*Math.exp(-.0018*e.deltaY),p.x,p.y,true)},{passive:false});
 window.addEventListener('keydown',e=>{
  if(inCard){if(e.key==='Escape'){if(asking())keepProgress();else back()}else if(e.key==='Tab')trapTab(e);return}
  if(e.ctrlKey || e.metaKey || e.altKey)return;
  endTour();
  const key=e.key.toLowerCase();
  if(mixer.key(key))return;
  if(key==='escape' && dismissClue())return;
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
 document.addEventListener('visibilitychange',()=>{if(document.hidden){audioTrack.pause();mixer.stopRoom()}else if(enabled&&audioTrack.src)audioTrack.play().catch(()=>{})});
 window.addEventListener('resize',resize)
}
// index.html has no world in it. Fill in the names before anything loads.
function introduce(){
 const scene='Scene '+story.scene+' · '+story.title, full='Cozy Hidden Worlds · '+scene;
 document.title=full;$('frame').setAttribute('aria-label',full);
 canvas.setAttribute('aria-label',words.instructions);
 $('sceneName').textContent=$('eyebrow').textContent=scene;$('loadingNote').textContent=words.loading;
}
async function loadPicture(src){const img=new Image();img.src=src;await img.decode();return img}
async function init(){
 introduce();
 tool('save','Download','Save the picture');tool('flip','Image','Other photo');
 updateSound();
 await Promise.all(Object.entries({...story.art,postcard:story.postcard.image}).map(async([k,src])=>{art[k]=await loadPicture(src)}));
 // Some browsers restrict local fonts under file URLs. The game can use fallback fonts.
 await Promise.allSettled([document.fonts.load('bold 40px Caveat'),document.fonts.load('bold 15px Nunito')]);
 world=story.build(art,{createCanvas,Path2D,loadPicture});
 const saved=journal.data;
 state.stage=saved.stage;
 delivered=state.stage===story.tasks.length;
 if(delivered)state.endingAt=-ending.duration-1; // Show the finished ending without replaying it.
 paused=paused || saved.paused;
 for(const id of saved.found)world.startExchange(id,true);
 for(const id of saved.opened)world.openFind(story.finds.find(f=>f.id===id),true);
 for(const id of journal.data.secrets||[])world.openSurprise(surprises.find(s=>s.id===id),now,true);
 finds=createFinds(story.finds,world,findClue,journal);
 chats=createChats(story.chats,{screen,size:()=>({width:W,height:H}),controls:controlAreas,spoken});
 resize();toggleMotion();label();listen();
 $('mat').style.backgroundImage='url('+story.art.source+')';showPhoto(story.postcard);showSouvenir();
 if(world.ready)await world.ready(viewOf(cam)); // A world in parts waits for its first view.
 $('loading').hidden=true;requestAnimationFrame(draw);
 if(delivered)message('Welcome back! Tap the tag for your postcard.',4);
 else if(state.stage || saved.found.length){storyClue();message('Welcome back! '+story.tasks[state.stage].clue,4,story.tasks[state.stage])}
 else{
  storyNote={text:crop()?words.start:words.startWhole||words.start,target:story.tasks[0],start:true};
  if(vast && story.arrival && !paused)startTour();
  else{showClue();mixer.invite()}
 }
}
init().catch(e=>{console.error(e);$('loadingNote').textContent='Open in a browser to play.'});
