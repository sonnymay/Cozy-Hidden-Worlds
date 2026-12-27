// How each guest lives. Everything here is data for world.js.
//
// act     What the whole body does all day: walk, hop, beat, sway, pull, doze,
//         slow or fly. A number after it sets the pace, 1 is normal.
// parts   Pieces of the painted guest that move on their own. The outline is
//         [x, y] in tenths of the picture. pin is the joint, joint its size in
//         tenths of the height, and swing how far it turns in radians.
//         side: 1 or -1 swings that way only, for ears that lie on a cheek.
//         mend paints what the piece was hiding: an area, where to borrow the
//         paint from on the same guest, and the ink line that closes it.
//         spin turns all the way round. toss throws the piece into the air.
// hold    Where this guest keeps a find: [x, y] in tenths of the picture, size.
// path    Walks from [x, y] to [x, y] around its spot and back, in seconds.
// name, says   The spoken name, then lines in order. Every line is short. A
//         line may be [mine, neighbour, their answer].
const MARKET_PEOPLE = {
  pip: {name:'Pip', act:['hop',.8], parts:[{outline:[[7.2,3.9],[10.2,3.9],[10.2,6.3],[8,6.7]],pin:[7.7,6],joint:.7,swing:.3,pace:2.2}], hold:[1.8,6.9,42],
    says:['I’m here!','So many boats!','It smells like soup.'],after:['Best trip ever!']},
  pilot: {name:'Taxi bear', act:['pull',.7], says:['Mind the ducks.','I know a short cut.'],after:['Next stop, soup!']},
  mali: {name:'Mali', act:['walk',.9], parts:[
      {outline:[[7.9,4.4],[10.1,4.4],[10.1,6.6],[8.3,6.9]],pin:[8.2,6.1],joint:.7,swing:.13,side:1,pace:1.7,mend:[{area:[[7.8,4.6],[8.4,4.9],[8.4,5.4],[7.8,5.4]],from:[0,0]}]},
      {outline:[[-.1,4.4],[2.5,4.4],[2.4,6.8],[1.8,8],[-.1,8]],pin:[1.9,7],joint:.7,swing:.16,pace:1.3}], hold:[9.6,4.6,40],
    says:['Just one snack.','Okay, two snacks.']},
  'kitten-duck': {name:'Duck in a hat', act:['walk',1.3], parts:[
      {outline:[[-.1,3.4],[2.6,3.4],[3.4,5],[2.6,6.1],[-.1,5]],pin:[2.9,5.3],joint:.65,swing:.22,pace:2.4},
      {outline:[[7,5.4],[9.4,5.4],[9.4,8],[7.4,7.6]],pin:[7,6.3],joint:.7,swing:.3,pace:3}], hold:[5.2,.5,34],
    says:['Quack means hello.','My hat is a hat.']},
  'coconut-pup': {name:'Coconut pup', act:['sway',.7], parts:[
      {outline:[[.1,5.6],[2.9,5.6],[2.9,9.3],[.1,9.3]],pin:[2.5,8.1],joint:.8,swing:.24,pace:4.2,behind:true,mend:[{area:[[2.35,8],[3,8],[3,9.3],[2.35,9.3]],from:[0,0]}]}],
    says:['Sluuurp.','It’s empty. Sluuurp.']},
  'orange-pig': {name:'Orange seller', act:['hop',.8], hold:[5.6,.5,42],
    says:['Five for five!','I ate the sixth.']},
  juggler: {name:'Juggler', act:['hop',1], parts:[{outline:[[7.2,1.1],[10.1,1.1],[10.1,3.4],[8.1,3.45],[7.7,3.2],[7.4,2.8]],toss:1.5,pace:.42,
      mend:[{area:[[7.5,2.33],[8.3,2.55],[8.95,3.1],[8.75,3.36],[8.4,3.42],[8.05,3.34],[7.78,3.1],[7.5,2.75]],from:[-1.2,2.05],ink:[[7.52,2.42],[8.5,2.6],[9.12,3.35]],over:true}]}],
    says:['Don’t say boo.','I can do one!']},
  'bun-panda': {name:'Bun maker', act:['beat',1], parts:[
      {outline:[[6.1,.5],[10.1,.5],[10.1,4],[8.7,4],[6.2,2.5]],toss:.9,pace:.36}],
    says:['Up it goes!','It always lands.']},
  squirrel: {name:'Bun waiter', act:['walk',1.5], parts:[
      {outline:[[-.1,3.1],[3.3,3.1],[4.3,6],[3.6,8.8],[-.1,8.8]],pin:[3.8,7.9],joint:.9,swing:.05,side:1,pace:2,behind:true,mend:[{area:[[3.4,5.3],[4.3,5.3],[4.3,8.4],[3.2,8.4]],from:[0,0]}]}],
    says:['Hot, hot, hot!','Who wanted a bun?']},
  hedgehog: {name:'Garland seller', act:['walk',.8], parts:[
      {outline:[[8.2,7.55],[9.8,7.55],[10.1,9.1],[8,9.1]],pin:[8.8,7.6],joint:.3,swing:.2,pace:1.9}],
    says:['They stick to me.','One size fits all.']},
  'flower-bun': {name:'Flower bunny', act:['hop',.7], parts:[
      {outline:[[2.2,-.1],[4.8,-.1],[4.9,1.9],[3.9,2.5],[2.9,1.6]],pin:[4.2,1.9],joint:.55,swing:.16,pace:2.6}],
    says:['These are for you.','Sniff!']},
  kingfisher: {name:'Kingfisher', act:['fly',1], parts:[
      {outline:[[-.1,1.6],[1.4,1.6],[3.2,3.8],[3.2,5.5],[3.4,7.3],[-.1,7.4]],pin:[2.9,5.1],joint:.9,swing:.28,pace:3},
      {outline:[[10.1,.3],[10.1,6.6],[7.2,7.1],[6.4,6.4],[5.6,5.3],[6,4.5],[7,3.2],[8.6,.3]],pin:[6.6,5],joint:1.35,swing:-.28,pace:3,
        mend:[{area:[[6.3,3.2],[7.2,3],[7.2,3.9],[6.95,4.8],[6.3,4.9]],from:[-.4,-2.1],ink:[[7.24,2.9],[7.3,4],[7,4.8]]},
          {area:[[6,5.6],[6.7,5.6],[6.95,6.4],[7.05,7.2],[6.4,6.9]],from:[.3,1.3],ink:[[6.75,5.6],[7,6.3],[7.05,7.15]]}]}],
    says:['Look, no hands!','I saw a fish. Twice.']},
  musician: {name:'Lute player', act:['sway',1.3], parts:[
      {outline:[[-.1,1.3],[2,1],[2.7,2.4],[2.6,5.5],[-.1,5.5]],pin:[2.2,2],joint:.8,swing:.07,side:-1,pace:2.6}], hold:[5.4,4.7,40],
    says:['La la la!',['Any requests?','clapper','Louder!']]},
  clapper: {name:'Biggest fan', act:['beat',1.3], parts:[
      {outline:[[7.35,4],[10.1,3.7],[10.1,6.3],[8,6.3]],pin:[8,5.8],joint:.6,swing:.1,side:-1,pace:5.2},
      {outline:[[-.1,5.2],[2.7,5.2],[2.9,8.8],[-.1,8.8]],pin:[2.6,8],joint:.7,swing:.16,pace:2,behind:true}],
    says:['Again! Again!','I know this one!']},
  tailor: {name:'Tailor sheep', act:['sway',.9], parts:[
      {outline:[[7.28,4.35],[7.42,4.12],[7.75,3.98],[8.1,3.92],[8.2,3.5],[8.24,2.9],[8.36,2.36],[10.1,2.1],[9.8,4],[9.5,5],[9.2,5.3],[8.8,5.43],[8.5,5.2],[8.35,4.98],[7.9,5.03],[7.5,4.95],[7.25,4.7]],pin:[8.2,5],joint:.15,swing:.07,side:-1,pace:3.4,whole:true,
        mend:[{area:[[7.4,4.98],[8,4.8],[8.45,5],[8.5,5.25],[8.35,5.6],[7.4,5.6]],from:[-.9,.6]}]}], hold:[5,8,40],
    says:['Snip, snip.','I grew this wool.']},
  'bobbin-mouse': {name:'Thread mouse', act:['walk',1.2], parts:[
      {outline:[[-.1,5.5],[1.8,5.6],[2.7,7.4],[2.9,8.9],[1.6,8.9],[-.1,7.6]],pin:[2.7,8.2],joint:.6,swing:.16,pace:1.8,behind:true},
      {outline:[[8.8,5.7],[10.1,5.7],[10.1,9.8],[8.2,9.8],[8.3,7.4]],pin:[8.9,6],joint:.4,swing:.16,pace:2.1}],
    says:['Where does it end?','Not here!']},
  'tea-pig': {name:'Tea pig', act:['sway',.8], parts:[
      {outline:[[-.1,.9],[2,.9],[2.6,2],[2.4,3.7],[-.1,3.7]],pin:[2.2,1.7],joint:.7,swing:.08,side:-1,pace:1.5}], hold:[4.6,.3,40],
    says:['Pinky up.','I have no pinky.']},
  'tea-bunny': {name:'Tea bunny', act:['walk',.8], parts:[
      {outline:[[7.4,.6],[10.1,.6],[10.1,2.5],[8.8,3.1],[7.6,2.7]],pin:[8,2.6],joint:.5,swing:.14,pace:2.2}],
    says:['More tea?','Say when.',['Say when!','tea-pig','Never.']]},
  'hoist-cat': {name:'Rope cat', act:['pull',1.2], parts:[
      {outline:[[-.1,5.9],[2.9,5.9],[3.1,8.6],[-.1,8.6]],pin:[2.8,8],joint:.6,swing:.24,pace:2.4,behind:true}],
    says:['Heave! Ho!','What’s up there?']},
  sloth: {name:'Sloth', act:['slow',1], parts:[{outline:[[8.2,.3],[10.1,.3],[10.1,4.6],[8.6,5.6],[7.4,5.4],[7.5,3.6],[8.05,2.4]],pin:[8,4.9],joint:1,swing:.2,pace:.5,behind:true}],
    says:['Hellooooo.','I’m in a hurry.']},
  'courier-duck': {name:'Parcel duck', act:['walk',1.7], path:[-10,-2,38,6,8], says:['Coming through!','Which way is up?']},
  breezy: {name:'Pinwheel cub', act:['hop',.9], parts:[{wheel:[8.2,1.8,1.85,1.9],stick:[[8.05,3.8],[8.13,2.85],[7.93,2.85],[7.8,3.15],[7.74,3.36],[7.45,3.42],[7.4,3.8]],spin:2.6,mend:[{area:[[6,2.1],[6.6,2.1],[6.9,2.7],[6.9,3.7],[6,3.7]],from:[0,0]},
        {area:[[7.72,2.95],[8.2,2.95],[8.08,3.42],[7.62,3.42]],from:[-.1,.45]},
        {area:[[7.82,2.5],[8.3,2.5],[8.2,2.97],[7.72,2.97]],from:[-.2,.9]},{area:[[7.92,2.05],[8.4,2.05],[8.3,2.52],[7.82,2.52]],from:[-.3,1.35]}]}],
    says:['Blow harder!','Whoosh!']},
  'kite-twins-a': {name:'Kite flyer', act:['pull',.9], parts:[
      {outline:[[6.4,-.1],[10.1,-.1],[10.1,5.1],[7.8,5.1],[7.4,3.4],[6.5,5.2],[5.7,5.2],[6.3,3.6]],pin:[6.3,5],joint:.5,swing:.12,pace:1.7}], hold:[5.9,6.4,42],
    says:['It’s a big one!',['Hold on tight!','kite-twins-b','I’m trying!']]},
  'kite-twins-b': {name:'Kite helper', act:['pull',.9], parts:[
      {outline:[[7.4,6],[10.1,6],[10.1,8.7],[8.2,8.7],[7.2,8]],pin:[7.5,7.5],joint:.8,swing:.12,side:-1,pace:2.4}],
    says:['Don’t let go!','My turn soon?']},
  'brush-pup': {name:'Brush pup', act:['sway',1], parts:[
      {outline:[[6.4,5.6],[8.3,5.4],[10.1,9],[10.1,10],[7.7,10],[7.3,7.8]],pin:[7.4,6.4],joint:.7,swing:.2,pace:2.2}],
    says:['More red!','Oops. More red.']},
  'paint-bunny': {name:'Paint bunny', act:['walk',1], parts:[
      {outline:[[7,.6],[10.1,.6],[10.1,2.5],[8.6,2.5],[7.6,3],[6.8,2.6]],pin:[7.4,2.7],joint:.55,swing:.16,pace:2}], hold:[6,7.7,44],
    says:['Don’t bump me.','It was a white floor.']},
  'paint-cat': {name:'Paint cat', act:['sway',1.2], parts:[
      {outline:[[.6,5.2],[2,4.9],[3,5.4],[2.6,7],[2.1,9],[.7,9]],pin:[2.2,6.2],joint:.5,swing:.14,pace:2.6},
      {outline:[[8,2.3],[10.1,2.3],[10.1,7.4],[8.6,7.4],[7.8,6]],pin:[8.5,6.4],joint:.7,swing:.14,pace:1.6,behind:true}],
    says:['It’s art.','You’re in my light.']},
  napper: {name:'Napping cat', act:['doze',1], says:['Zzz.','Five more minutes.']},
  'ribbon-mouse': {name:'Tangled mouse', act:['beat',1.2], parts:[
      {outline:[[7.7,2.4],[10.1,2.4],[10.1,10],[8.2,10],[8,6.2],[7.7,4.4]],pin:[7.9,3.8],joint:.5,swing:.1,pace:3}],
    says:['I meant to do this.','Which end is me?']},
  'spool-pup': {name:'Spool pup', act:['sway',1.4], hold:[8,7.4,46], says:['Mine!','It’s so huggable.']},
  'kite-bear': {name:'Kite bear', act:['walk',.8], parts:[
      {outline:[[3.8,-.1],[10.1,-.1],[10.1,5.6],[7,5.6],[6,4.4],[3.9,2.4]],pin:[6.3,4.9],joint:.6,swing:.1,pace:1.5}],
    says:['Follow the kite!','Is it windy yet?']},
  fox: {name:'Dancing fox', act:['hop',1.1], parts:[
      {outline:[[.4,1.4],[2,1.4],[2.7,4.2],[2.2,5.2],[1,5]],pin:[2.1,4.4],joint:.65,swing:.28,pace:2.6},
      {outline:[[6.6,4.3],[10.1,4.3],[10.1,8],[6.6,8.2],[6.2,6.8]],pin:[6.6,7],joint:.9,swing:.16,pace:2.6,behind:true}], hold:[1.4,1.1,44],
    says:['Dance with me!','Left. No, my left!']},
  gingham: {name:'Hopping bunny', act:['hop',1.2], parts:[
      {outline:[[8.1,3.5],[10.1,3.5],[10.1,5.5],[8.5,6],[7.8,5.4]],pin:[8.1,5.3],joint:.6,swing:.26,pace:3},
      {outline:[[-.1,2.3],[2.4,2.3],[2.9,3.4],[2.4,6.3],[-.1,6.3]],pin:[2.5,3.5],joint:.6,swing:.16,pace:2.2}], hold:[9.6,3.2,46],
    says:['Hop, hop, turn!','Is this the parade?']},
  'plane-squirrel': {name:'Paper pilot', act:['beat',1], parts:[
      {outline:[[-.1,3],[2.7,3],[4,5.6],[4,8.8],[-.1,8.8]],pin:[3.8,7.6],joint:.9,swing:.09,pace:2,behind:true},
      {outline:[[6.4,-.1],[10.1,-.1],[10.1,2.4],[8.7,2.8],[8.6,4.7],[7.7,5.3],[7.5,2.7]],pin:[8,4.7],joint:.55,swing:.18,pace:2}],
    says:['Ready for take-off!','It comes back. Maybe.']},
  tiffin: {name:'Lunch raccoon', act:['walk',1], parts:[
      {outline:[[-.1,5.2],[3,5.2],[3.4,8.7],[-.1,8.7]],pin:[3,7.8],joint:.8,swing:.07,side:1,pace:1.9,behind:true}],
    says:['Lunch is ready!','Lunch was ready.']},
  turtle: {name:'Mango turtle', act:['slow',1.3], hold:[2.2,7.7,44], says:['No rush.','I run on mangoes.']},
  leapfrog: {name:'Frog prince', act:['hop',1.4], parts:[
      {outline:[[.6,3.5],[2.4,3.5],[3.1,5],[2.7,6.3],[.6,5.4]],pin:[2.8,5.6],joint:.55,swing:.26,pace:2.6},
      {outline:[[7.3,4.1],[9.6,4.1],[9.6,6.2],[7.4,6.7]],pin:[7.4,6],joint:.55,swing:-.26,pace:2.6}],
    says:['Ribbit, darling.','I leap for a living.']},
  'welcome-cat': {name:'Welcome cat', act:['beat',.9], parts:[
      {outline:[[-.1,-.1],[4.9,-.1],[4.6,.7],[3.65,2.2],[3.3,2.85],[2.85,2.85],[2.4,3.2],[1.3,4.2],[-.1,4.2]],pin:[3.1,2.75],joint:.25,swing:.15,pace:2},
      {outline:[[7.6,6.8],[9.5,6.8],[9.5,9],[7.8,9]],pin:[7.7,8],joint:.6,swing:.2,pace:2.6,behind:true}], hold:[9.7,4.8,42],
    says:['Welcome, welcome!','Soup is that way.']},
  'skiff-duck': {name:'Rowing duck', act:['walk',1.4], path:[-26,0,16,0,11], says:['I lost my boat.','It was right here.']},
  potter: {name:'Pot puppy', act:['sway',.8], parts:[
      {outline:[[.4,5.9],[2.2,5.9],[2.8,7.6],[2.7,8.7],[.4,8.7]],pin:[2.4,8],joint:.55,swing:.26,pace:4,behind:true}],
    says:['Please don’t rock.','I said don’t rock!']},
  owl: {name:'Book owl', act:['sway',.5], says:['Shh. Good part.','The boat did it.']},
  monkey: {name:'Lute monkey', act:['beat',1.4], parts:[
      {outline:[[-.1,5.2],[2.5,5.2],[3,7.5],[3,8.7],[1.2,8.4],[-.1,7]],pin:[2.8,8],joint:.55,swing:.2,pace:2.6,behind:true}],
    says:['This one’s loud!','Pay me in fruit.']},
  florist: {name:'Flower boat', act:['sway',1], parts:[
      {outline:[[.2,3],[2.7,3.2],[2.9,5],[2.2,7],[.2,7]],pin:[2.2,3.6],joint:.7,swing:.07,side:-1,pace:1.6}],
    says:['Watch the tulips!',['Beep beep!','postie','Boop boop!']]},
  postie: {name:'Mail beaver', act:['sway',1.1], parts:[
      {outline:[[-.1,5.2],[2.6,5.2],[2.2,7],[1.6,8.8],[-.1,8.8]],pin:[2.2,7],joint:.7,swing:.22,pace:2.8,behind:true}],
    says:['Special delivery!','I steer by bumping.']},
  'bath-otter': {name:'Bath otter', act:['sway',.7], parts:[
      {outline:[[5.9,2.2],[7.2,2.2],[7.1,3.4],[6.5,4.4],[5.5,4.3]],pin:[6,3.9],joint:.6,swing:.36,pace:2.4},
      {outline:[[7,3],[9.4,3],[9.4,5.3],[7,5.3]],pin:[8.2,5],joint:1,swing:.12,pace:1.9}],
    says:['I took a wrong turn.','Is this the lobby?','My duck is on duty.'],after:['Is there soup here too?']},
  'noodle-otter': {name:'Otter cook', says:['Soup’s on!',['My noodle!','noodle-goose','Our noodle.'],'One bowl or nine?'],after:['Next time, bring a bowl.']},
  'noodle-goose': {name:'Noodle thief', says:['Mmmf.','What noodle?',['Honk.','noodle-otter','Honk is not sorry.']],after:['Best soup I ever stole.']}
};
if (typeof module !== 'undefined') module.exports = MARKET_PEOPLE;
