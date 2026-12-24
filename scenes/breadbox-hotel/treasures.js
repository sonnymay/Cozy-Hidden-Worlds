// Dimensions describe the painted fronts. Tap tolerance is independent of
// the illustration, so even a narrow spine can be selected on a phone.
function breadboxHidingPlaces(){
  function hide(id,name,reaction,x,y,width,height,kind,cover,hint,launch,thanks,tx,ty){
    return {
      id,name,reaction,addStop:true,sprite:id,x,y,r:31,hint,
      cover:{kind,name:cover,width,height},
      destination:[tx,ty],
      exchange:{launch,thanks,view:{
        x:(x+tx)/2,y:(y+ty)/2-24,
        width:Math.abs(tx-x)+205,height:Math.abs(ty-y)+236
      }}
    };
  }
  return [
    hide('letter','Sealed letter','bird',214,285,41,43,'case','trunk',
      'Try the little suitcase under the pilot.','A letter for the bluebird!','A letter from my summer nest!',66,263),
    hide('yarn','Ball of yarn','kittens',804,283,54,43,'basket','fruit basket',
      'Look under the fruit between the washing and the little boat.','A loose thread leads to the bed…','We saved the last bit for our mittens!',988,272),
    hide('star','Night star','kittens',1177,256,37,33,'shelf','bookshelf',
      'Try the row of books below the attic lantern.','One star is still awake.','Our night-light shines again!',1177,190),
    hide('bee','Bumblebee','garden',1408,295,73,33,'planter','window box',
      'Check the window box beyond the gardener’s watering can.','A sleepy bee follows the blossoms.','The little bee found my strawberry flowers!',1254,247),
    hide('moon','Crescent moon','fox',97,390,34,66,'curtain','curtain',
      'Peek behind the checked curtain above the sleeping guest.','A little moonbeam slips inside.','Five more minutes under my moon, please.',205,413),
    hide('shell','Pink seashell','bath',339,546,58,52,'towels','towel basket',
      'Look inside the basket beside the bathtub.','Can you hear the sea?','My bath smells like the seaside!',427,458),
    hide('key','Copper key','cathead',628,542,66,35,'drawer','desk drawer',
      'Slide out the drawer under the guest book.','The last room key!','The little attic room is open again.',649,386),
    hide('quill','Peacock quill','owl',1426,418,11,27,'book','green book',
      'Try the slim green spine just above the owl’s head.','A feather takes down a story.','My first story has an ending!',1434,527),
    hide('roll','Honey roll','delivery',176,865,42,40,'crate','lower crate',
      'Check the lower crate in the bread van.','One bun missed the delivery.','A warm roll for the very last stop!',318,857),
    hide('butterfly','Flour butterfly','bunnies',474,893,50,62,'tin','flour tin',
      'Lift the lid beside the rolling pin.','A pair of floury wings!','The flour learned to fly!',558,783),
    hide('macaron','Mint macaron','panda',933,853,52,26,'pastry','pastry drawer',
      'Try the drawer under the little cakes.','A finishing touch for the cake.','Mint and berries. Just right!',1018,689),
    hide('tea','Honey tea','deer',1168,724,35,19,'caddy','tea caddy',
      'Check the little caddy under the café lamp.','The last bag of honey tea!','One cup for me, one for my neighbour.',1250,731)
  ];
}

// Cache the same pen strokes for the checklist, the hiding place and the finale.
function breadboxTreasures(items,newCanvas,Path2D){
  const pictures=new Map();
  const ink='#63351d', cream='#fff4ce', gold='#ffcb55', coral='#ed7862', mint='#8ec59a';
  for(const {id,cover} of items){
    if(!cover)continue;
    const picture=newCanvas(144,144), c=picture.getContext('2d');
    pictures.set(id,picture);
    c.translate(72,72);c.scale(2,2);
    c.lineJoin=c.lineCap='round';
    function paint(p,color,stroke=ink,w=2.2){
      if(color){c.fillStyle=color;c.fill(p)}
      if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
    }
    function path(d,...args){paint(new Path2D(d),...args)}
    function oval(x,y,rx,ry,...args){
      const p=new Path2D();
      p.ellipse(x,y,rx,ry,0,0,2*Math.PI);paint(p,...args);
    }
    function box(x,y,w,h,r,...args){
      const p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,...args);
    }
    function face(x,y,g){
      for(const dx of [-g,g])oval(x+dx,y,1.9,2.6,ink,null);
      c.save();c.translate(x,y);
      path('M-3 2 Q0 6 3 2',null,ink,1.6);c.restore();
    }
    switch(id){
      case 'letter':
        c.rotate(-.28);
        box(-27,-19,54,38,4,cream);
        path('M-25 16L0 -4L25 16',null,'#ae613b',1.8);
        path('M-25 -17L0 4L25 -17Z','#fff9e6');
        oval(0,3,9,9,'#bc433d');oval(0,2,7,6,coral,null);
        path('M-4 0Q-3 -4 0 0Q4 -4 4 0Q4 2 0 6Q-4 2 -4 0Z',cream,null);
        break;
      case 'yarn':
        path('M5 19Q13 13 22 24Q26 28 32 23',null,ink,5);
        path('M5 19Q13 13 22 24Q26 28 32 23',null,coral,2.4);
        oval(-2,-2,25,25,'#e97672');
        path('M-24 -13Q3 -10 16 15M-26 -7Q-3 -5 10 19M-26 -1Q-7 -1 4 22M-23 9Q-6 8 -3 22M-16 -21Q3 -22 22 6M-7 -26Q15 -19 21 -9M-15 -10Q-11 -20 -1 -26M-8 -8Q-2 -21 10 -23M-1 -5Q7 -19 17 -18M6 1Q14 -11 21 -12',null,'#a6433d',1.7);
        path('M-20 -10Q3 -4 11 15M-7 -14Q-2 -22 4 -24',null,'#ffc2a0',2);
        break;
      case 'star':
        path('M-4 -26Q0 -33 4 -26L12 -10L28 -7Q34 -5 28 1L16 12L18 26Q18 31 12 28L0 21L-14 28Q-20 31 -18 24L-16 11L-28 0Q-33 -6 -27 -7L-11 -10Z',gold);
        path('M-24 -4L-9 -7L-1 -23',null,cream,3);
        face(0,3,7);oval(13,7,4,2.3,coral,null);oval(-13,7,4,2.3,coral,null);
        break;
      case 'bee':
        c.rotate(-.24);
        oval(-9,-13,9,14,'#cce8e3');oval(4,-14,9,12,'#fff6df');
        path('M-20 2L-31 6L-20 9Z',ink);
        oval(-4,6,21,15,gold);
        path('M-12 -8Q-19 6 -11 20L-4 21Q-12 5 -5 -9ZM0 -9Q-6 7 0 20L7 18L9 -6Z','#744024',null);
        path('M14 -4Q10 -17 15 -18M23 0Q29 -9 26 -11',null);
        oval(15,5,14,13,gold);face(16,4,6);
        oval(10,-3,3,2,cream,null);
        break;
      case 'moon':
        path('M2 -28C-13 -10 2 18 27 7C20 34 -16 34 -25 10C-33 -9 -15 -29 2 -28Z',gold);
        path('M-6 -23Q-25 -16 -22 3',null,cream,3);
        path('M-19 2Q-15 7 -11 2M-8 9Q-5 13 0 9',null,ink,1.8);
        path('M17 -27Q19 -17 27 -17Q19 -15 17 -7Q15 -15 7 -17Q15 -19 17 -27Z',cream);
        break;
      case 'shell':
        box(-12,12,24,14,6,'#ec967f');
        path('M-7 20Q-35 -2 -28 -11Q-26 -16 -20 -15Q-19 -24 -9 -21Q0 -31 9 -21Q19 -24 20 -15Q26 -16 28 -11Q35 -2 7 20Z','#f9b5a1');
        path('M-20 -14L-6 16M-9 -19L-2 15M9 -19L2 15M20 -14L6 16',null,'#ad5941',1.8);
        path('M-15 -16L-6 8M0 -19L0 6M15 -16L6 8',null,cream,3);
        oval(0,17,6,6,'#fff7ed',ink,1.5);
        break;
      case 'key':
        c.rotate(.59);
        path('M-4 -7L-4 29L5 29L5 24L14 24L14 17L5 17L5 12L11 12L11 7L4 7L4 -7Z','#e99944');
        oval(0,-13,16,16,gold);oval(0,-13,9,9,'#fff4db');
        path('M-12 -16Q-9 -27 3 -25M0 8V24',null,cream,2.7);
        box(-7,0,14,6,3,'#e49240');
        break;
      case 'quill':
        path('M-14 16C-19 -10 4 -27 22 -29Q25 3 8 9L12 3Q4 14 -14 16Z','#58a293');
        oval(10,-14,8,10,'#f9ca64',ink,1.6);oval(10,-13,5,6,'#346572',null);
        path('M-24 29Q-6 9 7 -8M-10 12L-10 0M-3 4L6 2',null,ink,2.6);
        path('M-24 28L-15 17',null,gold,1.6);break;
      case 'roll':
        c.rotate(-.43);
        oval(0,4,29,19,'#c46731');oval(0,0,28,18,'#f6ad52');
        path('M-21 3C-23 -12 0 -18 12 -8S8 11 -4 9S-12 -4 -4 -5Q5 -6 3 2',null,'#ad4f24',5);
        path('M-20 7C-22 -8 0 -14 11 -5S4 14 -7 10M18 -7Q24 -3 21 2',null,cream,3);
        break;
      case 'butterfly':
        for(const side of [-1,1]){
          c.save();c.scale(side,1);
          path('M1 -3C22 -44 44 -16 18 2C36 23 8 32 1 9Z','#fff9dd');
          path('M7 -3Q22 -24 24 -12Q22 -5 7 -3',mint,'#906844',1.5);
          oval(14,11,5,6,'#efa180',null);
          path('M0 -6Q4 -21 10 -21',null);c.restore();
        }
        oval(0,4,4,14,'#bc692c');oval(0,-8,5,5,gold);break;
      case 'macaron':
        c.rotate(-.19);
        box(-27,0,54,19,10,'#71b486');
        box(-27,-6,54,14,6,'#ffdebd');
        path('M-27 -3C-27 -27 27 -27 27 -3Z',mint);
        box(-29,-6,58,7,3,mint);
        for(let i=-24;i<25;i+=6)oval(i,-3,1.5,1,'#4e8259',null);
        path('M-17 -11Q-12 -16 -4 -16',null,cream,3);
        break;
      case 'tea':
        path('M-6 -16C-11 -37 25 -30 22 -9',null);
        box(14,-13,14,16,3,coral);
        path('M-24 -7L-15 -17H2L10 -7V26H-24Z','#fff3ce');
        path('M-23 4H9V25H-23Z','#db8842',null);
        path('M-17 -8H3',null,'#aa6741',1.5);
        oval(-7,10,8,8,cream);
        path('M-9 11Q-12 3 -2 5Q-2 13 -9 11Z',mint,ink,1.4);break;
    }
  }
  return (ctx,key,x,y,size)=>{
    const picture=pictures.get(key);
    if(!picture)return false;
    ctx.drawImage(picture,x-size/2,y-size/2,size,size);
    return true;
  };
}

// Trace the existing contours in the painting's 1536 × 1024 coordinates.
// Each front uses the room's own paint, including the grain and shadows.
// The aperture, moving part and extra brushwork can have different shapes.
function breadboxFronts(source,Path2D){
  const masks={
    case:   'M199 266L230 267Q240 268 239 277L239 300Q238 308 231 308L198 307Z',
    basket: 'M777 283L783 278L789 276L791 267L799 266L803 261L813 269L820 269L826 278L829 286L825 303L778 301Z',
    shelf:  'M1159 240L1195 240V271H1159Z',
    planter:'M1371 280L1445 279L1443 307H1374Z',
    curtain:'M90 352L120 354Q112 405 83 441L68 436Q77 400 90 352Z',
    towels: 'M310 522Q321 515 334 521Q345 513 364 525L367 543L363 561L312 561Z',
    drawer: 'M596 524L660 523L660 558L596 559Z',
    book:   'M1420 405L1431 405L1431 432H1420Z',
    crate:  'M153 852L196 844L196 877L154 886Z',
    tin:    'M449 875Q452 871 462 871L462 861Q465 852 480 856L487 871Q498 872 497 880L496 912H450Z',
    pastry: 'M907 840L959 840L959 865L907 865Z',
    caddy:  'M1151 713L1185 713V731H1151Z'
  };
  const paths=Object.fromEntries(Object.entries(masks).map(([kind,d])=>[kind,new Path2D(d)]));
  const ink='#683517', wheat='#ffe4af';
  let c;
  function stroke(d,col=ink,w=1){
    c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d));
  }
  function paint(d,col,border,w){
    c.fillStyle=col;c.fill(new Path2D(d));
    if(border)stroke(d,border,w);
  }
  // Keep the original object recognisable right up to the hinge. The drawers
  // follow the perspective of the desk and cake counter, with different pulls.
  function details(kind){
    switch(kind){
      case 'case':
        stroke('M203 267Q206 276 213 278','#815023',1.2);
        paint('M210 276L217 275L222 283L214 287L209 280Z','#f6deb0','#814423',.85);
        stroke('M213 280L217 278M214 282L218 280','#b45236',1);break;
      case 'basket':
        stroke('M780 292L824 291M780 300L824 299','#a05c26',.8);
        stroke('M782 288L782 303M795 288L796 303M810 288L810 303M822 288L822 303','#ffdb8c',1);break;
      case 'shelf':
        stroke('M1168 248H1174M1168 265H1174M1185 245H1192M1185 267H1192','#fcd597',1);
        break;
      case 'planter':
        stroke('M1375 290H1440M1382 291L1383 306M1429 290L1428 305','#fcd198',.9);
        stroke('M1439 288L1438 306','#824322',1.1);break;
      case 'curtain':
        stroke('M96 354Q93 386 75 434M112 355Q106 389 83 430','#fff6ce99',1.2);break;
      case 'towels':
        stroke('M313 543Q339 550 366 542','#ffe5a1',1.6);
        stroke('M318 552Q336 557 363 551','#98501c',.9);break;
      case 'drawer':
        stroke(masks.drawer,'#66351a',1.4);
        stroke('M598 556L598 526L658 525','#f6bd79',1.2);
        stroke('M599 557L658 556V526','#90502d',1.5);
        paint('M618 534Q627 531 637 534L635 538Q628 542 620 538Z','#874121',ink);
        stroke('M621 537Q627 540 634 537','#dd9458',1.4);break;
      case 'book':
        // One spine on the lower shelf. The pages only fan out on opening.
        paint(masks.book,'#39734b99');
        stroke('M1421 408H1430M1421 410H1430M1421 427H1430','#ffe5a6',.85);
        stroke('M1425 416L1427 418L1425 420L1423 418Z','#ffd27b',.85);break;
      case 'crate':
        stroke('M156 861L194 853M157 875L194 867','#fdd696',1);
        stroke('M176 859L176 869M180 859L180 869','#ab622d',.75);break;
      case 'tin':
        stroke('M453 891Q474 896 494 891M453 915Q477 921 493 915','#be804b',.8);
        stroke('M455 878Q474 883 492 878','#fff9ef',1.4);break;
      case 'pastry':
        stroke(masks.pastry,'#8c4921',1.45);
        stroke('M909 863V842H957','#ffd098',1);
        paint('M926 840Q933 849 940 840Z','#643318');
        stroke('M926 840Q933 849 940 840','#ecac6d',1.1);
        stroke('M912 846V860H953V846','#a96334',.85);break;
      case 'caddy':
        paint('M1153 716H1183V728Q1168 731 1153 728Z','#f9e3bbba',ink);
        stroke('M1154 719L1182 719M1154 726Q1168 728 1182 726','#829a8a',1);
        paint('M1168 725Q1161 721 1164 720Q1168 720 1168 725Q1171 719 1173 721Q1172 724 1168 725','#547d63');
        break;
    }
  }
  function turn(kind,x,y,u){
    c.translate(x,y);
    switch(kind){
      case 'case': c.translate(20*u,0);c.scale(1-.97*u,1);break;
      case 'basket': c.translate(-5*u,-19*u);c.rotate(-.15*u);break;
      case 'shelf': c.translate(-17*u,0);c.scale(1-.96*u,1);break;
      case 'planter': c.translate(0,12*u);c.scale(1,1-.8*u);break;
      case 'curtain': c.translate(-16*u,0);c.scale(1-.65*u,1);break;
      case 'towels': c.translate(-3*u,-19*u);c.rotate(-.17*u);break;
      case 'drawer': c.translate(0,18*u);c.scale(1+.05*u,1-.51*u);break;
      case 'book': c.translate(-20*u,0);c.scale(1+.28*u,1+.22*u);break;
      case 'crate': c.translate(-2*u,17*u);c.scale(1+.06*u,1-.62*u);break;
      case 'tin': c.translate(3*u,-22*u);c.rotate(.17*u);break;
      case 'pastry': c.translate(0,14*u);c.scale(1+.12*u,1-.5*u);break;
      case 'caddy': c.translate(0,10*u);c.scale(1+.08*u,1-.45*u);break;
    }
    c.translate(-x,-y);
  }
  const lifts={
    basket:new Path2D('M768 247H834V287H768Z'),
    towels:new Path2D('M305 508H370V543Q331 550 305 543Z'),
    tin:new Path2D('M445 850H501V886Q471 891 445 886Z')
  };
  function lining(kind,x,y,width,height){
    const path=paths[kind];
    c.save();c.clip(path);
    // The compartment is recessed inside the original lip. Leave a textured
    // back behind the raised fruit, towels and tin lid rather than a silhouette.
    if(kind==='basket')c.drawImage(source,800,250,17,18,770,257,62,29);
    if(kind==='towels')c.drawImage(source,327,555,22,11,305,512,66,32);
    if(kind==='tin'){
      c.drawImage(source,482,900,10,8,447,854,52,33);
      // A rolled rim and a little flour under the raised lid.
      paint('M449 879Q472 862 497 879V887H449Z','#ffe4ba',ink,1.1);
      stroke('M453 879Q473 869 493 879','#fff6de',3);
    }
    const inside=c.createLinearGradient(x,y-height/2,x,y+height/2);
    inside.addColorStop(0,kind==='curtain'?'#293d68':'#4e281a');
    inside.addColorStop(1,kind==='curtain'?'#8195ac':'#b36a37');
    c.fillStyle=inside;
    if(lifts[kind]){
      const rim=kind==='basket'?279:kind==='tin'?881:539;
      c.beginPath();c.roundRect(x-width/2,rim,width,45,9);c.fill();
      c.strokeStyle=ink;c.lineWidth=1.4;c.stroke();
      c.beginPath();c.ellipse(x,rim+7,width*.48,7,0,0,Math.PI*2);
      c.fillStyle='#4e291a';c.fill();c.strokeStyle=kind==='tin'?'#fff4e9':'#ffc47a';c.stroke();
    }else{
      c.fill(path);stroke(masks[kind],ink,1.9);
      if(kind==='curtain'){
        for(const [sx,sy] of [[100,362],[107,374],[88,408],[80,416],[93,369],[99,395]]){
          c.fillStyle=wheat;c.fillRect(sx,sy,1.5,1.5);
        }
      }else{
        c.fillStyle='#38150872';c.fillRect(x-width/2,y-height/2,width,4);
        stroke('M'+(x-width/2+3)+' '+(y-height/2+2)+'v'+height,'#ffce873a',2);
      }
    }
    c.restore();
  }
  function openBook(x,y,u){
    c.save();c.translate(x,y);c.scale(u,u);
    paint('M-24 -14Q-12 -18 0 -13Q11 -17 24 -14V15Q12 12 0 17Q-12 12 -24 15Z','#48774f',ink,1.4);
    paint('M-22 -16Q-12 -20 0 -14Q9 -19 22 -16V12Q9 10 0 15Q-11 10 -22 12Z','#fff0c9',ink,1);
    stroke('M0 -13V14','#c48f53',1);
    for(let i=-10;i<=9;i+=4)stroke('M-18 '+i+'l14 1M5 '+i+'l12 -1','#caa76f',.8);
    c.restore();
  }
  return (ctx,item,u,done,reveal)=>{
    c=ctx;
    const {x,y,cover:{kind,width,height}}=item;
    const path=paths[kind];
    c.save();c.lineJoin=c.lineCap='round';
    if(u>0){
      lining(kind,x,y,width,height);
      if(kind==='book')openBook(x,y,u);
      // Move a layer cut from our own artwork. Only the lid or towel rolls
      // lift, leaving the body of each container planted on its surface.
      c.save();turn(kind,x,y,u);c.clip(path);
      if(lifts[kind])c.clip(lifts[kind]);
      c.drawImage(source,x-50,y-54,100,108,x-50,y-54,100,108);
      details(kind);c.restore();
      if(lifts[kind]){
        c.save();c.clip(path);
        const rim=y+(kind==='basket'?4:kind==='tin'?-6:-2)+19*u;
        c.drawImage(source,x-46,rim,92,46,x-46,rim,92,46);
        stroke('M'+(x-40)+' '+rim+'q40 3 80 0','#f9bc76',1.7);
        c.restore();
      }
      if(u>.1){
        c.save();c.translate(x,y);c.scale(u,u);c.translate(-x,-y);
        reveal();c.restore();
      }
    }else{
      details(kind);
      if(done){
        c.translate(x+width*.28,y+height*.18);
        stroke('M-4 0L-1 3L5 -4','#ffefcb',3.5);
        stroke('M-4 0L-1 3L5 -4','#447149',1.9);
      }
    }
    c.restore();
  };
}
