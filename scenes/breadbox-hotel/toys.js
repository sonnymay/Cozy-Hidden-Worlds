// Painted things that do something silly when tapped. No words, no rewards and
// nothing saved. Each one borrows the original paint and settles where it was.
// The rectangles are centred on x, y in the painting's coordinates.
const breadboxPlaythings = [
  {id: 'pans', x: 452, y: 638, width: 128, height: 62},
  {id: 'key', x: 110, y: 716, width: 70, height: 56},
  {id: 'cakes', x: 982, y: 718, width: 118, height: 52},
  {id: 'painting', x: 901, y: 389, width: 60, height: 62},
  {id: 'mushrooms', x: 80, y: 982, width: 156, height: 84},
  {id: 'daisies', x: 955, y: 932, width: 170, height: 108},
  {id: 'bread', x: 404, y: 950, width: 96, height: 112}
];

function breadboxToys({source, clean, heart, twinkle, Path2D}) {
  const {PI, sin, cos, abs, min, max, exp} = Math, length = 3.2;
  const clamp = n => min(1,max(0,n)), smooth = n => {const u = clamp(n);return u*u*(3-2*u)};
  const ink = '#683517';
  const playing = new Map();
  let c, still = false;

  function circle(x, y, r, fill, stroke, w = 1.4) {
    c.beginPath();c.arc(x,y,r,0,2*PI);
    if (fill) {c.fillStyle = fill;c.fill()}
    if (stroke) {c.strokeStyle = stroke;c.lineWidth = w;c.stroke()}
  }
  // Draw one traced piece of the painting again, moved around a pivot.
  function piece(path, [x, y], {dx = 0, dy = 0, turn = 0, wide = 1, tall = 1}) {
    c.save();c.translate(x+dx,y+dy);c.rotate(turn);c.scale(wide,tall);c.translate(-x,-y);
    c.clip(path);c.drawImage(source,0,0);c.restore();
  }
  function cover(path, sx, sy, sw, sh, x, y, w, h) {
    c.save();c.clip(path);c.drawImage(clean,sx,sy,sw,sh,x,y,w,h);c.restore();
  }
  // A lively start that dies away, always back to zero.
  const ring = (age, speed) => sin(speed*age)*exp(-1.5*age)*(1-smooth((age-2.5)/.6));
  const boing = age => age<0 ? 0 : abs(sin(7*age))*exp(-2.3*age);

  const pans = [[400,648.5,17],[431.5,657,14.5],[452.5,643,13.5],[479,643.5,14],[503.5,650,12.5]].map(([x,y,r]) => {
    const path = new Path2D(`M${x-5} 610H${x+5}V${y}H${x-5}ZM${x-r} ${y}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`);
    return {x, y, path};
  });
  const wall = new Path2D('M380 615H520V676H380Z');
  const keyArea = new Path2D('M75 694Q92 688 100 693L110 690L121 693Q132 688 145 696V728H75Z');
  const key = new Path2D('M103 729V727Q99 723 101 720Q79 730 77 712Q78 692 98 698Q109 687 122 698Q142 692 143 711Q141 730 119 720Q121 723 117 727V729Z');
  const van = new Path2D('M0 752Q36 736 60 736H228Q250 738 250 764V918L212 944H60L0 930Z');
  const frame = new Path2D('M878 371H925V410H878Z');
  const bigCap = new Path2D('M8 984Q8 942 58 938Q104 942 107 978Q92 986 76 985V1024H38V987Q18 992 8 984Z');
  const smallCap = new Path2D('M89 1002Q94 973 122 972Q153 976 155 1003Q146 1011 132 1010V1024H112V1010Q96 1010 89 1002Z');
  const loaves = [
    new Path2D('M377 948L386 906Q398 892 408 908L403 940Z'),
    new Path2D('M401 934L408 912Q414 896 428 899L434 906L428 934Z'),
    new Path2D('M424 934L432 910Q446 896 452 912L447 934Z')
  ];

  const acts = {
    // The pans ring like bells, one after another.
    pans(age) {
      cover(wall,416,674,88,36,380,612,140,66);
      c.fillStyle = '#7b4423';
      pans.forEach(({x, y, path},i) => {
        const a = age-i*.09;
        piece(path,[x,612],{turn: a>0 ? .62*ring(a,9+i)*(i%2?-1:1) : 0});
        const v = clamp((a-.1)/1.5);
        if (v>0 && v<1) {
          c.save();c.translate(x+9*sin(4*v+i),y-18-46*v);c.globalAlpha = sin(PI*v);
          circle(0,0,3.4,'#a7532b');c.strokeStyle = '#a7532b';c.lineWidth = 1.9;
          c.beginPath();c.moveTo(3,0);c.lineTo(3,-12);c.quadraticCurveTo(9,-10,9,-5);c.stroke();c.restore();
        }
      });
    },
    // Someone winds up the van. It shivers and lets out three proud puffs.
    key(age) {
      const wind = smooth(age/1.5);
      cover(keyArea,416,674,88,36,70,690,80,54);
      piece(key,[110,735],{wide: max(.12,abs(cos(4*PI*wind)))*(cos(4*PI*wind)<0?-1:1)});
      const go = smooth((age-1.3)/.2)*(1-smooth((age-2.7)/.4));
      if (go) piece(van,[125,930],{dy: -3.4*go*abs(sin(26*age)), tall: 1+.006*go});
      for (let i=0;i<3;i++) {
        const v = clamp((age-1.4-i*.4)/1);
        if (!v || v===1) continue;
        c.globalAlpha = 1-v;
        for (const [dx, dy, r] of [[0,0,9],[10,-4,7],[-8,-3,6]]) circle(216+34*v+dx*(1+v),930-30*v+dy,r*(.5+v),'#fffaf0','#b98d68',1.2);
        c.globalAlpha = 1;
      }
    },
    // It is always somebody's birthday.
    cakes(age) {
      const up = smooth(age/.4)*(1-smooth((age-2.75)/.4)), out = age>1.9;
      [[941,713],[957,713],[1003,708],[1025,708]].forEach(([x, y],i) => {
        const h = 21*up;
        if (h<.5) return;
        c.fillStyle = ['#8ec59a','#f6c65b','#9bc5d7','#ed8a78'][i];c.strokeStyle = ink;c.lineWidth = 1.2;
        c.beginPath();c.roundRect(x-2.4,y-h,4.8,h,1.5);c.fill();c.stroke();
        const lit = age-.4-i*.13;
        if (lit>0 && !out) {
          const f = 1+.16*sin(17*age+i*2);
          circle(x,y-h-6,11,'#ffe48a55');
          c.beginPath();c.moveTo(x,y-h-13*f);c.quadraticCurveTo(x+5.5,y-h-4,x,y-h-1);c.quadraticCurveTo(x-5.5,y-h-4,x,y-h-13*f);
          c.fillStyle = '#ffb63e';c.fill();c.stroke();
        }
        if (out) {
          const v = clamp((age-1.9)/.9);
          c.globalAlpha = 1-v;circle(x+4*sin(6*v+i),y-h-8-24*v,2.5+4*v,'#fffaf0','#c9a78a',1);c.globalAlpha = 1;
        }
      });
      if (out) for (let i=0;i<5;i++) {
        const v = clamp((age-1.95-i*.05)/.9);
        heart(983+(i-2)*22*(.5+v),690-30*v,7*sin(PI*v),.1*(i-2));
      }
    },
    // Night falls in the little painting and a sheep crosses the hill.
    painting(age) {
      const dark = smooth(age/.5)*(1-smooth((age-2.7)/.45));
      c.save();c.clip(frame);
      c.fillStyle = `rgba(35,48,102,${.66*dark})`;c.fillRect(876,369,52,44);
      circle(915,379+16*(1-dark),4.6,`rgba(255,240,180,${dark})`);
      for (let i=0;i<4;i++) twinkle(883+i*8,376+4*sin(i*3),2.3*dark*abs(sin(3*age+i)),0);
      const x = 872+58*clamp((age-.35)/2.3), y = 401-7*abs(sin(6*age));
      for (const dx of [-3,3]) {c.strokeStyle = ink;c.lineWidth = 1.5;c.beginPath();c.moveTo(x+dx,y+2);c.lineTo(x+dx,y+6);c.stroke()}
      for (const [dx, dy] of [[-4,0],[0,-3],[4,0],[0,1]]) circle(x+dx,y+dy,3.8,'#fffaf0');
      circle(x+7.5,y-2,2.9,'#5b3726');
      c.restore();
    },
    // Boing.
    mushrooms(age) {
      const a = boing(age), b = boing(age-.22);
      piece(bigCap,[57,1024],{tall: 1+.3*a, wide: 1+.05*a, turn: .05*ring(age,11)});
      piece(smallCap,[122,1024],{tall: 1+.42*b, wide: 1+.07*b, turn: -.07*ring(max(0,age-.22),12)});
      for (let i=0;i<9;i++) {
        const v = clamp((age-.1-i*.06)/1.3);
        twinkle(80+(i-4)*(11+12*v),962-44*v+18*v*v,6*sin(PI*v),i);
      }
      // A ladybird was only trying to sleep up there.
      const walk = clamp((age-.5)/2.5), u = sin(PI*walk);
      if (u>.02) {
        const x = 34+48*walk, y = 946-9*sin(PI*(x-8)/99);
        c.save();c.globalAlpha = min(1,4*u);
        circle(x+5.5,y+.5,3,'#4b2d24');circle(x,y,5.6,'#ffb23f',ink,1.3);
        for (const [dx, dy] of [[-2,-2],[2,-1],[-1,2]]) circle(x+dx,y+dy,1,'#4b2d24');
        c.restore();
      }
    },
    // The daisies wake up one by one and smile.
    daisies(age) {
      [[949,913,12.5],[1018.5,916,11.5],[900,953.5,12]].forEach(([x, y, r],i) => {
        const u = smooth((age-i*.2)/.25)*(1-smooth((age-2.7)/.35));
        if (!u) return;
        c.save();c.translate(x,y);c.rotate(.22*u*sin(6*age+i));c.scale(u,u);
        for (const d of [-1,1]) {circle(d*4.6,-2,1.7,ink);circle(d*7.8,2.2,2.1,'#ff9a76')}
        c.beginPath();c.moveTo(-3.6,2);c.quadraticCurveTo(0,7.6,3.6,2);c.closePath();
        c.fillStyle = '#b5443a';c.fill();c.strokeStyle = ink;c.lineWidth = 1.2;c.stroke();c.restore();
        const v = clamp((age-.3-i*.2)/1.2);
        heart(x+r+8*sin(5*v),y-36-22*v,7*sin(PI*v),.2);
      });
    },
    // The loaves play whack-a-mole.
    bread(age) {
      loaves.forEach((path,i) => {
        const up = [0,.55,.27,.9].map(at => sin(PI*clamp((age-at*2-i*.2)/.42))).reduce((a, b) => max(a,b));
        piece(path,[415,940],{tall: 1+.36*up});
        const v = clamp((age-.15-i*.2)/.8);
        if (v>0 && v<1) for (let j=0;j<3;j++) circle(392+i*23+(j-1)*16*v,900-28*v+44*v*v,1.9,'#f3bd62',ink,.7);
      });
    }
  };

  return {
    play(item, time) {
      // A second tap lets the first one finish.
      const age = time-playing.get(item.id)?.start;
      if (!(age<length)) playing.set(item.id,{start: time, still});
    },
    active: id => playing.has(id),
    draw(ctx, time) {
      c = ctx;
      for (const [id, toy] of playing) {
        const age = time-toy.start;
        if (age>=length) {playing.delete(id);continue}
        c.save();c.lineCap = c.lineJoin = 'round';
        // Without motion, hold one cheerful pose instead.
        acts[id](toy.still ? 1.55 : age);
        c.restore();
      }
    },
    quiet(on) {still = on;if (on) for (const toy of playing.values()) toy.still = true;},
    reset() {playing.clear();}
  };
}
