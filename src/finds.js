// Optional picture checklist. The story controls when the panel is available.
// The panel never advances the main quest or awards an item for requesting a hint.
function createFinds(items, world, requestClue, save) {
  const panel = document.getElementById('finds');
  const toggle = document.getElementById('findToggle');
  const list = document.getElementById('findItems');
  const count = document.getElementById('findCount');
  const title = document.getElementById('findTitle');
  const found = new Set(save.data.found);
  const buttons = new Map();
  const next = document.getElementById('findNext');
  const pageSize = 3, pages = Math.ceil(items.length / pageSize);
  let page = 0, remaining = [], activePages = 1;

  function showPage(index) {
    // Pack the remaining pictures together without reordering the buttons.
    // Keep the original page numbers for progress, skipping completed groups.
    page = Math.min(index, activePages - 1);
    const number = pages - activePages + page + 1;
    const first = page * pageSize;
    const visible = remaining.length ? remaining.slice(first,first+pageSize) : items.slice(-pageSize);
    for (const item of items) buttons.get(item.id).hidden = !visible.includes(item);
    next.hidden = activePages < 2 || list.hidden;
    next.title = 'Next missing pictures · Page '+number+' of '+pages;
    next.setAttribute('aria-label',next.title);
    document.getElementById('findPage').textContent = number+'/'+pages;
  }
  next.onclick = () => showPage((page+1)%activePages);

  document.getElementById('flyerCheck').innerHTML = icons.Check;
  document.getElementById('findChevron').innerHTML = icons.ChevronLeft;
  list.hidden = save.data.folded;
  toggle.setAttribute('aria-expanded', String(!list.hidden));
  toggle.onclick = () => {
    list.hidden = !list.hidden;
    toggle.setAttribute('aria-expanded', String(!list.hidden));
    save.update({folded:list.hidden});
    showPage(page);
  };

  for (const item of items) {
    const button = document.createElement('button');
    const picture = document.createElement('canvas');
    const check = document.createElement('span');
    button.type = 'button';
    picture.width = picture.height = 88;
    picture.setAttribute('aria-hidden','true');
    world.icon(picture.getContext('2d'),item.sprite,44,44,76);
    check.innerHTML = icons.Check;
    check.setAttribute('aria-hidden','true');
    button.append(picture,check);
    button.onclick = () => {
      if (!panel.hidden && !list.hidden) requestClue(item,found.has(item.id));
    };
    buttons.set(item.id,button);
    list.append(button);
  }

  function refresh() {
    remaining = items.filter(item => !found.has(item.id));
    activePages = Math.max(1, Math.ceil(remaining.length / pageSize));
    const complete = remaining.length === 0;
    title.textContent = complete ? 'All found!' : 'Little finds';
    count.textContent = found.size + ' / ' + items.length;
    panel.classList.toggle('complete',complete);
    for (const item of items) {
      const button = buttons.get(item.id);
      const done = found.has(item.id);
      button.classList.toggle('found',done);
      button.title = item.name + (done ? ' · Found' : ' · Tap for a hint');
      button.setAttribute('aria-label',button.title);
    }
  }

  refresh();
  showPage(page);

  // A round sticker of the find flies to the list and gets a check mark. Its
  // resting place is the list itself, so without motion it simply appears there.
  const flyer = document.getElementById('flyer');
  let landed = 0;
  return {
    fly(item, from, still, time) {
      const frame = document.getElementById('frame').getBoundingClientRect();
      const spot = toggle.getBoundingClientRect();
      const x = spot.left-frame.left+spot.width/2, y = spot.top-frame.top+spot.height/2;
      const picture = document.getElementById('flyerPicture').getContext('2d');
      picture.clearRect(0,0,88,88);
      world.icon(picture,item.sprite,44,44,76);
      flyer.classList.remove('fly');panel.classList.remove('bump');
      flyer.setAttribute('style',`left:${x}px;top:${y}px;--dx:${from.x-x}px;--dy:${from.y-y}px`);
      flyer.hidden = false;
      landed = time+1.7;
      if (still) return;
      void flyer.offsetWidth;
      flyer.classList.add('fly');panel.classList.add('bump');
    },
    settle(time) {
      if (flyer.hidden || time<landed) return;
      flyer.hidden = true;
      panel.classList.remove('bump');
    },
    collect(item) {
      if (found.has(item.id)) return false;
      found.add(item.id);
      save.update({found:[...found], opened:save.data.opened.filter(id=>id!==item.id)});
      refresh();
      showPage(page);
      return true;
    },
    get firstMissing() {return remaining[0];},
    get missing() {return remaining.length;},
    get complete() {return found.size === items.length;},
    set hidden(value) {panel.hidden = value; if (value) document.getElementById('flyer').hidden = true;},
    reset() {
      found.clear();
      refresh();
      showPage(0);
    }
  };
}
