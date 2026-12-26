// Cut the painted guests into moving parts, once, when the world opens.
//
// An outline in people.js only has to be roughly right. The painted ink line
// decides where a paw ends and a cheek begins: a patch of colour that carries on
// past the outline, away from the joint, belongs to the body and stays there.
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
      // Leave the stick on the body and turn only the sails.
      outline = [[x,y],...Array.from({length: 23}, (_, i) => {const a = PI/2+.42+i*(2*PI-.84)/22;return [x+rx*cos(a),y+ry*sin(a)]})];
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
    return {...part, picture, left, top, px, py};
  }).filter(Boolean);
  return {body, front: made.filter(p => !p.behind), behind: made.filter(p => p.behind)};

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
      const near = hypot(i%w-px,floor(i/w)-py)<joint;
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
