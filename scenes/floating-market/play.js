// A silent way to inspect and play the layered art directly from its folder.
(() => {
  const d=MARKET, paint=MarketPaint, hunt=MarketHunt;
  const get=id=>document.getElementById(id);
  const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
  const place=get('places'), tray=get('cards'), note=get('note');
  const slot='cozy-hidden-worlds:market-art:v1';
  function read(key) {try {return localStorage.getItem(slot+key)} catch {return null}}
  function save(key,text) {try {localStorage.setItem(slot+key,text)} catch {}}
  const found=hunt.restore(read(''));
  const images={}, fingers=new Map();
  let people=[], pick=null, step=0, ring=null, event=null, ready=false;
  let w,h,ratio,view,down,dragged,notice,dirty=true,started,now=0;
  let still=read(':motion')===null ? matchMedia('(prefers-reduced-motion: reduce)').matches : read(':motion')==='still';
  const camera=(x,y,z)=>{view=hunt.camera(w,h,x,y,z);dirty=true};
  const framePlace=i=>{view={...hunt.placeCamera(w,h,i),place:i};dirty=true};
  const point=(x,y)=>[view.x+(x-w/2)/view.scale,view.y+(y-h/2)/view.scale];
  function message(text,hold=3200) {
    clearTimeout(notice);note.textContent=text;
    if (hold) notice=setTimeout(()=>{note.textContent=''},hold);
  }
  function resize() {
    w=Math.max(1,canvas.clientWidth);h=Math.max(1,canvas.clientHeight);
    ratio=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    // Keep a selected place framed on rotation until the player pans or zooms.
    if (view?.place!==undefined) framePlace(view.place);
    else if (!view && found.size && found.size<d.finds.length) framePlace(Number(place.value));
    else if (!view) camera(1630,1270,w<700 ? .82 : 0);
    else camera(view.x,view.y,view.scale===view.min?0:view.scale);
  }
  function zoom(by,x=w/2,y=h/2) {
    const [wx,wy]=point(x,y);
    const z=hunt.camera(w,h,0,0,view.scale*by).scale;
    camera(wx-(x-w/2)/z,wy-(y-h/2)/z,z);
  }
  function visit(i) {
    pick=ring=null;step=0;place.value=i;cards();
    framePlace(i);
    message(d.places[i][0],1300);
  }
  function cards() {
    get('score').textContent=found.size+'/'+d.finds.length;
    get('hint').hidden=found.size===d.finds.length;
    get('again').hidden=!get('hint').hidden;
    get('still').setAttribute('aria-pressed',String(still));
    const rows=d.finds.filter(f=>f.place===Number(place.value));
    rows.sort((a,b)=>Number(found.has(a.id))-Number(found.has(b.id)));
    const active=document.activeElement?.dataset?.item;
    tray.replaceChildren(...rows.map(f=>{
      const b=document.createElement('button'),icon=new Image(),text=document.createElement('span');
      const done=found.has(f.id);
      b.dataset.item=f.id;b.className=done?'done':'';
      icon.src='finds/'+f.id+'.webp';icon.alt='';
      text.textContent=(done?'✓ ':'')+f.name;
      b.title=text.textContent;b.setAttribute('aria-label',b.title);
      b.setAttribute('aria-pressed',String(pick===f.id));b.append(icon,text);
      b.onclick=()=>{
        if (done) return message(f.name+' ✓');
        if (pick!==f.id) {pick=f.id;step=0}
        giveHint();
      };
      return b;
    }));
    if (active) Array.from(tray.children).find(n=>n.dataset.item===active)?.focus();
  }
  function giveHint() {
    const f=hunt.target(pick,Number(place.value),found);
    if (!f) return;
    if (f.id!==pick) step=0;
    pick=f.id;place.value=f.place;
    ring=step>=2?f:null;
    if (ring) camera(f.x,f.y,Math.max(1.22,view.scale));
    else if (Math.abs(f.x-view.x)*view.scale>w/2-24 || Math.abs(f.y-view.y)*view.scale>h/2-24) {
      framePlace(f.place);
    }
    message(hunt.hint(f,step),4500);step=Math.min(step+1,2);
    cards();dirty=true;
  }
  function tap(x,y) {
    const hit=hunt.touch(x,y,view.scale,found,people);
    if (!hit) {
      if (view.scale<.47) camera(x,y,.9);
      return;
    }
    event={...hit,at:now};dirty=true;
    if (hit.type==='find') {
      save('',JSON.stringify([...found]));
      pick=ring=null;step=0;place.value=hit.value.place;
      const next=hunt.target(null,Number(place.value),found);
      if (next) place.value=next.place;
      message(next ? hit.message : 'All 15 found! The kite flies!', next ? 2400 : 0);
      if (!next) {
        event.finale=true;
        if (!still) camera(d.width/2,d.height/2,0);
      }
      cards();
    } else if (hit.item) {
      pick=hit.item.id;place.value=hit.item.place;step=2;ring=null;cards();message(hit.message);
    } else if (hit.message) message(hit.message);
    else message('',0);
  }
  function xy(e) {
    const rect=canvas.getBoundingClientRect();
    return [e.clientX-rect.left,e.clientY-rect.top];
  }
  const distance=([a,b])=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  canvas.onpointerdown=e=>{
    if (!ready||e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,xy(e));
    if (fingers.size===1) {down=xy(e);dragged=false} else dragged=true;
  };
  canvas.onpointermove=e=>{
    const prev=fingers.get(e.pointerId);
    if (!prev) return;
    const [x,y]=xy(e),old=[...fingers.values()];
    fingers.set(e.pointerId,[x,y]);
    if (fingers.size===2) {
      const other=old.find(p=>p!==prev);
      zoom(distance([...fingers.values()])/Math.max(1,distance(old)),(x+other[0])/2,(y+other[1])/2);
    } else if (fingers.size===1) {
      if (distance([[x,y],down])>7) dragged=true;
      if (dragged) camera(view.x-(x-prev[0])/view.scale,view.y-(y-prev[1])/view.scale,view.scale);
    }
  };
  canvas.onpointerup=e=>{
    if (fingers.delete(e.pointerId)&&!dragged&&distance([down,xy(e)])<=7) tap(...point(...xy(e)));
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>{fingers.delete(e.pointerId);dragged=true};
  canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-Math.sign(e.deltaY)*.24),...xy(e))};
  get('more').onclick=()=>zoom(1.42);
  get('less').onclick=()=>zoom(1/1.42);
  get('all').onclick=()=>{camera(d.width/2,d.height/2,0);message('Tap the water to look closer.')};
  get('still').onclick=()=>{still=!still;save(':motion',still?'still':'move');cards();dirty=true};
  get('hint').onclick=giveHint;
  get('again').onclick=()=>{
    found.clear();save('','[]');event=null;started=performance.now();visit(0);
  };
  place.onchange=()=>visit(Number(place.value));
  window.addEventListener('keydown',e=>{
    if (!ready||e.altKey||e.ctrlKey||e.metaKey||e.target===place) return;
    const key=e.key.toLowerCase();
    if (key==='h') giveHint();
    else if (key==='f') get('all').click();
    else if (key==='+'||key==='=') zoom(1.4);
    else if (key==='-') zoom(1/1.4);
    else if (key==='enter' && ring && e.target.tagName!=='BUTTON') tap(ring.x,ring.y);
    else if (key.startsWith('arrow')) {
      const dx=Number(key==='arrowright')-Number(key==='arrowleft');
      const dy=Number(key==='arrowdown')-Number(key==='arrowup');
      camera(view.x+dx*80/view.scale,view.y+dy*80/view.scale,view.scale);
    } else return;
    e.preventDefault();
  });
  function frame(stamp) {
    now=Math.max(0,(stamp-started)/1000);
    if (event&&now-event.at>1.7) {event=null;dirty=true}
    if (dirty||!still) {
      ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
      ctx.translate(w/2,h/2);ctx.scale(view.scale,view.scale);ctx.translate(-view.x,-view.y);
      ctx.beginPath();ctx.save();ctx.rect(0,0,d.width,d.height);ctx.clip();
      people=paint.draw(ctx,images,{found,event,now,still,preview:ring});
      ctx.restore();dirty=false;
    }
    requestAnimationFrame(frame);
  }
  d.places.forEach(([name],i)=>place.add(new Option(name,i)));
  place.value=hunt.target(null,0,found)?.place??0;
  cards();resize();window.addEventListener('resize',resize);
  Promise.all(paint.files.map(name=>new Promise((resolve,reject)=>{
    const im=new Image();
    im.onload=()=>{images[name]=im;resolve()};
    im.onerror=()=>reject(name);
    im.src=name+'.webp';
  }))).then(()=>{
    ready=true;started=performance.now();requestAnimationFrame(frame);
    message(found.size===15?'All 15 found!':'Tap a picture for a riddle.');
  }).catch(name=>message('Missing layer · '+name,0));
})();
