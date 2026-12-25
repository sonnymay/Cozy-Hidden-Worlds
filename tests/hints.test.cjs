const {test} = require('node:test');
const assert = require('node:assert/strict');
const {start, targets} = require('./harness.cjs');

test('two hints bring every breakfast target into reach on a phone, even above the checklist', async () => {
  const g = await start({width:390, height:844, reduced:true, offline:true});
  // Reserve the real height of a bottom checklist and home indicator.
  g.ui.finds.getBoundingClientRect = () => ({left:58, right:332, top:752, bottom:810});
  const rings = [];
  g.ui.game.getContext().arc = (x,y,r) => rings.push([x,y,r]);
  for (const [step,[wx,wy]] of targets.entries()) {
    const before = g.run('JSON.stringify(cam)');
    g.ui.tag.onclick();
    assert.equal(g.run('JSON.stringify(cam)'),before);
    assert.equal(/Ask again/.test(g.ui.status.textContent),step===0,'the second tap is explained once');
    g.ui.hint.onclick();
    assert.equal(g.run('state.stage'),step);
    assert.equal(g.run('JSON.stringify(cam)'),g.run('JSON.stringify(goal)'));
    const {x,y} = g.run('screen('+wx+','+wy+')');
    assert.ok(x>35 && x<355 && y>70 && y<752);
    assert.equal(g.ui.status.classList.contains('top'),y>844*.55);
    g.frames(2);
    const first = rings.at(-1);
    assert.deepEqual(first.slice(0,2),[wx,wy]);
    assert.ok(y+(first[2]+4)*g.run('cam.s') < 752,'whole ring clears the panel');
    g.frames(10);
    assert.deepEqual(rings.at(-1),first,'reduced motion keeps the ring still');
    g.tap(x,y);
    assert.equal(g.run('state.stage'),step+1);
  }
});

test('a light tap during a pan lets the hint finish, a real drag takes control', async () => {
  for (const optional of [true,false]) {
    const g = await start({width:390, height:844});
    g.drag(60,400,650,400);
    const hint = optional ? g.ui.findItems.children[1] : g.ui.hint;
    hint.onclick(); hint.onclick();
    const finish = g.run('goal.x');
    g.frames(1);
    assert.ok(Math.abs(g.run('cam.x')-finish)>100);
    g.tap(25,12);
    g.frames(25);
    assert.ok(Math.abs(g.run('cam.x')-finish)<1);
    assert.equal(g.run('state.stage'),0);
    assert.equal(g.ui.findCount.textContent,'0 / 15');
    g.drag(60,400,650,400);
    hint.onclick(); hint.onclick();
    g.frames(2);
    g.drag(130,300,220,300);
    const dragged = g.run('cam.x');
    g.frames(25);
    assert.equal(g.run('cam.x'),dragged);
    assert.ok(Math.abs(dragged-finish)>50);
  }
});

test('pinching follows a moving midpoint and lifting both fingers never taps',async () => {
  const g = await start();
  const finger = (type,id,x,y) => g.handlers[type]({...g.point(x,y),pointerId:id,type});
  finger('pointerdown',1,650,512);
  finger('pointerdown',2,886,512);
  finger('pointermove',1,610,480);
  finger('pointermove',2,1000,480);
  const p = g.run('screen(768,512)');
  assert.ok(Math.abs(p.x-805)<.01 && Math.abs(p.y-480)<.01);
  assert.ok(g.run('cam.s')>1.5);
  finger('pointerup',1,610,480);
  finger('pointerup',2,1000,480);
  assert.equal(g.ui.findCount.textContent,'0 / 15');
  assert.equal(g.run('state.stage'),0);
  assert.equal(g.run('points.size'),0);
});
