// Local playtest server. Only the game and its assets are served. With --corner it
// also serves the builder's test corner, at ?world=test-corner.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {withCorner} = require('./worlds.cjs');
const testing = process.argv.includes('--corner');
const root = path.resolve(__dirname, '..');
const option = (key, fallback) => {
  const i = process.argv.indexOf(key);
  return i === -1 ? fallback : process.argv[i+1];
};
const host = option('--host', '127.0.0.1');
const port = Number(option('--port', 4173));
const types = {
  '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html',
  '.woff': 'font/woff', '.webp': 'image/webp', '.mp3': 'audio/mpeg'
};

http.createServer((req,res) => {
  const url = (req.url || '/').split('?')[0];
  const file = url === '/' ? 'index.html' : url.slice(1);
  const allowed = file === 'index.html' || (testing && /^tests\/fixtures\/test-corner\/[\w-]+\.(js|webp)$/.test(file)) || /^(src|assets|scenes)\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(file);
  const mime = types[path.extname(file)];
  if (file === 'favicon.ico') return res.writeHead(204).end();
  if (!allowed || !mime) return res.writeHead(404).end();
  fs.readFile(path.join(root,file), (error, data) => {
    if (error) return res.writeHead(404).end();
    if (testing && file === 'index.html') data = Buffer.from(withCorner(data.toString()));
    res.writeHead(200, { 'Content-Type': mime, 'Content-Length': data.length, 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(port, host, () => console.log('Cozy Hidden Worlds · http://' + host + ':' + port + (testing ? '/?world=test-corner' : '')));
