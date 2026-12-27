// The pink check: npm run pink [world]
// Puts every guest of a data scene on bright pink, at both ends of every movement.
// Pink that shows inside a guest is a hole: something was cut out of the body and
// nothing was painted behind it. Needs Playwright with Chromium. The game does not.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

// rest and pose are RGBA pixels of the same size. A hole was painted at rest, is
// empty now, and is closed in by the guest or lies right at a joint. Air between
// an arm and a body was already air at rest, so it does not count.
function holes(rest, pose, w, h, joints = []) {
  const n = w*h, empty = i => pose[4*i+3] < 60, outside = new Uint8Array(n), line = [];
  const reach = i => {if (!outside[i] && empty(i)) {outside[i] = 1;line.push(i)}};
  for (let x = 0; x < w; x++) {reach(x);reach(n-w+x)}
  for (let y = 0; y < h; y++) {reach(y*w);reach(y*w+w-1)}
  while (line.length) {
    const i = line.pop(), x = i%w;
    if (x) reach(i-1);
    if (x < w-1) reach(i+1);
    if (i >= w) reach(i-w);
    if (i < n-w) reach(i+w);
  }
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (!empty(i) || rest[4*i+3] < 200) continue;
    if (!outside[i] || joints.some(([x, y, r]) => Math.hypot(i%w-x, Math.floor(i/w)-y) < r*.6)) count++;
  }
  return count;
}
const allowed = 12; // A few soft edge pixels are not a hole.

// Runs in the page. Draws one guest in every pose and counts the holes.
async function inspect(id, allowed) {
  const data = story.pieces.find(piece => piece.characters.some(item => item.id === id)), who = data.characters.find(item => item.id === id);
  const [x, y] = world.center([id]);
  if (world.ready) await world.ready({left: x-20, right: x+20, top: y-20, bottom: y+20});
  // Something on a string is no part of the body. Without it, nothing can hide behind it.
  for (const id of who.hangs||[]) who.layers.splice(who.layers.indexOf(id),1);
  const layers = layerSets[data.layers].layers.filter(layer => who.layers.includes(layer.id)), pad = 70;
  const left = Math.min(...layers.map(l => l.x))-pad, top = Math.min(...layers.map(l => l.y))-pad;
  const w = Math.ceil(Math.max(...layers.map(l => l.x+l.width))+pad-left), h = Math.ceil(Math.max(...layers.map(l => l.y+l.height))+pad-top);
  const bends = (data.bends||[]).filter(bend => who.layers.includes(bend.layer)), poses = [{name: 'rest'}];
  const rocks = (data.idle||[]).some(idle => idle.sway && layers.some(layer => idle.layers ? idle.layers.includes(layer.id) : !(idle.except||[]).includes(layer.id)));
  if (bends.length || rocks) for (const swing of [-1,1]) poses.push({name: 'limbs '+(swing < 0 ? 'back' : 'forward'), swing});
  for (const [move, {length, steps}] of Object.entries(data.moves)) if (steps.some(step => step.layers.some(layer => who.layers.includes(layer))))
    for (let k = 1; k < 10; k++) poses.push({name: move+' '+k*10+'%', move, at: length*k/10});
  // What they do again and again, together with both ends of their soft limbs.
  if (who.habit) for (let k = 1; k < 40; k++) for (const swing of bends.length ? [-1,0,1] : [0]) {
    const at = who.habit.every*k/40;
    if (who.habit.steps.some(step => at > step.at && at < step.at+step.for)) poses.push({name: 'habit '+at.toFixed(1)+' s', move: 'habit', at, swing});
  }
  const paint = pose => {
    const picture = createCanvas(w,h), c = picture.getContext('2d',{willReadFrequently: true});
    c.translate(-left,-top);world.portrait(c,id,pose);
    return {picture, pixels: c.getImageData(0,0,w,h).data};
  };
  // A guest who leans takes the air between their legs along. So every pose is held
  // against the whole guest at rest, moved the way the body moves.
  const body = layers.filter(l => l.visible!==false && !bends.some(b => b.layer===l.id)).sort((a, b) => b.width*b.height-a.width*a.height)
    .find(l => !(data.idle||[]).some(idle => idle.sway && idle.layers?.includes(l.id))) || layers[0];
  const result = [];
  for (const pose of poses) {
    const {picture, pixels} = paint(pose);
    const count = holes(paint({...pose, whole: body.id}).pixels,pixels,w,h,pose.swing ? bends.map(b => [b.pivot[0]-left,b.pivot[1]-top,b.joint]) : []);
    const pink = createCanvas(w,h), c = pink.getContext('2d');
    c.fillStyle = '#ff2fc4';c.fillRect(0,0,w,h);c.drawImage(picture,0,0);
    result.push({name: pose.name, count, ok: count <= allowed, pink});
  }
  return result;
}

async function main(folder) {
  const {chromium} = require('playwright'), {bundle} = require('./build.cjs');
  const file = path.join(root, 'dist', 'pink-'+folder+'.html');
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, bundle(folder));
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.goto('file://'+file);
  await page.waitForFunction(() => document.getElementById('loading').hidden);
  await page.addScriptTag({content: holes+'\n'+inspect});
  // One sheet to look at, with every guest in every pose.
  const report = await page.evaluate(async allowed => {
    requestAnimationFrame = () => 0; // Stop the game, and let its last frame pass.
    await new Promise(done => setTimeout(done,100));
    if (!world.portrait) return {guests: 0, poses: 0, bad: ['this world is not built from data']};
    const rows = [], bad = [];
    for (const [id] of stars) {
      const list = await inspect(id,allowed);rows.push(list);
      for (const pose of list) if (!pose.ok) bad.push(id+', '+pose.name+': '+pose.count+' pink pixels inside');
    }
    const some = rows.map(list => list.slice(0,3)), size = 130, across = 12, all = some.flat();
    const sheet = createCanvas(across*size,Math.ceil(all.length/across)*size), c = sheet.getContext('2d');
    all.forEach(({pink}, i) => {const k = size/Math.max(pink.width,pink.height);c.drawImage(pink,i%across*size,Math.floor(i/across)*size,pink.width*k,pink.height*k)});
    return {guests: rows.length, poses: rows.flat().length, bad, sheet: sheet.toDataURL('image/png')};
  }, allowed);
  await browser.close();fs.unlinkSync(file);
  if (report.sheet) fs.writeFileSync(path.join(root, 'dist', 'pink-'+folder+'.png'), Buffer.from(report.sheet.split(',')[1], 'base64'));
  for (const line of report.bad) console.log('FIX   ' + line);
  console.log(report.guests+' guests in '+report.poses+' poses: '+(report.bad.length ? report.bad.length+' to fix' : 'no pink inside anybody')+'. Look at dist/pink-'+folder+'.png');
  process.exitCode = report.bad.length ? 1 : 0;
}
if (require.main === module) main(process.argv[2]||'test-corner');
module.exports = {holes, allowed};
