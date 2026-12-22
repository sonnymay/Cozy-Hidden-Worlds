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
      id, style:{}, classList: {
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
