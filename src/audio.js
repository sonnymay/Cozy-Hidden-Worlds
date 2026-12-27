// Tiny tactile sounds beneath the brighter prize chime. Render each once at
// a fixed sample rate so they also work in the single-file game.
function openingBuffer(context, kind) {
  const rate = 24000, buffer = context.createBuffer(1, rate * .18, rate);
  const samples = buffer.getChannelData(0);
  const wave = cycles => Math.sin(2 * Math.PI * cycles);
  // A soft attack and two short, uneven resonances for a wooden latch.
  function tap(t, hz) {
    if (t <= 0) return 0;
    return Math.min(1,t/.003) * Math.exp(-55*t) * (wave(hz*t) + .3*wave(2.7*hz*t));
  }
  let fast = 0, slow = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i/rate, u = i/(samples.length-1);
    if (kind === 'knock') {
      samples[i] = .068*tap(t,328) + .045*tap(t-.073,243);
    } else if (kind === 'rustle') {
      // Two sweeps of noise with the low rumble and sharp hiss filtered out.
      fast += .46*(Math.random()*2-1-fast);
      slow += .12*(fast-slow);
      samples[i] = .095*(fast-slow)*wave(u/2)*(.7+.3*wave(2*u));
    } else if (kind === 'pop') {
      // A lid releases with a quick upward chirp.
      samples[i] = .085*Math.min(1,t/.006)*Math.exp(-38*t)*wave(280*t+1650*t*t);
    }
    samples[i] *= Math.min(1,(1-u)*12);
  }
  return buffer;
}

// Only the active world's tracks are played. Room cues are short, never
// layered on top of one another and never restarted by a rapid second tap.
function createMixer(story, save, track, toggle) {
  const get = id => document.getElementById(id);
  const panel = get('mixer'), speaker = get('sound');
  const invite = get('invite'), probe = new Audio();
  probe.volume = .5;
  let fixedVolume = false;
  const tracks = [story.melody, ...(story.moreMusic || [])];
  const room = new Audio();
  const openings = new Map();
  let active, effectsGain;
  let index = 0, roomSource = '';
  track.preload = room.preload = 'none';
  track.loop = tracks.length === 1;
  track.onended = () => {
    if (!save.data.sound || document.hidden) return;
    index = (index + 1) % tracks.length;
    track.src = tracks[index];
    track.play().catch(() => {});
  };

  function mix() {
    track.volume = save.data.music / 100;
    room.volume = save.data.room / 100;
    track.muted = !save.data.music;
    room.muted = !save.data.room;
    if (effectsGain) effectsGain.gain.value = save.data.effects / 100;
  }
  function stopRoom() {
    room.pause();
    active?.stop();
    active = null;
  }
  function show(key, value) {
    get(key+'Value').textContent = fixedVolume && key!=='effects' ? (Number(value) ? 'On' : 'Off') : value+'%';
  }
  for (const key of ['music','room','effects']) {
    const input = get(key+'Level');
    input.value = String(save.data[key]);
    show(key,input.value);
    input.oninput = () => {
      save.update({[key]:Number(input.value)});
      show(key,input.value);
      mix();
    };
  }
  mix();
  // iPhones and iPads ignore the volume a page asks for and later report 1.
  // Turn the two recorded-sound sliders into honest on/off switches there.
  function checkVolume() {
    if (fixedVolume || probe.volume === .5) return;
    fixedVolume = true;
    get('volumeNote').hidden = false;
    for (const key of ['music','room']) {
      const input = get(key+'Level');
      input.step = '100';
      input.value = save.data[key] ? '100' : '0';
      show(key,input.value);
    }
  }
  get('roomRow').hidden = !story.roomAt;
  function setOpen(open) {
    if (open) { checkVolume(); endInvite(); }
    panel.hidden = !open;
    speaker.setAttribute('aria-expanded',String(open));
  }
  function close() {
    setOpen(false);
    speaker.focus({preventScroll:true});
  }
  function endInvite() {
    if (invite.hidden) return;
    invite.hidden = true;
    save.update({invited:true});
  }
  get('inviteYes').onclick = () => { endInvite(); toggle(); speaker.focus({preventScroll:true}); };
  get('inviteNo').onclick = endInvite;
  get('mixPower').onclick = toggle;
  get('mixClose').onclick = close;
  speaker.setAttribute('aria-controls','mixer');
  speaker.onclick = () => { toggle(); setOpen(true); };
  setOpen(false);
  document.addEventListener('pointerdown', event => {
    if (!panel.hidden && !panel.contains(event.target) && !speaker.contains(event.target)) setOpen(false);
  },true);
  document.addEventListener('focusin', event => {
    if (!panel.hidden && !panel.contains(event.target) && event.target!==speaker) setOpen(false);
  });
  return {
    get effects() { return save.data.effects / 100; },
    stopRoom,
    opening(context, kind) {
      if (!context || !save.data.sound || !this.effects || active) return;
      if (!effectsGain) {
        effectsGain = context.createGain();
        effectsGain.gain.value = this.effects;
        effectsGain.connect(context.destination);
      }
      if (!openings.has(kind)) openings.set(kind,openingBuffer(context,kind));
      const source = context.createBufferSource();
      source.buffer = openings.get(kind);
      source.connect(effectsGain);
      source.onended = () => { if (active === source) active = null; };
      source.start();
      active = source;
    },
    visit(x,y) {
      if (!save.data.sound || !save.data.room || !story.roomAt) return;
      const src = story.roomAt(x,y);
      if (!src || (src===roomSource && !room.paused)) return;
      roomSource = src;
      room.src = src;
      room.play().catch(() => {});
    },
    power(on) {
      if (on) endInvite();
      else stopRoom();
      get('mixPower').textContent = on ? 'Mute' : 'Turn on';
    },
    // Ask once, on a first visit. Playing on without an answer means no.
    invite() {
      if (save.data.invited || save.data.sound) return;
      invite.hidden = false;
    },
    endInvite,
    hide() { setOpen(false); },
    key(key) {
      if (key==='v') {
        if (panel.hidden) { setOpen(true); get('musicLevel').focus(); }
        else close();
        return true;
      }
      if (key==='escape' && !panel.hidden) { close(); return true; }
      return false;
    }
  };
}
