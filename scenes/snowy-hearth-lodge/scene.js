// Scene 14 · Snowy Hearth Lodge. Tap the Pinecone Cuckoo Clock over the grand
// stone fireplace, and merry winter friends pop out across six playful scenes!
// Plan: docs/scene-14-snowy-hearth-lodge/.
addScene((() => {
  const at = (x, y) => [2*x,2*y];
  const way = (...stops) => stops.map(([t, x = 0, y = 0, turn = 0, size = 1, face = 1]) => ({at: t, x: 2*x, y: 2*y, turn, size, face}));
  const ride = (layers, start, long, pivot, ...stops) => ({layers: [layers].flat(), do: 'ride', at: start, for: long, pivot: at(...pivot), amount: way(...stops)});
  const go = (...all) => ({...ride(...all), do: 'drift'});
  const act = (layers, name, amount, start, long, pivot) => ({layers: [layers].flat(), do: name, amount, at: start, for: long, pivot: at(...pivot)});
  const fade = (layers, from, to, start, long) => ({layers: [layers].flat(), do: 'fade', amount: [from,to], at: start, for: long, pivot: [0,0]});
  const on = (layers, start, long) => [layers].flat().map(layer => ({layer, at: start, for: long}));
  const keep = (start, yes, no = []) => [...yes.map(layer => ({layer, at: start, on: true})), ...no.map(layer => ({layer, at: start, on: false}))];
  const then = (...list) => list.map(([start, piece, move]) => ({at: start, piece, move}));

  const guest = (id, name, [x, y], height, layers, says, {shadow = id + '-shadow', mid = [x,y-height*.48], r = Math.min(72,Math.max(38,height*.42)), top = [x,y-height*.72], ...more} = {}) => ({
    id, name, x: 2*mid[0], y: 2*mid[1], r: 2*r, layers, shadow, feet: at(x,y), above: at(mid[0],y-height-4), below: at(x,y+8),
    face: [2*(x-height*.36),2*(y-height),height*1.44,height*1.44], says, wears: [...at(...top),0,Math.min(1.25,Math.max(.55,height/130))], ...more
  });
  const piece = (id, place, characters, moves = {}, more = {}) => ({id, place, layers: 'snowy-hearth-lodge/'+id, x: 0, y: 0, scale: .5, sharp: 2, characters, moves, ...more});
  const [hearth, kitchen, boot, loft, porch] = [1, 2, 3, 4, 5];

  const jokes = {
    hop: (id, feet) => act(id,'hop',24,0,1.4,feet),
    squash: (id, feet) => act(id,'squash',.16,0,1.6,feet),
    tip: (id, feet) => go(id,0,2.4,feet,[0],[.2,0,0,-.08],[.5,0,0,.24],[.75,0,0,.24],[1]),
    hide: (id, feet) => act(id,'stretch',-.42,0,2.2,feet),
    spin: (id, feet) => act(id,'twirl',2,0,2.0,feet),
    slide: (id, feet) => go(id,0,2.6,feet,[0],[.35,40,0,.06],[.55,40,0,.06],[1]),
    up: (id, feet) => act(id,'stretch',.16,0,2.0,feet),
    wobble: (id, feet) => act(id,'shake',.09,0,1.8,feet),
    nod: (id, feet) => act(id,'nod',14,0,1.8,feet)
  };
  const jokeLengths = {hop: 1.4, squash: 1.6, tip: 2.4, hide: 2.2, spin: 2.0, slide: 2.6, up: 2.0, wobble: 1.8, nod: 1.8};

  const crowd = [
    ['fox-knitted-scarf', 'Fox in a knitted scarf', hearth, [940,860], 150, ['My tail keeps my paws warm!', 'Crimson wool is so cozy.'], 'sway', 'hop'],
    ['badger-firewood-logs', 'Badger carrying firewood logs', hearth, [1250,840], 160, ['Birch logs for the fire!', 'Three more logs for tonight.'], 'walk', 'squash'],
    ['raccoon-hearth-sweeper', 'Raccoon with a hearth broom', hearth, [880,990], 140, ['Sweeping up stray ashes!', 'Tidy hearth, cozy hearth.'], 'sway', 'wobble'],
    ['chipmunk-chestnut-roaster', 'Chipmunk roasting chestnuts', hearth, [1070,780], 120, ['Listen to that chestnut pop!', 'Roasted chestnuts taste sweet!'], 'hop', 'up'],
    ['dormouse-slippers', 'Dormouse in oversized slippers', hearth, [1380,930], 105, ['Giant fluffy wool slippers!', 'Shuffle shuffle, so warm!'], 'walk', 'slide'],
    ['grey-hare-rocking-chair', 'Grey hare in a rocking chair', hearth, [1010,1080], 155, ['Click-clack goes my knitting!', 'A warm scarf takes time.'], 'sway', 'nod'],
    ['robin-mantel-perch', 'Robin on cedar mantelpiece', hearth, [890,620], 110, ['Chirp! Red holly berries!', 'Fluffing my red feathers.'], 'hop', 'hop'],
    ['woodmouse-kindling-sorter', 'Wood mouse sorting kindling', hearth, [1190,1040], 110, ['Fragrant cedar shavings!', 'Tied with a tiny twine bow.'], 'walk', 'squash'],
    ['skunk-flannel-quilt', 'Skunk tucked in flannel quilt', hearth, [1320,1260], 135, ['Only my nose peeks out!', 'Warmest flannel in the world.'], 'doze', 'hide'],
    ['bear-cub-cocoa', 'Bear cub with hot cocoa', kitchen, [310,470], 145, ['White mustache on my nose!', 'Hot cocoa warms my tummy.'], 'sway', 'nod'],
    ['otter-cream-whipper', 'River otter whipping cream', kitchen, [210,390], 140, ['Whisking up thick peaks!', 'Whipped cream for every mug!'], 'hop', 'wobble'],
    ['fieldmouse-marshmallow-stacker', 'Field mouse stacking marshmallows', kitchen, [460,430], 110, ['Three star marshmallows high!', 'Careful now, do not sneeze!'], 'hop', 'tip'],
    ['hedgehog-cinnamon-grater', 'Hedgehog grating cinnamon', kitchen, [180,560], 125, ['Sweet cinnamon over mugs!', 'A dusting of winter spice.'], 'sway', 'squash'],
    ['shrew-copper-kettle', 'Shrew polishing copper kettle', kitchen, [580,520], 105, ['Buffing the copper belly!', 'My smile shines right back.'], 'walk', 'up'],
    ['chipmunk-cookie-tin', 'Chipmunk opening cookie tin', kitchen, [390,610], 120, ['Gingerbread and sweet cloves!', 'Fresh cookies out of the tin.'], 'hop', 'hop'],
    ['squirrel-nutmeg-basket', 'Squirrel with nutmeg basket', kitchen, [660,340], 130, ['One nutmeg in my apron!', 'Spiced cider smells divine.'], 'walk', 'spin'],
    ['woodchuck-mug-warmer', 'Woodchuck warming mugs', kitchen, [240,240], 150, ['Warming mugs by the hearth!', 'Warm ceramic holds heat best.'], 'sway', 'slide'],
    ['sparrow-sugar-bowl', 'Sparrow on sugar bowl', kitchen, [520,260], 105, ['Pecking a crystal of sugar!', 'Sweet raw sugar crystals!'], 'hop', 'hop'],
    ['hedgehog-firewood', 'Hedgehog by a wood pile', boot, [320,860], 125, ['Four cedar sticks on quills!', 'Carrying kindling inside.'], 'walk', 'squash'],
    ['fieldmouse-snow-cart', 'Field mouse with snow cart', boot, [190,980], 115, ['Crunching over salt crystals!', 'My wooden cart is full.'], 'walk', 'slide'],
    ['beaver-snowshoe-waxer', 'Beaver waxing snowshoes', boot, [460,930], 150, ['Golden wax on rawhide lace!', 'Snow slides right off now.'], 'sway', 'wobble'],
    ['badger-boot-puller', 'Badger unlacing snow boots', boot, [580,820], 160, ['Unlacing frozen boot knots!', 'Off comes the heavy boot!'], 'doze', 'tip'],
    ['shrew-mitten-dryer', 'Shrew hanging mittens', boot, [250,1140], 105, ['Wet mittens on the wire!', 'Drying above the radiator.'], 'hop', 'up'],
    ['woodmouse-peg-climber', 'Wood mouse on coat rack', boot, [380,1260], 110, ['Peeking inside a wool pocket!', 'High up on the cedar peg.'], 'hop', 'hide'],
    ['toad-stove-sleeper', 'Toad beside warm stove', boot, [120,1310], 120, ['Warm tiles under my tummy!', 'Blinking in contented warmth.'], 'doze', 'nod'],
    ['ferret-scarf-weaver', 'Ferret winding yarn spools', boot, [620,1210], 145, ['Whirling yarn into a ball!', 'Soft wool spins so quickly.'], 'sway', 'spin'],
    ['rabbit-earmuff-trimmer', 'White rabbit adjusting earmuffs', boot, [480,1420], 140, ['Velvet band over my ears!', 'No frozen ear tips today.'], 'hop', 'hop'],
    ['owl-warm-lantern', 'Owl with a warm lantern', loft, [1020,240], 155, ['Trimming the candle wick!', 'Soft glow through my glasses.'], 'doze', 'nod'],
    ['bat-tiny-stocking', 'Bat hanging tiny stocking', loft, [1210,180], 130, ['Hanging upside down to hook!', 'Tiny red stocking in place.'], 'sway', 'wobble'],
    ['dormouse-quilt-nest', 'Dormouse in quilt nest', loft, [1440,220], 100, ['Three down pillows nest!', 'Curled up in a tiny ball.'], 'doze', 'hide'],
    ['grey-squirrel-book-reader', 'Squirrel reading winter tale', loft, [1610,160], 130, ['Turning thick vellum pages!', 'Fireside stories are sweet.'], 'sway', 'squash'],
    ['harvestmouse-cushion-peak', 'Harvest mouse atop cushions', loft, [1790,240], 105, ['Waving ribbon from the peak!', 'King of the velvet bolster!'], 'hop', 'up'],
    ['flying-squirrel-rafter-glide', 'Flying squirrel on rafter', loft, [1960,190], 125, ['Peering down at the hearth!', 'Warm fleece cape spreads wide.'], 'doze', 'slide'],
    ['chipmunk-stained-glass', 'Chipmunk by dormer lamp', loft, [2150,230], 120, ['Rainbow prisms on the pine!', 'Stained-glass lamps glow.'], 'sway', 'spin'],
    ['mole-candle-snuffer', 'Mole with candle snuffer', loft, [1340,360], 125, ['Tapping the brass snuffer!', 'Time for peaceful sleep.'], 'walk', 'nod'],
    ['kestrel-dormer-lookout', 'Kestrel watching snow', loft, [1850,370], 125, ['Swirling snowflakes outside!', 'Blue hills under winter skies.'], 'hop', 'wobble'],
    ['penguin-tiny-sled', 'Penguin with a tiny sled', porch, [1710,840], 135, ['Test shove on the runner sled!', 'Ready for the big sled hill!'], 'walk', 'slide'],
    ['rabbit-pinecone-basket', 'Rabbit gathering pinecones', porch, [1840,760], 140, ['Frosty sugar-pine cones!', 'Brushing snow off the basket.'], 'hop', 'hop'],
    ['deer-fawn-snow-bench', 'Spotted fawn on porch bench', porch, [1990,890], 160, ['Catching a snowflake!', 'Curled beneath a warm blanket.'], 'doze', 'nod'],
    ['racoon-cider-ladler', 'Raccoon ladling hot cider', porch, [1640,980], 145, ['Steaming spiced cider mugs!', 'Sweet amber cider for all.'], 'sway', 'wobble'],
    ['woodchuck-sled-polisher', 'Woodchuck buffing sled', porch, [2140,940], 150, ['Buffing the curved wooden nose!', 'Smooth sled glides fastest.'], 'sway', 'squash'],
    ['possum-garland-hanger', 'Possum hanging garlands', porch, [1780,1120], 130, ['Hanging by tail from rafters!', 'Pine wreaths smell nice.'], 'sway', 'spin'],
    ['tree-frog-icicle-watcher', 'Tree frog by porch icicle', porch, [1920,1190], 105, ['Tapping a clear icicle!', 'Clear crystalline chimes!'], 'hop', 'up'],
    ['ermine-snow-drifter', 'White ermine in powder snow', porch, [2080,1260], 115, ['Diving headfirst into powder!', 'Popping up with a snowy nose.'], 'hop', 'hide'],
    ['canary-porch-singer', 'Canary in porch eaves', porch, [1660,1340], 110, ['Merry winter song on porch!', 'Ringing my little sleigh bell.'], 'hop', 'hop']
  ];

  const hidden = [
    ['brass-hearth-poker', 'Brass hearth poker', hearth, 990, 830, 52, 'Shining poker by the hearth.', 'badger-firewood-logs', 'Logs arranged for a cozy fire!'],
    ['golden-fireplace-key', 'Golden fireplace key', hearth, 1210, 910, 46, 'Ornate golden clock key.', 'barnaby-bear', 'The hearth damper opens wide!'],
    ['carved-birch-log-basket', 'Carved birch log basket', hearth, 1320, 1150, 54, 'Woven basket of split birch.', 'fox-knitted-scarf', 'Plenty of dry wood to burn!'],
    ['striped-cocoa-packet', 'Striped cocoa packet', kitchen, 490, 530, 48, 'Paper packet with red stripes.', 'barnaby-bear', 'Rich dark cocoa for all!'],
    ['copper-milk-frother', 'Copper milk frother', kitchen, 240, 620, 46, 'Curved copper spiral whisk.', 'otter-cream-whipper', 'Whipped cream for every cup!'],
    ['cinnamon-stick-bundle', 'Cinnamon stick bundle', kitchen, 620, 410, 48, 'Fragrant bark tied in twine.', 'barnaby-bear', 'Sweet winter spice stirred in!'],
    ['round-snow-glasses', 'Round snow glasses', boot, 610, 1220, 46, 'Round tinted glass lenses.', 'fieldmouse-snow-cart', 'No snow glare on the trail!'],
    ['knitted-wool-muffler', 'Knitted wool muffler', boot, 380, 1100, 52, 'Striped scarf of soft wool.', 'ferret-scarf-weaver', 'Tucked warm around my chin!'],
    ['cast-iron-boot-scraper', 'Cast-iron boot scraper', boot, 250, 1260, 50, 'Curved iron scraper blade.', 'badger-boot-puller', 'Snow scraped off before indoor!'],
    ['crescent-moon-snow-lantern', 'Crescent-moon snow lantern', loft, 1720, 390, 50, 'Silver lantern with moon cut.', 'owl-warm-lantern', 'Guiding light for snowy paths!'],
    ['plaid-fleece-blanket', 'Plaid fleece blanket', loft, 1560, 310, 52, 'Warm green tartan throw.', 'dormouse-quilt-nest', 'Snug and warm under the eaves!'],
    ['brass-bed-warming-pan', 'Brass bed warming pan', loft, 1240, 210, 48, 'Round brass pan on long rod.', 'mole-candle-snuffer', 'Warm sheets for winter dreams!'],
    ['small-wooden-sled', 'Small wooden sled', porch, 1790, 1160, 54, 'Carved ash sled with rope.', 'penguin-tiny-sled', 'Ready for the big sled hill!'],
    ['glazed-ceramic-cider-mug', 'Glazed ceramic cider mug', porch, 1930, 960, 46, 'Earthenware mug with glaze.', 'racoon-cider-ladler', 'Steaming cider after sledding!'],
    ['silver-sleigh-bell', 'Silver sleigh bell', porch, 2060, 1010, 46, 'Engraved round silver bell.', 'barnaby-bear', 'Ringing clear across the snow!']
  ];
  const finds = hidden.map(([id, name, place, x, y, size, hint, reaction, thanks]) => {
    const r = Math.max(24,Math.round(size*.55));
    return {id, name, place, x: 2*x, y: 2*y, r: 2*r, hint, reaction, thanks, layer: id, taken: true, cut: [2*(x-size/2),2*(y-size/2),2*size,2*size]};
  });

  const lookalikes = [
    {x: 310, y: 680, width: 48, height: 48, guest: 'chipmunk-cookie-tin', line: 'Just a napkin for cocoa drops!'},
    {x: 520, y: 1340, width: 42, height: 42, guest: 'ferret-scarf-weaver', line: 'A quilt patch, not a muffler!'},
    {x: 1120, y: 860, width: 46, height: 46, guest: 'raccoon-hearth-sweeper', line: 'An ash shovel, not the poker!'},
    {x: 2150, y: 1190, width: 46, height: 46, guest: 'harvestmouse-cushion-peak', line: 'A carved pinecone pull cord!'},
    {x: 1640, y: 240, width: 48, height: 48, guest: 'woodchuck-sled-polisher', line: 'Just a cedar log runner rail!'}
  ];

  const clockOrder = ['scene-toast', 'scene-angel', 'scene-sled', 'scene-accordion', 'scene-roost', 'scene-marshmallow'];
  function clockMove(sceneLayer) {
    return {
      length: 5.0,
      show: [...on('clock-doors-open', 0.3, 4.2), ...on(sceneLayer, 0.6, 3.6), ...on('clock-sparks', 1.0, 3.0)],
      hide: on('clock-doors-closed', 0.3, 4.2),
      steps: [
        act('clock-weights', 'hop', 20, 0, 4.8, [820, 750]),
        go(sceneLayer, 0.6, 1.0, [820, 710], [0, 0, 20, 0, .4], [1]),
        act(sceneLayer, 'nod', 12, 1.8, 2.0, [820, 710]),
        go(sceneLayer, 3.8, 0.6, [820, 710], [0], [1, 0, 20, 0, .4])
      ]
    };
  }

  const others = crowd.map(([id, name, place, feet, height, says, move, joke]) => piece(id, place, [
    guest(id, name, feet, height, [id], says, {act: move, pace: .55+height%7*.06, spring: .4, tap: 'joke'})
  ], {
    joke: {length: jokeLengths[joke], steps: [jokes[joke](id, feet)]}
  }));
  const byFeet = (a, b) => a.characters[0].feet[1] - b.characters[0].feet[1];

  return {
    id: 'snowy-hearth-lodge',
    preview: true,
    scene: 14,
    title: 'Snowy Hearth Lodge',
    size: {width: 2304, height: 1536},
    small: 'snowy-hearth-lodge/small',
    arrival: {x: 820, y: 710, across: 1780, plays: {toy: 'cuckoo-clock', at: .8}},
    melody: 'scenes/breadbox-hotel/melody.mp3',
    words: {
      loading: 'Warming by the hearth fire…',
      start: 'Tap the Pinecone Cuckoo Clock.',
      instructions: 'A cozy timber lodge with a roaring fireplace and cuckoo clock. Drag to explore, pinch or scroll to zoom. Use Tab and Enter to tap. H gives a hint.',
      wholeView: 'See the whole lodge',
      ending: 'Hearth fires dance and glow!',
      allFound: 'All 15 found!',
      allThanks: 'Look at little Barnaby!'
    },
    places: [
      {id: hearth, name: 'Fireplace Hall', x: 1160, y: 1008, width: 760, height: 1056},
      {id: kitchen, name: 'Cocoa Kitchen', x: 390, y: 370, width: 780, height: 740},
      {id: boot, name: 'Boot Room', x: 390, y: 1138, width: 780, height: 796},
      {id: loft, name: 'Cozy Loft', x: 1542, y: 340, width: 1524, height: 680},
      {id: porch, name: 'Sled Porch', x: 1922, y: 1108, width: 764, height: 856}
    ],
    tasks: [
      {find: 'barnaby-bear', talks: true, label: 'Find Barnaby the bear cub', tag: ['Find','Barnaby'], clue: 'Who holds a steaming cocoa mug?', tip: 'Look by the stone fireplace.'},
      {find: 'pip', talks: true, label: 'Find Pip', tag: ['Find','Pip'], clue: 'Who wears a cozy knit sweater?', tip: 'Look for red earmuffs.'},
      {find: 'fox-knitted-scarf', all: true, label: 'Gather fireside treasures', tag: ['Gather','treasures'], clue: 'Now find all the winter things!', tip: 'Tap a picture for a clue.'}
    ],
    waits: 'Barnaby will share that soon!',
    steps: [
      {find: 'striped-cocoa-packet', piece: 'barnaby-bear', move: 'step-cocoa', line: 'Pip stirs the rich cocoa.'},
      {find: 'cinnamon-stick-bundle', piece: 'barnaby-bear', move: 'step-cinnamon', line: 'Pip adds sweet cinnamon.'},
      {find: 'golden-fireplace-key', piece: 'barnaby-bear', move: 'step-key', line: 'Pip opens the warm hearth.'},
      {find: 'silver-sleigh-bell', piece: 'barnaby-bear', move: 'step-bell', line: 'Pip rings the silver bell.'}
    ],
    lookalikes,
    ending: {
      piece: 'pip', move: 'ring-bell', duration: 18,
      waitToy: 'cuckoo-clock',
      then: then(
        [0.5, 'barnaby-bear', 'cheer-dance'],
        [1.0, 'fireplace', 'blaze']
      ),
      look: [
        {at: 0, x: 980, y: 1190, near: 1},
        {at: 3.0, x: 1120, y: 1160, near: 1},
        {at: 6.0, x: 1152, y: 768},
        {at: 11.5, x: 1152, y: 768},
        {at: 14.5, x: 1120, y: 1160, near: 1},
        {at: 17.0, x: 1152, y: 768}
      ],
      cues: [
        {at: 1.0, chord: [65,69,72]},
        {at: 2.5, chord: [60,67,72], guest: 'pip', line: 'Ringing clear across the snow!'},
        {at: 7.0, chord: [65,69,72,77]},
        {at: 10.0, chord: [60,64,67,72,76], guest: 'barnaby-bear', line: 'Hearth fires dance and glow!', always: true},
        {at: 13.0, chord: [67,71,74]},
        {at: 16.0, chord: [60,65,69,72,77]}
      ],
      hearts: [[2*980, 2*1120, 2.5], [2*1120, 2*1100, 7.5]],
      dusk: {
        at: 6.0, for: 2.0, color: '#fffae8',
        lights: [
          {x: 1160, y: 1008, r: 280, at: 6.0},
          {x: 390, y: 370, r: 220, at: 6.8},
          {x: 390, y: 1138, r: 220, at: 7.6},
          {x: 1542, y: 340, r: 240, at: 8.4},
          {x: 1922, y: 1108, r: 240, at: 9.2}
        ],
        lantern: {picture: 'crescent-moon-snow-lantern', size: 40, glow: 48, from: [820, 710], at: 6.5, for: 3.5}
      },
      wear: {picture: 'holly-pin', size: 40, at: 10.0}
    },
    postcard: {
      image: 'scenes/snowy-hearth-lodge/postcard.webp',
      alt: 'Pip and Barnaby celebrate by the roaring hearth of Snowy Hearth Lodge.',
      headline: 'Hearth fires dance and glow!',
      text: 'Warm fireside stories shared with friends.\nSnowy Hearth Lodge glows with winter warmth.',
      download: 'Snowy-Hearth-Lodge.webp'
    },
    pieces: [
      piece('floor', hearth, [], {}, {sharp: 1}),
      piece('finds', hearth, [], {}, {finds}),
      piece('cuckoo-clock', hearth, [], {
        'scene-toast': clockMove('scene-toast'),
        'scene-angel': clockMove('scene-angel'),
        'scene-sled': clockMove('scene-sled'),
        'scene-accordion': clockMove('scene-accordion'),
        'scene-roost': clockMove('scene-roost'),
        'scene-marshmallow': clockMove('scene-marshmallow'),
        tick: {length: 0.8, show: on('clock-tick', 0, 0.7), hide: on('clock-doors-closed', 0, 0.7), steps: [act('clock-tick', 'shake', .06, 0, .7, [820, 710])]}
      }, {
        toys: [{
          id: 'cuckoo-clock', x: 2*820, y: 2*710, width: 2*200, height: 2*220,
          move: 'scene-toast', turns: clockOrder, busy: 'tick'
        }]
      }),
      piece('fireplace', hearth, [], {
        blaze: {
          length: 12.0,
          show: [...on('fire-blaze', 0, 11.5), ...on('fire-sparks', 0.5, 11.0)],
          hide: on('fire-normal', 0, 11.5),
          steps: [
            act('fire-blaze', 'stretch', .2, 0, 11.5, [1150, 1000]),
            act('fire-sparks', 'twirl', 3, 0.5, 11.0, [1150, 950])
          ]
        }
      }, {
        lasting: {'fire-blaze': 0}
      }),
      piece('sleepy-ermine', porch, [
        guest('sleepy-ermine', 'Sleepy Ermine curled under fleece throw', [1620, 1310], 75,
          ['sleepy-ermine'], [], {act: 'doze', shadow: 'sleepy-ermine-shadow', tap: 'curl'})
      ], {
        curl: {length: 1.8, steps: [act('sleepy-ermine', 'stretch', -.2, 0, 1.8, [1620, 1310])]}
      }),
      piece('cocoa-dormouse', boot, [
        guest('cocoa-dormouse', 'Cocoa Dormouse asleep in giant ceramic mug', [880, 1420], 90,
          ['cocoa-dormouse'], [], {act: 'doze', shadow: 'cocoa-dormouse-shadow', tap: 'peek'})
      ], {
        peek: {length: 1.8, steps: [act('cocoa-dormouse', 'hop', 16, 0, 1.8, [880, 1420])]}
      }),
      ...others.filter(one => one.characters[0].feet[1] < 2*1000).sort(byFeet),
      piece('barnaby-bear', hearth, [
        guest('barnaby-bear', 'Barnaby the bear cub', [1120, 1160], 135,
          ['barnaby-rug', 'barnaby-bear', 'barnaby-dance', 'prop-cocoa'],
          ['Sweet cocoa warms my tummy!', 'Stories by the fire are best.'],
          {shadow: 'barnaby-shadow', act: 'sway', pace: .65, spring: .4, tap: 'sip', wears: [...at(1120, 1070), 0, .85]}
        )
      ], {
        sip: {length: 1.6, steps: [act('barnaby-bear', 'nod', 16, 0, 1.5, [1120, 1160])]},
        'step-cocoa': {length: 2.8, steps: [act('barnaby-bear', 'hop', 18, 0, 2.6, [1120, 1160])]},
        'step-cinnamon': {length: 2.8, steps: [act('barnaby-bear', 'stretch', .18, 0, 2.6, [1120, 1160])]},
        'step-key': {length: 2.8, steps: [act('barnaby-bear', 'twirl', 1, 0, 2.6, [1120, 1160])]},
        'step-bell': {length: 2.8, steps: [act('barnaby-bear', 'hop', 24, 0, 2.6, [1120, 1160])]},
        'cheer-dance': {
          length: 8.0,
          show: on('barnaby-dance', 0, 7.8),
          hide: on('barnaby-bear', 0, 7.8),
          steps: [
            act('barnaby-dance', 'hop', 22, 0, 7.5, [1120, 1160])
          ]
        }
      }),
      piece('pip', hearth, [
        guest('pip', 'Pip in knit sweater and earmuffs', [980, 1190], 225,
          ['pip-suitcase', 'pip', 'pip-ring', 'prop-bell'],
          ['Such a cozy winter lodge!', 'Let us warm by the hearth!'],
          {shadow: 'pip-shadow', act: 'hop', pace: .75, spring: .45, tap: 'wave', wears: [...at(980, 1025), 0, 1.05]}
        )
      ], {
        wave: {length: 1.5, steps: [go('pip', 0, 1.5, [980, 1190], [0], [.25, 0, -14], [.5], [.75, 0, -14], [1])]},
        'ring-bell': {
          length: 6.0,
          show: [...on('pip-ring', 0, 5.8), ...on('prop-bell', 0.5, 4.5)],
          hide: on('pip', 0, 5.8),
          steps: [go('pip-ring', 0, 6.0, [980, 1190], [0], [.2, 0, -15], [.8, 0, -15], [1])]
        }
      }),
      ...others.filter(one => one.characters[0].feet[1] >= 2*1000).sort(byFeet)
    ]
  };
})());
