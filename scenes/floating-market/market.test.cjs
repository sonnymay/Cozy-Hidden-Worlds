const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const load = name => fs.readFileSync(path.join(__dirname, name));
const code = ['market.js','paint.js','hunt.js'].map(load).join('\n');
const [d,p,h] = Function(code+'\nreturn [MARKET,MarketPaint,MarketHunt]')();
function size(file) {
  const b=load(file+'.webp'), type=b.toString('ascii',12,16);
  assert.equal(b.toString('ascii',8,12),'WEBP',file);
  if (type==='VP8X') return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
  if (type==='VP8L') return [1+(b.readUInt32LE(21)&16383),1+((b.readUInt32LE(21)>>>14)&16383)];
  return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
}
const images=Object.fromEntries(p.files.map(file=>{
  const [width,height]=size(file);
  return [file,{file,width,height}];
}));
function frame(state={}) {
  const drawn=new Set();
  const ctx=new Proxy({},{
    get(_,op) {
      return (...args)=>{
        if (op==='drawImage') drawn.add(args.shift().file);
        for (const n of args) if (typeof n==='number') assert.ok(Number.isFinite(n),op+' used '+n);
      };
    }
  });
  const guests=p.draw(ctx,images,{now:3,found:new Set(),still:false,...state});
  return {guests,drawn};
}

test('the file list covers each market image and supporting file once',()=>{
  const manifest=load('FILES.md').toString();
  const files=[...manifest.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)$/gm)].map(([,label,file])=>{
    assert.equal(label,file);
    assert.ok(fs.statSync(path.join(__dirname,file)).isFile(),file);
    return file;
  });
  assert.equal(files.length,new Set(files).size);
  const art=files.filter(file=>file==='market.webp'||(file.includes('/') && file.endsWith('.webp')));
  assert.ok(manifest.includes('**'+files.length+' tracked files**'));
  assert.ok(manifest.includes('**'+art.length+' market art files**'));
  for (const file of fs.readdirSync(__dirname,{recursive:true})) {
    if (/\.(webp|md|html|json|c?js)$/.test(file)) assert.ok(files.includes(file.split(path.sep).join('/')),file);
  }
});
test('market artboards have four overlapping plates and one aligned six-file corner',()=>{
  assert.deepEqual([d.width,d.height],[2304,1536]);
  assert.deepEqual(size('market'),[2304,1536]);
  assert.deepEqual(d.sheets.map(([x,y])=>[x,y]),[[0,0],[768,0],[0,512],[768,512]]);
  for (const [,,id] of d.sheets) assert.deepEqual(size('sheets/'+id),[1536,1024]);
  const corner=JSON.parse(load('corner/layers.json'));
  const files=[...corner.layers,corner.hidingPlace.closed,corner.hidingPlace.open];
  assert.equal(new Set(files).size,6);
  for (const file of files) assert.deepEqual(size('corner/'+file.slice(0,-5)),[3072,2048]);
});
test('all 47 guests appear with finite transforms before a tap, moving or still',()=>{
  for (const still of [false,true]) {
    const {guests,drawn}=frame({still});
    assert.equal(new Set(guests.map(g=>g.id)).size,47);
    for (const g of guests) assert.ok(drawn.has('actors/'+g.id),g.id);
  }
});
test('five places each have three distinct finds with helpers and short clues',()=>{
  assert.equal(d.places.length,5);
  for (let i=0;i<5;i++) assert.equal(d.finds.filter(f=>f.place===i).length,3);
  assert.equal(new Set(d.finds.map(f=>f.id)).size,15);
  const {guests}=frame({still:true});
  for (const f of d.finds) {
    assert.ok(f.x>0 && f.x<2304 && f.y>0 && f.y<1536);
    const g=guests.find(g=>g.id===f.helper);
    const result=h.touch(g.x,g.y,1,new Set(),guests);
    assert.equal(result?.message,f.tip,f.helper);
    assert.deepEqual([0,1,2,3].map(i=>h.hint(f,i)),[f.riddle,f.tip,f.name,f.name]);
    for (const text of [f.riddle,f.tip,f.thanks]) assert.ok(text.length<=36,text);
  }
});
test('find labels match the painted landmarks, including both stretches of the canal',()=>{
  // Independent of camera anchors. Rectangles follow the art, left/top/right/bottom.
  const areas={
    'Canal boats': [[280,535,710,795],[1160,1190,2304,1536]],
    'Dock stalls': [[0,120,540,520],[0,520,235,785]],
    'Upstairs windows': [[1290,120,2280,445]],
    'Kite bridge': [[0,1040,790,1480]],
    'Kite workshop': [[795,470,1510,945]]
  };
  for (const {id,x,y,place} of d.finds) {
    const matches=Object.keys(areas).filter(name=>areas[name].some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b));
    assert.deepEqual(matches,[d.places[place][0]],id);
  }
  const {width,height,hidingPlace:{center:[u,v]}}=JSON.parse(load('corner/layers.json'));
  const [cx,cy,w]=d.noodle, duck=d.finds.find(f=>f.id==='bath-duck');
  assert.ok(Math.hypot(duck.x-(cx+(u-width/2)*w/width),duck.y-(cy+(v-height/2)*w/width))<2);
});
test('each place frames all three tappable finds on phones and desktops',()=>{
  const {guests}=frame({still:true});
  for (const [w,height] of [[320,466],[390,732],[844,291],[1366,658],[1920,968],[2560,1440]]) {
    for (const f of d.finds) {
      const view=h.placeCamera(w,height,f.place);
      const x=w/2+(f.x-view.x)*view.scale, y=height/2+(f.y-view.y)*view.scale;
      assert.ok(Math.min(x,y,w-x,height-y)>=24,f.id+' at '+w+' × '+height);
      assert.equal(h.touch(f.x,f.y,view.scale,new Set(),guests)?.id,f.id);
    }
  }
});
test('all 15 finds collect in one tap and survive reload at portrait, landscape and desktop scales',()=>{
  for (const [w,height] of [[390,732],[844,291],[1366,658]]) {
    const {guests}=frame({still:true});
    let found=new Set();
    for (const [i,f] of d.finds.entries()) {
      const v=h.camera(w,height,f.x,f.y,1.22);
      const x=w/2+(f.x-v.x)*v.scale, y=height/2+(f.y-v.y)*v.scale;
      assert.ok(x>=24 && x<w-24 && y>=24 && y<height-24,f.name);
      const tap=()=>h.touch(f.x,f.y,v.scale,found,guests);
      assert.equal(tap().id,f.id);
      tap();
      found=h.restore(JSON.stringify([...found]));
      assert.equal(found.size,i+1);
      assert.notEqual(h.target(f.id,f.place,found)?.id,f.id);
      const event={id:f.id,helper:f.helper,at:2.6,finale:i===14};
      for (const still of [false,true]) {
        const {drawn}=frame({found,event,still});
        assert.ok(drawn.has('finds/'+f.id));
      }
    }
    assert.equal(h.target(null,0,found),undefined);
  }
});
test('48 CSS pixel targets remain usable off centre, including the overview',()=>{
  const {guests}=frame({still:true});
  for (const f of d.finds) {
    for (const scale of [390/2304,.82,1,1.3,2.6]) {
      const found=new Set();
      assert.equal(h.touch(f.x,f.y,scale,found,guests).type,'find');
    }
    for (const [dx,dy] of [[23,0],[0,23],[-23,0],[0,-23]]) {
      assert.equal(h.touch(f.x+dx/.82,f.y+dy/.82,.82,new Set(),guests)?.id,f.id);
    }
  }
});
test('six lookalikes and eight toys never count as finds',()=>{
  const {guests}=frame({still:true});
  const found=new Set();
  for (const [x,y] of d.decoys) assert.equal(h.touch(x,y,.82,found,guests)?.type,'decoy',x+','+y);
  for (const [name,x,y] of d.toys) {
    const hit=h.touch(x,y,.82,found,guests);
    assert.equal(hit?.type,'toy',name);
    assert.equal(hit.id,name);assert.equal(hit.message,undefined);
    frame({event:{id:hit.id,at:2.4}});
  }
  assert.equal(found.size,0);
});
test('the taxi approaches the pier and the two shop boats bump and separate',()=>{
  const [taxi,,,,a,b]=d.boats;
  const gap=t=>p.pose(b,t,false,-1)[0]-p.pose(a,t,false,-1)[0];
  assert.ok(p.pose(taxi,0,false,-1)[0]<p.pose(taxi,4,false,-1)[0]);
  assert.ok(gap(0)>(a[3]+b[3])/2 && gap(2)<(a[3]+b[3])/2 && gap(4)===gap(0));
  for (const boat of d.boats) assert.deepEqual(p.pose(boat,0,true,1),p.pose(boat,7,true,-1));
});
test('closed covers give way to opened layers and invalid saves cannot inflate progress',()=>{
  const before=frame().drawn;
  const found=h.restore(JSON.stringify([...d.finds.map(f=>f.id),'unknown','bath-duck']));
  const after=frame({found}).drawn;
  assert.equal(found.size,15);assert.equal(h.restore('{').size,0);
  for (const n of ['basket','jar','lotus','parcel','paper','lantern','straw-hat']) {
    assert.ok(before.has('covers/'+n+'-closed'));
    assert.ok(after.has('covers/'+n+'-open'));
    assert.ok(!after.has('covers/'+n+'-closed'));
  }
  assert.ok(before.has('foreground/bowl-closed') && after.has('foreground/bowl-served'));
  assert.ok(frame({found,event:{id:'bath-duck',at:2.8}}).drawn.has('foreground/bowl-open'));
});
