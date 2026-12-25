// Keep each scene in its own versioned slot. Only save decisions and unlocks,
// never animation timers, camera coordinates, downloaded images or audio.
function openSave(story) {
  const key = 'cozy-hidden-worlds:v1:' + story.id;
  const unavailable = 'Saving is unavailable. New progress lasts only until you reload.';
  let storage, notice = '', raw;
  try {
    storage = window.localStorage;
    raw = storage.getItem(key);
  } catch {
    storage = null;
    notice = unavailable;
  }

  let saved;
  if (raw != null) {
    try { saved = JSON.parse(raw); } catch { /* Start fresh below. */ }
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      saved = null;
      notice = 'Couldn’t read this save. Starting a new visit.';
    }
  }
  const last = story.tasks.length;
  const step = saved?.stage;
  const found = story.finds.map(item => item.id).filter(id =>
    Array.isArray(saved?.found) && saved.found.includes(id));
  const level = (value, fallback) =>
    Number.isInteger(value) && value >= 0 && value <= 100 ? value : fallback;
  // The recordings became quieter so phones that ignore page volume start softly.
  // Raise levels saved before that change to keep them as loud as they were.
  const older = saved && saved.invited === undefined;
  const loudness = (value, fallback, quieter) => value === undefined || !older ? level(value,fallback)
    : Math.min(100,Math.round(level(value,fallback*quieter)/quieter));
  const data = {
    stage: Number.isInteger(step) && step >= 0 && step <= last ? step : 0,
    found,
    opened: story.finds.filter(item => item.cover && !found.includes(item.id) &&
      Array.isArray(saved?.opened) && saved.opened.includes(item.id)).map(item=>item.id),
    postcard: saved?.postcard === true || step === last,
    group: !!story.groupPhoto && (saved?.group === true || found.length === story.finds.length),
    folded: saved?.folded === true,
    paused: saved?.paused === true,
    sound: saved?.sound === true,
    invited: saved?.invited === true,
    taught: ['clue','ring','goal'].filter(id => Array.isArray(saved?.taught) && saved.taught.includes(id)),
    music: loudness(saved?.music, 80, .42),
    room: loudness(saved?.room, 80, .6),
    effects: level(saved?.effects, 75)
  };

  const save = {data, notice, update};
  function update(changes) {
    Object.assign(data, changes);
    // The last tap earns the postcard even if the page closes during delivery.
    if (data.stage === last) data.postcard = true;
    if (story.groupPhoto && data.found.length === story.finds.length) data.group = true;
    if (!storage) return;
    try {
      storage.setItem(key, JSON.stringify(data));
    } catch {
      storage = null;
      save.notice = unavailable;
    }
  }

  return save;
}
