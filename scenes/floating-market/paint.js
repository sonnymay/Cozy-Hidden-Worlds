// Art review player for the big market. No dependency on the hotel or the test corner.
// Input images are addressed by relative path without the extension.
const MarketPaint = (() => {
  const d = MARKET;
  const rims = new Set(['oranges','parasol','fabric','eaves','gate','flowers']);
  const files = new Set(['props/fish-kite','props/leaf','props/lotus','boats/noodle-deck',
    'actors/noodle-otter','actors/noodle-goose','actors/bath-otter','foreground/noodle-rail',
    'foreground/bowl-open','foreground/bowl-closed','foreground/bowl-served']);
  for (const [,,name] of d.sheets) files.add('sheets/'+name);
  for (const [name] of d.fronts) files.add('foreground/'+name+'-front');
  for (const [name] of d.actors) files.add('actors/'+name);
  for (const [hull,,,,,crew] of d.boats) {
    files.add('boats/'+hull);
    files.add('foreground/'+hull+'-front');
    for (const [name] of crew) files.add('actors/'+name);
  }
  for (const {id, cover} of d.finds) {
    files.add('finds/'+id);
    if (cover === 'bowl') continue;
    for (const state of rims.has(cover) ? ['rim'] : ['closed','open']) files.add('covers/'+cover+'-'+state);
  }

  function pose(boat, time, still, bumpAge) {
    let [name,x,y,,direction] = boat;
    if (still) return [x,y,0];
    const glide = name === 'taxi' ? Math.max(0,1-time/3.4)**2 : 0;
    const distance = bumpAge >= 0 && bumpAge < 2 ? Math.abs(bumpAge-1) : Math.abs((time+2)%8-4)/1.65;
    const bump = direction * Math.max(0,1-distance)**2;
    return [x+36*bump-133*glide, y+32*bump-100*glide+3*Math.sin(2*time+x),
      bump*.052+.012*Math.sin(time*1.6+x)];
  }

  // Each sheet contains only architecture and water. The joins precede every guest.
  function background(c,images) {
    for (const [x,y,name] of d.sheets) c.drawImage(images['sheets/'+name],x,y);
  }

  function draw(c, images, state) {
    const {found, event, now, still, preview, base} = state;
    const time = still ? 0 : now;
    const people = [];
    const age = event ? now-event.at : 99;
    const active = name => (event?.id === name || (name==='fish-kite' && event?.finale)) && age >= 0 && age < 1.65;
    const pulse = name => active(name) && !still ? Math.sin(age*Math.PI/1.65) : 0;
    const jiggle = name => pulse(name)*Math.sin(age*12);
    const circle = (x,y,a,b,fill,stroke,width=2) => {
      c.beginPath();
      c.ellipse(x,y,a,b,0,0,2*Math.PI);
      if (fill) {c.fillStyle=fill;c.fill()}
      if (stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
    };
    function photo(name,x,y,w,angle=0) {
      const im=images[name], h=w*im.height/im.width;
      c.save();c.translate(x,y);c.rotate(angle);
      c.drawImage(im,-w/2,-h/2,w,h);c.restore();
    }
    function bubbles(x,y,amount) {
      for(let n=0;n<6;n++) {
        const phase=(amount+n*.147)%1;
        const a=x+Math.cos(n*5)*(20+41*phase), b=y-105*phase;
        const r=4+9*Math.sin(Math.PI*phase);
        circle(a,b,r,r,'#eefcfc68','#ffffedf0',2);
        circle(a-r*.3,b-r*.4,2,2,'#ffffff');
      }
    }
    function actor(id,x,y,h,flip=0,inBoat=false) {
      const im=images['actors/'+id], w=h*im.width/im.height;
      const p = pulse(id), bob = still ? 0 : Math.sin(time*1.6 + x*.073);
      const helper = event?.helper === id && age < 1.65;
      people.push({id,x,y:y-h*.53,r:Math.max(30,Math.min(w*.46,h*.42))});
      if (!inBoat) circle(x,y-4,w*.39,h*.062,'#60281330');
      const hop = id==='leapfrog' ? 95 : id==='bath-otter' ? 5 : 17;
      const excited = helper || (event?.finale && age<1.65);
      const dy = still ? 0 : p*hop+(excited ? Math.abs(Math.sin(age*6))*13:0);
      c.save();c.translate(x,y-dy);
      c.rotate(bob*.014+.13*jiggle(id));c.scale(flip?-1:1,1+.009*bob);
      c.drawImage(im,-w/2,-h,w,h);c.restore();
      if (active(id) && id==='bath-otter') bubbles(x+41,y-h*.65,still ? 0.4:age);
      if (active(id) && id==='leapfrog') bubbles(x,y-12,still ? 0.4:age);
      if (active(id) && id==='napper') {
        c.fillStyle='#6a402d';c.font='bold 26px Georgia';
        c.fillText('z',x+32,y-h-10*p);c.fillText('Z',x+49,y-h-20-27*p);
      }
      if (active(id) && id==='plane-squirrel') {
        c.save();c.translate(x+10+134*(still ? 0.6:age/1.65),y-h-57*p);
        c.fillStyle='#fff3c3';c.strokeStyle='#8c512e';c.lineWidth=2.5;
        c.beginPath();c.moveTo(-25,-17);c.lineTo(29,-9);c.lineTo(-8,10);
        c.lineTo(-5,-4);c.closePath();c.fill();c.stroke();c.lineTo(29,-9);c.stroke();c.restore();
      }
    }
    if (base) c.drawImage(base,0,0); else background(c,images);
    for (const [x,y,w,bloom] of d.lilies) {
      const wave = still ? 0 : 2*Math.sin(time*1.5+x);
      photo('props/'+(bloom?'lotus':'leaf'),x,y+wave,w,x===157 ? 0.38*jiggle('lotus'):0);
    }
    if (active('lotus')) bubbles(157,848,still ? 0.32:age);
    const lift=pulse('fish-kite');
    const kx=1118+(still?0:12*Math.sin(time*.88))+90*lift;
    const ky=167+(still?0:6*Math.sin(time*1.24))-43*lift;
    c.beginPath();c.moveTo(1027,494);c.quadraticCurveTo(1097,389,kx-88,ky+13);
    c.lineWidth=2.4;c.strokeStyle='#92532b';c.stroke();
    photo('props/fish-kite',kx,ky,335,.24*jiggle('fish-kite'));
    if (active('fish-kite')) bubbles(kx-129,ky+12,still ? 0.52:age);
    for (const guest of d.actors) if (!['napper','spool-pup'].includes(guest[0])) actor(...guest);
    for (const [name,x,y,w,h] of d.fronts) c.drawImage(images['foreground/'+name+'-front'],x,y,w,h);
    for (const guest of d.actors) if (['napper','spool-pup'].includes(guest[0])) actor(...guest);
    for (const boat of d.boats) {
      const [name,,,width,dir,crew]=boat;
      const [x,y,a]=pose(boat,time,still,event?.id==='bump' ? age : -1);
      const im=images['boats/'+name], height=width*im.height/im.width;
      circle(x,y+height*.39,width*.39,15,'#265a5c47','#e5fff6a8',4);
      photo('boats/'+name,x,y,width,a);
      for(const [id,dx,dy,h] of crew) actor(id,x+dx,y+dy+dx*a,h,0,true);
      // The front plank covers paws. Keep the rest of the hull behind its crew.
      photo('foreground/'+name+'-front',x,y,width,a);
      if (dir===1 && (active('bump') || (!still && (time+2)%8>=4 && (time+2)%8<4.8))) {
        bubbles(1941,887,still ? 0.6:time);
      }
    }
    const [bath,bx,by,bh]=d.bath;
    const drift = still ? 0 : Math.sin(time*.56)*38;
    circle(bx+drift,by-9,113,18,'#2c787555','#fffdddba',4);
    actor(bath,bx+drift,by+(still?0:4*Math.sin(time*2)),bh,0,true);
    const [nx,ny,nw]=d.noodle, duck=d.finds[0].id;
    const rock = still ? 0 : .009*Math.sin(time*1.8);
    photo('boats/noodle-deck',nx,ny,nw,rock);
    photo('actors/noodle-otter',nx,ny-4*pulse('noodle-otter'),nw,rock);
    photo('actors/noodle-goose',nx+8*pulse('noodle-goose'),ny-7*pulse('noodle-goose'),nw,rock+.04*jiggle('noodle-goose'));
    photo('foreground/noodle-rail',nx,ny,nw,rock);
    const open=active(duck);
    photo('foreground/bowl-'+(open?'open':found.has(duck)?'served':'closed'),nx,ny,nw,rock);
    if (active('noodle-goose') && still) bubbles(593,606,.28);
    people.push({id:'noodle-otter',x:450,y:604,r:66},{id:'noodle-goose',x:600,y:618,r:57});
    for(const {id,x,y,size,cover} of d.finds){
      const taken=found.has(id), rim=rims.has(cover);
      if (cover!=='bowl') {
        if (!taken && rim) photo('finds/'+id,x,y-(id==='paper-fish'?14:0),size);
        const version=rim?'rim':taken?'open':'closed';
        photo('covers/'+cover+'-'+version,x,y,160,-.15*jiggle(id));
      }
      if (active(id)) {
        const t = still ? .65 : Math.min(1,age/.55);
        const py=y-(y<125?-1:1)*(38+45*t);
        circle(x,py,42,42,'#fff5d8ed','#ac5d29',3);
        photo('finds/'+id,x,py,55+7*pulse(id),.18*jiggle(id));
      }
    }
    if (event?.finale && age<1.65) {
      for (let i=0;i<5;i++) {
        const arc = still ? .5 : Math.sin(Math.PI*age/1.65);
        const px = 860+i*142, py = 292+18*Math.cos(i)-100*arc;
        photo('finds/paper-fish',px,py,79,(i-2)*.24);
      }
    }
    if (preview) {
      const {x,y,size}=preview, r=size*.7+13;
      circle(x,y,r,r,null,'#915021',8);
      circle(x,y,r,r,null,'#ffdf62',5);
    }
    return people;
  }
  return {files:[...files],draw,pose,background};
})();
