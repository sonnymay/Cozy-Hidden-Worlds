// A tiny second world for tests only. It has two steps, one find without a scene
// of its own, a different size and no optional sounds. It is never shipped.
addWorld((() => {
  const tasks = [
    {label:'Find the frog',pic:'frog',x:100,y:100,r:30,clue:'Who said ribbit?',tip:'Look left.',chime:[60]},
    {label:'Find the lily',pic:'lily',x:500,y:300,r:30,clue:'The frog wants a seat.',tip:'Look right.',chime:[62]}
  ];
  const near = (item,x,y) => Math.hypot(x-item.x,y-item.y)<=item.r;
  const finds = [{id:'boot',name:'Old boot',sprite:'boot',reaction:'newt',x:300,y:350,r:20,hint:'Under the reeds.'}];
  return {
    id:'pond', scene:2, title:'Quiet Pond', size:{width:600,height:400},
    art:{source:'pond.webp'}, melody:'pond.mp3', tasks, finds,
    postcard:{image:'pond-card.webp',alt:'A frog on a lily',headline:'Room for one',text:'Ribbit.',download:'Frog.webp'},
    words:{loading:'Filling the pond…',start:'Tap the frog.',instructions:'Find the frog.',wholeView:'See the whole pond',
      ending:'Splash',allFound:'Found it!',allThanks:'The pond thanks you.'},
    guests:[['frog',100,100,30,'Frog','Ribbit.'],['lily',500,300,30,'Lily','…'],['newt',300,200,30,'Newt','Mind the boot.']],
    chats:{newt:{top:[300,170],under:[300,235],more:[['Lovely weather.','frog','For ducks.']]},frog:{top:[100,70],under:[100,135],more:['Ribbit?']}},
    ending:{duration:1,quietStart:.5,cues:[{at:.2,chord:[70]},{at:.6,chord:[72],always:true}],view:()=>null},
    drawTag() {},
    matches:(step,x,y) => !!tasks[step] && near(tasks[step],x,y),
    findAt:(x,y) => finds.find(item => near(item,x,y)) || null,
    reply:guest => guest[5],
    gone:() => false,
    opensPostcard:() => false,
    build:() => ({
      draw() {}, fire() {}, quiet() {}, reset() {}, icon() {}, startExchange() {},
      center:guest => [guest[1],guest[2]], findCenter:item => [item.x,item.y], exchangeStage:() => 'waiting'
    })
  };
})());
