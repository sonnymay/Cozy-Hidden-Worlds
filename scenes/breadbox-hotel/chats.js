// What the hotel guests say after their first line, and who answers them.
// top and under are the points a speech bubble can grow from: just above the
// speaker's head and just below them. Coordinates use the 1536 x 1024 art.
//
// more   Extra lines, heard one per tap. Write [line, guest, answer] to have a
//        neighbour reply. Keep them true both before and after breakfast.
// after  Replaces more once breakfast is delivered.
// think  Use a thought bubble.
const breadboxChats = {
  pilot: {top: [284,150], under: [284,238], more: [
    'My plane runs on crumbs.',
    ['Requesting permission to land!', 'wash', 'Not on the clean sheets!']
  ]},
  bird: {top: [62,260], under: [56,308], more: [
    'I live in the crust. Very cozy.',
    ['Is it true they bake at sunrise?', 'pilot', 'I can smell it from up here!']
  ]},
  wash: {top: [565,170], under: [565,284], more: [
    ['Hold your end higher, dear!', 'kittens', 'Can we bounce on it?'],
    'We have washed eleven left socks today.'
  ]},
  kittens: {top: [975,136], under: [1000,272], more: [
    ['Boing! Boing! Boing!', 'garden', 'Mind the strawberries!'],
    'The ceiling is almost touchable.'
  ]},
  garden: {top: [1345,154], under: [1340,308], more: [
    'I sing to them. They like the high notes.',
    ['Who keeps nibbling my berries?', 'kittens', 'Not us! Meow.']
  ]},
  fox: {top: [140,414], under: [150,506], think: true, more: [
    'Zzz… this croissant is so cuddly…',
    ['Five more minutes…', 'bath', 'He said that an hour ago.']
  ], after: ['Pip gave me the jammy half.']},
  bath: {top: [390,428], under: [395,488], more: [
    ['Has anyone seen my duck?', 'duck', 'Squeak!'],
    'I checked in on Monday. For one bath.'
  ]},
  duck: {top: [440,456], under: [440,488], more: [
    ['Squeak?', 'bath', 'Yes, Captain. More bubbles.']
  ]},
  cathead: {top: [580,406], under: [585,502], more: [
    ['Next, please!', 'mama', 'Four beds and a very small pillow.'],
    'Every room comes with a warm crust.'
  ]},
  bell: {top: [682,466], under: [682,504], more: [
    ['Ding ding!', 'cathead', 'I’m right here, you know.']
  ]},
  junior: {top: [736,472], under: [730,580], more: [
    ['Are we there yet?', 'mama', 'We are inside it, sweetheart.'],
    'Bear says hello.'
  ]},
  mama: {top: [812,443], under: [815,580], more: [
    ['Did we pack the toothbrushes?', 'camera', 'I packed six rolls of film!'],
    'It smells like toast in here. Lovely.'
  ]},
  camera: {top: [905,430], under: [900,576], more: [
    ['Everyone squeeze in!', 'junior', 'Bear blinked!'],
    'I have forty photos of the door already.'
  ]},
  beret: {top: [980,472], under: [980,576], more: [
    ['Can I ride the luggage cart?', 'porter', 'Only if you fold neatly.'],
    'My suitcase is full of acorns.'
  ]},
  porter: {top: [1140,460], under: [1140,564], more: [
    ['Third floor or fourth?', 'beret', 'There are only three!'],
    'It rolls better after a pep talk.'
  ]},
  pip: {top: [1320,400], under: [1320,566], more: [
    ['Shh. This is the good chapter.', 'owl', 'They are all good chapters.'],
    'My hood is strawberry. My heart is jam.'
  ], after: []},
  owl: {top: [1432,450], under: [1430,518], more: [
    'I have read this one twice. In my sleep.',
    'A blanket is just a very large bookmark.'
  ]},
  clock: {top: [836,352], under: [836,446], more: [
    ['Tick. Tock. Toast.', 'mama', 'Did that clock just say toast?']
  ]},
  chef: {top: [465,658], under: [430,880], more: [
    ['Dough needs a nap, too.', 'bunnies', 'Shh, it’s rising!'],
    'The secret is a tiny bit of humming.'
  ]},
  delivery: {top: [265,780], under: [270,934], more: [
    ['Wind the van, count to three…', 'chef', 'You forgot the bread again!'],
    'These are for the village. Mostly.'
  ]},
  bunnies: {top: [537,752], under: [540,890], more: [
    ['Is there flour on my nose?', 'jam', 'There is nose on your flour.'],
    'This one is shaped like Grandpa.'
  ]},
  jam: {top: [710,750], under: [710,884], more: [
    'I only licked the spoon once. Per jar.',
    ['Who wants the last strawberry?', 'lift', 'Me! Send it up!']
  ]},
  lift: {top: [790,678], under: [790,784], more: [
    ['Buns going up! Mouse going up!', 'panda', 'Save me a warm one!'],
    'I have never once taken the stairs.'
  ]},
  panda: {top: [1080,648], under: [1080,734], more: [
    ['Who ordered the tall cake?', 'chipmunk', 'Me! I am very brave.'],
    'I count the cherries. For quality.'
  ]},
  deer: {top: [1235,660], under: [1225,792], more: [
    ['You have cream on your nose.', 'badger', 'I am saving it.'],
    'I came for one cup. That was spring.'
  ]},
  badger: {top: [1350,672], under: [1345,802], more: [
    ['Shall we share a scone?', 'deer', 'We could share two.'],
    'This is my good hat.'
  ]},
  chick: {top: [1417,702], under: [1420,750], more: [
    ['Peep peep?', 'badger', 'Yes, you may have the crust.']
  ]},
  mouse: {top: [1150,762], under: [1150,872], more: [
    'He always dunks too long.',
    ['A toast to toast!', 'penguin', 'Hear, hear!']
  ]},
  penguin: {top: [1435,740], under: [1430,862], more: [
    ['No spoilers, please.', 'chipmunk', 'The cake was delicious.'],
    'I dressed up for chapter nine.'
  ]},
  chipmunk: {top: [1345,816], under: [1340,928], more: [
    'My cheeks are for storage.',
    ['Is it rude to order a second?', 'panda', 'It’s rude not to!']
  ]}
};
