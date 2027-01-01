const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, memory, deliver, replay} = require('./harness.cjs');

function hear(g, id) {
  const [,x,y] = g.run(`stars.find(s=>s[0]==='${id}')`);
  g.tap(x,y);
  assert.equal(g.ui.bubble.hidden, false, id);
  assert.equal(g.ui.status.textContent, g.ui.bubbleText.textContent, id);
  return g.ui.bubbleText.textContent;
}

test('each gift gets a short follow-up from its guest without a second pickup', async () => {
  const g = await start({reduced:true});
  // The sock already has its own flight and two speakers in hotel.test.cjs.
  const topics = {
    camera:/photo/, teddy:/scarf/, letter:/letter/, yarn:/mittens/, star:/five mittens/,
    bee:/bee/, moon:/moon/, shell:/shell/, key:/key/, quill:/quill/, roll:/roll/,
    butterfly:/butterfly/, macaron:/macaron/, tea:/tea/
  };
  let count = 0;
  for (const {id,x,y,reaction,exchange} of g.run('story.finds')) {
    if (id==='sock') continue;
    g.tap(x,y);
    assert.equal(g.ui.bubbleText.textContent, exchange.thanks, id);
    const words = hear(g,reaction);
    assert.match(words,topics[id],id);
    assert.notEqual(words,exchange.thanks,id);
    assert.ok(words.length<=36,id);
    assert.equal(g.ui.findCount.textContent, ++count+' / 15');
  }
  assert.equal(g.run('state.stage'),0);
});

test('a new delivery changes the next greeting only once it has arrived', async () => {
  const g = await start();
  g.tap(804,283);
  g.frames(24);
  assert.equal(g.run("world.exchangeStage('yarn')"),'playing');
  assert.match(hear(g,'kittens'),/jumps/);
  g.frames(90);
  assert.match(hear(g,'kittens'),/tails/);
  assert.match(hear(g,'kittens'),/Boing/);
  g.tap(1177,256);
  g.frames(105);
  assert.match(hear(g,'kittens'),/five mittens/);
  assert.match(hear(g,'kittens'),/Boing/);
  g.frames(78);
  assert.match(g.ui.bubbleText.textContent,/strawberries/);
});

test('star first, a riddle, both gifts, breakfast, reload and a fresh visit', async () => {
  const storage = memory();
  const g = await start({storage,reduced:true});
  g.tap(1177,256);
  assert.match(hear(g,'kittens'),/bedtime/);
  const yarn = g.run("story.finds.findIndex(f=>f.id==='yarn')");
  g.ui.findNext.onclick();
  assert.equal(g.ui.findItems.children[yarn].hidden,false);
  g.ui.findItems.children[yarn].onclick();
  assert.match(hear(g,'kittens'),/under the fruit/);
  g.tap(804,283);
  assert.match(hear(g,'kittens'),/five mittens/);
  deliver(g);
  g.frames(40);
  g.ui.explore.onclick();
  assert.match(hear(g,'kittens'),/jam on five mittens/);
  const back = await start({storage,offline:true});
  assert.match(hear(back,'kittens'),/jam on five mittens/);
  assert.equal(back.ui.findCount.textContent,'2 / 15');
  back.ui.tag.onclick();
  replay(back);
  assert.match(hear(back,'kittens'),/jumps/);
  assert.equal(back.ui.findCount.textContent,'0 / 15');
});

test('after breakfast the clock remembers the moon and the bed still opens the postcard', async () => {
  const g = await start({storage:memory('{"stage":4}'),reduced:true});
  assert.match(hear(g,'clock'),/time for tea/);
  g.tap(97,390);
  assert.match(hear(g,'clock'),/moon/);
  g.tap(154,463);
  assert.equal(g.run('inCard'),true);
});
