// The living market. market.js says where things are, people.js who they are,
// life.js how they move. This file draws them.
function FloatingMarket(images, createCanvas) {
  const {PI, sin, cos, abs, min, max, hypot, floor, atan2} = Math;
  const {acts, jump, bump, stroll, flight, ease, clamp, arc} = marketLife;
  const M = MARKET, TAU = 2*PI, ink = '#6b3a1e';
  const POP = .8, FLY = 1.65, DONE = 3.3; // A present: out it pops, off it flies, thank you.
  const rims = new Set(['oranges','parasol','fabric','eaves','gate','flowers']);
  const late = new Set(['napper','ribbon-mouse','spool-pup']); // In front of the worktable.

  let c, view, now = 0, still = false, born = null, bumpAt = -99, cheerAt = -99, partyAt = -99, wantParty = false;
  let ending = null, gust = -99;
  const taps = new Map(), gifts = new Map(), playing = new Map(), bits = [];

  // -- Guests -------------------------------------------------------------
  const guests = new Map();
  function join(id, x, y, height, flip, boat) {
    const image = images['actors/'+id], who = MARKET_PEOPLE[id];
    guests.set(id,{id, x, y, height, flip: flip ? -1 : 1, boat, who, act: who.act[0], pace: who.act[1],
      beat: guests.size*1.37%7, W: image.width, H: image.height, ...marketParts(image,who.parts,createCanvas)});
  }
  for (const [id, x, y, height, flip] of M.actors) join(id,x,y,height,flip);
  for (const boat of M.boats) for (const [id, dx, dy, height] of boat[5]) join(id,dx,dy,height,0,boat);
  join(M.bath[0],M.bath[1],M.bath[2],M.bath[3]);
  const cooks = {'noodle-otter': [450,604], 'noodle-goose': [600,618]};
  const home = id => cooks[id] || (g => {const [x, y] = g.boat ? [g.boat[1]+g.x,g.boat[2]+g.y] : [g.x,g.y];return [x,y-g.height*.53]})(guests.get(id));

  function boatPose(boat) {
    const [name, x, y, , side] = boat;
    if (still) return [x,y,0];
    let push = 0, rock = 0;
    if (side) {
      const s = now-bumpAt<4 ? bump(now-bumpAt-.55,.55) : bump((now+3)%9-4.5,1.7);
      push = 30*side*s.push;rock = -.12*side*s.rock;
    }
    const wander = side || name==='taxi' ? 0 : 17*sin(now*.42+x), t = now*1.7+x;
    // The taxi rows in while the player first looks around.
    const away = name==='taxi' && born!=null ? 1-ease((now-born)/3.3) : 0;
    return [x+push+wander-190*away,y+3.5*sin(t)-96*away+abs(push)*.35,.02*sin(t*.8)+rock+.05*away*sin(5*now)];
  }

  function pose(g) {
    let {x, y} = g, turn = 0, flip = g.flip, lift = 0, lean = 0, tall = 1, wide = 1;
    if (g.boat) {
      const [bx, by, a] = boatPose(g.boat);
      [x, y, turn] = [bx+g.x*cos(a)-g.y*sin(a),by+g.x*sin(a)+g.y*cos(a),a];
    }
    if (still) return {x,y,turn,flip,lift,lean,tall,wide};
    const k = g.height/100, t = now*g.pace+g.beat;
    let walking = true;
    if (g.id==='bath-otter') {
      // Round and round, wherever the water likes.
      x += 48*sin(now*.45);y += 11*sin(now*.9)+4*sin(now*2.1);turn = .05*sin(now*1.3);
    }
    if (g.who.path) {
      const s = stroll(now+g.beat,g.who.path);
      x += s.dx;y += s.dy;walking = !s.resting;if (s.back) flip = -flip;
    }
    if (g.id==='kingfisher') {
      const u = tapAge(g.id)<4 ? tapAge(g.id)/4 : ((now+9)%17-11)/5;
      if (u>0 && u<1) {const f = flight(u);x += f.dx;y += f.dy;if (f.right) flip = -flip}
    }
    const add = m => {if (!m) return;lift += (m.dy||0)*k;turn += m.turn||0;lean += m.lean||0;tall *= m.tall||1;wide *= m.wide||1};
    if (walking) add(acts[g.act](t));
    if (g.id==='leapfrog' && tapAge(g.id)<1.3) {
      const u = tapAge(g.id)/1.3;
      lift -= 125*arc(u);turn += TAU*ease(u);
    } else if (g.id!=='kingfisher') add(jump(tapAge(g.id)/1.05,taps.get(g.id)?.big ? 1.4 : 1));
    add(jump(caughtAge(g.id)/1.3,1.5));
    if (g.id!=='kingfisher') for (const wave of waves()) add(jump((now-wave.at-hypot(x-wave.x,y-wave.y)/900)/1,wave.big));
    return {x,y,turn,flip,lift,lean,tall,wide};
  }
  const tapAge = id => taps.has(id) ? now-taps.get(id).at : 99;
  // The guest whose lost thing just came home.
  const caughtAge = id => {for (const f of M.finds) if (f.helper===id && gifts.has(f.id)) return now-gifts.get(f.id)-FLY;return -1};

  // Everyone jumps, starting nearest the news: hello, the soup, and the party.
  function waves() {
    const list = [];
    if (born!=null && now-born<8) list.push({at: born+3.1, x: 1577, y: 1304, big: .9});
    if (now-cheerAt<4) for (const n of [0,1.5]) list.push({at: cheerAt+n, x: 502, y: 663, big: 1.3});
    if (now-partyAt<8) for (const n of [0,1.4,2.8]) list.push({at: partyAt+n, x: 1152, y: 768, big: 1.2});
    return list;
  }

  function point(g, [u, v]) {
    const p = pose(g), k = g.height/g.H, x = (u/10-.5)*g.W*k*p.flip, y = (v/10-1)*g.height;
    return [p.x+x*cos(p.turn)-y*sin(p.turn),p.y+p.lift+x*sin(p.turn)+y*cos(p.turn)];
  }
  const keeper = f => {
    const g = guests.get(f.helper);
    return g ? point(g,g.who.hold) : [466,560];
  };

  // -- Small drawing helpers ----------------------------------------------
  const seen = (x, y, r) => x+r>view.left && x-r<view.right && y+r>view.top && y-r<view.bottom;
  const clock = () => still ? 0 : now;
  function put(name, x, y, width, turn = 0, wide = 1, tall = 1) {
    const image = images[name], h = width*image.height/image.width;
    if (!seen(x,y,max(width,h)*.8)) return;
    c.save();c.translate(x,y);c.rotate(turn);c.scale(wide,tall);c.drawImage(image,-width/2,-h/2,width,h);c.restore();
  }
  function oval(x, y, rx, ry, fill, stroke, line = 2) {
    c.beginPath();c.ellipse(x,y,max(0,rx),max(0,ry),0,0,TAU);
    if (fill) {c.fillStyle = fill;c.fill()}
    if (stroke) {c.strokeStyle = stroke;c.lineWidth = line;c.stroke()}
  }
  function trail(points, color, width) {
    c.beginPath();c.moveTo(...points[0]);
    if (points.length===4) c.bezierCurveTo(...points[1],...points[2],...points[3]);else c.quadraticCurveTo(...points[1],...points[2]);
    c.strokeStyle = color;c.lineWidth = width;c.lineCap = 'round';c.stroke();
  }
  // Soft light, painted once.
  const light = createCanvas(64,64), glowing = light.getContext('2d'), soft = glowing.createRadialGradient(32,32,1,32,32,31);
  soft.addColorStop(0,'#fffbe0');soft.addColorStop(.16,'#fff2a0');soft.addColorStop(.4,'#ffd35a88');soft.addColorStop(1,'#ffc23a00');
  glowing.fillStyle = soft;glowing.fillRect(0,0,64,64);
  const glow = (x, y, r, a = 1) => {c.globalAlpha = clamp(a);c.drawImage(light,x-r,y-r,2*r,2*r);c.globalAlpha = 1};

  // Steam: one curling wisp of soft dabs, thick below and thin above, with the
  // grain of the painted paper showing through. Painted once.
  const wisp = createCanvas(96,144), breath = wisp.getContext('2d');
  for (let i=0;i<150;i++) {
    const u = i/150, n = i*.6180339887%1, m = i*.7548776662%1;
    const x = 48+17*sin(u*5.4+.5)*(.35+u)+(n-.5)*(11+17*u), y = 128-112*u+(m-.5)*10, r = 5+9*u*(.5+n);
    const dab = breath.createRadialGradient(x,y,0,x,y,r), a = (.2+.12*m)*sin(PI*min(1,.12+u*.88));
    dab.addColorStop(0,'rgba(255,252,243,'+a.toFixed(3)+')');dab.addColorStop(.55,'rgba(255,252,243,'+(a*.55).toFixed(3)+')');dab.addColorStop(1,'rgba(255,252,243,0)');
    breath.fillStyle = dab;breath.fillRect(x-r,y-r,2*r,2*r);
  }

  // -- Bits that fly about ------------------------------------------------
  const colours = ['#f58aa0','#ffd25e','#fff6de','#7fc7e8','#f2714f'];
  const kinds = {
    heart(b, u) {
      c.scale(b.r,b.r);c.beginPath();c.moveTo(0,.8);c.bezierCurveTo(-1.5,-.3,-.7,-1.2,0,-.45);c.bezierCurveTo(.7,-1.2,1.5,-.3,0,.8);
      c.fillStyle = '#ef6f72';c.fill();c.lineWidth = .18;c.strokeStyle = '#8f3f2c';c.stroke();
    },
    star(b, u) {
      c.rotate(3*u+b.n);c.beginPath();
      for (let i=0;i<10;i++) c.lineTo((i%2?.45:1)*b.r*cos(i*PI/5),(i%2?.45:1)*b.r*sin(i*PI/5));
      c.closePath();c.fillStyle = '#ffdc6a';c.fill();c.lineWidth = 2;c.strokeStyle = '#a5672b';c.stroke();
    },
    bubble(b) {oval(0,0,b.r,b.r,'#f3feff70','#ffffffe0',2);oval(-b.r*.35,-b.r*.4,b.r*.2,b.r*.16,'#fff')},
    petal(b, u) {c.rotate(b.n+4*u);oval(0,0,b.r,b.r*.55,b.n%2?'#f9a9bd':'#ffd9e2','#c96a83',1.4)},
    drop(b) {oval(0,0,b.r*.6,b.r*.8,'#d9fbffd0','#ffffff',1.5)},
    paint(b) {oval(0,0,b.r,b.r*.9,colours[b.n%5],ink,1.8)},
    steam(b, u) {const w = b.r*(2.4+2.4*u), h = b.r*(5+2.6*u);c.rotate(.16*sin(3*u+b.n));c.scale(b.n%2 ? 1 : -1,1);c.drawImage(wisp,-w/2,-h*.6,w,h)},
    note(b) {
      c.fillStyle = c.strokeStyle = b.n%2?'#8a3f5c':'#3f6f6b';c.lineWidth = 2.6;c.lineCap = 'round';
      c.beginPath();c.ellipse(-3,6,5,3.8,-.4,0,TAU);c.fill();c.beginPath();c.moveTo(1.5,5);c.lineTo(1.5,-10);c.quadraticCurveTo(7,-8,8,-3);c.stroke();
    },
    zed(b) {c.fillStyle = '#fffaf0';c.strokeStyle = ink;c.lineWidth = 4;c.lineJoin = 'round';c.font = 'bold '+floor(b.r*2.2)+'px Caveat';c.strokeText('z',0,0);c.fillText('z',0,0)}
  };
  function toss(kind, x, y, count = 5, wide = 44, high = 74, time = 1.35) {
    if (still) return;
    for (let i=0;i<count;i++) bits.push({kind, x: x+(i-(count-1)/2)*wide/count, y, n: i+floor(x), at: now+i*.06,
      dx: (i-(count-1)/2)/count*wide*1.6, dy: -high*(.75+(i*37%10)/20), r: 8+i*7%6, time});
    if (bits.length>170) bits.splice(0,bits.length-170);
  }
  function drawBits() {
    for (const b of bits) {
      const u = (now-b.at)/b.time;
      if (u<=0 || u>=1) continue;
      const falls = b.kind==='drop' || b.kind==='paint' || b.kind==='petal';
      const x = b.x+b.dx*u+6*sin(7*u+b.n), y = b.y+(falls ? b.dy*arc(min(1,u*.8)) +b.r*3*u : b.dy*(1-(1-u)**2));
      if (!seen(x,y,40)) continue;
      c.save();c.translate(x,y);c.globalAlpha = min(1,6*u,3*(1-u));kinds[b.kind](b,u);c.restore();
    }
    let keep = 0;
    for (const b of bits) if (now-b.at<b.time) bits[keep++] = b;
    bits.length = keep;
  }
  // The same few things, over and over, for as long as the market is open.
  function every(kind, x, y, pace, {count = 3, wide = 20, high = 60, r = 9} = {}) {
    if (still || !seen(x,y-high/2,high+wide)) return;
    for (let i=0;i<count;i++) {
      const t = now*pace+i/count, u = t%1, n = floor(t)*7+i*3;
      const b = {n, r: r*(.7+(n*29%7)/10)};
      c.save();c.translate(x+wide*sin(n*2.4+2.6*u)*(.3+u*.7),y-high*u);c.globalAlpha = .95*min(1,5*u,2.4*(1-u));kinds[kind](b,u);c.restore();
    }
  }

  // -- Water ---------------------------------------------------------------
  // Open water, for glints and for fish that jump where nothing is in the way.
  const water = [[715,1090,470,410],[1190,1060,280,270],[1420,950,400,70],[1860,975,420,80],[960,20,220,320],[1450,570,160,190],[250,960,270,130],[1560,740,110,60]];
  const glints = Array.from({length: 54}, (_, i) => {
    const [x, y, w, h] = water[[0,1,0,2,3,4,0,5,6,1,7,0][i%12]], a = i*.6180339887%1, b = i*.7548776662%1;
    return [x+w*a,y+h*b,16+i*13%26,i*2.1];
  });
  const pools = [[880,1190],[1330,1190],[1480,975],[2010,1015],[1050,255],[360,1015],[1545,640],[1080,1130],[760,1460]];
  function ripple(x, y, u, size = 60, a = 1) {
    if (!(u>0 && u<1) || !seen(x,y,size)) return;
    c.globalAlpha = a*(1-u);oval(x,y,size*(.25+.75*u),size*.32*(.25+.75*u),null,'#f4fffa',3.4);c.globalAlpha = 1;
  }
  function drawWater() {
    const t = clock();
    c.strokeStyle = '#effffb';c.lineCap = 'round';c.lineWidth = 3.4;
    for (const [x, y, w, n] of glints) {
      const a = still ? .4 : .5+.5*sin(t*1.1+n), px = x+(still ? 0 : 14*sin(t*.35+n));
      if (a<.08 || !seen(px,y,w)) continue;
      c.globalAlpha = .62*a;c.beginPath();c.moveTo(px-w/2,y);c.quadraticCurveTo(px,y-4,px+w/2,y);c.stroke();
    }
    c.globalAlpha = 1;
  }
  function leap(x, y, u, way = 1) {
    if (!(u>0 && u<1.7)) return;
    ripple(x-46*way,y,u*1.2);ripple(x+46*way,y,(u-.8)*1.2);
    if (u>=1 || !seen(x,y-60,130)) return;
    const slope = atan2(-(1-2*u)*250,92)*way;
    c.save();c.translate(x+(u-.5)*92*way,y+8-66*arc(u));c.rotate(slope);c.scale(way,1);
    // Hide it below the water line at both ends.
    c.globalAlpha = min(1,9*u,9*(1-u));
    const flick = 5*sin(26*u);
    c.beginPath();c.moveTo(-14,0);c.lineTo(-30,-10+flick);c.lineTo(-26,flick*.6);c.lineTo(-30,11+flick);c.closePath();
    c.fillStyle = '#ffb14f';c.fill();c.strokeStyle = ink;c.lineWidth = 2.6;c.lineJoin = 'round';c.stroke();
    oval(0,0,19,10.5,'#ff9143',ink,2.6);oval(-3,-4,8,4,'#fff3dc');oval(11,-2,2.3,2.6,'#3a2013');oval(6,3,3,1.8,'#ff7d7d');
    c.restore();
  }
  function drawFish() {
    if (still) return;
    for (const [pace, shift] of [[4.3,0],[5.9,4]]) {
      const n = floor(now/pace), [x, y] = pools[(n*5+shift)%pools.length];
      leap(x,y,(now%pace-.6)/1.05,n%2 ? 1 : -1);
    }
    for (const b of splashes) leap(b.x,b.y,(now-b.at)/1.05,b.way);
    while (splashes.length && now-splashes[0].at>2) splashes.shift();
  }
  const splashes = [];

  // -- Guests on the page --------------------------------------------------
  function part(g, p, t, lively) {
    if (p.poses) {
      // side: this one only swings that way, over the body and never off it.
      const turn = still ? 0 : p.swing*(sin(t*p.pace*1.25)+(p.side||0))*(lively>1 ? 1.5 : 1);
      const [first] = p.poses, last = p.poses[p.poses.length-1];
      const pose = p.poses[clamp(Math.round((turn-first.angle)/(last.angle-first.angle)*(p.poses.length-1)),0,p.poses.length-1)];
      c.save();c.translate(p.px,p.py);c.rotate(turn-pose.angle);c.translate(-p.px,-p.py);c.drawImage(pose.picture,pose.left,pose.top);c.restore();
      return;
    }
    c.save();c.translate(p.px,p.py);
    if (p.toss) {
      const u = (t*p.pace*lively)%1, air = u/.74;
      if (!still && air<1) {c.translate(0,-p.toss*g.H*.3*arc(air));c.rotate(TAU*ease(air))}
    } else if (p.spin) c.rotate(still ? 0 : now*p.spin*(tapAge(g.id)<2 || now-gust<2.5 ? 4 : 1));
    c.translate(-p.px,-p.py);c.drawImage(p.picture,p.left,p.top);c.restore();
  }
  function drawGuest(g) {
    const p = pose(g), {height: h} = g, w = h*g.W/g.H, k = h/g.H;
    if (!seen(p.x,p.y+p.lift-h/2,h*1.1)) return;
    if (!g.boat && g.id!=='kingfisher' && g.id!=='bath-otter') {
      const up = clamp(-p.lift/90);
      oval(p.x,p.y-4,w*.38*(1-.45*up),h*.06*(1-.45*up),'#6028132e');
    }
    const lively = tapAge(g.id)<1.4 || abs(caughtAge(g.id)-.7)<.8 ? 2 : 1, t = now+g.beat;
    c.save();c.translate(p.x,p.y+p.lift);c.rotate(p.turn);c.transform(1,0,-p.lean,1,0,0);c.scale(p.flip*p.wide,p.tall);
    c.scale(k,k);c.translate(-g.W/2,-g.H);
    for (const q of g.behind) part(g,q,t,lively);
    c.drawImage(g.body,0,0,g.W,g.H);
    for (const q of g.front) part(g,q,t,lively);
    // What came home stays in the paws.
    for (const f of M.finds) if (f.helper===g.id && landed(f.id)) {
      const [u, v, size] = g.who.hold, image = images['finds/'+f.id], s = size/k;
      c.save();c.translate(u/10*g.W,v/10*g.H);c.scale(p.flip,1);c.rotate(still ? 0 : .12*sin(now*2.2+u));
      c.drawImage(image,-s/2,-s*image.height/image.width/2,s,s*image.height/image.width);c.restore();
    }
    c.restore();
    const [x, y] = [p.x,p.y+p.lift-h];
    if (g.id==='napper') every('zed',p.x-20,y+8,.36,{count: 3, wide: 16, high: 54, r: 11});
    if (g.id==='musician' || g.id==='monkey') every('note',p.x+w*.3,y+h*.3,.42,{count: 2, wide: 26, high: 70});
    if (g.id==='bath-otter') every('bubble',p.x+w*.22,y+h*.4,.33,{count: 6, wide: 46, high: 96, r: 10});
    if (g.id==='squirrel') every('steam',p.x-w*.3,y+h*.25,.5,{count: 2, wide: 6, high: 34, r: 7});
  }
  const landed = id => gifts.has(id) && (still || now-gifts.get(id)>=FLY);

  function drawBoat(boat) {
    const [name, , , width] = boat, [x, y, a] = boatPose(boat);
    if (!seen(x,y-60,width*.75)) return;
    const image = images['boats/'+name], h = width*image.height/image.width, t = clock();
    oval(x,y+h*.39,width*.39,15,'#265a5c47','#e5fff6a8',4);
    if (!still) for (const n of [0,.5]) ripple(x-width*.1,y+h*.4,(t*.36+n+x*.01)%1,width*.55,.7);
    put('boats/'+name,x,y,width,a);
    for (const [id] of boat[5]) drawGuest(guests.get(id));
    put('foreground/'+name+'-front',x,y,width,a);
    if (name==='pineapple' && !still && tapAge('monkey')<.1) toss('note',x+40,y-90,1);
  }

  // -- The noodle boat -----------------------------------------------------
  // Drawn on its own 3072 x 2048 artboard, back to front.
  const board = {
    'otter-body': [632,495,1176,844], 'otter-reach': [1241,556,518,300], 'otter-head': [634,150,1117,527], 'otter-blink': [1178,327,283,126],
    'goose-body': [1833,316,848,845], 'goose-head': [1861,308,416,332], 'goose-wing': [2246,614,338,240], 'otter-ladle': [977,680,677,426], surprise: [1675,343,286,276]
  };
  const paint = id => c.drawImage(images['cook/'+id],...board[id]);
  function around([x, y], turn, dx, dy, draw) {c.save();c.translate(x+dx,y+dy);c.rotate(turn);c.translate(-x,-y);draw();c.restore()}
  const spun = ([px, py], turn, dx, dy, [x, y]) => [px+dx+(x-px)*cos(turn)-(y-py)*sin(turn),py+dy+(x-px)*sin(turn)+(y-py)*cos(turn)];
  function drawCooks() {
    const [bx, by, bw] = M.noodle, t = clock(), k = bw/3072;
    if (!seen(bx,by,bw*.7)) return;
    if (!still) for (const n of [0,.5]) ripple(bx-10,by+96,(t*.3+n)%1,bw*.6,.7);
    const e = ending ?? -1, shared = e>=3.5;
    // Every few seconds she tries for the noodle again.
    const s = min(tapAge('noodle-goose'),tapAge('noodle-otter'))<2.4 ? min(tapAge('noodle-goose'),tapAge('noodle-otter')) : (now+2)%6.5;
    let pull = still ? .25 : s<2.4 ? ease(s/.7)*(1-ease((s-1.9)/.5)) : 0, slip = 0;
    if (e>=0 && e<3.5) {pull = .3+ease(e/2.5)*1.25+.12*sin(13*e);if (e>2.75) {slip = (e-2.75)/.75;pull = 0}}
    if (shared) pull = 0;
    const shake = still ? 0 : pull*.02*sin(17*now), wave = still ? 0 : sin(2.2*now);
    const happy = shared && !still ? abs(sin(4.2*now)) : 0;
    c.save();c.translate(bx,by+(still ? 0 : 3*sin(1.8*t)));c.rotate(still ? 0 : .013*sin(1.6*t)+.03*pull*sin(6*now));c.scale(k,k);c.translate(-1536,-1024);
    c.drawImage(images['boats/noodle-deck'],0,0,3072,2048);

    const otterFeet = [1190,1330], gooseFeet = [2330,1130];
    const otter = [otterFeet,-.02+.05*wave*(1-min(1,pull))+.13*pull+shake-(slip ? .3*sin(PI*slip) : 0),30*pull,(still ? 0 : -14*abs(wave))-70*happy-150*sin(PI*slip)];
    const goose = [gooseFeet,.03*wave+.21*pull-shake+(slip ? 1.1*sin(PI*slip) : 0)-(shared ? .1 : 0),70*pull+190*sin(PI*slip)-(shared ? 150 : 0),-80*happy-190*sin(PI*slip)];
    around(...otter,() => {
      around([1420,740],-.16*wave-.3*pull-.4*happy,0,0,() => paint('otter-reach'));
      paint('otter-body');
      around([1190,640],.045*(still ? 0 : sin(1.5*now))-.06*pull,0,0,() => {
        paint('otter-head');
        if (happy || slip || (!still && now%4.3<.14)) paint('otter-blink');
      });
    });
    around(...goose,() => {
      paint('goose-body');
      around([2290,800],still ? 0 : -(.08+.5*min(1,pull)+.4*happy)*abs(sin((pull ? 13 : 3)*now)),0,0,() => paint('goose-wing'));
      paint('goose-head');
    });
    // One noodle. It reaches from the pot to her beak, or from smile to smile.
    const beak = spun(...goose,[1950,500]), from = shared ? spun(...otter,[1372,520]) : [1800,1046];
    if (!slip || slip>.7) {
      const sway = still ? 0 : 26*sin(3*now), sag = shared ? 190-70*happy : 120*(1-min(1,pull));
      const curve = shared ? [from,[from[0]+140,from[1]+sag],[beak[0]-140,beak[1]+sag],beak]
        : [from,[from[0]-30+sway,from[1]-240],[beak[0]-60-sag+sway,beak[1]+230],beak];
      trail(curve,'#8d5427',46);trail(curve,'#f8dc92',29);
    } else {
      // Snap! It curls up into the air.
      c.save();c.translate(1760,500-420*arc(slip/.7));c.rotate(9*slip);
      trail([[-190,60],[-60,-160],[60,170],[200,-50]],'#8d5427',46);trail([[-190,60],[-60,-160],[60,170],[200,-50]],'#f8dc92',29);c.restore();
    }
    if (!still && ((pull>.55 && e<0) || (slip>0 && slip<.6))) paint('surprise');
    // The ladle arm stays joined at the shoulder and reaches for the pot from there.
    const shoulder = [1065,770], bowl = [1545,1000], [sx, sy] = spun(...otter,shoulder);
    const tx = bowl[0]+.35*(sx-shoulder[0]), ty = bowl[1]+.7*(sy-shoulder[1]);
    const reach = hypot(tx-sx,ty-sy)/hypot(480,230), aim = atan2(ty-sy,tx-sx)-atan2(230,480);
    c.save();c.translate(sx,sy);c.rotate(aim+(still ? 0 : .045*sin(2.6*now)));c.scale(reach,reach);c.translate(-shoulder[0],-shoulder[1]);paint('otter-ladle');c.restore();
    c.drawImage(images['foreground/noodle-rail'],0,0,3072,2048);
    const duck = M.finds[0].id, age = gifts.has(duck) ? now-gifts.get(duck) : 99;
    const [wide, tall, turn] = lid(duck,age);
    around([1088,1450],turn,0,0,() => {
      c.translate(1088,1450);c.scale(wide,tall);c.translate(-1088,-1450);
      c.drawImage(images['foreground/bowl-'+(gifts.has(duck) ? (!still && age<FLY && age>.2 ? 'open' : age<=.2 && !still ? 'closed' : 'served') : 'closed')],0,0,3072,2048);
    });
    c.restore();
    every('steam',528,628,.45,{count: 4, wide: 20, high: 66, r: 9});
    if (shared) every('heart',528,560,.5,{count: 3, wide: 46, high: 74, r: 11});
  }

  // -- Hiding places -------------------------------------------------------
  // A lid rattles now and then while somebody is still inside. One tap opens it.
  function lid(id, age) {
    if (still) return [1,1,0];
    if (age<.2) {const k = sin(PI*age/.2);return [1+.12*k,1-.16*k,0]}
    if (age<.75) {const v = (age-.2)/.55, k = sin(3*PI*v)*(1-v);return [1-.13*k,1+.2*k,0]}
    if (gifts.has(id)) return [1,1,0];
    const n = M.finds.findIndex(f => f.id===id), s = (now+n*2.3)%8.6;
    return s<.6 ? [1,1+.03*sin(PI*s/.6),.045*sin(32*s)*(1-s/.6)] : [1,1,0];
  }
  const behind = new Set(['oranges']); // Its seller stands in front.
  function drawHiding(back) {
    for (const f of M.finds) {
      if (behind.has(f.cover)!==back) continue;
      const taken = gifts.has(f.id), rim = rims.has(f.cover), age = taken ? now-gifts.get(f.id) : 99;
      if (f.cover==='bowl' || !seen(f.x,f.y,110)) continue;
      const wave = still ? 0 : sin(now*2+f.x);
      if (!taken && rim) put('finds/'+f.id,f.x,f.y-(f.id==='paper-fish' ? 14 : 0)+1.5*wave,f.size,.05*wave);
      const [wide, tall, turn] = lid(f.id,age);
      put('covers/'+f.cover+'-'+(rim ? 'rim' : taken && (still || age>.2) ? 'open' : 'closed'),f.x,f.y,160,turn,wide,tall);
      if (f.id==='firefly' && !taken) glow(f.x,f.y,still ? 34 : 34+7*sin(now*3),.55);
    }
  }
  // Out it pops, spins once, then flies home to its owner.
  function drawGifts() {
    if (still) return;
    for (const f of M.finds) {
      const age = gifts.has(f.id) ? now-gifts.get(f.id) : 99;
      if (age<.12 || age>=FLY) continue;
      const up = f.y<125 ? 1 : -1, [ex, ey] = keeper(f), size = guests.get(f.helper)?.who.hold[2] || 40;
      let x = f.x, y = f.y+up*70, k = 1.5, turn = 0;
      if (age<POP) {
        const u = clamp((age-.12)/.4), back = 1+2.2*(u-1)**3+1.2*(u-1)**2;
        y = f.y+up*70*back;k = .4+1.1*back;turn = .16*sin(9*age);
        c.save();c.translate(x,y);c.rotate(age*.8);c.globalAlpha = .8*clamp((age-.12)*5);
        c.fillStyle = '#fff3b4';
        for (let i=0;i<8;i++) {c.rotate(PI/4);c.beginPath();c.moveTo(0,0);c.lineTo(-9,-62*back);c.lineTo(9,-62*back);c.fill()}
        c.restore();
      } else {
        const u = ease((age-POP)/(FLY-POP)), a = hypot(ex-x,ey-y)*.18+55;
        x += (ex-x)*u;y += (ey-y)*u-a*arc(u);k = 1.5-.5*u;turn = TAU*u*(ex<f.x ? -1 : 1);
        for (let i=1;i<5;i++) glow(x-(ex-f.x)*.045*i*cos(PI*u/2),y+10*i*(u<.5 ? 1 : -1)*.6,11-i*1.6,.8);
      }
      put('finds/'+f.id,x,y,f.size+(size-f.size)*clamp((age-POP)/(FLY-POP)),turn,k,k);
    }
  }

  // -- Everything else that moves -------------------------------------------
  const toyAge = id => playing.has(id) ? now-playing.get(id) : 99;
  function drawLilies() {
    const t = clock(), pop = toyAge('lotus');
    M.lilies.forEach(([x, y, w, bloom], i) => {
      const s = still ? 0 : sin(1.5*t+x), hop = x===157 && bloom ? jump(pop/1.1,1.4) : null;
      put('props/'+(bloom ? 'lotus' : 'leaf'),x+3*(still ? 0 : sin(.6*t+i)),y+2.6*s+(hop?.dy||0),w,.035*s+(hop?.turn||0),hop?.wide||1,hop?.tall||1);
    });
  }
  // The big kite swims in the wind: narrow slices, each a little later.
  function drawKite() {
    const image = images['props/fish-kite'], w = 335, h = w*image.height/image.width, age = toyAge('fish-kite'), t = clock();
    const u = clamp(age/1.7), loop = !still && age<1.7 ? u : 0, a = TAU*ease(loop);
    const e = ending!=null && ending<9 ? ending : -1;
    const x = 1118+(still ? 0 : 20*sin(.88*t))+85*sin(a), y = 167+(still ? 0 : 11*sin(1.3*t))-(1-cos(a))*28+(e>0 && !still ? 14*sin(5*e) : 0);
    const turn = (still ? 0 : .07*sin(1.1*t))+a, hand = point(guests.get('kite-twins-a'),[6.2,4.9]);
    const nose = [x-88*cos(turn)-13*sin(turn),y-88*sin(turn)+13*cos(turn)];
    trail([hand,[(hand[0]+nose[0])/2+24*(still ? 0 : sin(1.6*t)),(hand[1]+nose[1])/2+46],nose],'#92532b',2.6);
    if (!seen(x,y,270)) return;
    c.save();c.translate(x,y);c.rotate(turn);
    const cuts = still ? 1 : 26, sw = image.width/cuts, dw = w/cuts;
    for (let i=0;i<cuts;i++) {
      const v = i/cuts, dy = still ? 0 : (3+15*v*v)*sin(5*v-4.2*now);
      c.drawImage(image,i*sw,0,min(sw+1.5,image.width-i*sw),image.height,-w/2+i*dw,-h/2+dy,dw+.75,h);
    }
    c.restore();
  }
  const lanterns = [[278,95],[505,50],[489,230],[66,420],[329,290],[700,140],[1512,205],[1802,248],[2133,278],[1900,515],[58,1265],[220,1285],[830,1040],[1965,1262],[2186,1230]];
  function drawLanterns() {
    lanterns.forEach(([x, y], i) => {
      if (!seen(x,y,70)) return;
      const lit = toyAge('lantern-'+i)<2 ? .5 : 0;
      glow(x,y,still ? 42 : 42+6*sin(now*2+i),(still ? .3 : .3+.12*sin(now*2.7+i*2))+lit);
    });
  }
  const swarm = Array.from({length: 34}, (_, i) => {
    const [x, y] = [[215,150],[430,120],[120,520],[700,220],[960,590],[1290,560],[850,800],[1400,760],[330,1060],[540,1150],[160,1400],[720,1240],[1960,1180],[2160,1310],[1760,640],[2020,720],[1500,1400]][i%17];
    return [x,y,46+i*17%60,.22+(i%7)*.035,i*1.9];
  });
  function drawFireflies() {
    const free = gifts.has('firefly');
    for (const [x, y, r, pace, n] of swarm) {
      if (!seen(x,y,r+30)) continue;
      const t = still ? n : now*pace*2.4+n, a = still ? .8 : .28+.72*max(0,sin(t*2.3+n))**.7;
      const px = x+r*sin(t)+18*sin(2.7*t), py = y+r*.6*cos(1.3*t)-10*sin(2.1*t);
      glow(px,py,20,a);if (a>.5) oval(px,py,2.6,2.6,'#fffdf0','#c98a1f',1.2);
    }
    if (free && !still && seen(584,1040,140)) for (let i=0;i<5;i++) glow(584+74*cos(now*1.7+i*1.26),1024+30*sin(now*1.7+i*1.26),17,.9);
  }
  const wings = [[70,540,'gold'],[330,370,'blue'],[255,1390,'pink'],[930,560,'gold'],[1320,770,'pink'],[1870,1340,'blue'],[1330,330,'gold']];
  function drawButterflies() {
    wings.forEach(([x, y, colour], i) => {
      const t = still ? 0 : now*.55+i*2, px = x+56*sin(t)+22*sin(2.3*t), py = y-24+30*sin(1.7*t)+8*sin(5*t), flap = still ? .85 : .35+.65*abs(sin(now*9+i));
      if (!seen(px,py,30)) return;
      const image = images['props/butterfly-'+colour], half = image.width/2, size = 42;
      c.save();c.translate(px,py);c.rotate(.4*cos(t));
      // The two painted wings close towards the body.
      for (const side of [0,1]) c.drawImage(image,side*half,0,half,image.height,(side-1)*size/2*flap,-size/2,size/2*flap,size);
      c.restore();
    });
  }
  // Petals drift from the vines upstairs down to the canal.
  function drawPetals() {
    if (still) return;
    for (let i=0;i<14;i++) {
      const t = now*.085+i/14, u = t%1, n = floor(t)*5+i;
      const x = 1290+(n*173%960)+60*sin(5*u+n), y = 150+u*760;
      if (!seen(x,y,20)) continue;
      c.save();c.translate(x,y);c.rotate(6*u+n);c.globalAlpha = min(1,8*u,5*(1-u));oval(0,0,7.5,4.4,n%2 ? '#f9a9bd' : '#ffdbe4','#d17c93',1.3);c.restore();
    }
  }
  // Paper planes and a flock of little paper kites.
  function drawFlyers() {
    if (still) return;
    const u = tapAge('plane-squirrel')/2.3;
    if (u>0 && u<1) {
      const a = TAU*ease(u), x = 440+190*sin(a*.5)+120*sin(a), y = 1130-110*(1-cos(a))-40*sin(a);
      c.save();c.translate(x,y);c.rotate(cos(a)>0 ? -.4*cos(a) : .3);c.scale(cos(a*.5)<0 ? -1 : 1,1);
      c.beginPath();c.moveTo(-26,-14);c.lineTo(28,-6);c.lineTo(-8,12);c.lineTo(-6,-2);c.closePath();
      c.fillStyle = '#e3f0b8';c.strokeStyle = '#6e8042';c.lineWidth = 2.6;c.lineJoin = 'round';c.fill();c.stroke();c.beginPath();c.moveTo(-6,-2);c.lineTo(28,-6);c.stroke();c.restore();
    }
    const e = ending!=null && ending>3.9 && ending<9 ? ending-3.9 : -1;
    if (e>0) for (let i=0;i<11;i++) {
      const v = (e-i*.22)/4.2;
      if (v<=0 || v>=1) continue;
      put('props/fish-kite',300+1900*v,560-330*sin(PI*v)+(i%4)*70+26*sin(6*e+i),128,.2*cos(6*e+i),-1,1);
    }
  }

  let bumped = 0;
  function moments(state) {
    // Bumping boats throw petals and make both captains jump.
    const beat = floor((now+3-4.5)/9);
    const hit = now-bumpAt<4 ? now-bumpAt>=.55 && bumped!==bumpAt : beat!==bumped && bumped%1===0;
    if (hit) {
      bumped = now-bumpAt<4 ? bumpAt : beat;
      if (now>2 && !still) {
        toss('petal',1943,850,9,120,70);
        for (const id of ['florist','postie']) taps.set(id,{at: now});
      }
    } else if (now-bumpAt>=4 && bumped%1) bumped = beat;
    if (born!=null && !still && now-born>3.2 && now-born<3.3 && !welcomed) {welcomed = true;toss('heart',1530,1190,5);toss('star',2021,1260,4);taps.set('welcome-cat',{at: now, big: true});taps.set('skiff-duck',{at: now+.2})}
    for (const f of M.finds) if (gifts.has(f.id) && !thanked.has(f.id)) {
      if (still) {thanked.add(f.id);continue}
      const age = now-gifts.get(f.id);
      if (age>=FLY) {thanked.add(f.id);const [x, y] = keeper(f);toss('heart',x,y-20,6,70,86);if (f.helper==='noodle-otter') taps.set('noodle-otter',{at: now})}
    }
    if (wantParty && gifts.size===M.finds.length && [...gifts.values()].every(at => still || now-at>DONE)) {
      wantParty = false;
      if (!still) partyAt = now;
    }
    const e = state.endingAt>=0 || state.stage>=marketTaskCount ? now-state.endingAt : null;
    if (e==null || state.stage<marketTaskCount) {ending = null;return}
    if (ending!=null && ending<2.75 && e>=2.75 && !still) {toss('star',540,600,9,190,120);cheerAt = now+.5}
    if (ending!=null && ending<4 && e>=4 && !still) toss('heart',530,560,9,210,130);
    ending = e;
  }
  let welcomed = false;
  const thanked = new Set(), marketTaskCount = 4;

  // -- What the shared game asks for -----------------------------------------
  const everywhere = {left: 0, top: 0, right: M.width, bottom: M.height};
  const scene = {
    draw(ctx, time, state, seenPart) {
      c = ctx;view = seenPart || everywhere;now = time;
      if (born===null && state.stage===0 && !gifts.size && !still && time<1.5) born = time;
      moments(state);
      c.drawImage(images.source,0,0,M.width,M.height);
      drawWater();drawLilies();drawFish();drawKite();drawHiding(true);
      for (const g of guests.values()) if (!g.boat && !late.has(g.id) && g.id!==M.bath[0]) drawGuest(g);
      for (const [name, x, y, w, h] of M.fronts) if (x<view.right && x+w>view.left && y<view.bottom && y+h>view.top) c.drawImage(images['foreground/'+name+'-front'],x,y,w,h);
      for (const id of late) drawGuest(guests.get(id));
      drawLanterns();
      for (const boat of M.boats) drawBoat(boat);
      const tub = guests.get(M.bath[0]), at = pose(tub), t = clock();
      oval(at.x,at.y-9,113,18,'#2c787555','#fffdddba',4);
      if (!still) for (const n of [0,.5]) ripple(at.x,at.y-6,(t*.5+n)%1,170,.9);
      drawGuest(tub);drawCooks();drawHiding(false);
      every('steam',596,222,.4,{count: 5, wide: 26, high: 74, r: 13});
      every('steam',1957,330,.4,{count: 2, wide: 8, high: 40, r: 7});
      drawPetals();drawButterflies();drawFireflies();drawFlyers();drawGifts();drawBits();
    },
    fire(id, x, y, time, big) {
      now = time;
      if (!id) {
        // The canal answers too.
        if (!still && water.some(([l, t, w, h]) => x>l && x<l+w && y>t && y<t+h)) splashes.push({x,y,at: now,way: splashes.length%2 ? -1 : 1});
        return;
      }
      const age = tapAge(id);
      if (age<.35) return;
      taps.set(id,{at: now, big});
      const [cx, cy] = scene.center([id,x,y]);
      if (big) toss('heart',cx,cy-40,6,70);
      const kind = {musician: 'note', monkey: 'note', 'bath-otter': 'bubble', leapfrog: 'drop', napper: 'zed', 'brush-pup': 'paint', 'paint-bunny': 'paint', 'paint-cat': 'paint',
        'flower-bun': 'petal', hedgehog: 'petal', squirrel: 'steam', 'tea-pig': 'steam', 'tea-bunny': 'steam', breezy: 'petal', turtle: 'star', juggler: 'star', 'bun-panda': 'star', 'noodle-goose': 'star'}[id];
      if (kind) toss(kind,cx,cy-30,kind==='bubble' ? 10 : 6,80);else if (!big) toss('heart',cx,cy-50,2,30,50);
      if (id==='breezy') gust = now;
      if (id==='florist' || id==='postie') scene.playToy({id: 'bump'},time);
      // Friends nearby look up and hop as well.
      for (const g of guests.values()) if (g.id!==id && tapAge(g.id)>2) {
        const [gx, gy] = scene.center([g.id]), d = hypot(gx-cx,gy-cy);
        if (d<(big ? 330 : 165)) taps.set(g.id,{at: now+.12+d/700});
      }
    },
    playToy({id, x, y}, time) {
      now = time;
      if (toyAge(id)<1.2) return;
      playing.set(id,now);
      if (id==='bump') bumpAt = now;
      else if (id==='lotus') toss('bubble',x,y-10,8,90,100);
      else if (id==='buns' || id==='teapot') toss('steam',x,y-20,9,60,90);
      else if (id.startsWith('lantern')) toss('star',x,y,7,110,70);
      else if (id.startsWith('flowers')) toss('petal',x,y-20,10,130,80);
      else if (id==='coconuts') toss('drop',x,y-20,9,120,80);
    },
    toyActive: id => toyAge(id)<1.7,
    openSurprise() {},
    quiet(on) {still = on;if (on) {bits.length = 0;splashes.length = 0;partyAt = -99}},
    reset() {taps.clear();gifts.clear();playing.clear();thanked.clear();bits.length = splashes.length = 0;born = null;wantParty = false;ending = null;cheerAt = partyAt = -99;welcomed = false},
    center([id]) {
      if (cooks[id]) return cooks[id];
      const g = guests.get(id), p = pose(g);
      return [p.x,p.y-g.height*.53];
    },
    home,
    findCenter: f => [f.x,f.y],
    // Older saves may hold a cover that was opened but not emptied. It simply closes.
    openFind() {},
    startExchange(id, already) {
      gifts.set(id,already ? -99 : now);
      if (already) {thanked.add(id);return}
      const f = M.finds.find(item => item.id===id);
      toss('star',f.x,f.y-30,8,120,90);
      if (f.cover==='lotus' || f.cover==='bowl') toss('drop',f.x,f.y,7,100,70);
      if (f.cover==='flowers' || f.cover==='gate') toss('petal',f.x,f.y,8,110,70);
      if (gifts.size===M.finds.length) wantParty = true;
    },
    exchangeStage(id) {
      if (!gifts.has(id)) return 'waiting';
      const age = now-gifts.get(id);
      return still || age>=DONE ? 'done' : age>=FLY+.25 ? 'thanks' : 'playing';
    },
    get celebrating() {return !still && (now-partyAt<6 || (wantParty && gifts.size===M.finds.length))},
    // The party swims across the whole screen, wherever the player is looking.
    drawOverlay(ctx, time, W, H) {
      const age = time-partyAt;
      if (still || age<0 || age>6) return;
      c = ctx;view = {left: 0, top: 0, right: W, bottom: H};
      const size = max(70,min(150,W*.15));
      for (let i=0;i<13;i++) {
        const v = (age-i*.2)/3.2;
        if (v>0 && v<1) put(i%4 ? 'finds/paper-fish' : 'props/fish-kite',(v*1.4-.2)*W,H*(.2+.6*((i*.618)%1))+24*sin(5*age+i),i%4 ? size*.75 : size*1.5,.16*cos(5*age+i),-1,1);
      }
      for (let i=0;i<46;i++) {
        const v = age*.3+(i*.37%1)-.35;
        if (v<0 || v>1) continue;
        c.save();c.translate((i*.618%1)*W+18*sin(4*v+i),v*H*1.1-20);c.rotate(7*v+i);
        c.fillStyle = colours[i%5];c.strokeStyle = '#8f5a34';c.lineWidth = 1.2;c.beginPath();c.rect(-5,-3.5,10,7);c.fill();c.stroke();c.restore();
      }
    },
    icon(ctx, id, x, y, size) {
      if (MARKET_ART['finds/'+id]) {
        const image = images['finds/'+id], k = size/max(image.width,image.height);
        ctx.drawImage(image,x-image.width*k/2,y-image.height*k/2,image.width*k,image.height*k);return;
      }
      const cook = {'noodle-goose': 'cook/goose-head', 'noodle-otter': 'cook/otter-head'}[id], image = images[cook || 'actors/'+id];
      const box = cook ? image.height : min(image.width,image.height*.74), left = cook ? 0 : (image.width-box)/2;
      ctx.save();ctx.beginPath();ctx.arc(x,y,size/2,0,TAU);ctx.fillStyle = '#c9ece2';ctx.fill();ctx.clip();
      ctx.drawImage(image,left,0,box,box,x-size/2,y-size/2,size,size);ctx.restore();
      ctx.beginPath();ctx.arc(x,y,size/2,0,TAU);ctx.lineWidth = 4;ctx.strokeStyle = '#783f1c';ctx.stroke();
    }
  };
  return scene;
}
