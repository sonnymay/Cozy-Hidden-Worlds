// Cut the painted guests into moving parts, once, when the world opens.
//
// An outline in people.js only has to be roughly right. The painted ink line
// decides where a paw ends and a cheek begins: a patch of colour that carries on
// past the outline, away from the joint, belongs to the body and stays there.
//
// A limb bends out of its joint like a soft toy, so the painted line never breaks.
// The bent poses are painted once here, a few for every limb.
// Where a limb uncovers the body, mend() paints what was hidden behind it.
function marketParts(image, parts, createCanvas) {
  const {PI, cos, sin, min, max, hypot, floor, ceil} = Math;
  const W = image.width, H = image.height, tenth = H/10;
  const sheet = (w, h) => {const picture = createCanvas(w,h);return [picture,picture.getContext('2d',{willReadFrequently: true})]};
  if (!parts?.length) return {body: image, front: [], behind: []};
  const [body, b] = sheet(W,H);
  b.drawImage(image,0,0);
  const made = parts.map(part => {
    const at = ([x, y]) => [x*W/10,y*tenth];
    let {outline, pin} = part;
    const joint = (part.joint||0)*tenth;
    if (part.wheel) {
      const [x, y, rx, ry] = part.wheel;
      pin = [x,y];
      outline = Array.from({length: 24}, (_, i) => [x+rx*cos(i*PI/12),y+ry*sin(i*PI/12)]);
      // The stick stays on the body. Only the sails turn.
      outline.splice(7,0,...part.stick);
    }
    const points = outline.map(at), xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const left = max(0,floor(min(...xs))-2), top = max(0,floor(min(...ys))-2);
    const w = min(W,ceil(max(...xs))+2)-left, h = min(H,ceil(max(...ys))+2)-top;
    const trace = c => {c.beginPath();points.forEach(([x, y], i) => c[i?'lineTo':'moveTo'](x-left,y-top));c.closePath()};
    const [px, py] = pin ? at(pin) : [left+w/2,top+h/2];
    const [picture, c] = sheet(w,h), [shape, s] = sheet(w,h);
    trace(s);s.fill();
    c.drawImage(image,-left,-top);
    try {
      split(c,s,b,{w,h,left,top,px: px-left,py: py-top,joint,whole: part.whole||part.wheel});
    } catch {
      // Pictures opened straight from a folder may not be read. Stay in one piece.
      return null;
    }
    for (const patch of part.mend||[]) mend(patch);
    return {...part, picture, left, top, px, py, poses: part.swing ? bend(part,c,left,top,px,py,joint) : null};
  }).filter(Boolean);
  return {body, front: made.filter(p => !p.behind), behind: made.filter(p => p.behind)};

  // Nothing turns at the joint and everything turns beyond the bend. Turning
  // keeps the distance from the joint, so every pixel knows where it came from.
  function bend({swing, side = 0}, c, left, top, px, py, joint) {
    const {width: w, height: h} = c.canvas, from = c.getImageData(0,0,w,h).data;
    const still = joint*.8, wide = joint*1.7, x0 = px-left, y0 = py-top;
    const ends = [1.5*swing*(side-1),1.5*swing*(side+1)].sort((p, q) => p-q);
    // Between two poses the whole piece turns, by about a pixel at the joint.
    const count = max(2,ceil((ends[1]-ends[0])*still/2.4)+1);
    return Array.from({length: count}, (_, i) => {
      const angle = ends[0]+i*(ends[1]-ends[0])/(count-1);
      const spots = [[0,0],[w,0],[0,h],[w,h]].flatMap(([x, y]) => [0,.5,1].map(k => [
        x0+(x-x0)*cos(angle*k)-(y-y0)*sin(angle*k),y0+(x-x0)*sin(angle*k)+(y-y0)*cos(angle*k)]));
      const l = floor(min(...spots.map(p => p[0])))-1, t = floor(min(...spots.map(p => p[1])))-1;
      const W = ceil(max(...spots.map(p => p[0])))+1-l, H = ceil(max(...spots.map(p => p[1])))+1-t;
      const data = c.createImageData(W,H), to = data.data;
      let x1 = W, y1 = H, x2 = 0, y2 = 0;
      for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
        const dx = x+l-x0, dy = y+t-y0, r = hypot(dx,dy);
        if (r<still-1.5) continue;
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
      const picture = createCanvas(x2-x1+1,y2-y1+1);
      picture.getContext('2d').putImageData(data,-x1,-y1);
      return {picture, angle, left: left+l+x1, top: top+t+y1};
    });
  }
  // Paint an area under the body with paint borrowed from elsewhere on the same
  // guest, area + from away. ink closes the painted line around it. over also
  // covers the ink that the piece shared with the body.
  function mend({area, from: [dx, dy], ink, over}) {
    const patch = sheet(W,H), c = patch[1], at = ([x, y]) => [x*W/10,y*tenth];
    const trace = points => {c.beginPath();points.map(at).forEach(([x, y], i) => c[i?'lineTo':'moveTo'](x,y))};
    c.save();trace(area);c.clip();c.drawImage(image,-dx*W/10,-dy*tenth);c.restore();
    if (ink) {
      const [[ax, ay], [bx, by], [ex, ey]] = ink.map(at);
      c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(bx,by,ex,ey);
      c.strokeStyle = '#4a2413';c.lineWidth = H*.0165;c.lineCap = 'round';c.stroke();
    }
    b.save();b.globalCompositeOperation = over ? 'source-over' : 'destination-over';b.drawImage(patch[0],0,0);b.restore();
  }
  function split(c, s, b, {w, h, left, top, px, py, joint, whole}) {
    const limb = c.getImageData(0,0,w,h), rest = b.getImageData(left,top,w,h), mask = s.getImageData(0,0,w,h).data;
    const d = limb.data, n = w*h, inside = i => mask[4*i+3]>127;
    // 1 paint inside the outline, 2 paint outside it, 0 ink or air.
    const kind = new Uint8Array(n), owner = new Uint8Array(n), seen = new Uint8Array(n);
    for (let i=0;i<n;i++) if (d[4*i+3]>150 && (whole || .3*d[4*i]+.59*d[4*i+1]+.11*d[4*i+2]>84)) kind[i] = inside(i) ? 1 : 2;
    const step = [-1,1,-w,w], next = (i, k) => {const j = i+step[k];return j<0 || j>=n || (k<2 && floor(i/w)!==floor(j/w)) ? -1 : j};
    for (let i=0;i<n;i++) {
      if (kind[i]===2) owner[i] = 2;
      if (kind[i]!==1 || seen[i]) continue;
      const patch = [i];seen[i] = 1;
      let leaves = 0;
      for (let q=0;q<patch.length;q++) for (let k=0;k<4;k++) {
        const j = next(patch[q],k);
        if (j<0) continue;
        if (kind[j]===2 && hypot(j%w-px,floor(j/w)-py)>joint*1.15) leaves++;
        if (kind[j]===1 && !seen[j]) {seen[j] = 1;patch.push(j)}
      }
      // Tiny flecks inside the ink go with whatever is around them.
      if (patch.length>50 || whole) for (const j of patch) owner[j] = leaves>3 && !whole ? 2 : 1;
    }
    // Walk outward from both sides. The ink line between them is kept by both.
    const reach = who => {
      const far = new Uint16Array(n).fill(999), line = [];
      for (let i=0;i<n;i++) if (owner[i]===who) {far[i] = 0;line.push(i)}
      for (let q=0;q<line.length;q++) for (let k=0;k<4;k++) {
        const j = next(line[q],k);
        if (j>=0 && far[j]===999 && !owner[j] && d[4*j+3]) {far[j] = far[line[q]]+1;line.push(j)}
      }
      return far;
    };
    const mine = reach(1), theirs = reach(2), ink = H*.02;
    for (let i=0;i<n;i++) {
      const near = hypot(i%w-px,floor(i/w)-py)<joint*.8;
      const goes = inside(i) && owner[i]!==2 && (mine[i]<=ink || mine[i]<=theirs[i]);
      if (!goes && !(near && inside(i))) d[4*i+3] = 0;
      if (goes && !near && !(owner[i]!==1 && theirs[i]<=ink)) rest.data[4*i+3] = 0;
    }
    for (const data of [d,rest.data]) sweep(data);
    c.putImageData(limb,0,0);b.putImageData(rest,left,top);
    // Drop loose specks of ink left between the two.
    function sweep(data) {
      const done = new Uint8Array(n);
      for (let i=0;i<n;i++) {
        if (done[i] || data[4*i+3]<30) continue;
        const speck = [i];done[i] = 1;
        let edge = false;
        for (let q=0;q<speck.length;q++) for (let k=0;k<4;k++) {
          const j = next(speck[q],k);
          if (j<0) edge = true;
          else if (!done[j] && data[4*j+3]>=30) {done[j] = 1;speck.push(j)}
        }
        if (!edge && speck.length<120) for (const j of speck) data[4*j+3] = 0;
      }
    }
  }
}
