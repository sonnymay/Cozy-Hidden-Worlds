// A cover opens independently of its prize. Concurrent little stories share
// the scene clock, so collecting one never cancels a neighbouring animation.
function breadboxHunt(items,tools){
  const {source,heart,shine,twinkle,lens,findCenter,Path2D,newCanvas}=tools;
  const icon=breadboxTreasures(items,newCanvas,Path2D);
  const opened=new Map(), gifts=new Map();
  const {PI,sin,cos,min,max}=Math;
  const clamp=n=>min(1,max(0,n));
  const smooth=n=>{const u=clamp(n);return u*u*(3-2*u)};
  const ink='#673617', cream='#ffefc8', gold='#ffce6b';
  let c,still=false,awaiting=false,party=null;
  function open(item,now,restored){
    opened.set(item.id,restored || still ? -Infinity : now);
  }
  function collect(id,now,restored){
    if(gifts.has(id))return;
    gifts.set(id,{start:restored?-Infinity:now,quiet:still});
    opened.delete(id);
    if(!restored && gifts.size===items.length)awaiting=true;
  }
  function phase(id,now){
    const gift=gifts.get(id);
    if(!gift)return 'waiting';
    if(gift.quiet || now-gift.start>=3.15)return 'done';
    return now-gift.start>=1.95?'thanks':'playing';
  }
  function quiet(on){
    still=on;
    if(!on)return;
    for(const id of opened.keys())opened.set(id,-Infinity);
    for(const gift of gifts.values())gift.quiet=true;
    if(party)party.quiet=true;
  }
  function reset(){
    opened.clear();gifts.clear();
    awaiting=false;party=null;
  }

  function fill(color,stroke=ink,weight=1.9){
    if(color){c.fillStyle=color;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.stroke()}
  }
  function box(x,y,w,h,r,color,stroke,weight){
    c.beginPath();c.roundRect(x,y,w,h,r);fill(color,stroke,weight);
  }
  function oval(x,y,rx,ry,color,stroke,weight){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*PI);fill(color,stroke,weight);
  }
  function line(color,w,...pts){
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    fill(null,color,w);
  }
  function wash(top,bottom){
    const paint=c.createLinearGradient(0,-22,0,24);
    paint.addColorStop(0,top);paint.addColorStop(1,bottom);return paint;
  }
  function gingham(x,y,w,h){
    c.save();box(x,y,w,h,4,'#fff2ce');c.clip();
    for(let i=x+2;i<x+w;i+=10)line('#da474765',5,i,y,i,y+h);
    for(let j=y+2;j<y+h;j+=10)line('#d53d395e',5,x,j,x+w,j);
    c.restore();
  }
  function clasp(x,y,complete){
    oval(x,y,7,6,complete?'#67985b':gold,ink,1.55);
    if(complete)line('#fffcd8',2,x-3,y,x-1,y+2,x+3,y-2);
    else oval(x-1.8,y-1.5,2.7,1.9,'#fff9c1',null);
  }
  // Fronts share a 64 × 48 design space. The depth of the interior is visible
  // only as the particular fabric, door, drawer or lid moves out of the way.
  function cover(item,time){
    const {id,x,y,cover:{kind,width,height}}=item;
    const gift=gifts.get(id);
    const part=opened.has(id)?smooth((time-opened.get(id))/.36):
      gift && !gift.quiet?1-smooth((time-gift.start-.18)/.4):0;
    const done=!!gift;
    c.save();c.translate(x,y);c.scale(width/64,height/48);
    c.lineJoin=c.lineCap='round';
    oval(0,22,33,5,'#60271255',null);
    const wood=wash('#efb364','#a75e35');
    const trim=kind==='book'?'#427761':kind==='tin'?'#e3a65f':'#af6939';
    box(-32,-23,64,47,kind==='tin'?10:5,trim);
    box(-29,-20,58,40,4,wash('#64301c','#b86e3b'));
    if(part>0&&!done){
      shine(0,0,32,.84);
      c.save();c.scale(64/width,48/height);
      icon(c,item.sprite,0,0,min(42,height-5));
      c.restore();
    }
    if(kind==='curtains' || kind==='cloth'){
      for(const side of [-1,1]){
        c.save();c.scale(side,1);
        const left=25*part;
        gingham(left-1,-22,33-left,44);
        if(left<18)line('#fff4c9',1.7,left+5,-18,left+2,17);
        box(left-2,0,34-left,7,2,'#ffda85',ink,1.3);
        c.restore();
      }
      line(ink,4,-35,-24,35,-24);
      line(gold,1.6,-35,-25,35,-25);
      clasp(-25*part,4,done);
    }else if(kind==='drawer'){
      const drop=35*part;
      box(-31,-22+drop,62,45-drop*.68,4,wood);
      box(-26,-17+drop,52,35-drop*.68,3,null,'#844522',1.2);
      line('#ffdf90',2,-24,-14+drop,23,-14+drop);
      clasp(0,drop*.68,done);
    }else if(kind==='book'){
      c.save();c.translate(-31,0);c.scale(1-.94*part,1);
      box(0,-23,62,47,3,wash('#679477','#2b6153'));
      box(5,-18,52,37,1,null,gold,1.6);
      line(gold,2,11,-13,11,14);
      oval(34,-1,12,14,'#365b42',gold,1.6);
      clasp(34,-1,done);
      c.restore();
    }else{
      const lid=-20-18*part;
      const edge=-12+26*part;
      if(kind==='tin'){
        box(-31,edge,62,35-26*part,7,wash('#fff5d8','#e8c795'));
        line('#a74734',2,-26,edge+4,26,edge+4);
        if(part<.45){
          for(const dx of [-13,13]){
            line('#91683c',1.6,dx,12,dx,0);
            for(let j=0;j<3;j++)line('#996540',2,dx-4,j*4-2,dx,j*4,dx+4,j*4-2);
          }
        }
        box(-33,lid-3,66,13,6,id==='tea'?'#80a783':'#c9694b');
        box(-9,lid-8,18,6,3,gold);
        line(cream,1.5,-26,lid+1,19,lid+1);
      }else if(kind==='basket'){
        box(-31,edge,62,35-26*part,4,wood);
        for(let i=-26;i<30;i+=9)line('#ffdc8d',3,i,edge+1,i-2,20);
        for(let j=edge+6;j<22;j+=8)line('#985425',1.6,-29,j,29,j);
        gingham(-31,lid-3,62,14);
        box(-33,lid+8,66,4,2,'#f2b96c');
      }else{
        box(-32,edge,64,35-26*part,5,wash('#c7844f','#874524'));
        box(-32,lid-4,64,14,5,wood);
        box(-11,lid-10,22,7,3,null,ink,3);
        for(const dx of [-21,16]){
          box(dx,edge,6,35-26*part,2,'#f0bf78',ink,1.4);
          box(dx,lid-3,6,12,1,'#eab466',ink,1.4);
        }
      }
      clasp(0,edge+min(12,18-14*part),done);
    }
    // A short glint travels between unopened catches, never the prize itself.
    const glint=still?0:max(0,sin(time*1.35+x*.025))**18;
    if(!done && !part && glint>.02)twinkle(5,-6,8*glint,.25);
    c.restore();
  }

  function stamp(key,x,y,side,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);
    icon(c,key,0,0,side);c.restore();
  }
  function snapshot(u){
    // The picture develops on its way from the photographer to the luggage cart.
    const v=smooth((u-.22)/.72);
    shine(884,510,86,1-smooth(u*4));
    c.save();c.translate(885+206*v,501-120*sin(v*PI)-14*v);
    c.rotate(-.16+.31*v);const size=.42+.67*sin(v*PI);
    c.scale(size,size);box(-48,-43,96,85,3,'#fff9e6');
    c.drawImage(source,680,426,333,154,-41,-36,82,52);
    line('#875028',1.6,-41,16,41,16);
    heart(0,28,7);c.restore();
  }
  function scarf(item,u){
    const [x,y]=findCenter(item);
    const v=smooth(u*1.8), reach=smooth((u-.25)*1.5);
    c.save();c.translate(x,y);
    // The other end curls around the guest hugging the bear.
    c.beginPath();c.moveTo(-8,-1);c.quadraticCurveTo(-5+11*v,6,10*v,-1);
    c.bezierCurveTo(16*reach,14*reach,25*reach,-38*reach,53*reach,-12*reach);
    fill(null,ink,8);fill(null,'#e36856',5.5);
    box(-7,-4,16*v,6,3,'#f08063',ink,1);
    if(reach>.2)heart(36,-46-20*reach,10*reach,.2);
    c.restore();
  }
  function act(item,time){
    const gift=gifts.get(item.id);
    if(!gift || item.id==='sock')return;
    const age=time-gift.start;
    if(age>3.15)return;
    const u=gift.quiet?1:smooth(age/2.05);
    const {id,x,y}=item;
    const [endX,endY]=item.destination || (id==='camera'?[1091,487]:[776,497]);
    const arc=sin(PI*u);
    let px=x+(endX-x)*u, py=y+(endY-y)*u-55*arc;
    c.save();c.lineCap=c.lineJoin='round';
    c.globalAlpha=gift.quiet?1:1-smooth((age-2.75)/.4);
    switch(id){
      case 'camera': snapshot(u);break;
      case 'teddy': scarf(item,u);break;
      case 'letter':
        py+=17*sin(4*PI*u)*arc;
        for(let i=1;i<=3;i++)twinkle(px+12*i,py+4*i,5*arc,.35);
        stamp(id,px,py,47,.35*sin(4*PI*u));break;
      case 'yarn':
        py=y+(endY-y)*u-34*Math.abs(sin(PI*3*u))*(1-u);
        c.beginPath();c.moveTo(x,y);
        for(let i=1;i<=42;i++){
          const a=i/42;
          c.lineTo(x+(px-x)*a,y+(py-y)*a+8*sin(a*5*PI));
        }
        fill(null,'#943c2e',4);fill(null,'#fa8875',2);
        stamp(id,px,py,49,4*PI*u);break;
      case 'star':
        px+=31*arc;
        shine(px,py,55+44*u,.95);stamp(id,px,py,44,2*PI*u);
        for(let i=0;i<4;i++)twinkle(endX-32-i*34,185+15*sin(i*2),10*smooth(3*u-i/2),.1);
        break;
      case 'bee':
        py+=26*sin(4*PI*u);px+=30*sin(3*PI*u);
        for(let i=0;i<5;i++)twinkle(px+9*i,py+9*sin(i*3),4*arc,i);
        stamp(id,px,py,38,-.28+arc*.45);
        for(let j=0;j<5;j++)oval(endX+13*cos(j*1.257),endY+13*sin(j*1.257),7*u,6*u,cream,'#a05926',1);
        oval(endX,endY,7*u,7*u,gold);break;
      case 'moon':
        shine(px,py,72,.7);
        for(let i=0;i<5;i++)twinkle(84+i*29,391+21*sin(i*1.3),7*u,.1+i);
        stamp(id,px,py,45,.37*arc);break;
      case 'shell':
        stamp(id,x+22*u,y-31*u,42,.25*arc);
        for(let i=0;i<7;i++){
          const v=clamp((u-.065*i)*1.75);
          lens(x+17+(64+32*sin(i*2))*v,y-28-(50+12*i)*v,7+2*i,.8*v);
        }
        break;
      case 'key':
        px-=34*arc;py+=45*arc;
        shine(endX,endY,44,u*.85);
        stamp(id,px,py,39,-.7+PI*2*smooth((u-.45)*2));break;
      case 'quill':
        py+=6*sin(28*u)*arc;
        c.save();c.translate(px,py);
        box(-36,-16,65,37,3,cream);
        for(let j=0;j<3;j++)line('#774434',1.6,-28,-8+j*9,-28+46*clamp(u*3-j),-8+j*9);
        stamp(id,-18+49*u,-18+24*u,46,.22*sin(26*u));c.restore();break;
      case 'roll':
        stamp(id,px,py,49,.45*sin(PI*2*u));
        for(let j=0;j<3;j++)twinkle(px-16-j*13,py+7+j*6,7*arc,j);
        for(let j=0;j<3;j++)line('#fff9d2',3,191-8*j,890+8*j,191-8*j-54*u,890+8*j);
        break;
      case 'butterfly':
        px+=33*sin(3*PI*u)*arc;
        c.save();c.translate(px,py);c.scale(.52+.48*Math.abs(cos(10*PI*u)),1);
        stamp(id,0,0,44,-.33);c.restore();
        for(let i=1;i<7;i++)oval(px-i*7,py+7*i+7*sin(i),3*arc,3*arc,cream,null);
        break;
      case 'macaron':
        py+=27*arc+18*sin(PI*4*u)*arc;
        stamp(id,px,py,46,2*PI*u);
        for(let i=0;i<6;i++)twinkle(px+31*cos(i),py+23*sin(i),6*u,i);
        break;
      case 'tea':
        py+=14*sin(5*PI*u)*smooth(u);
        stamp(id,px,py,36,-.25*arc);
        for(const dx of [0,67]){
          const a=smooth((u-.45)*2);
          if(a>0)heart(endX+dx,endY-23-34*a,10*a);
        }
        break;
    }
    if(u>.78)heart(endX+19,endY-29-13*u,8*smooth((u-.78)/.22),.23);
    c.restore();
  }
  // Fronts belong to the room, so guests can walk past them.
  function drawCovers(ctx,time){
    c=ctx;
    for(const item of items)if(item.cover)cover(item,time);
  }
  function draw(ctx,time){
    c=ctx;
    for(const item of items)act(item,time);
  }
  // The celebration lives in the viewport so it also works on a zoomed phone.
  // Run once after the final little delivery, never just for loading a save.
  function finale(ctx,time,width,height){
    if(awaiting && items.every(f=>{
      const {start,quiet}=gifts.get(f.id);
      return quiet || time-start >= (f.id==='sock'?5:3.15);
    })){
      party={start:time,quiet:still};awaiting=false;
    }
    if(!party)return;
    const age=time-party.start;
    if(age>=5){party=null;return}
    c=ctx;
    const t=party.quiet?1:age;
    const appear=party.quiet?1:smooth(age/.55)*(1-smooth((age-4.35)/.65));
    c.save();c.globalAlpha=appear;c.lineCap=c.lineJoin='round';
    const size=min(1.15,(width-28)/560,height/385);
    c.translate(width/2,max(107,height*.35)-(1-appear)*38);
    c.scale(size,size);
    // A string of all fifteen souvenirs and the guests' thank-you ribbon.
    const colors=['#db7260','#91b393','#f4bd59','#9bc5d7'];
    for(let i=0;i<30;i++){
      const a=i*2.4, wave=party.quiet ? (i*.071)%1 : (t*.31+i*.071)%1;
      const x=sin(a)*318+18*sin(5*wave),y=-145+wave*310;
      c.save();c.translate(x,y);c.rotate(a+wave*4);
      box(-4,-7,8,14,2,colors[i%4],null);c.restore();
    }
    box(-225,-35,450,82,30,'#ad483c');
    box(-222,-39,444,80,29,cream);
    box(-214,-31,428,64,23,null,'#b97337',1.4);
    heart(-194,2,12,-.16);heart(194,2,12,.16);
    c.font='bold 43px Caveat, cursive';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=ink;c.fillText('Thank you, neighbour!',0,0,320);
    c.beginPath();c.moveTo(-275,49);c.quadraticCurveTo(0,141,275,49);fill(null,ink,3);
    items.forEach(({sprite},i)=>{
      const x=(i-7)*36, y=95-46*(x/275)**2;
      c.save();c.translate(x,y);
      c.rotate(party.quiet?0:.18*sin(5*t+i*.8));
      oval(0,0,5,6,gold);oval(0,21,17,17,'#fffae7',ink,1.6);
      tools.icon(c,sprite,0,21,29);c.restore();
    });
    c.restore();
  }
  return {draw,drawCovers,icon,open,collect,quiet,phase,reset,finale,
    get celebrating(){return !!party}};
}
