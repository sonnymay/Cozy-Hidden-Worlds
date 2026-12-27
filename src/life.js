// How things live in a scene built from data: everyday movement, soft limbs,
// travellers, steam and the camera's path. Everything is worked out from the time
// alone, so nothing drifts, and a guest who was out of memory for a while is
// exactly where they should be. See docs/SCENES.md.
const sceneLife = (() => {
  const {PI, sin, cos, abs, min, max, hypot, floor, ceil} = Math;
  const clamp = n => min(1,max(0,n)), ease = n => {const u = clamp(n);return u*u*(3-2*u)};
  const arc = u => 4*u*(1-u);

  // What a body does all day. dy is in hundredths of the guest's height, turn
  // and lean in radians, tall and wide stretch and squash from the feet.
  const acts = {
    walk(t) {const s = sin(5*t);return {dy: -6.5*abs(s), turn: .06*s, lean: .035*s, tall: 1+.03*abs(s)}},
    hop(t) {
      const u = (t/1.5)%1;
      if (u<.14) {const k = sin(PI*u/.14/2);return {tall: 1-.1*k, wide: 1+.07*k}}
      if (u<.5) {const v = (u-.14)/.36, k = 1-ease(4*v);return {dy: -17*arc(v), tall: 1-.1*k+.08*sin(PI*v), wide: 1+.07*k, turn: .05*sin(2*PI*v)}}
      if (u<.7) {const v = (u-.5)/.2;return {tall: 1-.12*sin(PI*v), wide: 1+.09*sin(PI*v)}}
      return {turn: .02*sin(PI*(u-.7)/.3)};
    },
    sway(t) {return {turn: .05*sin(1.9*t), lean: .06*sin(1.9*t-.6), tall: 1+.022*sin(3.8*t)}},
    doze(t) {const s = sin(1.7*t);return {tall: 1+.055*s, wide: 1-.022*s}}
  };

  // A tap, a present, or a wave of cheering. u runs from 0 to 1.
  function jump(u, big = 1) {
    if (!(u>0 && u<1)) return null;
    const v = (2*u)%1, fade = u<.5 ? 1 : .45;
    return {dy: -26*big*arc(v)*fade, turn: .13*sin(5*PI*u)*(1-u), tall: 1+.1*sin(2*PI*v)*fade, wide: 1-.07*sin(2*PI*v)*fade};
  }

  // Out, turn round, and home again.
  function stroll(t, {to: [x, y], every}) {
    const u = (t/every)%1, out = u<.44 ? ease(u/.44) : u<.5 ? 1 : u<.94 ? 1-ease((u-.5)/.44) : 0;
    return {dx: x*out, dy: y*out, back: u>=.47 && u<.97, resting: (u>=.44 && u<.5) || u>=.94};
  }

  // A closed lid rattles now and then. An opened one squashes, then springs up.
  function lid(age, t, turn) {
    if (age<.2) {const k = sin(PI*age/.2);return {wide: 1+.12*k, tall: 1-.16*k}}
    if (age<.75) {const v = (age-.2)/.55, k = sin(3*PI*v)*(1-v);return {wide: 1-.13*k, tall: 1+.2*k}}
    if (age<Infinity) return {};
    const s = (t+turn*2.3)%8.6;
    return s<.6 ? {tall: 1+.03*sin(PI*s/.6), turn: .045*sin(32*s)*(1-s/.6)} : {};
  }

  // -- Travellers -----------------------------------------------------------
  // path lists where the traveller is, and when: {at, x, y}. The curve through the
  // points never overshoots. Two equal points in a row are a stop, and it slows
  // down and sets off again gently by itself.
  function trip(path, t) {
    const last = path.length-1;
    if (t<=path[0].at || t>=path[last].at) return {...path[t<=path[0].at ? 0 : last], away: true, moving: false};
    const i = path.findIndex(p => p.at>t)-1, a = path[i], b = path[i+1], long = b.at-a.at, u = (t-a.at)/long;
    const along = key => {
      const pace = n => (path[n+1][key]-path[n][key])/(path[n+1].at-path[n].at);
      const speed = n => {
        if (n===0) return pace(0);
        if (n===last) return pace(last-1);
        const p = pace(n-1), q = pace(n);
        return p*q<=0 ? 0 : 2*p*q/(p+q);
      };
      const p = a[key], q = b[key], v = u*u, w = v*u;
      return (2*w-3*v+1)*p+(w-2*v+u)*long*speed(i)+(3*v-2*w)*q+(w-v)*long*speed(i+1);
    };
    return {x: along('x'), y: along('y'), away: false, moving: a.x!==b.x || a.y!==b.y};
  }
  // Without motion a traveller waits at its first stop, or keeps out of the way.
  function waits(path) {
    const i = path.findIndex((p, n) => n && p.x===path[n-1].x && p.y===path[n-1].y);
    return i<0 ? {...path[0], away: true, moving: false} : {...path[i], away: false, moving: false};
  }

  // Something small that hops and rolls along points {at, x, y, hop, size, roll}.
  // hop is how high it jumps on the way there, roll how far it turns. null once gone.
  function flight(path, t) {
    const i = path.findIndex(p => p.at>t);
    if (i<1) return i<0 ? null : {...path[0], turn: 0, size: path[0].size||1};
    const a = path[i-1], b = path[i], u = (t-a.at)/(b.at-a.at), v = b.hop || b.roll ? u : ease(u), mix = (p, q) => p+(q-p)*v;
    const before = path.slice(0,i).reduce((sum, p) => sum+(p.roll||0),0);
    return {x: mix(a.x,b.x), y: mix(a.y,b.y)-(b.hop||0)*arc(u), size: mix(a.size||1,b.size||1),
      turn: before+(b.roll||0)*u+(b.wobble||0)*sin(6*PI*u)*(1-u)};
  }

  // -- Soft limbs -------------------------------------------------------------
  // A limb is painted as its own piece, with the whole body behind it. Nothing
  // turns at the joint and everything turns beyond the bend, like a soft toy. The
  // bent poses are painted once. plan() lists them, so memory is known beforehand.
  const lively = 1.5; // A tapped guest swings this much farther.
  function plan(w, h, x0, y0, {joint, swing, side = 0}) {
    const still = joint*.8, wide = joint*1.7;
    const ends = [lively*swing*(side-1),lively*swing*(side+1)].sort((p, q) => p-q);
    // Between two poses the whole limb turns, by about a pixel at the joint.
    const count = max(2,ceil((ends[1]-ends[0])*still/2.4)+1);
    return Array.from({length: count}, (_, i) => {
      const angle = ends[0]+i*(ends[1]-ends[0])/(count-1);
      const spots = [[0,0],[w,0],[0,h],[w,h]].flatMap(([x, y]) => [0,.5,1].map(k => [
        x0+(x-x0)*cos(angle*k)-(y-y0)*sin(angle*k),y0+(x-x0)*sin(angle*k)+(y-y0)*cos(angle*k)]));
      const left = floor(min(...spots.map(p => p[0])))-1, top = floor(min(...spots.map(p => p[1])))-1;
      return {angle, left, top, still, wide,
        width: ceil(max(...spots.map(p => p[0])))+1-left, height: ceil(max(...spots.map(p => p[1])))+1-top};
    });
  }
  // Turning keeps the distance from the joint, so every pixel knows where it came
  // from. Returns a function that paints one pose, so the work can be spread out.
  function bender(picture, x0, y0, createCanvas) {
    const w = picture.width, h = picture.height, c = picture.getContext('2d');
    const from = c.getImageData(0,0,w,h).data;
    return ({angle, left, top, width: W, height: H, still, wide}) => {
      const data = c.createImageData(W,H), to = data.data;
      let x1 = W, y1 = H, x2 = -1, y2 = 0;
      for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
        const dx = x+left-x0, dy = y+top-y0, r = hypot(dx,dy);
        const u = min(1,max(0,(r-still)/wide)), a = -angle*u*u*(3-2*u);
        const sx = x0+dx*cos(a)-dy*sin(a), sy = y0+dx*sin(a)+dy*cos(a), ix = floor(sx), iy = floor(sy);
        if (ix<-1 || iy<-1 || ix>=w || iy>=h) continue;
        let R = 0, G = 0, B = 0, A = 0;
        for (let k=0;k<4;k++) {
          const cx = ix+(k&1), cy = iy+(k>>1);
          if (cx<0 || cy<0 || cx>=w || cy>=h) continue;
          const j = 4*(cy*w+cx), m = from[j+3]*(k&1 ? sx-ix : 1-sx+ix)*(k>>1 ? sy-iy : 1-sy+iy);
          R += m*from[j];G += m*from[j+1];B += m*from[j+2];A += m;
        }
        if (A<1) continue;
        const j = 4*(y*W+x);
        to[j] = R/A;to[j+1] = G/A;to[j+2] = B/A;to[j+3] = A;
        if (x<x1) x1 = x;if (x>x2) x2 = x;if (y<y1) y1 = y;y2 = y;
      }
      if (x2<x1) return {picture: createCanvas(1,1), angle, left, top};
      const pose = createCanvas(x2-x1+1,y2-y1+1);
      pose.getContext('2d').putImageData(data,-x1,-y1);
      return {picture: pose, angle, left: left+x1, top: top+y1};
    };
  }
  const swing = (t, {swing: far, side = 0, every = 3}, phase = 0, extra = 0) =>
    far*(sin(2*PI*t/every+phase)+side)*(1+(lively-1)*extra);

  // -- Steam --------------------------------------------------------------------
  // One curling wisp of soft dabs, thick below and thin above, with the grain of
  // the paper showing through. Painted once and shared by everything that steams.
  function wisp(createCanvas) {
    const picture = createCanvas(96,144), c = picture.getContext('2d');
    for (let i=0;i<150;i++) {
      const u = i/150, n = i*.6180339887%1, m = i*.7548776662%1;
      const x = 48+17*sin(u*5.4+.5)*(.35+u)+(n-.5)*(11+17*u), y = 128-112*u+(m-.5)*10, r = 5+9*u*(.5+n);
      const dab = c.createRadialGradient(x,y,0,x,y,r), a = (.2+.12*m)*sin(PI*min(1,.12+u*.88));
      dab.addColorStop(0,'rgba(255,252,243,'+a.toFixed(3)+')');dab.addColorStop(.55,'rgba(255,252,243,'+(a*.55).toFixed(3)+')');dab.addColorStop(1,'rgba(255,252,243,0)');
      c.fillStyle = dab;c.fillRect(x-r,y-r,2*r,2*r);
    }
    return picture;
  }

  // -- The camera's path ----------------------------------------------------------
  // stops are {at, x, y, near} or {at, follow, near}. near: 1 is normal walking
  // size. Without it the whole world is in view. find(id) says where somebody is.
  function look(stops, t, find) {
    const n = stops.findIndex(stop => stop.at>t), b = stops[n<0 ? stops.length-1 : n], a = stops[max(0,n<0 ? stops.length-1 : n-1)];
    const spot = stop => stop.follow ? find(stop.follow) : stop;
    const p = spot(a), q = spot(b), k = a===b ? 1 : ease((t-a.at)/(b.at-a.at));
    return {x: p.x+(q.x-p.x)*k, y: p.y+(q.y-p.y)*k, near: (k>0 ? b : a).near};
  }
  return {acts, jump, stroll, lid, trip, waits, flight, plan, bender, swing, wisp, look, ease, clamp, arc};
})();
