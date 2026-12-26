// Movement, worked out from the time alone, so it never drifts or piles up.
const marketLife = (() => {
  const {PI, sin, cos, abs, min, max, exp} = Math;
  const clamp = n => min(1,max(0,n)), ease = n => {const u = clamp(n);return u*u*(3-2*u)};
  const arc = u => 4*u*(1-u);

  // What a body does all day. dy is in hundredths of the guest's height, turn
  // and lean in radians, tall and wide stretch and squash from the feet.
  const acts = {
    walk(t) {const s = sin(5*t);return {dy: -6.5*abs(s), turn: .06*s, lean: .035*s, tall: 1+.03*abs(s)}},
    hop(t) {
      const u = (t/1.5)%1;
      if (u<.14) {const k = sin(PI*u/.14/2);return {tall: 1-.1*k, wide: 1+.07*k}}
      if (u<.5) {const v = (u-.14)/.36;return {dy: -17*arc(v), tall: .9+.2*sin(PI*min(1,v*1.6)/1.6), turn: .05*sin(2*PI*v)}}
      if (u<.7) {const v = (u-.5)/.2;return {tall: 1-.12*sin(PI*v), wide: 1+.09*sin(PI*v)}}
      return {turn: .02*sin(PI*(u-.7)/.3)};
    },
    beat(t) {const s = abs(sin(3.3*t));return {dy: -4.5*s, tall: .94+.1*s, wide: 1.03-.05*s, turn: .035*sin(3.3*t)}},
    sway(t) {return {turn: .05*sin(1.9*t), lean: .06*sin(1.9*t-.6), tall: 1+.022*sin(3.8*t)}},
    pull(t) {const s = sin(2.4*t), k = max(0,s);return {turn: -.09*k+.02, lean: .1*k, tall: 1-.05*k, wide: 1+.03*k}},
    doze(t) {const s = sin(1.7*t);return {tall: 1+.055*s, wide: 1-.022*s}},
    slow(t) {return {turn: .07*sin(.9*t), lean: .05*sin(.9*t-.5), tall: 1+.015*sin(1.8*t)}},
    fly(t) {return {dy: -5*sin(3*t), turn: .06*sin(1.5*t)}}
  };

  // A tap, a present, or a wave of cheering. u runs from 0 to 1.
  function jump(u, big = 1) {
    if (!(u>0 && u<1)) return null;
    const v = (2*u)%1, fade = u<.5 ? 1 : .45;
    return {dy: -26*big*arc(v)*fade, turn: .13*sin(5*PI*u)*(1-u), tall: 1+.1*sin(2*PI*v)*fade, wide: 1-.07*sin(2*PI*v)*fade};
  }

  // Two boats drift together, touch at s = 0, and rock apart.
  function bump(s, lead) {
    if (s<-lead) return {push: 0, rock: 0};
    if (s<0) return {push: ease(1+s/lead), rock: 0};
    return {push: exp(-2.1*s), rock: exp(-1.9*s)*sin(9*s)};
  }

  // Out, turn round, and home again.
  function stroll(t, [x, y, x2, y2, time]) {
    const u = (t/time)%1, out = u<.44 ? ease(u/.44) : u<.5 ? 1 : u<.94 ? 1-ease((u-.5)/.44) : 0;
    return {dx: x+(x2-x)*out, dy: y+(y2-y)*out, back: u>=.47 && u<.97, resting: (u>=.44 && u<.5) || u>=.94};
  }

  // The kingfisher leaves the parasol, circles over the canal and comes back.
  function flight(u) {
    const a = 2*PI*ease(u);
    return {dx: 250*(1-cos(a)), dy: -105*sin(a)+34*(1-cos(a)), right: sin(a)>0};
  }
  return {acts, jump, bump, stroll, flight, ease, clamp, arc};
})();
