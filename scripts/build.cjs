// Package local HTML, CSS, scripts and media for a single offline file.
const fs = require('node:fs');
const path = require('node:path');
const {withCorner} = require('./worlds.cjs');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const mime = { '.woff': 'font/woff', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };

function embed(file) {
  const data = fs.readFileSync(path.join(root, file)).toString('base64');
  return 'data:' + mime[path.extname(file)] + ';base64,' + data;
}

// The rooms of a world that is made of rooms, or none.
function roomsOf(folder) {
  const file = 'scenes/' + folder + '/scene.js';
  const list = fs.existsSync(path.join(root, file)) && read(file).match(/^    rooms: \[([^\]]+)\]/m);
  return list ? [...list[1].matchAll(/'([\w-]+)'/g)].map(match => match[1]) : [];
}

// Each file holds one world, so a world in progress never reaches players.
function bundle(...folders) {
  if (!folders.length) folders = ['breadbox-hotel'];
  // Rooms joined into a bigger world bring no music, map or postcard of their own.
  const joined = folders.flatMap(roomsOf);
  folders = [...folders, ...joined];
  const page = folders.includes('test-corner') ? withCorner(read('index.html')) : read('index.html');
  const shell = page.replace(/<script src="scenes\/([^"]+)"><\/script>\n/g,
    (tag, file) => folders.some(folder => file.startsWith(folder + '/')) ? tag : '');
  const css = read('src/styles.css').replace(/url\(\.\.\/(assets\/[\w/-]+\.woff)\)/g,
    (_, file) => 'url(' + embed(file) + ')');
  const scripts = shell.replace(/<script src="([\w/.-]+)"><\/script>/g, (_, file) => {
    const room = joined.includes(file.split('/')[1]);
    const js = read(file).replace(/(['"])((?:scenes|assets|tests\/fixtures)\/[\w/.-]+\.(?:mp3|webp))\1/g,
      (all, quote, file) => room && /\.mp3$|\/(whole|postcard)[\w-]*\.webp$/.test(file) ? all : quote + embed(file) + quote);
    return '<script>\n' + js + '\n</script>';
  });
  const notices = ['Caveat', 'Nunito', 'Lucide']
    .map(name => read('licenses/' + name + '.txt')).join('\n');
  return scripts
    .replace('<link rel="stylesheet" href="src/styles.css">', () => '<style>\n' + css + '</style>')
    .replace('</body>', () => '<template id="notices"><pre>' +
      notices.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</pre></template>\n</body>');
}

// For Sonny's phone. One file with the post office of the third scene.
if (require.main === module) {
  const post = bundle('station-post-office');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Post-Office-Test.html'), post);
  console.log('Wrote dist/Post-Office-Test.html (' + Buffer.byteLength(post) + ' bytes)');
}

// For Sonny's phone. One file with the platform of the third scene.
if (require.main === module) {
  const platform = bundle('platform');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Platform-Test.html'), platform);
  console.log('Wrote dist/Platform-Test.html (' + Buffer.byteLength(platform) + ' bytes)');
}

// For Sonny's phone. One file with the far platform of the third scene.
if (require.main === module) {
  const far = bundle('station-far-platform');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Far-Platform-Test.html'), far);
  console.log('Wrote dist/Far-Platform-Test.html (' + Buffer.byteLength(far) + ' bytes)');
}

// For Sonny's phone. One file with the café corner of the third scene.
if (require.main === module) {
  const cafe = bundle('cafe-corner');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Cafe-Corner-Test.html'), cafe);
  console.log('Wrote dist/Cafe-Corner-Test.html (' + Buffer.byteLength(cafe) + ' bytes)');
}

// For Sonny's phone. One file with the Sleeper of the third scene.
if (require.main === module) {
  const sleeper = bundle('station-sleeper');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Sleeper-Test.html'), sleeper);
  console.log('Wrote dist/Sleeper-Test.html (' + Buffer.byteLength(sleeper) + ' bytes)');
}

// For Sonny's phone. One file with the flower arcade of the third scene.
if (require.main === module) {
  const arcade = bundle('flower-arcade');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Flower-Arcade-Test.html'), arcade);
  console.log('Wrote dist/Flower-Arcade-Test.html (' + Buffer.byteLength(arcade) + ' bytes)');
}

if (require.main === module) {
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  for (const [name, ...folders] of [['Cozy-Hidden-Worlds'], ['Floating-Market', 'floating-market']]) {
    const html = bundle(...folders);
    fs.writeFileSync(path.join(root, 'dist', name + '.html'), html);
    console.log('Wrote dist/' + name + '.html (' + Buffer.byteLength(html) + ' bytes)');
  }
  // For Sonny's phone. One file with the finished room of the third scene.
  const station = bundle('station');
  fs.writeFileSync(path.join(root, 'dist', 'Train-Station.html'), station);
  console.log('Wrote dist/Train-Station.html (' + Buffer.byteLength(station) + ' bytes)');
  const room = bundle('train-station');
  fs.writeFileSync(path.join(root, 'dist', 'Luggage-Room-Test.html'), room);
  console.log('Wrote dist/Luggage-Room-Test.html (' + Buffer.byteLength(room) + ' bytes)');
  fs.writeFileSync(path.join(root, 'dist', 'Builder-Test-Corner.html'), bundle('test-corner'));
  console.log('Wrote dist/Builder-Test-Corner.html, a numbered test world that is never shipped');
  // For Sonny's phone. One file with the ticket hall of the third scene.
  const hall = bundle('ticket-hall');
  fs.writeFileSync(path.join(root, 'dist', 'Ticket-Hall-Test.html'), hall);
  console.log('Wrote dist/Ticket-Hall-Test.html (' + Buffer.byteLength(hall) + ' bytes)');
}
// For Sonny's phone. One file with the clock-tower roof of the third scene.
if (require.main === module) {
  const roof = bundle('station-clock-roof');
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Clock-Roof-Test.html'), roof);
  console.log('Wrote dist/Clock-Roof-Test.html (' + Buffer.byteLength(roof) + ' bytes)');
}

// For Sonny's phone. One file with the waiting room of the third scene.
if (require.main === module) {
  const waiting = bundle('station-waiting-room');
  fs.writeFileSync(path.join(root, 'dist', 'Waiting-Room-Test.html'), waiting);
  console.log('Wrote dist/Waiting-Room-Test.html (' + Buffer.byteLength(waiting) + ' bytes)');
}

// For Sonny's phone. One file with the whole fourth scene.
if (require.main === module) {
  const harbor = bundle('harbor');
  fs.writeFileSync(path.join(root, 'dist', 'Seaside-Harbor.html'), harbor);
  console.log('Wrote dist/Seaside-Harbor.html (' + Buffer.byteLength(harbor) + ' bytes)');
}

// For Sonny's phone. One file with the whole seventh scene.
if (require.main === module) {
  const library = bundle('acorn-library');
  fs.writeFileSync(path.join(root, 'dist', 'Acorn-Library.html'), library);
  console.log('Wrote dist/Acorn-Library.html (' + Buffer.byteLength(library) + ' bytes)');
}
module.exports = { bundle };
