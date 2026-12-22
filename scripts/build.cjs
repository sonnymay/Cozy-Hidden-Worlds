// Package local HTML, CSS, scripts and media for a single offline file.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const mime = { '.woff': 'font/woff', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };

function embed(file) {
  const data = fs.readFileSync(path.join(root, file)).toString('base64');
  return 'data:' + mime[path.extname(file)] + ';base64,' + data;
}

function bundle() {
  const shell = read('index.html');
  const css = read('src/styles.css').replace(/url\(\.\.\/(assets\/[\w/-]+\.woff)\)/g,
    (_, file) => 'url(' + embed(file) + ')');
  const scripts = shell.replace(/<script src="([\w/.-]+)"><\/script>/g, (_, file) => {
    const js = read(file).replace(/(['"])((?:scenes|assets)\/[\w/.-]+\.(?:mp3|webp))\1/g,
      (_, quote, file) => quote + embed(file) + quote);
    return '<script>\n' + js + '\n</script>';
  });
  const notices = ['Caveat', 'Nunito', 'Lucide']
    .map(name => read('licenses/' + name + '.txt')).join('\n');
  return scripts
    .replace('<link rel="stylesheet" href="src/styles.css">', () => '<style>\n' + css + '</style>')
    .replace('</body>', () => '<template id="notices"><pre>' +
      notices.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</pre></template>\n</body>');
}

if (require.main === module) {
  const html = bundle();
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'Cozy-Hidden-Worlds.html'), html);
  console.log('Wrote dist/Cozy-Hidden-Worlds.html (' + Buffer.byteLength(html) + ' bytes)');
}
module.exports = { bundle };
