// Hidden treasures sit behind their own moving fronts. The painting is untouched.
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
    hide('letter','Sealed letter','bird',214,285,62,45,'case','trunk',
      'Try the little suitcase under the pilot.','A letter for the bluebird!','A letter from my summer nest!',66,263),
    hide('yarn','Ball of yarn','kittens',804,283,62,43,'basket','hamper',
      'Peek in the hamper between the washing and the little boat.','A loose thread leads to the bed…','We saved the last bit for our mittens!',988,272),
    hide('star','Night star','kittens',1174,272,54,49,'drawer','drawer',
      'Try the bedside drawer below the attic lantern.','One star is still awake.','Our night-light shines again!',1177,190),
    hide('bee','Bumblebee','garden',1412,288,69,40,'cloth','gingham flap',
      'Lift the gingham below the far-right strawberries.','A sleepy bee follows the blossoms.','The little bee found my strawberry flowers!',1254,247),
    hide('moon','Crescent moon','fox',112,381,63,58,'curtains','curtains',
      'Part the curtains just above the sleeping guest.','A little moonbeam slips inside.','Five more minutes under my moon, please.',205,413),
    hide('shell','Pink seashell','bath',340,552,58,44,'basket','towel basket',
      'Look inside the basket beside the bathtub.','Can you hear the sea?','My bath smells like the seaside!',427,458),
    hide('key','Copper key','cathead',628,546,78,46,'drawer','desk drawer',
      'Slide out the drawer under the guest book.','The last room key!','The little attic room is open again.',649,386),
    hide('quill','Peacock quill','owl',1404,388,56,60,'book','book',
      'Open the green book high above the owl.','A feather takes down a story.','My first story has an ending!',1434,491),
    hide('roll','Honey roll','delivery',176,856,46,59,'case','bread box',
      'Check the box in the back of the bread van.','One bun missed the delivery.','A warm roll for the very last stop!',318,857),
    hide('butterfly','Flour butterfly','bunnies',477,895,54,54,'tin','flour tin',
      'Lift the lid beside the rolling pin.','A pair of floury wings!','The flour learned to fly!',558,783),
    hide('macaron','Mint macaron','panda',916,850,69,44,'drawer','pastry drawer',
      'Try the drawer under the little cakes.','A finishing touch for the cake.','Mint and berries. Just right!',1018,689),
    hide('tea','Honey tea','deer',1167,731,48,49,'tin','tea tin',
      'Look in the little tin to the left of the deer.','The last bag of honey tea!','One cup for me, one for my neighbour.',1250,731)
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
