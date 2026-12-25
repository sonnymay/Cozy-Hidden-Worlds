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
    stopRoom() { room.pause(); },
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
      else room.pause();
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
