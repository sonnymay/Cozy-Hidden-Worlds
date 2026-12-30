const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const {bundle} = require('../scripts/build.cjs');
const {corner} = require('../scripts/worlds.cjs');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const html = read('index.html');
const shipped = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => read(m[1]));

// Run the real startup, pointer handlers, quest, animation loop and end dialog.
// This harness stubs pixels, audio output and the browser's layout service.
// Storage with one slot per key, like a browser. A bare value fills the first
// world's save. read() joins its progress with the shared settings.
const slot='cozy-hidden-worlds:v1:breadbox-hotel', shared='cozy-hidden-worlds:settings:v1';
function memory(value){
  const entries=new Map(value==null?[]:[[slot,value]]);
  return {entries,getItem:k=>entries.get(k)??null,setItem:(k,v)=>{entries.set(k,v)},
    read:()=>entries.has(slot)?{...JSON.parse(entries.get(slot)),...JSON.parse(entries.get(shared)||'{}')}:null};
}
async function start({width=1536, height=1024, reduced=false, offline=false,
  storage={getItem:()=>null, setItem(){}}, world, seed, fixedVolume=false, slow=null, edit=null}={}) {
  // The builder's test corner is added the way npm run corner adds it.
  const scripts = world==='test-corner' ? shipped.toSpliced(-1,0,...corner.map(read)) : shipped;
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
        remove(...names){ for (const name of names) classes.delete(name); },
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
  for (const m of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
    elements[m[1]]=dom(m[1]);
    elements[m[1]].hidden=/\shidden\b/.test(m[0].replace(/"[^"]*"/g,''));
  }
  const document = {
    getElementById:id=>elements[id], createElement:dom,
    fonts:{load:async()=>{}}, addEventListener(){}
  };
  const search = [world ? 'world='+world : '', seed !== undefined ? 'seed='+seed : ''].filter(Boolean).join('&');
  const sandbox = vm.createContext({
    window:{localStorage:storage,location:{search:search?'?'+search:''},devicePixelRatio:1,addEventListener:(name,fn)=>{handlers[name]=fn;}},
    document, URLSearchParams, matchMedia:() => ({matches:reduced}), console, performance:{now:()=>time},
    Image: class {width=1536; height=1024; async decode(){await slow?.(this.src);}},
    Audio: class {level=1; get volume(){return fixedVolume?1:this.level;} set volume(v){this.level=v;} play(){return Promise.resolve();} pause(){}},
    Path2D:class {ellipse(){} roundRect(){}}, requestAnimationFrame(fn){handlers.frame=fn;}
  });
  const run = code => vm.runInContext(code, sandbox);
  const js = offline ? [...bundle(...(offline===true?[]:[offline])).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]) : [...scripts];
  // The second test world loads exactly like a shipped one, just before the game.
  if (world) js.splice(-1,0,read('tests/fixtures/pond.js'));
  if (world==='noodle-corner') js.splice(-1,0,read('scenes/floating-market/noodle-boat/layers.js'),read('tests/fixtures/noodle-corner.js'));
  // A test may change a script first, to play with pictures that are not painted yet.
  for (const part of js) await run(edit ? edit(part) : part);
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


// Collect the covered targets at the default 1:1 view by real input.
function collectHidden(game) {
  for(const {x,y} of game.run('story.finds.filter(f=>f.cover)')){
    game.tap(x,y);
  }
}
// Playing again always asks first.
function replay(game, seed) {
  game.ui.again.onclick();
  assert.equal(game.ui.ask.hidden,false);
  if (seed !== undefined) game.run(`journal.data.seed = ${seed}`);
  game.ui.restart.onclick();
}
module.exports = {replay, start, targets, deliver, collectHidden, memory};
