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
  const firstMissing = items.findIndex(item => !found.has(item.id));
  let page = Math.max(0, Math.floor(firstMissing / pageSize));

  function showPage(index) {
    page = index;
    items.forEach((item,i) => {
      buttons.get(item.id).hidden = Math.floor(i / pageSize) !== page;
    });
    next.hidden = pages < 2 || list.hidden;
    next.title = 'Next pictures · Page '+(page+1)+' of '+pages;
    next.setAttribute('aria-label',next.title);
    document.getElementById('findPage').textContent = (page+1)+'/'+pages;
  }
  next.onclick = () => showPage((page+1)%pages);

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
    const complete = found.size === items.length;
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
  return {
    collect(item) {
      if (found.has(item.id)) return false;
      found.add(item.id);
      save.update({found:[...found], opened:save.data.opened.filter(id=>id!==item.id)});
      refresh();
      showPage(Math.floor(items.indexOf(item)/pageSize));
      return true;
    },
    get complete() {return found.size === items.length;},
    set hidden(value) {panel.hidden = value;},
    reset() {
      found.clear();
      refresh();
      showPage(0);
    }
  };
}
