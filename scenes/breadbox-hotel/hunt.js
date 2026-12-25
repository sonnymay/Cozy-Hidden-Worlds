// A cover opens independently of its prize. Concurrent little stories share
// the scene clock, so collecting one never cancels a neighbouring animation.
function breadboxHunt(items,tools){
  const {source,heart,shine,twinkle,lens,findCenter,Path2D,newCanvas}=tools;
  const icon=breadboxTreasures(items,newCanvas,Path2D);
  const fronts=breadboxFronts(source,Path2D);
  const opened=new Map(), gifts=new Map();
  const {PI,sin,cos,min,max}=Math;
  const clamp=n=>min(1,max(0,n));
  const smooth=n=>{const u=clamp(n);return u*u*(3-2*u)};
  const ink='#673617', cream='#ffefc8', gold='#ffce6b';
  let c,still=false,awaiting=false,party=null,surprise=null;
  function openSurprise(item,time){
    surprise={item,start:time,quiet:still};
  }
  function open(item,now,restored){
    opened.set(item.id,restored || still ? -Infinity : now);
  }
  // One tap opens a cover and collects its prize. The prize shows itself for a
  // moment before its own little story begins.
  const POP=.8;
  function collect(id,now,restored){
    if(gifts.has(id))return 0;
    const hidden=items.find(f=>f.id===id).cover && !opened.has(id);
    const wait=hidden && !restored && !still ? POP : 0;
    gifts.set(id,{start:restored?-Infinity:now+wait,popped:now,wait,quiet:still});
    opened.delete(id);
    if(!restored && gifts.size===items.length)awaiting=true;
    return wait;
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
    if(surprise)surprise.quiet=true;
  }
  function reset(){
    opened.clear();gifts.clear();
    awaiting=false;party=null;surprise=null;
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
  // Not every hiding place gives up the same way. Some rattle first, some peek
  // out and change their mind, and some fling the prize into the air.
  const style={case:'rattle',crate:'rattle',drawer:'rattle',curtain:'peek',basket:'peek',towels:'peek',
    caddy:'peek',tin:'jump',pastry:'jump',planter:'jump',shelf:'swing',book:'swing'};
  function opening(kind,age){
    switch(style[kind]){
      case 'rattle': return age<.34?.09+.09*sin(48*age):.1+.9*smooth((age-.34)/.16);
      case 'peek': return age<.4?.42*sin(PI*clamp(age/.4)):smooth((age-.4)/.2);
      case 'jump': return smooth(age/.14);
      default: return smooth(age/.3);
    }
  }
  // A little of what the hiding place holds escapes with the prize.
  function burst({x,y,cover:{kind}},age){
    const from=style[kind]==='rattle'?.36:style[kind]==='peek'?.42:.06;
    for(let i=0;i<8;i++){
      const v=clamp((age-from-i*.012)/.44);
      if(!v || v===1)continue;
      const a=-PI/2+(i-3.5)*.36, r=20+34*v;
      const px=x+r*cos(a), py=y+r*sin(a)+16*v*v;
      if(kind==='tin')oval(px,py,4+7*v,3+6*v,'rgba(255,250,238,'+.9*(1-v)+')',null);
      else if(kind==='towels')lens(px,py,4+i%3*2,v);
      else if(kind==='basket'||kind==='planter')oval(px,py,5*(1-v),3*(1-v),['#7fa650','#e8604f','#f4bd59'][i%3],ink,.9);
      else if(kind==='pastry')box(px-2,py-2,5*(1-v*.5),3,1,['#ed7862','#8ec59a','#ffcb55','#9bc5d7'][i%4],null);
      else if(kind==='caddy')heart(px,py,5*sin(PI*v),0);
      else twinkle(px,py,7*sin(PI*v),i);
    }
  }
  // The original paint stays in place until the room object moves.
  function cover(item,time){
    const gift=gifts.get(item.id);
    const showing=!!gift && !gift.quiet && time<gift.start;
    const part=opened.has(item.id)?smooth((time-opened.get(item.id))/.36):
      showing?opening(item.cover.kind,time-gift.popped):
      gift && !gift.quiet?1-smooth((time-gift.start-.18)/.4):0;
    fronts(c,item,part,!!gift && !showing,()=>{
      if(gift && !showing)return;
      const {x,y}=item;
      shine(x,y,28,.6);
      const jump=showing && style[item.cover.kind]==='jump'?30*sin(PI*clamp((time-gift.popped-.12)/.6)):0;
      icon(c,item.sprite,x,y-jump,item.cover.kind==='caddy'?30:37);
    });
    if(showing)burst(item,time-gift.popped);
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
    if(age>3.15 || (age<0 && !gift.quiet))return;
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
  // Each joke borrows a real lid or envelope from the room. These visitors
  // leave on their own. They never take a slot in either collection.
  function drawSurprise(time){
    if(!surprise)return;
    const {item:{id,x,y},start,quiet}=surprise;
    const age=time-start;
    if(age>=4.5){surprise=null;return}
    const u=quiet?1:smooth(age/.38)*smooth((4.5-age)/.4);
    if(!u)return;
    const bob=quiet?0:sin(age*4);
    const peach='#ffb198', white='#fff7da', brown='#854827', blue='#789ea5';
    function cheeks(gap,py){
      for(const d of [-1,1])oval(d*gap,py,2.3,1.5,peach,null);
    }
    function visitor(dx,dy){
      c.save();c.translate(dx*u,dy*u);c.scale(u,u);
    }
    c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';
    if(id==='blankets'){
      // The lid tilts up. A sleepy sheep has packed its own nightcap.
      box(-19,-11,38,11,3,'#62351e');
      c.save();c.translate(16,-5);c.rotate(1.27*u);
      c.drawImage(source,688,278,43,14,-37,-12,43,14);c.restore();
      visitor(-2,-18+bob);
      for(let i=0;i<10;i++){
        const a=i*PI/5;
        oval(13*cos(a),11*sin(a),6,6,white,ink,1.3);
      }
      oval(0,0,16,14,white,null);
      for(const d of [-1,1])oval(d*12,1,5,3,brown,ink,1.2);
      oval(0,2,11,10,'#e6ae7b',ink,1.5);cheeks(7,4);
      for(const d of [-1,1]){
        const a=d*5;
        line(ink,1.5,a-2,1,a,2.3,a+2,1);
      }
      oval(0,5,1.6,1.1,ink,null);
      c.beginPath();c.moveTo(-12,-8);c.quadraticCurveTo(1,-27,19,-15);
      c.quadraticCurveTo(11,-14,10,-7);c.closePath();fill(blue,ink,1.3);
      box(-13,-10,25,5,2,white,ink,1.3);oval(19,-15,3,3,white,ink,1.2);
      c.restore();
    }else if(id==='mail'){
      // The envelope unfolds and a snail in a post cap takes the long way out.
      c.save();c.translate(5,8);c.rotate(-.23*u);
      c.drawImage(source,724,427,19,14,-12,-15,24,18);
      c.beginPath();c.moveTo(-12,-14);c.lineTo(0,-15-10*u);c.lineTo(12,-14);fill(white,ink,1);
      c.restore();
      visitor(-4+3*bob,-10);
      oval(-1,4,19,5,'#ffdc9a',ink,1.5);
      oval(-6,-2,11,11,'#ee9064',ink,1.6);
      c.beginPath();
      for(let i=0;i<=40;i++){
        const t=i/4,dx=-6+(.75*t)*cos(t),dy=-2+(.75*t)*sin(t);
        if(i)c.lineTo(dx,dy);else c.moveTo(dx,dy);
      }
      fill(null,brown,1.6);
      oval(10,-3,7,9,'#ffe5ac',ink,1.3);
      for(const d of [-1,1]){
        line(ink,1.5,10+3*d,-9,10+5*d,-15-bob);
        oval(10+5*d,-15-bob,2,2.2,ink,null);
      }
      line(ink,1.2,9,-5,11,-4,13,-5);
      box(-14,-17,16,6,2,blue,ink,1.3);line(ink,2,-14,-11,6,-11);
      c.restore();
    }else if(id==='flour'){
      // The flour puff carries the jar lid off like a hat.
      oval(0,-11,13,4,brown,ink,1.3);
      visitor(0,-18+2*bob);
      c.beginPath();c.moveTo(-14,9);c.bezierCurveTo(-13,-18,11,-22,14,7);
      c.quadraticCurveTo(12,14,6,9);c.quadraticCurveTo(1,15,-4,9);
      c.quadraticCurveTo(-11,14,-14,9);fill('#fff9e9',ink,1.5);
      cheeks(8,3);
      for(const d of [-1,1])oval(5*d,0,1.3,1.9,ink,null);
      oval(0,4,1.6,2,ink,null);
      for(let i=0;i<6;i++){
        const d=i%2?1:-1;
        oval(d*(16+i),7-4*i+bob*i,1.6,1.6,white,'#bb8664',.7);
      }
      c.rotate(.18+bob*.12);
      c.drawImage(source,530,705,28,11,-15,-20,28,11);
      c.restore();
    }
    c.restore();
  }
  // Fronts belong to the room, so guests can walk past them.
  function drawCovers(ctx,time){
    c=ctx;
    for(const item of items)if(item.cover)cover(item,time);
    drawSurprise(time);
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
    const appear=party.quiet?1:smooth(age/.55);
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
    c.fillStyle=ink;c.fillText(age<2.7?'Thank you, neighbour!':'Say croissant!',0,0,320);
    c.beginPath();c.moveTo(-275,49);c.quadraticCurveTo(0,141,275,49);fill(null,ink,3);
    items.forEach(({sprite},i)=>{
      const x=(i-7)*36, y=95-46*(x/275)**2;
      c.save();c.translate(x,y);
      c.rotate(party.quiet?0:.18*sin(5*t+i*.8));
      oval(0,0,5,6,gold);oval(0,21,17,17,'#fffae7',ink,1.6);
      tools.icon(c,sprite,0,21,29);c.restore();
    });
    c.restore();
    // One soft flash, then the shared game opens the picture.
    if(!party.quiet && age>4.4){
      c.fillStyle='rgba(255,249,232,'+smooth((age-4.4)/.4)+')';c.fillRect(0,0,width,height);
    }
  }
  return {draw,drawCovers,icon,open,openSurprise,collect,quiet,phase,reset,finale,
    get celebrating(){return !!party}};
}
