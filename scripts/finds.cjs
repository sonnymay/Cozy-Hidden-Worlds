// The finds check: npm run finds [world]
// Asks for the gold ring of every find that is a layer of its own, on a phone, the
// way a stuck player does. Then it counts how much of the picture can really be
// seen inside the ring, and taps it. Needs Playwright with Chromium. The game does not.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const enough = .6; // Of the painted pixels. A leaf or a wave may cover a little.

// Runs in the page. Paints the world with and without one layer, and compares.
function visible(id) {
  const item = story.finds.find(find => find.id===id), piece = story.pieces.find(piece => piece.finds?.some(find => find.id===id));
  const layer = layerSets[piece.layers].layers.find(one => one.id===item.layer), k = piece.scale||1, [w, h] = [Math.ceil(layer.width*k),Math.ceil(layer.height*k)];
  const x = (piece.x||0)+layer.x*k, y = (piece.y||0)+layer.y*k;
  const paint = keep => {
    const c = createCanvas(w,h).getContext('2d',{willReadFrequently: true}), draw = c.drawImage.bind(c);
    let seen = 0;
    c.drawImage = (...all) => {const own = all.length===5 && all[1]===layer.x && all[2]===layer.y && all[3]===layer.width && all[4]===layer.height;if (own) seen++;if (keep(own)) draw(...all)};
    c.translate(-x,-y);world.draw(c,now,state,{left: x, top: y, right: x+w, bottom: y+h, near: 1});
    return {seen, data: c.getImageData(0,0,w,h).data};
  };
  const all = paint(() => true), without = paint(own => !own), alone = paint(own => own);
  let shown = 0, total = 0;
  for (let i = 0; i < all.data.length; i += 4) {
    if (alone.data[i+3]<200) continue;
    total++;
    // Seen when the pixel is the find's own, and not the one that is there without it.
    const off = [0,1,2].reduce((sum, n) => sum+Math.abs(all.data[i+n]-alone.data[i+n]),0);
    if (off<24) shown++;
  }
  return total ? shown/total : 0;
}

async function main(folder) {
  const {chromium} = require('playwright'), {bundle} = require('./build.cjs');
  const file = path.join(root,'dist','finds-'+folder+'.html');
  fs.mkdirSync(path.dirname(file),{recursive: true});fs.writeFileSync(file,bundle(folder));
  const browser = await chromium.launch(), shots = [];
  const open = async options => {const page = await (await browser.newContext(options)).newPage();return page};
  const phone = {viewport: {width: 390, height: 664}, hasTouch: true, isMobile: true, deviceScaleFactor: 2};
  const first = await open(phone);
  await first.goto('file://'+file);await first.waitForFunction(() => document.getElementById('loading').hidden);
  const ids = await first.evaluate(() => story.finds.filter(item => item.layer && !item.cover).map(item => item.id));
  let bad = 0;
  const look = async id => {
    const page = await open(phone);
    await page.goto('file://'+file);await page.waitForFunction(() => document.getElementById('loading').hidden);
    const ask = () => page.evaluate(id => {endTour();findClue(story.finds.find(item => item.id===id),false)},id);
    await ask();await page.waitForTimeout(300);await ask();await page.waitForTimeout(4200);
    await page.addScriptTag({content: visible.toString()});
    const part = await page.evaluate(id => visible(id),id), picture = await page.screenshot();
    const at = await page.evaluate(id => {const item = story.finds.find(find => find.id===id), box = canvas.getBoundingClientRect(), p = screen(item.x,item.y);return [p.x+box.left,p.y+box.top]},id);
    await page.touchscreen.tap(...at);await page.waitForTimeout(500);
    const found = await page.evaluate(id => journal.data.found.includes(id),id), ok = part>=enough && found;
    await page.context().close();
    if (!ok) bad++;
    console.log((ok ? 'ok    ' : 'FIX   ')+id+': '+Math.round(100*part)+'% can be seen, a tap '+(found ? 'finds it' : 'does nothing'));
    shots.push({id, picture: picture.toString('base64'), ok});
  };
  for (let i = 0; i < ids.length; i += 5) await Promise.all(ids.slice(i,i+5).map(look));
  shots.sort((a, b) => ids.indexOf(a.id)-ids.indexOf(b.id));
  const sheet = await open({viewport: {width: 5*300, height: 400}});
  await sheet.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(5,300px);font:16px sans-serif">'+shots.map(({id, picture, ok}) =>
    `<figure style="margin:4px"><img width="292" src="data:image/png;base64,${picture}"><figcaption>${ok ? '✓' : '✗ FIX'} ${id}</figcaption></figure>`).join(''));
  await sheet.waitForTimeout(500);await sheet.screenshot({path: path.join(root,'dist','finds-'+folder+'.png'), fullPage: true});
  await browser.close();fs.unlinkSync(file);
  console.log(ids.length+' finds, '+bad+' to fix. Look at dist/finds-'+folder+'.png');
  process.exitCode = bad ? 1 : 0;
}

if (require.main===module) main(process.argv[2]||'harbor').catch(error => {console.error(error.message);process.exit(1)});
