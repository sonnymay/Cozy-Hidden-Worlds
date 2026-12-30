// Each world keeps its own progress. Settings and the lessons a player has already
// seen are shared, so the next world opens the way the last one was left. Only
// save decisions and unlocks, never animation timers, camera coordinates,
// downloaded images or audio.
function openSave(story, others = []) {
  const slot = id => 'cozy-hidden-worlds:v1:' + id;
  const key = slot(story.id), sharedKey = 'cozy-hidden-worlds:settings:v1';
  const unavailable = 'Saving is unavailable. New progress lasts only until you reload.';
  let storage, notice = '', raw;
  try {
    storage = window.localStorage;
    raw = storage.getItem(key);
  } catch {
    storage = null;
    notice = unavailable;
  }

  function parse(text) {
    try {
      const value = JSON.parse(text);
      return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
    } catch { return null; }
  }
  const saved = raw == null ? null : parse(raw);
  if (raw != null && !saved) notice = 'Couldn’t read this save. Starting a new visit.';

  // Settings used to live inside each world's save. Until the shared slot exists,
  // read them from this world, or from the first other world that has them.
  function findSettings() {
    if (!storage) return null;
    try {
      const shared = parse(storage.getItem(sharedKey));
      if (shared) return shared;
      if (saved) return saved;
      for (const {id} of others) {
        const old = parse(storage.getItem(slot(id)));
        if (old) return old;
      }
    } catch { /* Defaults are fine. */ }
    return null;
  }
  const kept = findSettings();
  const last = story.tasks.length;
  const step = saved?.stage;
  const found = story.finds.map(item => item.id).filter(id =>
    Array.isArray(saved?.found) && saved.found.includes(id));
  const level = (value, fallback) =>
    Number.isInteger(value) && value >= 0 && value <= 100 ? value : fallback;
  // The recordings became quieter so phones that ignore page volume start softly.
  // Raise levels saved before that change to keep them as loud as they were.
  const older = kept && kept.invited === undefined;
  const loudness = (value, fallback, quieter) => value === undefined || !older ? level(value,fallback)
    : Math.min(100,Math.round(level(value,fallback*quieter)/quieter));
function seedHash(seed, str) {
  let h = (seed + 3) ^ 0x12345678;
  for (let i = 0; i < (str || '').length; i++) h = Math.imul(h ^ str.charCodeAt(i), 2654435761);
  return (h ^ (h >>> 16)) >>> 0;
}

  const querySeed = typeof window !== 'undefined' && window.location?.search ?
    Number(new URLSearchParams(window.location.search).get('seed')) : NaN;
  const seed = Number.isInteger(saved?.seed) ? saved.seed : (Number.isInteger(querySeed) && querySeed >= 0 ? querySeed : 0);
  const replays = Number.isInteger(saved?.replays) ? saved.replays : 0;
  const data = {
    stage: Number.isInteger(step) && step >= 0 && step <= last ? step : 0,
    found,
    opened: story.finds.filter(item => item.cover && !found.includes(item.id) &&
      Array.isArray(saved?.opened) && saved.opened.includes(item.id)).map(item=>item.id),
    postcard: saved?.postcard === true || step === last,
    // Treasures on no list. Only worlds that have one save them.
    ...(story.surprises?.some(item => item.keep) && {secrets: story.surprises.map(item => item.id).filter(id =>
      Array.isArray(saved?.secrets) && saved.secrets.includes(id))}),
    group: !!story.groupPhoto && (saved?.group === true || found.length === story.finds.length),
    replays,
    seed
  };
  const settings = {
    folded: kept?.folded === true,
    paused: kept?.paused === true,
    sound: kept?.sound === true,
    invited: kept?.invited === true,
    taught: ['clue','ring','goal'].filter(id => Array.isArray(kept?.taught) && kept.taught.includes(id)),
    music: loudness(kept?.music, 80, .42),
    room: loudness(kept?.room, 80, .6),
    effects: level(kept?.effects, 75)
  };
  const pick = names => JSON.stringify(Object.fromEntries(names.filter(name => (name !== 'replays' && name !== 'seed') || data[name] > 0).map(name => [name,data[name]])));
  const progressKeys = Object.keys(data), settingKeys = Object.keys(settings);
  Object.assign(data, settings);

  const save = {data, notice, update};
  function update(changes) {
    Object.assign(data, changes);
    // The last tap earns the postcard even if the page closes during delivery.
    if (data.stage === last) data.postcard = true;
    if (story.groupPhoto && data.found.length === story.finds.length) data.group = true;
    if (!storage) return;
    try {
      // Settings go first. The old copy is only dropped once they are safe.
      storage.setItem(sharedKey, pick(settingKeys));
      storage.setItem(key, pick(progressKeys));
    } catch {
      storage = null;
      save.notice = unavailable;
    }
  }

  return save;
}
