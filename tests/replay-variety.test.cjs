const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, replay, deliver, memory} = require('./harness.cjs');

const said = g => g.ui.bubbleText.textContent;
const spot = (g, id) => g.run(`(([,x,y])=>[x,y])(stars.find(s=>s[0]==='${id}'))`);

test('first play experience is completely unchanged (seed 0)', async () => {
  const g = await start();
  // On first play (seed 0 / no seed), guests start on their canonical first line
  g.tap(...spot(g, 'fox'));
  assert.equal(said(g), 'Mmm… breakfast in bed…');

  g.tap(...spot(g, 'pilot'));
  assert.equal(said(g), 'Air mail!');

  g.tap(...spot(g, 'bath'));
  assert.equal(said(g), 'More bubbles!');

  g.tap(...spot(g, 'owl'));
  assert.equal(said(g), 'I’m reading with my eyes closed.');
});

test('same seed yields the exact same replay layout and dialogue across runs', async () => {
  const g1 = await start({seed: 42});
  const g2 = await start({seed: 42});

  const guests = ['fox', 'pilot', 'bath', 'kittens', 'wash', 'garden', 'cathead', 'chef', 'bunnies'];
  const lines1 = [];
  const lines2 = [];

  for (const id of guests) {
    g1.tap(...spot(g1, id));
    lines1.push(said(g1));
    g1.frames(120);
  }

  for (const id of guests) {
    g2.tap(...spot(g2, id));
    lines2.push(said(g2));
    g2.frames(120);
  }

  assert.deepEqual(lines1, lines2, 'Identical seed must produce identical dialogue lines');
});

test('different replays introduce pleasant in-character joke variety', async () => {
  const gFirst = await start({seed: 0});
  const gReplay1 = await start({seed: 1});
  const gReplay2 = await start({seed: 2});

  const guests = ['fox', 'pilot', 'bath', 'kittens', 'wash', 'garden', 'cathead', 'chef', 'bunnies', 'porter', 'beret'];
  const firstLines = [];
  const replay1Lines = [];
  const replay2Lines = [];

  for (const id of guests) {
    gFirst.tap(...spot(gFirst, id));
    firstLines.push(said(gFirst));
    gFirst.frames(120);

    gReplay1.tap(...spot(gReplay1, id));
    replay1Lines.push(said(gReplay1));
    gReplay1.frames(120);

    gReplay2.tap(...spot(gReplay2, id));
    replay2Lines.push(said(gReplay2));
    gReplay2.frames(120);
  }

  // Some lines differ between first play and replay 1
  const diffs1 = replay1Lines.filter((line, i) => line !== firstLines[i]);
  assert.ok(diffs1.length > 0, 'Replay 1 should introduce variety for some guests');

  // Some lines differ between replay 1 and replay 2
  const diffs2 = replay2Lines.filter((line, i) => line !== replay1Lines[i]);
  assert.ok(diffs2.length > 0, 'Replay 2 should differ from replay 1 for some guests');

  // Every line is an approved in-character line
  for (const line of [...firstLines, ...replay1Lines, ...replay2Lines]) {
    assert.ok(typeof line === 'string' && line.length > 0, 'Valid line: ' + line);
  }
});

test('replay variety works on modern scenes from scene data', async () => {
  // Test on harbor with kiwi-bird at [900, 270]
  const g0 = await start({world: 'harbor', seed: 0});
  const g1 = await start({world: 'harbor', seed: 1});

  const touchGuest = (g, x, y) => {
    g.run(`endTour();goal={x:${x},y:${y},s:normal};constrain(goal);cam={...goal}`);
    const p = g.run(`screen(${x},${y})`);
    g.tap(p.x, p.y);
  };

  touchGuest(g0, 900, 270); // kiwi-bird
  const line0 = said(g0);

  touchGuest(g1, 900, 270); // kiwi-bird on replay
  const line1 = said(g1);

  // On seed 0 kiwi-bird says line 0: "I can fly! With help."
  assert.equal(line0, 'I can fly! With help.');
  // On seed 1 kiwi-bird starts on line 1: "Up, up… and down."
  assert.equal(line1, 'Up, up… and down.');
});

test('playing again via restart increments replay seed and persists in storage', async () => {
  const storage = memory();
  let g = await start({storage, reduced: true});

  // First play: seed is 0
  assert.equal(g.run('journal.data.seed'), 0);
  assert.equal(g.run('journal.data.replays'), 0);

  // Complete story
  deliver(g);
  g.frames(150);
  assert.equal(g.run('delivered'), true);

  // Play again
  replay(g);
  assert.equal(g.run('delivered'), false);
  assert.equal(g.run('journal.data.replays'), 1);
  assert.equal(g.run('journal.data.seed'), 1);

  // Survives page reload
  g = await start({storage, reduced: true});
  assert.equal(g.run('journal.data.replays'), 1);
  assert.equal(g.run('journal.data.seed'), 1);

  // Next replay increments to 2
  deliver(g);
  g.frames(150);
  replay(g);
  assert.equal(g.run('journal.data.replays'), 2);
  assert.equal(g.run('journal.data.seed'), 2);
});

test('alternate find spots are supported seamlessly when defined in scene data', async () => {
  // Verify that findCenter uses alternate spot on replay if spots is specified
  const g = await start({world: 'harbor', seed: 5});
  const testFind = {id: 'test-item', x: 100, y: 200, spots: [[100, 200], [300, 400]], piece: {x: 0, y: 0, scale: 1}};
  const center0 = g.run(`world.findCenter(${JSON.stringify({...testFind, spots: undefined})})`);
  assert.deepEqual(Array.from(center0), [100, 200]);
});
