const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const {bundle} = require('../scripts/build.cjs');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => read(m[1]));

// Run the real startup, pointer handlers, quest, animation loop and end dialog.
// This harness stubs pixels, audio output and the browser's layout service.
async function start({width=1536, height=1024, reduced=false, offline=false}={}) {
  const ctx = new Proxy({}, {
    get: (obj,k) => obj[k] || (() => ({addColorStop(){}}))
  });
  let time = 0;
  const handlers = {};
  const elements = {};
  const dom = id => {
    const classes = new Set();
    return {
      id, style:{}, children:[], append(...nodes){this.children.push(...nodes);}, classList: {
        add(...names){ for (const name of names) classes.add(name); },
        remove(name){ classes.delete(name); },
        toggle(name,on){ if(on)classes.add(name);else classes.delete(name); },
        contains(name){ return classes.has(name); }
      },
      setAttribute(k,v){this[k]=v;},
      removeAttribute(k){delete this[k];},
      focus(){document.activeElement=this;},
      getContext(){return ctx;},
      setPointerCapture(){},
      getBoundingClientRect(){return {left:0,top:0,width,height};},
      addEventListener(name,handler){handlers[name]=handler;},
      querySelector(){return {};}
    };
  };
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) elements[m[1]]=dom(m[1]);
  const document = {
    getElementById:id=>elements[id], createElement:dom,
    fonts:{load:async()=>{}}, addEventListener(){}
  };
  const sandbox = vm.createContext({
    window:{devicePixelRatio:1,addEventListener:(name,fn)=>{handlers[name]=fn;}},
    document, matchMedia:() => ({matches:reduced}), console, performance:{now:()=>time},
    Image: class {width=1536; height=1024; async decode(){}},
    Audio: class {play(){return Promise.resolve();} pause(){}},
    Path2D:class {}, requestAnimationFrame(fn){handlers.frame=fn;}
  });
  const run = code => vm.runInContext(code, sandbox);
  const js = offline ? [...bundle().matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]) : scripts;
  for (const part of js) await run(part);
  assert.equal(elements.loading.hidden,true,'Startup must finish');
  const frames = n => {for(let i=0;i<n;i++){time+=40;handlers.frame(time);}};
  const point = (x,y) => ({clientX:x,clientY:y,pointerId:1,button:0});
  function tap(x,y) {
    handlers.pointerdown(point(x,y));
    handlers.pointerup({...point(x,y),type:'pointerup'});
  }
  function drag(x,y,x2,y2) {
    handlers.pointerdown(point(x,y));
    handlers.pointermove(point(x2,y2));
    handlers.pointerup({...point(x2,y2),type:'pointerup'});
  }
  frames(2);
  return {run,frames,point,tap,drag,ui:elements,handlers};
}

const targets=[[1311,461],[772,897],[438,743],[681,486]];
function deliver(game) {
  targets.forEach(([x,y],i)=>{
    game.tap(x,y);
    assert.equal(game.run('state.stage'), i+1);
  });
}

test('the standalone build embeds every game asset, script, style and notice',()=>{
  const output = bundle();
  assert.match(output,/<title>Cozy Hidden Worlds · Scene 1 · Breadbox Hotel/);
  assert.doesNotMatch(output,/<script src=|<link rel="stylesheet"|@@\w+@@/);
  assert.equal((output.match(/data:image\/webp;base64,/g)||[]).length,4);
  assert.equal((output.match(/data:audio\/mpeg;base64,/g)||[]).length,1);
  assert.equal((output.match(/data:font\/woff;base64,/g)||[]).length,2);
  for (const license of ['Lucide Icons','The Caveat Project Authors','The Nunito Project Authors']) {
    assert.ok(output.includes(license));
  }
  assert.equal(output,bundle(),'Build must be reproducible');
});

test('all guests and quest centers are in the scene with unique IDs',async()=>{
  const g=await start();
  const guests=g.run('stars');
  assert.equal(guests.length,25);
  assert.equal(new Set(guests.map(guest=>guest[0])).size,guests.length);
  for(const [id,x,y,r] of guests) assert.ok(x>0 && x<1536 && y>0 && y<1024 && r>0,id);
  for(const task of g.run('world.task')) assert.ok(guests.some(g=>g[0]===task.pic));
});

test('finding the targets, watching the delivery, exploring and replaying work offline',async()=>{
  const g=await start({offline:true});
  deliver(g);
  assert.equal(g.run('inCard'),false);
  g.frames(55);
  assert.ok(g.run('world.hopState(now-state.delivery).x')<1100);
  g.frames(90);
  assert.equal(g.ui.keeper.classList.contains('open'),true);
  g.ui.explore.onclick();
  g.tap(589,455);
  assert.match(g.ui.status.textContent,/table for two/);
  g.tap(1415,499);
  assert.match(g.ui.status.textContent,/saved Pip/);
  g.tap(150,463);
  assert.equal(g.run('inCard'),true);
  g.ui.again.onclick();
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.run('delivered'),false);
  assert.match(g.ui.tag.title,/Find Pip/);
});

test('out-of-order taps are free and hint escalation resets per objective',async()=>{
  const g=await start();
  g.tap(681,486); g.tap(25,800);
  assert.equal(g.run('state.stage'),0);
  g.ui.hint.onclick();
  assert.match(g.ui.status.textContent,/middle floor/);
  assert.equal(g.run('state.hint'),0);
  g.ui.tag.onclick();
  assert.ok(g.run('state.hint')>0);
  g.tap(1312,451);
  assert.equal(g.run('state.hintLevel'),0);
  g.tap(980,620);
  assert.equal(g.run('state.stage'),2);
});

test('the pilot and lift keep their interactive centers while moving',async()=>{
  const g=await start();
  g.tap(284,201);
  g.frames(32);
  const [x,y]=g.run("world.center(stars.find(g=>g[0]==='pilot'))");
  assert.ok(x>395);
  g.tap(x,y);
  assert.equal(g.ui.status.textContent,'Air mail!');
  const [lx,ly]=g.run("world.center(stars.find(g=>g[0]==='lift'))");
  assert.ok(ly>751);
  g.tap(lx,ly);
  assert.equal(g.ui.status.textContent,'Going up!');
});

test('a fast finish with reduced motion and pausing while in transit both reach the postcard',async()=>{
  for (const reduced of [true,false]) {
    const g=await start({reduced});
    deliver(g);
    if (!reduced) g.ui.motion.onclick();
    g.frames(34);
    assert.equal(g.run('inCard'),true);
  }
});

test('portrait drag does not select a target and visual hint brings Pip into view',async()=>{
  const g=await start({width:390,height:844});
  g.drag(320,430,34,430);
  assert.equal(g.run('state.stage'),0);
  g.ui.hint.onclick();g.ui.hint.onclick();
  g.frames(25);
  const {x,y}=g.run('screen(1311,461)');
  assert.ok(x>0 && x<390 && y>0 && y<844);
  g.tap(x,y);
  assert.equal(g.run('state.stage'),1);
});

test('all toolbar icons appear before the first tap',async()=>{
  const {ui}=await start();
  for (const id of ['hint','zoom','motion','sound','save']) {
    assert.match(ui[id].innerHTML,/^<svg /,id);
  }
});

test('sound, zoom, keyboard hints and pause controls update',async()=>{
  const g=await start();
  const key = k => g.handlers.keydown({key:k,preventDefault(){}});
  key('m');assert.equal(g.ui.sound['aria-pressed'],'true');
  key('m');assert.equal(g.ui.sound['aria-pressed'],'false');
  key('z');assert.equal(g.ui.zoom.title,'See the whole hotel');
  key('h');assert.match(g.ui.status.textContent,/middle floor/);
  g.ui.motion.onclick();assert.equal(g.ui.motion.title,'Resume motion');
  g.ui.motion.onclick();assert.equal(g.ui.motion.title,'Pause motion');
});

const sock = [714,166], camera = [885,514], teddy = [700,529];
const orders = [
  [sock,camera,teddy], [sock,teddy,camera],
  [camera,sock,teddy], [camera,teddy,sock],
  [teddy,sock,camera], [teddy,camera,sock]
];

test('Little finds accepts all six orders and ignores duplicates, with or without the offline package', async()=>{
  for (const [i,order] of orders.entries()) {
    const g = await start({offline:i===5});
    const {findToggle,findItems,findTitle,findCount} = g.ui;
    assert.equal(findItems.children.length,3);
    assert.equal(findCount.textContent,'0 / 3');
    g.tap(40,800);
    assert.equal(findCount.textContent,'0 / 3');
    for (const [j,position] of order.entries()) {
      g.tap(...position);
      assert.equal(findCount.textContent,(j+1)+' / 3');
      assert.equal(g.run('state.stage'),0);
      if (j===2) assert.match(g.ui.status.textContent,/All three found/);
      g.frames(4);
      g.tap(...position);
      assert.equal(findCount.textContent,(j+1)+' / 3');
      assert.equal(findItems.children.filter(b=>b.classList.contains('found')).length,j+1);
    }
    assert.equal(findTitle.textContent,'All found!');
    assert.ok(findItems.children.every(b=>b['aria-label'].includes('Found')));
    assert.ok(!g.run('inCard'));
    findToggle.onclick();
    assert.equal(findToggle['aria-expanded'],'false');
    assert.equal(findItems.hidden,true);
    findToggle.onclick();
    assert.equal(findToggle['aria-expanded'],'true');
    assert.equal(findCount.textContent,'3 / 3');
    deliver(g);
    g.frames(143);
    assert.equal(g.run('inCard'),true);
  }
});

test('the clothesline accepts alternate blue socks but laundry and repeat taps give no extra credit',async()=>{
  const g=await start();
  g.tap(628,214);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  for(const xy of [[524,157],[598,159],sock]) {
    g.tap(...xy);
    assert.equal(g.ui.findCount.textContent,'1 / 3');
  }
  g.tap(840,370);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
});

test('breakfast is optional for the hunt and hunting is optional for breakfast',async()=>{
  const g=await start();
  g.ui.findToggle.onclick();
  deliver(g);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  assert.equal(g.ui.finds.hidden,true);
  g.tap(...camera);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  g.frames(145);
  assert.ok(g.run('inCard'));
  g.tap(...teddy);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  g.ui.explore.onclick();
  assert.equal(g.ui.finds.hidden,false);
  g.tap(...camera);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  g.ui.tag.onclick();
  assert.equal(g.ui.finds.hidden,true);
  g.ui.explore.onclick();
  g.ui.findToggle.onclick();
  g.tap(...teddy);
  g.tap(...sock);
  assert.equal(g.ui.findCount.textContent,'3 / 3');
  assert.equal(g.run('state.stage'),4);
  g.ui.tag.onclick();
  g.ui.again.onclick();
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  assert.ok(g.ui.findItems.children.every(b=>!b.classList.contains('found')));
  assert.equal(g.ui.findTitle.textContent,'Little finds');
  assert.equal(g.run('state.stage'),0);
});

test('a partial hunt survives delivery and can be finished from Keep exploring',async()=>{
  const g=await start({reduced:true});
  g.tap(...sock);
  g.tap(...targets[0]);
  g.tap(...camera);
  for(const xy of targets.slice(1))g.tap(...xy);
  g.frames(34);
  assert.ok(g.run('inCard'));
  g.ui.explore.onclick();
  assert.equal(g.ui.findCount.textContent,'2 / 3');
  g.tap(...teddy);
  assert.ok(g.run('finds.complete'));
  assert.equal(g.run('delivered'),true);
  g.tap(589,455);
  assert.match(g.ui.status.textContent,/table for two/);
});

test('requesting an item clue never awards it or consumes breakfast hints, including in portrait',async()=>{
  for(const [n,pos] of [sock,camera,teddy].entries()) {
    const g=await start({width:390,height:844,reduced:n===1});
    g.ui.hint.onclick();
    const button=g.ui.findItems.children[n];
    button.onclick();
    assert.match(g.ui.status.textContent,/clothesline|camera|bear/);
    assert.match(g.ui.status.textContent,/Tap again/);
    assert.equal(g.run('state.findHint'),null);
    button.onclick();
    g.frames(25);
    const {x,y}=g.run('screen('+pos.join(',')+')');
    assert.ok(x>0 && x<390 && y>0 && y<844);
    assert.ok(g.run('state.findHint'));
    assert.equal(g.run('state.hintLevel'),1);
    assert.equal(g.ui.findCount.textContent,'0 / 3');
    g.tap(x,y);
    assert.equal(g.ui.findCount.textContent,'1 / 3');
    assert.equal(g.run('state.findHint'),null);
    button.onclick();
    assert.match(g.ui.status.textContent,/already found/);
    assert.equal(g.run('state.stage'),0);
    g.ui.hint.onclick();
    assert.ok(g.run('state.hint')>0);
  }
});

test('collecting a highlighted find restores the breakfast view, even after asking three times',async()=>{
  for(const reduced of [true,false]){
    const g=await start({reduced});
    const button=g.ui.findItems.children[0];
    button.onclick();button.onclick();
    g.frames(30);
    assert.ok(g.run('cam.s')>1.5);
    button.onclick();
    const {x,y}=g.run('screen(714,166)');
    g.tap(x,y);
    if(!reduced)g.frames(30);
    assert.equal(g.ui.findCount.textContent,'1 / 3');
    assert.ok(Math.abs(g.run('cam.s')-1)<.001);
    assert.equal(g.ui.zoom.title,'Zoom in');
    deliver(g);
  }
});

test('switching clues restores the previous view and manual movement takes precedence',async()=>{
  const g=await start({width:390,height:844});
  g.drag(300,370,140,370);
  const original=g.run('cam.x');
  const [sockButton,cameraButton]=g.ui.findItems.children;
  sockButton.onclick();sockButton.onclick();
  g.frames(30);
  assert.ok(Math.abs(g.run('cam.x')-original)>100);
  cameraButton.onclick();
  g.frames(30);
  assert.ok(Math.abs(g.run('cam.x')-original)<.01);
  cameraButton.onclick();
  g.frames(30);
  g.drag(180,280,240,280);
  const manual=g.run('cam.x');
  const {x,y}=g.run('screen(885,514)');
  g.tap(x,y);
  g.frames(30);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  assert.ok(Math.abs(g.run('cam.x')-manual)<.01);
});

test('teddy and bell remain separate at small touch sizes, even with repeated teddy taps',async()=>{
  const g=await start({width:540,height:360});
  const hit=([x,y])=>g.tap(x*540/1536,y*360/1024);
  hit([690,497]);
  assert.equal(g.ui.findCount.textContent,'0 / 3','an early ring of the bell is not a teddy');
  assert.equal(g.ui.status.textContent,'Ding!');
  for (const pos of targets.slice(0,3)) hit(pos);
  assert.equal(g.run('state.stage'),3);
  hit([698,523]);hit([700,530]);
  assert.equal(g.run('state.stage'),3);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  hit([682,490]);
  assert.equal(g.run('state.stage'),4);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
});

test('keyboard users can reach all three items and drag gestures never collect',async()=>{
  const g=await start();
  g.drag(625,165,...sock);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  g.ui.game.focus();
  const key = k => g.handlers.keydown({key:k,preventDefault(){}});
  for(let i=0; i<26 && !g.run('finds.complete'); i++){
    key('Tab');
    if(['Blue sock','Teddy bear','Travel camera'].includes(g.ui.status.textContent)) key('Enter');
  }
  assert.equal(g.ui.findCount.textContent,'3 / 3');
  assert.equal(g.run('state.stage'),0);
});

const flight = g => g.run('world.exchange');
const sockPosition = g => Array.from(g.run('world.findCenter(story.finds[0])'));
const pilotPosition = g => Array.from(g.run('world.center(stars[0])'));

test('a loose sock meets the pilot, travels on the plane and lands in the laundry basket',async()=>{
  const g=await start();
  g.tap(...camera);
  g.tap(...teddy);
  assert.equal(flight(g).phase,'line');
  g.tap(...sock);
  assert.match(g.ui.status.textContent,/All three found!.*pilot/);
  g.frames(18);
  assert.equal(flight(g).phase,'drift');
  assert.ok(flight(g).signal>0);
  assert.ok(sockPosition(g)[0]<sock[0]);
  g.frames(28);
  const {pilot:p,sock:s,phase}=flight(g);
  assert.equal(phase,'carry');
  assert.deepEqual(pilotPosition(g),[p.x,p.y]);
  assert.deepEqual(sockPosition(g),[s.x,s.y]);
  assert.ok(s.x>p.x && s.x-p.x<50 && s.y>p.y);
  g.tap(s.x,s.y);
  g.tap(524,157);
  g.frames(16);
  assert.equal(flight(g).phase,'carry','repeat taps must not restart the flight');
  assert.ok(sockPosition(g)[0]>s.x+40);
  g.frames(12);
  assert.equal(flight(g).phase,'drop');
  assert.ok(sockPosition(g)[1]>200);
  g.frames(30);
  const reaction=flight(g);
  assert.equal(reaction.phase,'thanks');
  assert.ok(reaction.thanks>0 && reaction.wag>0 && reaction.salute>0);
  assert.equal(g.ui.findCount.textContent,'3 / 3');
  assert.equal(g.run('state.stage'),0);
  g.frames(30);
  assert.equal(flight(g).phase,'home');
  assert.deepEqual(sockPosition(g),[475,270]);
  g.tap(...pilotPosition(g));
  assert.match(g.ui.status.textContent,/safely delivered/);
  g.tap(576,219);
  assert.match(g.ui.status.textContent,/Thank you, Captain/);
  g.tap(...sockPosition(g));
  assert.equal(flight(g).phase,'home');
});

test('reduced motion gives an instant, silent thank-you with stationary hearts, including offline',async()=>{
  const g=await start({reduced:true,offline:true});
  const initialPilot=pilotPosition(g);
  g.run('let heard=0; chord=note=()=>{heard++}');
  g.tap(598,159);
  assert.match(g.ui.status.textContent,/pilot returned.*sock.*Thank you/);
  assert.equal(g.run('heard'),0);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  for(const n of [0,1,45,30]){
    g.frames(n);
    const pose=flight(g);
    assert.equal(pose.phase,'home');
    assert.equal(pose.wag,undefined);
    assert.equal(pose.salute,1);
    assert.equal(pose.thanks,1);
    assert.deepEqual(pilotPosition(g),initialPilot);
    assert.deepEqual(sockPosition(g),[475,270]);
  }
  g.ui.motion.onclick();
  g.frames(80);
  assert.equal(flight(g).phase,'home');
  assert.equal(flight(g).thanks,0);
  assert.deepEqual(sockPosition(g),[475,270]);
  assert.equal(g.run('heard'),0);
});

test('pausing during drift, carry, drop or thanks settles the sock without replaying it',async()=>{
  for(const step of [15,52,75,100]){
    const g=await start();
    g.tap(...sock);
    g.frames(step);
    g.ui.motion.onclick();
    assert.equal(flight(g).phase,'home');
    assert.deepEqual(sockPosition(g),[475,270]);
    assert.equal(flight(g).thanks,1);
    const pilot=pilotPosition(g);
    g.frames(10);
    assert.match(g.ui.status.textContent,/pilot returned.*Thank you/);
    assert.deepEqual(pilotPosition(g),pilot);
    g.ui.motion.onclick();
    g.tap(598,159);
    g.frames(35);
    assert.equal(flight(g).phase,'home');
    assert.equal(g.ui.findCount.textContent,'1 / 3');
  }
});

test('the thank-you replaces only its own launch message, never a newer breakfast clue',async()=>{
  for(const ask of [false,true]){
    const g=await start();
    g.tap(...sock);
    g.frames(45);
    if(ask)g.ui.hint.onclick();
    g.frames(38);
    assert.equal(flight(g).phase,'thanks');
    assert.match(g.ui.status.textContent,ask?/middle floor/:/pilot returned.*Thank you/);
  }
});

test('breakfast can proceed during a return, Keep exploring preserves it and replay restores the line',async()=>{
  const g=await start();
  g.tap(524,157);
  g.frames(20);
  deliver(g);
  g.frames(145);
  assert.ok(g.run('inCard'));
  g.ui.explore.onclick();
  assert.deepEqual(sockPosition(g),[475,270]);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  g.ui.tag.onclick();
  g.ui.again.onclick();
  assert.equal(flight(g).phase,'line');
  assert.ok(Math.abs(sockPosition(g)[0]-714)<4);
  assert.equal(g.ui.findCount.textContent,'0 / 3');
  g.tap(...sock);
  assert.equal(flight(g).phase,'drift');
});

test('portrait framing shows both rooms, restores the previous view and respects a manual drag',async()=>{
  for(const drag of [false,true]){
    const g=await start({width:390,height:844});
    const before=g.run('cam.x');
    const button=g.ui.findItems.children[0];
    button.onclick();button.onclick();
    g.frames(28);
    const pt=g.run('screen(714,166)');
    g.tap(pt.x,pt.y);
    g.frames(26);
    assert.ok(g.run('screen(210,190).x')>0);
    assert.ok(g.run('screen(795,200).x')<390);
    if(drag)g.drag(177,328,89,345);
    const expected=drag?g.run('cam.x'):before;
    g.frames(140);
    assert.ok(Math.abs(g.run('cam.x')-expected)<.01);
    assert.equal(g.ui.findCount.textContent,'1 / 3');
    assert.equal(g.run('state.stage'),0);
  }
});

test('on a small screen the player can tap the pilot while the sock hangs from the plane',async()=>{
  const g=await start({width:540,height:360});
  const tap=([x,y])=>g.tap(x*540/1536,y*360/1024);
  tap(sock);
  g.frames(54);
  assert.equal(flight(g).phase,'carry');
  tap(pilotPosition(g));
  assert.equal(g.ui.status.textContent,'Air mail!');
  tap(sockPosition(g));
  assert.match(g.ui.status.textContent,/Fresh sheets/);
  assert.equal(g.ui.findCount.textContent,'1 / 3');
  g.frames(85);
  assert.equal(flight(g).phase,'home');
});

test('the frame limiter keeps full speed at 60 Hz and caps faster screens near 60',async()=>{
  // A little timer jitter is normal in browsers and must not drop frames.
  for(const [hz,low,high] of [[30,29,31],[60,59,61],[120,59,61],[144,59,61]]){
    const g=await start();
    g.run('let draws=0;const paint=world.draw;world.draw=(...a)=>{draws++;paint(...a)}');
    for(let i=0;i<hz*4;i++) g.handlers.frame(1000+i*1000/hz+(i%3-1)*.4);
    const rate=g.run('draws')/4;
    assert.ok(rate>=low && rate<=high,hz+' Hz drew '+rate);
  }
});

test('Tab stays inside the postcard and closing it returns focus',async()=>{
  const g=await start();
  const active=()=>g.run('document.activeElement').id;
  const key=(k,shiftKey=false)=>{
    let stopped=false;
    g.handlers.keydown({key:k,shiftKey,preventDefault(){stopped=true;}});
    return stopped;
  };
  deliver(g);g.frames(145);
  assert.equal(active(),'explore');
  assert.equal(g.ui.game.inert,true);
  for(const id of ['save','again','explore','save']){assert.ok(key('Tab'));assert.equal(active(),id);}
  assert.ok(key('Tab',true));assert.equal(active(),'explore');
  key('Escape');
  assert.equal(g.ui.game.inert,false);
  assert.equal(active(),'game');
  g.ui.tag.focus();g.ui.tag.onclick();key('Escape');
  assert.equal(active(),'tag');
  // Replaying from the toolbar has no dialog to leave, so focus stays put.
  g.ui.hint.focus();g.ui.hint.onclick();
  assert.equal(active(),'hint');
});
