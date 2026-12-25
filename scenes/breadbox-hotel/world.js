/* Breadbox Hotel • A little breakfast. Source regions are in the 1536 x 1024 painted world. */
function Breadbox(art,newCanvas,Path2D,task,finds){
 const W=1536,H=1024,{source,clean,pip}=art;
 const {sin,cos,PI,floor,abs,sqrt,max,min}=Math,TAU=2*PI;
 const clamp=x=>min(1,max(0,x)), ease=x=>clamp(x)**2*(3-2*clamp(x)), frac=x=>x-floor(x);
 const bake=newCanvas(W,H),bg=bake.getContext('2d');
 bg.drawImage(source,0,0);
 const sprites={};
 function plate(d,pad=0){
  let path=new Path2D(d);
  bg.save();bg.clip(path);bg.drawImage(clean,0,0);bg.restore();
 }
 // Backfill the wall behind the game's removable luggage tag.
 plate('M0 0H317L318 150L0 156Z');
 function cut(key,rect,d,reveal=true){
  const [x,y,w,h]=rect, spr=newCanvas(w,h),c=spr.getContext('2d');
  c.translate(-x,-y);const path=new Path2D(d);
  c.clip(path);c.drawImage(source,0,0);
  sprites[key]={img:spr,x,y,w,h};
  if(reveal){
   let patch=newCanvas(w,h),p=patch.getContext('2d');
   p.translate(-x,-y);p.fillStyle='white';p.strokeStyle='white';p.lineWidth=3.1;p.fill(path);p.stroke(path);
   const extra=newCanvas(w,h),z=extra.getContext('2d');z.drawImage(clean,x,y,w,h,0,0,w,h);z.globalCompositeOperation='destination-in';z.drawImage(patch,0,0);bg.drawImage(extra,x,y);
  }
 }
 // Attic: the mouse pilot and two spring-loaded kittens.
 cut('pilot',[231,149,117,93], 'M260 174 Q264 167 270 165 Q273 151 288 158 Q299 159 301 178 Q311 173 309 185 L304 192 L341 195 Q343 197 333 201 Q321 218 314 217 L311 213 Q310 229 298 229 L295 226 L287 231 L283 229 Q271 242 267 229 L252 230 L254 224 Q244 222 249 216 L260 218 L262 211 Q253 214 241 212 L245 206 L238 205 Q242 194 260 200 L258 193 C227 197 245 154 260 174Z');
 cut('gray',[927,103,100,90],'M948 134 Q949 126 946 121 Q942 108 951 110 Q960 112 958 132 L965 121 Q969 97 980 116 L982 116 Q990 103 993 114 L993 120 Q1011 110 1004 133 L1004 140 Q1022 130 1019 144 Q1016 151 1009 155 Q996 164 989 162 L985 169 Q998 168 989 180 Q981 188 978 181 L962 181 Q959 191 951 186 Q948 183 950 175 Q932 179 934 163 Q938 157 942 166 L949 166 L956 152 Q945 146 948 134Z');
 cut('ginger',[1010,140,92,84],'M1041 168 Q1032 134 1051 150 L1069 150 Q1087 130 1084 161 L1088 170 Q1098 165 1097 177 Q1088 190 1075 192 L1069 201 C1075 223 1053 221 1056 211 Q1049 207 1047 208 Q1040 209 1036 197 Q1020 199 1015 185 Q1019 171 1030 187 L1036 188 L1038 186 Q1022 181 1028 170 Q1030 166 1041 168Z');
 // White kitten stays in front of the bed.
 cut('cotton',[946,196,93,73],'M959 236 Q950 220 969 227 L985 227 Q978 199 998 211 L1007 210 Q1022 191 1021 215 Q1040 234 1016 245 Q1034 255 1011 259 Q1009 268 989 257 L982 258 Q959 268 958 248Z',false);
 cut('yarn',[1022,230,42,37],'M1027 249 C1027 232 1056 231 1057 249 C1058 268 1025 267 1027 249Z',false);
 // Both illustrations contain the sock. Borrow a clean strip of paneling,
 // then keep the line and its wooden peg in place when the sock flies off.
 bg.save();
 bg.clip(new Path2D('M704 147 L724 145 L725 164 Q733 179 721 186 L716 190 L704 184 L702 178 L706 169Z'));
 bg.drawImage(clean,656,155,32,46,699,145,32,46);
 bg.beginPath();bg.moveTo(700,148.6);bg.lineTo(729,145);
 bg.lineWidth=5;bg.strokeStyle='#63351c';bg.stroke();
 bg.lineWidth=2.5;bg.strokeStyle='#f3bc46';bg.stroke();bg.restore();
 cut('peg',[709,131,9,22],'M710 135 Q713 130 717 134 L717 151 L711 152Z',false);
 // Trace just the fur. The paws, ladder and sheet stay in the foreground.
 const tails=[
   {key:'blueTail',box:[495,189,66,75],x:554,y:256,side:-1,
     path:'M550 204 Q535 188 518 192 C490 198 491 239 515 238 Q520 238 524 235 Q520 267 559 260 Q552 255 552 249 Q542 250 546 239 L550 232 L555 232 L555 215 Q550 212 550 204Z'},
   {key:'pinkTail',box:[756,195,53,71],x:769,y:258,side:1,
     path:'M771 202 C789 188 812 207 804 226 Q798 243 784 238 Q788 258 772 264 L770 254 Q776 251 767 246 Q770 232 759 240 L757 230 Q771 224 768 207Z'}
 ];
 for(const tail of tails){
   cut(tail.key,tail.box,tail.path,false);
   tail.mask=new Path2D(tail.path);
 }
 cut('bird',[26,261,56,52],'M32 301 Q46 295 47 281 Q58 257 72 269 L78 276 L72 279 Q72 300 54 299 L52 306 L42 305 L45 300Z');
 cut('gardener',[1290,151,116,110],'M1333 185 C1305 148 1344 144 1356 182 Q1361 181 1366 190 Q1402 182 1385 202 L1382 205 Q1391 233 1363 241 L1344 246 L1326 238 Q1299 254 1309 229 L1321 213 L1317 202 Q1275 177 1304 170 Q1322 170 1333 185Z');
 cut('cloth',[445,126,68,74],'M460 130 L508 138 L505 194 Q477 197 451 185Z');
 // Reading corner. Pip and the rocker leave the picture when the bell calls.
 cut('rocker',[1257,394,133,178],'M1300 424 Q1299 395 1317 405 L1321 424 L1326 427 Q1334 394 1346 409 L1347 416 L1373 424 Q1388 419 1382 440 L1354 532 Q1370 525 1363 546 Q1350 567 1313 566 L1307 562 L1268 561 Q1258 552 1268 547 L1270 540 Q1258 534 1274 511 L1274 500 Q1268 490 1276 476 L1276 464 L1283 460 Q1276 433 1290 422Z');
 cut('owl',[1391,446,87,66],'M1407 501 Q1389 487 1406 468 L1410 465 Q1409 448 1421 454 Q1444 445 1459 459 Q1477 460 1469 475 Q1475 504 1445 508Z');
 cut('fox',[88,405,115,98],'M110 459 Q79 414 120 437 L131 432 Q129 396 155 435 L168 439 Q191 438 175 462 L189 469 Q213 487 177 486 L155 498 Q128 505 122 485 Q99 485 110 459Z');
 // Bath and lobby.
 cut('bath',[331,422,105,66],'M351 461 Q333 444 355 446 Q370 423 408 435 Q416 437 416 445 Q428 457 423 467 L432 480 L412 479 L392 485 L376 480 L355 476Z');
 cut('duck',[424,456,36,31],'M435 470 Q424 458 442 460 Q451 460 449 471 Q460 466 451 480 Q442 487 430 480 L431 474 L426 471 Q424 467 435 470Z');
 cut('cathead',[543,404,84,77],'M551 442 Q541 408 558 423 L560 422 Q566 402 579 423 L588 421 Q605 391 608 429 L618 441 Q629 449 615 462 L601 471 Q578 479 558 469 Q542 466 551 442Z');
 cut('catpaw',[604,454,47,39],'M607 469 L627 461 Q634 453 636 462 Q646 456 645 470 L633 480 L615 490Z');
 cut('bell',[663,468,39,35],'M665 499 L667 495 L669 486 L678 480 L680 473 L685 473 L686 480 Q696 479 696 493 L700 498 Q681 504 665 499Z',false);
 cut('porter',[1042,415,124,159],'M1054 543 L1056 464 Q1058 436 1084 432 Q1075 416 1091 420 Q1098 424 1092 432 Q1121 438 1122 459 L1122 472 L1126 472 L1132 460 Q1141 459 1156 470 L1155 476 Q1169 489 1151 501 L1146 503 L1155 521 L1155 540 L1153 550 L1148 544 L1146 559 Q1145 565 1127 563 Q1123 560 1131 557 L1127 534 L1124 530 L1121 517 L1119 516 L1119 543 Q1125 548 1120 553 Q1122 564 1113 565 Q1101 565 1105 553 L1070 553 Q1073 565 1063 565 Q1050 564 1057 553 Q1045 550 1054 543Z');
 cut('junior',[682,470,93,113],'M699 514 Q695 491 711 489 Q710 474 736 474 L758 482 L763 502 L769 519 L767 556 L753 568 L750 578 L739 579 L729 570 L724 576 L710 576 L710 566 L692 563 L693 544 L686 528 L693 516Z');
 cut('porterRing',[1063,432,49,62],'M1064 481L1063 456Q1065 440 1080 438L1081 472L1074 472L1074 483Z M1094 470L1093 438Q1111 439 1111 474Z',false);
 // Bakery, dumbwaiter and café.
 cut('chef',[389,655,121,117],'M404 745 Q391 721 408 711 Q414 702 422 698 Q421 677 443 686 L445 684 C430 676 442 656 460 663 Q479 656 488 673 Q505 677 502 695 Q500 704 486 704 L480 705 Q499 701 499 718 Q499 730 487 730 C489 751 484 760 465 763 L420 757 Q409 752 404 745Z');
 cut('peel',[267,728,177,77],'M272 754 L284 746 Q300 724 321 735 Q337 727 353 739 L376 742 L381 755 L396 765 L414 776 L429 777 L434 797 L417 800 L399 794 L385 787 L345 778 L334 781 L272 763Z');
 cut('lift',[745,656,94,129],'M749 771 L753 766 L753 741 L764 733 L772 734 L776 726 Q764 719 767 715 Q751 715 755 700 Q758 688 769 689 L770 684 L778 680 L782 672 L797 674 L808 687 L818 706 L831 708 L837 726 L831 733 L819 763 L834 770 L834 781 L749 782Z');
 cut('wheel',[772,605,35,36],'M777 620 A13 13 0 1 1 777 625Z',false);
 cut('delivery',[187,779,162,162],'M237 876 L241 852 Q222 851 223 842 L225 827 Q204 812 224 804 Q224 790 246 785 Q255 782 263 789 Q273 773 281 802 Q287 805 294 818 Q302 832 282 845 L290 851 Q320 813 316 841 Q345 810 340 836 L329 855 L340 858 L340 897 L295 905 L296 917 Q311 927 279 932 L268 912 L252 923 Q254 943 234 931 Q224 926 230 914 L234 910 Q199 913 195 880 C191 856 222 849 233 873Z');
 cut('roller',[506,848,102,40],'M508 873 L517 868 Q519 865 519 857 L535 854 L538 863 L565 864 L570 856 L582 856 L581 866 L601 868 L601 877 L588 878 L582 884 L520 884 L516 882 L507 881Z',false);
 cut('panda',[1034,645,94,80],'M1040 687 Q1049 665 1057 650 L1069 650 Q1096 648 1105 669 Q1122 663 1116 686 Q1116 717 1085 718 L1061 715 Q1037 701 1040 687Z');
 cut('chick',[1390,701,58,49],'M1394 716 L1401 716 Q1424 688 1434 723 Q1452 735 1426 743 L1414 747 L1403 745 Q1394 735 1398 725Z');
 cut('mouse',[1085,756,101,77],'M1092 792 Q1092 768 1114 772 L1135 765 Q1149 750 1166 771 Q1176 776 1167 787 Q1190 808 1164 825 L1121 830 L1114 823 Q1096 825 1098 807Z');
 cut('penguin',[1386,737,92,79],'M1394 778 Q1402 764 1417 761 Q1416 735 1447 748 L1453 747 Q1474 756 1467 777 L1462 790 L1450 803 L1417 806 L1394 799Z');
 cut('camera',[867,490,37,37],'M870 502 L874 499 L883 497 L899 501 L899 523 L870 524Z',false);
 // The checklist uses the objects from the scene, without their surroundings.
 cut('findSock',[701,146,28,43],'M705 148 L723 147 L724 168 Q731 180 717 188 Q711 187 702 180 L707 170Z',false);
 // Replace the bit of peg on the cuff with a stitched blue hem.
 const cuff=sprites.findSock.img.getContext('2d');
 cuff.save();cuff.setTransform(1,0,0,1,0,0);
 cuff.fillStyle='#f4f6ff';cuff.strokeStyle='#67381f';cuff.lineWidth=1.5;
 cuff.beginPath();cuff.roundRect(4,1.7,18,7,2);cuff.fill();cuff.stroke();
 cuff.fillStyle='#97bce7';cuff.fillRect(5,5,16,2);cuff.restore();
 cut('findCamera',[870,501,30,24],'M872 508 L875 504 L880 504 Q885 498 892 504 L898 505 L899 522 L896 524 L872 522Z',false);
 cut('findTeddy',[687,511,26,37],'M691 520 Q685 510 696 513 L699 515 Q711 511 708 521 L706 526 L712 525 L708 532 L712 534 L708 540 L707 546 L701 546 L699 543 L695 547 Q690 548 693 539 Q684 539 691 528 L695 527Z',false);
 cut('bunny',[519,726,70,81],'M521 783 C515 742 562 747 539 777 L553 779 C563 754 603 766 565 789 L555 781 L538 778Z');
 cut('jam',[748,865,51,66],'M748 882 Q748 868 771 869 Q800 867 793 887 L795 916 Q793 931 775 929 L754 928 Q747 923 750 887Z',false);
 cut('tag',[0,0,318,154],'M0 34 L18 42 L43 13 Q52 4 76 6 L285 2 Q313 1 313 32 L315 116 Q315 143 292 144 L72 151 Q55 151 42 136 L15 98 Q3 84 16 65 L0 50Z',false);
 cut('croissant',[124,456,74,47],'M130 490 Q143 467 154 468 Q169 454 176 463 L187 467 L190 478 L178 483 L154 491 L148 499Z',false);
 // Remove the picture print of the elevator rope only beneath its moving platform.
 const {img:pt,x:px,y:py}=sprites.porter,pc=pt.getContext('2d');
 pc.save();pc.translate(-px,-py);pc.globalCompositeOperation='destination-out';
 pc.fill(new Path2D('M1063 511L1063 464Q1064 444 1084 438L1084 473L1074 475L1065 484L1065 511Z M1092 438Q1111 442 1114 459L1114 476L1106 478L1106 487L1092 475Z M1107 506L1112 513L1112 541L1107 541Z'));pc.restore();
 // Use entire pieces of painted paneling behind larger moving silhouettes.
 plate('M158 194L262 153L406 120L405 242L184 240Z');
 plate('M932 105 L993 107 L1032 124 L1037 201 L935 191Z');
 plate('M743 667H844V817L805 823L760 814L753 797L745 759Z');
 plate('M1049 406H1153V571L1040 569Z');
 plate('M216 781 L278 779 L311 810 L344 817 L344 908 L324 942 L217 941 L215 919 L191 904 L183 858 L214 836Z');
 plate('M1259 396 H1372 L1383 432 L1367 544 L1364 567 L1258 565 L1265 505 L1290 475Z');


 let c,t=0,stage=0,delivery=-1,now=0,soft=false,pauseAt=0,offset=0;
 const fires={},pops=[],arrivals=[];
 function sprite(k,x,y,a=0,dx=0,dy=0,scale=1){const s=sprites[k];c.save();c.translate(x+dx,y+dy);c.rotate(a);c.scale(scale,scale);c.drawImage(s.img,s.x-x,s.y-y);c.restore()}
 function shadow(x,y,rx,ry,a=.18){
  c.save();c.fillStyle='rgba(89,43,16,'+a+')';c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();c.restore();
 }
 function shine(x,y,r,a,col='255,203,76'){
  if(a<=0)return;
  const g=c.createRadialGradient(x,y,.1,x,y,r);g.addColorStop(0,'rgba('+col+','+min(1,a)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
 }
 const age=k=>now-(fires[k]??-1e4);
 const pulse=(k,s=1)=>sin(PI*clamp(age(k)/s))**2;
 const jiggle=(k,hz=3)=>age(k)>1.4?0:sin(TAU*age(k)*hz)*Math.exp(-3.4*age(k));
 function lens(x,y,r,phase){
  if(!r)return;
  const a=clamp(phase*7)*clamp((1-phase)*7);c.save();c.globalAlpha=a*.83;
  const g=c.createRadialGradient(x-r*.3,y-r*.45,.01,x,y,r);
  g.addColorStop(0,'rgba(255,255,255,.65)');g.addColorStop(.55,'rgba(177,227,255,.22)');g.addColorStop(.96,'rgba(252,249,255,.90)');
  c.fillStyle=g;c.strokeStyle='#94b5d0';c.lineWidth=1;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();
  c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,r*.7,3.56,4.66);c.stroke();c.restore();
 }
 function twinkle(x,y,r,f){
  if(r<=0)return;
  c.save();c.translate(x,y);c.rotate(f);c.scale(r,r);c.beginPath();c.moveTo(0,-1);c.quadraticCurveTo(.1,-.09,.78,0);c.quadraticCurveTo(.1,.09,0,1);c.quadraticCurveTo(-.1,.09,-.78,0);c.quadraticCurveTo(-.1,-.09,0,-1);c.fillStyle='#fff9c7';c.fill();c.lineWidth=.75/r;c.strokeStyle='#eda02a';c.stroke();c.restore()
 }
 function heart(x,y,r,tilt=0){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(r,r);c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-1.85,-.5,-.55,-1.55,0,-.62);c.bezierCurveTo(.55,-1.55,1.85,-.5,0,1);c.fillStyle='#f97270';c.strokeStyle='#953e35';c.lineWidth=1.4/r;c.fill();c.stroke();c.fillStyle='#ffe4bb';c.beginPath();c.arc(-.41,-.49,.17,0,TAU);c.fill();c.restore()
 }
 function steam(x,y,off,amp=1,up=28){
  c.save();c.lineWidth=2*amp;c.lineCap='round';c.strokeStyle='#fffdf7';
  for(let j=0;j<2;j++){
   let q=frac(t*.5+off+j*.47);
   c.globalAlpha=.74*sin(q*PI);c.beginPath();
   for(let i=0;i<=16;i++){let k=i/16, xx=x+j*7+amp*(2+3*k)*sin(q*6-k*6+t+j),yy=y-(q+k)*.66*up;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}
   c.stroke()
  }
  c.restore()
 }
 function eyes(x,y,gap,angle,moment,col,size=2){
  if(moment>.046)return;
  c.save();c.translate(x,y);c.rotate(angle);c.lineWidth=1.4;c.strokeStyle='#572e1e';c.fillStyle=col;
  for(let a of [-1,1]){c.beginPath();c.ellipse(a*gap,0,size+1.5,size+1,0,0,TAU);c.fill();c.beginPath();c.moveTo(a*gap-size,0);c.quadraticCurveTo(a*gap,2.5,a*gap+size,0);c.stroke()}
  c.restore();
 }
 // One pose per frame keeps the plane, its passenger and the sock in sync
 // with taps and keyboard focus. The same game clock drives both quests.
 let trip=null;
 const basket={x:475,y:270,angle:-.25,scale:1.09};
 function idlePilot(){
   const fly=soft?0:pulse('pilot',2.6);
   return {x:284+38*sin(1.54*t)+152*fly, y:201+13*sin(2.23*t)-10*fly,
     angle:.09*sin(2.23*t-.5)-.06*cos(t*1.54)+(soft?0:.22*jiggle('pilot'))};
 }
 function atticPose(){
   const pilot=idlePilot();
   const angle=.125*sin(2.12*t)+(soft?0:.4*jiggle('wash'));
   const sock={x:714-22*sin(angle),y:144+22*cos(angle),angle,scale:1};
   if(!trip) return {phase:'line',pilot,sock};
   const d=now-trip.start;
   if(trip.quiet || d>=5){
     const thanks=trip.quiet && d<3.6 ? 1 : 0;
     return {phase:'home',pilot,sock:basket,thanks,salute:thanks};
   }

   // The plane dips to intercept the falling sock, then lifts it on its nose.
   const mix=(a,b,u)=>a+(b-a)*u;
   const reach=ease(d/1.65), carry=ease((d-1.65)/1.05), home=ease((d-2.8)/1.55);
   const bank=sin(PI*home);
   const plane={
     x:mix(mix(trip.pilot.x,355,reach)+77*carry,pilot.x,home),
     y:mix(mix(trip.pilot.y,198,reach)+14*sin(PI*reach)-36*carry,pilot.y,home)+20*bank,
     angle:mix(mix(trip.pilot.angle,0,reach)-.27*sin(PI*carry),pilot.angle,home)
       +.17*sin(2*PI*reach)+.24*bank,
     left: home>0 && home<1
   };
   if(d<1.65){
     const u=ease((d-.22)/1.43), wind=sin(PI*u);
     const start=trip.sock;
     return {phase:'drift',pilot:plane,signal:sin(PI*clamp(d/.95)),
       sock:{x:mix(start.x,399,u),y:mix(start.y,222,u*u)-51*wind+11*sin(4*PI*u),
         angle:mix(start.angle,.12,u)+.78*sin(3*PI*u),scale:1+.27*wind+.12*u}};
   }
   if(d<2.7){
     const swing=.12+.54*sin(PI*carry);
     return {phase:'carry',pilot:plane,
       sock:{x:plane.x+44-20*(sin(swing)-sin(.12)),y:plane.y+24+44*sin(plane.angle),
         angle:swing,scale:1.12}};
   }
   // Gravity carries the sock down to the rim. The cuff settles over it.
   const drop=clamp((d-2.7)/.56), bounce=sin(PI*clamp((d-3.26)/.32));
   const landed=drop===1;
   return {phase:landed?'thanks':'drop',pilot:plane,
     sock:{x:mix(476,basket.x,drop)+8*sin(PI*drop),y:mix(186,basket.y,drop*drop)-6*bounce,
       angle:mix(.12,basket.angle,drop)-.32*sin(PI*drop)+.14*bounce,scale:mix(1.12,basket.scale,drop)},
     thanks:sin(PI*clamp((d-3.15)/1.8)),salute:sin(PI*clamp((d-3.86)/1.14)),
     wag:clamp((d-3.18)/1.75)};
 }
 let atticFrame=atticPose();
 const hunt=breadboxHunt(finds,{source,icon,heart,shine,twinkle,lens,findCenter,Path2D,newCanvas});
 const toys=breadboxToys({source,clean,heart,twinkle,Path2D});
 function startExchange(id,completed=false){
   const wait=hunt.collect(id,now,completed);
   const item=finds.find(f=>f.id===id);
   // The photographer reacts at once. Everyone else waits for the gift to arrive.
   if(id!=='sock'&&!completed&&!soft)arrivals.push({item,time:now+wait+(id==='camera'?0:1.95)});
   if(id!=='sock'||trip)return;
   trip={start:completed?now-5:now,quiet:soft,pilot:atticFrame.pilot,sock:atticFrame.sock};
   atticFrame=atticPose();
 }
 function liftOffset(){
   const swing = sin(t*1.28);
   return 26*swing + 12*max(0,swing) + 12*pulse('lift',1.3);
 }
 const cameraAngle = () => .04*sin(t*2);
 const juniorAngle = () => .03*sin(2.3*t);
 const juniorHop = () => -12*pulse('junior',.6);

 function findCenter({id,x,y}){
   function rotate(px,py,angle,dy=0){
     const dx = x-px, ry = y-py;
     return [px + dx*cos(angle) - ry*sin(angle), py + dy + dx*sin(angle) + ry*cos(angle)];
   }
   if(id==='sock') return [atticFrame.sock.x,atticFrame.sock.y];
   if(id==='camera') return rotate(884,502,cameraAngle());
   if(id==='teddy') return rotate(725,570,juniorAngle(),juniorHop());
   return [x,y];
 }
 function center(guest){
   const [key,x,y] = guest;
   if(key==='pilot') return [atticFrame.pilot.x,atticFrame.pilot.y];
   if (key === 'lift') return [x,y+liftOffset()];
   return [x,y];
 }
 function attic(){
  const {pilot:p,sock:s,phase,thanks,salute,signal,wag}=atticFrame;
  const facing=p.left?-1:1;
  sprite('cloth',490,138,.054*sin(2*t)+.18*jiggle('wash'));
  if(wag>0 && wag<1){
    for(const tail of tails){
      const u=clamp((wag-(tail.side===1 ? .1 : 0))/.9);
      const swing=.16*tail.side*sin(PI*u)*sin(2*PI*u)**2;
      c.save();c.clip(tail.mask);c.drawImage(clean,...tail.box,...tail.box);c.restore();
      sprite(tail.key,tail.x,tail.y,swing);
    }
  }
  c.save();c.translate(p.x,p.y);c.scale(facing,1);c.rotate(p.angle);
  c.drawImage(sprites.pilot.img,-53,-52);
  for(let j=0;j<3;j++){
    const v=frac(t*.94+j/3);
    twinkle(-40-v*40,2+7*sin(v*5+j),sin(v*PI)*4.7,t+j);
  }
  c.restore();
  if(signal>0)twinkle(p.x+52,p.y-33,signal*16,.24);
  if(phase==='drift'||phase==='carry'||phase==='drop'){
    shine(s.x,s.y,42,.52);
    for(let j=0;j<3;j++){
      const v=frac(t*1.7+j/3);
      twinkle(s.x+27*cos(j*2.1),s.y+27*sin(j*2.1)-9*v,5*sin(PI*v),j);
    }
  }
  if(phase==='home'||phase==='thanks')shadow(s.x,s.y+12,16,9,.21);
  sprite('findSock',714,166,s.angle,s.x-714,s.y-166,s.scale);
  sprite('peg',713,145);
  if(thanks>0){
    // The laundry crew cheer together and the pilot answers back home.
    heart(541,199-19*thanks,15*thanks,-.21);
    heart(781,197-16*thanks,14*thanks,.22);
    twinkle(451,246,9*thanks,.2);twinkle(502,258,7*thanks,.5);
  }
  if(salute>0)heart(p.x+52,p.y-17-13*salute,15*salute,.18);
  const h=frac(.34*t),hop=h<.22?4*h/.22*(1-h/.22):0;
  sprite('bird',52,298,.08*sin(t*4),11*hop,-10*hop-36*pulse('bird',1.2));
  // Pendular weight shifts on landing. The cats rebound at different phases.
  function kitten(k,x,y,period,off,drop,jump,drift){
   const u=frac(t/period+off),r=clamp(u/.76),air=4*r*(1-r);
   let a=drift*sin((r-.5)*PI)*air, yoff=drop-air*(drop+jump);
   const kpush=pulse('kittens',.95);
   yoff-=kpush*22;
   shadow(x+a,y+drop+30,19-5*air,3.1,.19-air*.12);
   sprite(k,x,y,(r-.5)*air*.72+.20*jiggle('kittens'),a,yoff)
  }
  kitten('gray',978,149,2.08,.34,47,4,-14);
  kitten('ginger',1055,178,1.76,.04,32,5,10);
  sprite('cotton',990,259, .02*sin(t*3));
  sprite('yarn',1041,249,.21*sin(t*3.2)+1.3*jiggle('kittens'));
  sprite('gardener',1340,237,.063*sin(t*1.9)+jiggle('garden')*.28,0,sin(t*2)*1.5);
  if(age('garden')<1.3)for(let i=0;i<8;i++){let v=clamp((age('garden')-i*.07)/.72);twinkle(1377+43*v,240-115*v*(1-v)+42*v,6*sin(v*PI),i)}
 }
 function bunnyPose(x,y,pose,scale=1){
  const sw=pip.width/3,sh=pip.height/2,ox=[272,750,1249,261,762,1232][pose]%512,oy=[456,457,430,379,420,440][pose];
  const size=121*scale;
  c.drawImage(pip,pose%3*sw,floor(pose/3)*sh,sw,sh,x-ox/512*size,y-oy/512*size,size,size);
 }
 function hopState(elapsed){
  let seg=clamp((elapsed-.28)/4.05)*9,part=frac(seg),id=floor(seg);
  let r=clamp((part-.16)/.66),x=1289-115*(id+r), lift=4*r*(1-r);
  let y=565-34*lift;
  const p=part<.08?0:part<.16?1:part<.38?2:part<.61?3:part<.82?4:5;
  return {x,y,p,scale:.98,delivery:elapsed};
 }
 function middle(){
  // A reduced-motion delivery can begin partway through the timeline.
  const dd=stage===4?now-delivery:-1;
  let clock=sin(t*3.55)*.30;c.save();c.translate(836,412);
  c.fillStyle='#613215';c.fillRect(-8.5,-1,17,22);c.rotate(clock);
  c.fillStyle='#e39815';c.fillRect(-1,-2,2,19);c.beginPath();c.arc(0,17,5.1,0,TAU);c.fill();c.strokeStyle='#844112';c.lineWidth=1.2;c.stroke();c.restore();
  const rock=.052*sin(t*1.93)+.04*jiggle('pip');
  if(dd<.06){
    c.save();c.translate(1316-sin(t*1.93)*3,562);c.rotate(rock);c.translate(-1316,-562);
    sprite('rocker',1316,562);
    eyes(1313,461,11,.075,frac(t/3.8+.33),'#fff8ee',2.7);c.restore()
  }
  sprite('owl',1436,506,.056*sin(t*1.3+.6)+.26*jiggle('owl'),0,sin(1.3*t)*1.4);
  steam(1249,482,.2,.86);
  sprite('fox',147,491,.019*sin(t*1.7)+.12*jiggle('fox'),0,-1.5-1.5*sin(t*1.7));
  if(dd<3.98){
   c.save();c.textAlign='center';c.fillStyle='#804c34';c.strokeStyle='#fff2d6';c.lineWidth=2.3;
   for(let i=0;i<2;i++){
    let v=frac(t*.30+i*.5);c.globalAlpha=.95*sin(v*PI);
    c.font='bold '+(12+11*v)+'px Caveat, cursive';
    c.strokeText('z',175+v*24+sin(v*6)*4,445-49*v);c.fillText('z',175+v*24+sin(v*6)*4,445-49*v)
   }c.restore()
  }else{
   for(let j=0;j<3;j++){const v=frac((dd-3.98)*.43+j/3);heart(143+sin(v*2+j)*22,441-46*v,sin(v*PI)*10,j*.23)}
  }
  const bob=sin(2.8*t);
  sprite('bath',389,484,bob*.042+.1*jiggle('bath'),0,1+2.4*bob);
  sprite('duck',440,477,.11*sin(3.6*t+.4)+jiggle('duck')*.64,3*sin(t*2.2),1.6*sin(t*3.6)-10*pulse('duck',.7));
  for(let i=0;i<9;i++){
   let v=frac((t+i*1.449)/(3+i*.22));lens(347+((i*41)%117)+6*sin(v*4+i),475-112*v,(3+i%4*1.92)*(.6+v),v)
  }
  if(age('bath')<1.9)for(let i=0;i<11;i++){
   let v=clamp((age('bath')-i*.054)/1.18);lens(393+sin(i*6.91)*104*v,477-v*(i%3*17+68),5+i%5,v)
  }
  // Receptionist with separately animated head, waving arm and bell.
  const wave=max(0,sin(t*1.38+.7));
  sprite('catpaw',612,481,-.06+.22*wave*sin(8*t)+jiggle('cathead')*.55+min(1,pulse('bell'))*.08,0,-wave*.7);
  c.save();c.translate(585,470);c.rotate(.048*sin(1.68*t)+.21*jiggle('cathead'));c.translate(-585,-470);
  sprite('cathead',585,470);
  const blink=frac(t*.307);
  eyes(582,444,0,0,blink,'#bc9281',2.8);eyes(607,442,0,0,blink,'#fff9f3',2.7);c.restore();
  sprite('bell',682,499,.46*jiggle('bell',5.6),0,-6*pulse('bell',.28));
  const aa=age('bell');
  if(aa<1.3)for(let i=0;i<3;i++){
   const v=clamp((aa-.13*i)/.72);c.save();c.lineWidth=2.2;c.strokeStyle='rgba(255,237,108,'+(1-v)+')';c.beginPath();c.arc(682,488,15+28*v,PI+.12,TAU-.12);c.stroke();c.restore()
  }
  sprite('junior',725,570,juniorAngle(),0,juniorHop());
  sprite('porter',1110,560,.012*sin(t*2.3),7*sin(t*1.38)-12*pulse('porter',1.5),0);
  sprite('camera',884,502,cameraAngle());
  shine(886,513,90,pulse('camera',.38),'255,255,242');
  if(dd>=.06){
   let {x,y,p,scale}=hopState(dd);
   shadow(x,564,28+(y-565)*.2,5,.22);bunnyPose(x,y,p,scale);
   if(dd>4.27&&dd<5.72)heart(254,438-(dd-4.27)*21,13*sin((dd-4.27)/1.45*PI))
  }
 }
 // Neighbours cheer as breakfast hops past them.
 const audience=[['porter',1103],['camera',885],['junior',725],['cathead',589],['bath',389]];
 let cheered=0;
 function cheer(time){
  if(stage!==4||soft||delivery<0)return;
  const {x}=hopState(now-delivery);
  while(cheered<audience.length && now-delivery<5 && x<=audience[cheered][1]+20){
   const [id,gx]=audience[cheered++];
   fire(id,gx,id==='bath'?450:480,time);
  }
 }
 function bakery(){
  const active=pulse('chef',2.1),oven=.6+.22*sin(t*6)+.11*sin(t*11);
  shine(320,727,81,.26*oven+.33*active,'255,142,22');shine(315,722,28,.32*oven,'255,255,134');
  for(let i=0;i<7;i++){
   let v=frac(t*1.23+i/7);
   shine(290+i*9+sin(t*7+i)*2,740-v*(24+i%3*8),7*sin(PI*v),.78,'255,246,106')
  }
  const j=sin(1.88*t),push=pulse('chef',1.48);
  sprite('chef',440,756,-.05*j+.14*jiggle('chef'),0,-1.5+1.4*j-3*push);
  sprite('peel',416,786,.044*j+.10*push,-3*j-10*push,0);
  steam(311-3*j-10*push,738-5*j-9*push,.6,1.2,42);
  if(active>0)twinkle(348,688,15*active,t);
  const lift=liftOffset();
  sprite('lift',790,771,0,0,lift);
  sprite('wheel',790,623,-lift*.095);
  const step=sin(t*2.54);
  sprite('delivery',268,916,.022*step,6*step+14*pulse('delivery'),-2*abs(sin(t*5.08)));
  sprite('roller',554,875,.015*sin(4*t),0,sin(3.57*t)*2);
  sprite('bunny',537,781,.067*sin(3.56*t)+.39*jiggle('bunnies'),0,.75*sin(t*3.56));
  if(age('bunnies')<1.1)for(let i=0;i<30;i++){
   let u=clamp(age('bunnies')*(1+i%8*.08));shine(597+sin(i*2.41)*120*u,866-246*u*(1-u)*(1+.4*sin(i)),2+i%5,(1-u)*.93,'255,255,246')
  }
  sprite('panda',1083,707,.065*sin(2.3*t+2)+.26*jiggle('panda'));
  sprite('chick',1417,741,.065*sin(4*t)+.12*jiggle('chick'),0,-12*max(0,sin(t*3.5))**4-19*pulse('chick',.67));
  sprite('mouse',1157,820,.057*sin(1.95*t)+.2*jiggle('mouse'));
  sprite('penguin',1429,799,.05*sin(2*t+.63)+.32*jiggle('penguin'));
  steam(1254,730,.3,.73,24);steam(1314,711,.68,.8,22);steam(1173,817,.11,.83,22);
  steam(1355,796,.55,.8,20);
  if(age('jam')<1.4)for(let i=0;i<5;i++){let u=clamp((age('jam')-i*.065)/.95);twinkle(774+sin(i*5.7)*u*66,894-u*105,9*sin(PI*u),t)}
 }
 function draw(ctx,time,state={}){
  c=ctx;now=time;t=(soft?pauseAt:time)-offset;stage=state.stage||0;delivery=state.endingAt??-1;
  atticFrame=atticPose();
  c.drawImage(bake,0,0);
  hunt.drawCovers(c,time);
  for(let i=arrivals.length-1;i>=0;i--)if(time>=arrivals[i].time){
   const {item}=arrivals.splice(i,1)[0];
   fire(item.reaction,...(item.destination||findCenter(item)),time);
  }
  toys.draw(c,time);
  cheer(time);
  attic();middle();bakery();
  hunt.draw(c,time);
  for(let [i,x,y] of [[1,691,114],[2,1226,429],[3,263,465],[4,1293,634],[5,515,385],[6,1111,206],[7,66,395]])shine(x,y,44,.12+.05*sin(2.47*t+i));
  for(let i=0;i<pops.length;i++){
   const a=pops[i],v=(time-a.time)/a.duration;
   if(v>=1){pops.splice(i--,1);continue}
   if(v<0)continue;
   let u=clamp(v),s=sin(PI*u);
   if(a.k==='poof')twinkle(a.x+u*a.dx,a.y+u*a.dy+79*u*(u-1),s*a.r,a.r+u*1.42);
   else if(a.k==='love')heart(a.x+u*a.dx+sin(7*u)*3,a.y+u*a.dy,s*a.r,a.dx*.01);
   else if(a.k==='ring'){c.save();c.globalAlpha=(1-u)*.95;c.beginPath();c.lineWidth=3.2;c.strokeStyle='#fff3bd';c.arc(a.x,a.y,9+32*ease(u),0,TAU);c.stroke();c.restore()}
  }
 }
 function fire(k,x,y,time,good){
  fires[k]=time;
  if(k==='bath'||k==='duck'){fires.bath=time;fires.duck=time}
  if(k==='cathead'||k==='bell')fires.cathead=time;
  pops.push({k:'ring',x,y,time,duration:.57});
  for(let j=0;j<(good?19:5);j++){
   const rad=(good?37:12)+Math.random()*(good?60:21),a=j*2.414;
   pops.push({k:j%5===0?'love':'poof',x,y,time:time+Math.random()*.18,dx:cos(a)*rad,dy:j%5===0?-64:sin(a)*rad-27,duration:.59+.56*Math.random(),r:(j%5===0?11:6)+Math.random()*5})
  }
 }
 function icon(ctx,key,x,y,size){
  if(hunt.icon(ctx,key,x,y,size))return;
  const obj=sprites[key]; if(key==='pip'){ctx.drawImage(source,70,16,113,119,x-size/2,y-size/2,size,size);return}
  if(!obj)return;
  let r=size/max(obj.w,obj.h);ctx.drawImage(obj.img,x-r*obj.w/2,y-r*obj.h/2,r*obj.w,r*obj.h)
 }
 function quiet(q){
   hunt.quiet(q);toys.quiet(q);
   if(q)arrivals.length=0;
   if(q&&!soft)pauseAt=now;
   else if(!q&&soft)offset+=now-pauseAt;
   soft=q;
   if(q && trip && atticFrame.phase!=='home'){
     trip.quiet=true;
     trip.start=now;
   }
   atticFrame=atticPose();
 }
 function reset(){
   hunt.reset();toys.reset();arrivals.length=0;cheered=0;
   for(const k in fires)delete fires[k];
   pops.length=0;trip=null;atticFrame=atticPose();
 }
 // Tell the shared game how far a find's little scene has come.
 function exchangeStage(id){
   if(id!=='sock')return hunt.phase(id,now);
   if(!trip)return 'waiting';
   return {thanks:'thanks',home:'done'}[atticFrame.phase]||'playing';
 }
 return {draw,task,center,findCenter,fire,sprites,icon,hopState,quiet,reset,startExchange,exchangeStage,
   openFind:(item,restored)=>hunt.open(item,now,restored),
   openSurprise:hunt.openSurprise,
   playToy:toys.play,
   toyActive:toys.active,
   drawOverlay:hunt.finale,
   reactedAt:guest=>fires[guest],
   get celebrating(){return hunt.celebrating},
   get exchange(){return atticFrame},
   get sockReturned(){return atticFrame.phase==='thanks'||atticFrame.phase==='home'}
 };
}
if(typeof module!=='undefined') module.exports=Breadbox;
