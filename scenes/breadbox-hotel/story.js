// Scene 1. All coordinates use the original 1536 x 1024 illustration.
addWorld((() => {
  const art = {
    source: 'scenes/breadbox-hotel/source.webp',
    clean: 'scenes/breadbox-hotel/clean.webp',
    pip: 'scenes/breadbox-hotel/pip.webp'
  };
  const tasks = [
  {label:'Find Pip',pic:'pip',x:1311,y:461,r:78,clue:'Look for a reader in a strawberry hood.',tip:'Pip is reading on the middle floor.',chime:[72,76,79]},
  {label:'Strawberry jam',pic:'jam',x:772,y:897,r:70,clue:'Pip needs jam for a breakfast surprise.',tip:'Try the jars by the bowl of berries.',chime:[65,69,72]},
  {label:'Find the baker',pic:'chef',x:438,y:743,r:89,clue:'Who can bake a warm croissant?',tip:'Look for the bear at the brick oven.',chime:[69,72,77]},
  {label:'Ring the bell',pic:'bell',x:681,y:486,r:44,clue:'Call Pip to deliver breakfast.',tip:'Ring the gold bell at the front desk.',chime:[79,84]}
 ];

  // These finds are independent of the breakfast sequence. Each entry owns
  // one slot in the checklist, even when more than one painted sock matches.
  const finds = [
    {
      id: 'sock', name: 'Blue sock', sprite: 'findSock', reaction: 'wash', addStop: true,
      x: 714, y: 166, r: 27, also: [[524, 157], [598, 159]],
      hint: 'Check the clothesline in the attic.',
      exchange: {
        thanks: 'Our sock is back! Thank you!',
        view: {x: 502, y: 206, width: 624, height: 340}
      }
    },
    {
      id: 'camera', name: 'Travel camera', sprite: 'findCamera', reaction: 'camera',
      x: 885, y: 514, r: 26,
      hint: 'Look around a guest’s neck.',
      exchange: {
        thanks: 'What a lovely family photo!',
        view: {x:935, y:456, width:450, height:310}
      }
    },
    {
      id: 'teddy', name: 'Teddy bear', sprite: 'findTeddy', reaction: 'junior',
      x: 700, y: 529, r: 34,
      hint: 'Someone at the desk is hugging it.',
      exchange: {
        thanks: 'Two friends, one very long scarf!',
        view: {x:706, y:494, width:305, height:262}
      }
    },
    ...breadboxHidingPlaces().map(item => ({...item, riddle: breadboxRiddles[item.id]?.riddle}))
  ];

  // The gingham narrows to a tie just inside the bed's postcard area.
  const onCurtain = (x,y) => y>=352 && y<=441 && x>=68 && x<=(y<=404 ? 121 : 105);

  function findAt(x, y, scale, world) {
    const {pilot} = world.exchange;
    for (const item of finds) {
      if(item.cover){
        if(world.exchangeStage(item.id)!=='waiting')continue;
        if(item.cover.kind==='curtain' && onCurtain(x,y))return item;
        const {width,height}=item.cover;
        const reach=Math.min(41,19/scale);
        if(Math.abs(x-item.x)<=Math.max(width/2,reach) &&
           Math.abs(y-item.y)<=Math.max(height/2,reach))return item;
        continue;
      }
      const [cx, cy] = world.findCenter(item);
      const distance = Math.hypot(x-cx, y-cy);
      const radius = Math.max(item.r, Math.min(42, 19/scale));
      if (distance <= radius) {
        // The teddy and desk bell share some tap padding. Respect the closer
        // object even when the player rings the bell early or repeats a find.
        if (tasks.some(t => Math.hypot(x-t.x, y-t.y) <= distance)) continue;
        // While the pilot carries the sock, both remain individually tappable.
        if (item.id==='sock' && pilot && Math.hypot(x-pilot.x,y-pilot.y)<distance) continue;
        return item;
      }
      if (item.also?.some(([ax, ay]) => Math.hypot(x-ax, y-ay) <= radius)) {
        return item;
      }
    }
    return null;
  }

  // [id, center X, center Y, radius, focus label, guest reply]
  const guests = [
 ['pilot',284,201,99,'The pilot','Air mail!'],
 ['bird',54,282,52,'Bluebird','One more crumb?'],
 ['wash',629,213,173,'Laundry','Fresh sheets for every room.'],
 ['kittens',1011,185,116,'Jumping kittens','Five more jumps until nap time!'],
 ['garden',1350,228,130,'Garden','The first strawberries are ripe!'],
 ['fox',154,463,91,'Sleeping fox','Mmm… breakfast in bed…'],
 ['bath',389,462,85,'Bubble bath','More bubbles!'],
 ['duck',441,469,24,'Rubber duck','Squeak!'],
 ['cathead',589,455,76,'Hotel cat','Welcome to the Breadbox Hotel!'],
 ['bell',683,486,35,'Front desk bell','Ding!'],
 ['junior',700,529,51,'Teddy bear','My bear needs his own pillow.'],
 ['camera',885,514,78,'Travel camera','Say croissant!'],
 ['mama',818,505,45,'Hedgehog in a straw hat','We booked the crusty side.'],
 ['beret',978,520,42,'Hedgehog in a red beret','I carried my own suitcase!'],
 ['porter',1103,504,80,'Luggage cart','Just one more bag.'],
 ['pip',1312,465,84,'Pip','Just one more page…'],
 ['owl',1415,499,60,'Owl','I’m reading with my eyes closed.'],
 ['delivery',256,857,94,'Raccoon','Fresh bread for the village!'],
 ['chef',425,750,95,'Baker','Straight from the oven.'],
 ['bunnies',617,824,105,'Bunnies','A little flour goes a long way.'],
 ['jam',767,897,80,'Jam','Made with berries from the roof.'],
 ['lift',790,730,66,'Bread lift','Going up!'],
 ['panda',1054,717,80,'Cake chef','Strawberries on top, of course.'],
 ['deer',1235,705,45,'Deer','The tea is just right today.'],
 ['badger',1345,705,48,'Badger','Two sugars. Possibly three.'],
 ['chick',1417,725,46,'Chick','Peep!'],
 ['mouse',1160,818,73,'Tea guests','Tea for two.'],
 ['penguin',1422,802,68,'Penguin','The last page is the best part.'],
 ['chipmunk',1345,850,45,'Chipmunk','Cake first. Questions later.'],
 ['clock',837,387,44,'Clock','There is always time for tea.']
];
const after = {
 fox:'Best breakfast I ever woke up to.',
 pip:'Pip left a bookmark in the chair.',
 pilot:'A thank-you note from Fox! Special delivery.',
 wash:'How did jam get on a pillowcase?',
 kittens:'We saw Pip hop all the way across the hall!',
 garden:'I picked those berries at sunrise.',
 duck:'Squeak, squeak!',bath:'Is there a breakfast tray for the tub?',
 cathead:'Fox wants a table for two tomorrow.',
 chef:'That last croissant was just for Fox.',
 bell:'Table for two tomorrow. Booked!',
 junior:'Pip let me lick the spoon!',
 camera:'I took their breakfast photo!',
 porter:'That bunny is faster than my trolley.',
 owl:'I saved Pip’s page.',
 jam:'Half a jar left. Just enough for tomorrow.',
 lift:'Next stop, two cups of tea!',
 bunnies:'We’re making a second batch.',
 chick:'Another crumb for me!',
 panda:'A strawberry cake for the night shift.',
 mouse:'I’ll bring the tea up myself.',
 penguin:'My favorite ending is the one where they share.'
};

  // What became of each gift. A second line is the news after breakfast.
  const memories = {
    camera: ['Our photo is all smiles and spikes!', 'Fox licked the breakfast photo!'],
    teddy: ['Bear and I share a scarf!', 'Bear got jam on our scarf!'],
    letter: ['Mum sent a crumb in her letter!'],
    yarn: ['We knit mittens for our tails!', 'Our mittens smell like toast!'],
    star: ['Our star stays up past bedtime!', 'Our star stayed up for breakfast!'],
    bee: ['The bee hums to my flowers.', 'My bee wants toast, too!'],
    moon: ['The moon is my night-light…'],
    shell: ['My shell says the sea is calling!', 'My shell is a tiny jam dish!'],
    key: ['The attic key woke the mice!', 'One key and a table for two!'],
    quill: ['My quill tickles when I write.', 'My quill drew Pip a bookmark.'],
    roll: ['That warm roll rode up front!'],
    butterfly: ['A butterfly landed on my nose!', 'Our butterfly likes jam!'],
    macaron: ['My mint macaron needs a twin!', 'I saved Pip a mint macaron.'],
    tea: ['We shared the last drop of tea.']
  };

  function reply(guest, breakfastDone, world) {
    const key=guest[0];
    if (world.sockReturned && key==='pilot') return 'One tiny sock, safely delivered!';
    if (world.sockReturned && key==='wash') return 'Back in the basket! Thank you, Captain!';

    // Restored finds are already home. Leave the trip and thank-you alone.
    const home = id => world.exchangeStage(id)==='done';
    if (key==='kittens' && home('yarn') && home('star')) {
      return breakfastDone ? 'Our star got jam on five mittens!' : 'We knit our star five mittens!';
    }
    // Fox's bed opens the postcard after breakfast.
    if (breakfastDone && key==='clock' && home('moon')) return 'The moon and I work nights.';
    const gift = finds.find(f => f.reaction===key && memories[f.id] && home(f.id));
    if (gift) {
      const [first, later] = memories[gift.id];
      return (breakfastDone && later) || first;
    }
    return (breakfastDone && after[key]) || guest[5];
  }

  // Pip leaves the rocking chair for good once the breakfast bell rings.
  const gone = (id, breakfastDone) => id==='pip' && breakfastDone;

  // Accept the whole character and alternate jam jars, even on a small screen.
  function matches(stage, x, y, scale) {
    const target = tasks[stage];
    if (!target) return false;
    if (Math.hypot(x-target.x, y-target.y) <= Math.max(target.r, 19/scale)) return true;
    const inside = (left,top,right,bottom) => x>left && x<right && y>top && y<bottom;
    switch (target.pic) {
      case 'pip': return inside(1266,401,1364,562);
      case 'jam': return inside(679,814,852,942) || inside(655,690,730,730) || inside(946,605,1020,644);
      case 'chef': return inside(375,662,490,884) || inside(265,693,394,780);
      default: return false;
    }
  }

  const splash = {notes: [[74,.17,.044],[81,.16,.041,.085]]};
  const sounds = {bell: {chord: [79,84]}, kittens: {chord: [76,72,69]}, duck: splash, bath: splash};
  const rooms = ['scenes/breadbox-hotel/sparrows.mp3', 'scenes/breadbox-hotel/clock.mp3', 'scenes/breadbox-hotel/oven.mp3'];

  // Pip crosses the hall in nine hops, then Fox wakes to a happy chord.
  const arrival = 4.33;
  const ending = {
    duration: 5.57,
    quietStart: 4.38,
    view: (world, elapsed) => elapsed<arrival ? {x: world.hopState(elapsed).x, y: 512} : null,
    cues: [
      ...Array.from({length: 9}, (_, hop) => ({at: .28+.45*hop, notes: [[48+7*(hop%2),.19,.043]]})),
      {at: arrival, chord: [69,72,77,81], always: true}
    ]
  };

  return {
    id: 'breadbox-hotel',
    scene: 1,
    title: 'Breadbox Hotel',
    size: {width: 1536, height: 1024},
    art, tasks, guests, after, matches, finds, findAt, reply, gone, sounds, ending,
    surprises: [
      {id:'blankets',name:'Blanket chest',x:709,y:295,r:22,sound:'knock',
        line:'One sheep… Oh, that’s me. Good night!'},
      {id:'mail',name:'Mail cubby',x:728,y:433,r:21,sound:'rustle',
        line:'Express delivery! I left last Tuesday.'},
      {id:'flour',name:'Flour jar',x:543,y:725,r:21,sound:'pop',
        line:'Boo! Sorry. I’m just very well floured.'}
    ],
    melody: 'scenes/breadbox-hotel/melody.mp3',
    moreMusic: ['scenes/breadbox-hotel/morning.mp3'],
    roomAt: (x,y) => rooms[y<326 ? 0 : y<595 ? 1 : 2],
    lookalikes: breadboxLookalikes,
    toys: breadboxPlaythings,
    chats: breadboxChats,
    help: breadboxHelp,
    postcard: {
      image: 'scenes/breadbox-hotel/postcard.webp',
      alt: 'Pip and Fox sharing a jam-filled croissant in bed',
      headline: 'Breakfast for two',
      text: 'Fox saved the other half for Pip.',
      download: 'Pip-and-Fox.webp'
    },
    groupPhoto: {
      image: 'scenes/breadbox-hotel/family.webp',
      alt: 'Every guest of the Breadbox Hotel behind a table with all 15 finds. The otter is still in the bathtub',
      headline: 'The whole family',
      text: 'Everyone came. Even the bathtub.',
      download: 'Breadbox-family.webp'
    },
    words: {
      loading: 'Warming the oven…',
      start: 'Drag to explore. Tap Pip to begin.',
      startWhole: 'Tap Pip, the bunny in the strawberry hood, to begin.',
      instructions: 'Find Pip in the Breadbox Hotel. Drag to explore, pinch or scroll to zoom. H gives a hint. Tab through guests and press Enter to interact.',
      wholeView: 'See the whole hotel',
      ending: 'Breakfast delivery',
      allFound: 'All 15 found!',
      allThanks: 'The hotel thanks you.'
    },
    drawTag: breadboxTag,
    build: (images, {createCanvas, Path2D}) => Breadbox(images,createCanvas,Path2D,tasks,finds),
    // Fox's bed, once breakfast has arrived.
    opensPostcard: (x, y) => x>60 && x<302 && y>404 && y<578 && !onCurtain(x,y)
  };
})());
