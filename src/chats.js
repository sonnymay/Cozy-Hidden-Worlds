// Speech bubbles for any world. One bubble shows at a time. It follows the
// speaker, avoids the controls, and can be followed by a neighbour's answer.
// The scene supplies the words and the places they grow from.
function createChats(chats, {screen, size, controls, spoken}, initialSeed = 0) {
  const bubble = document.getElementById('bubble');
  const words = document.getElementById('bubbleText');
  const tail = document.getElementById('bubbleTail');
  const progress = new Map();
  let current = null, answer = null, pending = null, seed = initialSeed;

  const readingTime = line => Math.max(2.2, 1.3 + line.length*.052);
  const visible = ([x, y]) => {
    const p = screen(x,y), {width, height} = size();
    return p.x>=0 && p.x<=width && p.y>=0 && p.y<=height;
  };

  // The opening line can change with the story. New news is always heard first.
  function nextLine(id, opening, afterStory) {
    const {more = [], after} = chats[id];
    const lines = [opening, ...(afterStory && after ? after : more)];
    const last = progress.get(id);
    let startOffset = 0;
    if (seed && lines.length > 1) {
      startOffset = Math.abs(seedHash(seed, id)) % lines.length;
    }
    const index = last?.opening===opening ? (last.index+1)%lines.length : startOffset;
    progress.set(id,{opening,index});
    const line = lines[index];
    return Array.isArray(line) ? line : [line];
  }

  // Shift moves the speech point with a character who travels around the room.
  function show(id, line, time, shift, answering = false) {
    const chat = chats[id];
    current = {chat, shift, until: time+readingTime(line)};
    words.textContent = line;
    bubble.hidden = false;
    bubble.classList.toggle('think',!!chat.think);
    // Restart the entrance even when the same guest speaks again.
    bubble.classList.remove('pop');void bubble.offsetWidth;bubble.classList.add('pop');
    current.width = bubble.offsetWidth || 0;
    current.height = bubble.offsetHeight || 0;
    current.under = !clear(spot(false)) && clear(spot(true));
    bubble.classList.toggle('under',current.under);
    place();
    spoken(id,line,answering);
  }

  function spot(under) {
    const {chat, shift, width, height} = current, frame = size();
    const [wx, wy] = under ? chat.under : chat.top;
    const [dx, dy] = shift();
    const point = screen(wx+dx,wy+dy);
    const gap = 13;
    const left = Math.max(8,Math.min(frame.width-width-8,point.x-width/2));
    return {point, left, top: under ? point.y+gap : point.y-height-gap};
  }

  function clear({left, top}) {
    const {width, height} = current;
    if (top<4 || top+height>size().height-4) return false;
    return !controls().some(r => left<r.right && left+width>r.left && top<r.bottom && top+height>r.top);
  }

  function place() {
    const {point, left, top} = spot(current.under), frame = size();
    const seen = point.x>=0 && point.x<=frame.width && point.y>=0 && point.y<=frame.height;
    const y = Math.max(4,Math.min(frame.height-current.height-4,top));
    bubble.style.visibility = seen ? '' : 'hidden';
    bubble.style.left = left+'px';
    bubble.style.top = y+'px';
    tail.style.left = Math.max(20,Math.min(current.width-20,point.x-left))+'px';
  }

  function hush() {
    current = answer = pending = null;
    bubble.hidden = true;
  }

  return {
    has: id => id in chats,
    get talking() {return !!(current || answer || pending);},
    say(id, opening, afterStory, time, shiftOf) {
      const [line, neighbour, reply] = nextLine(id,opening,afterStory);
      hush();
      if (neighbour) answer = {id: neighbour, line: reply, shift: () => shiftOf(neighbour)};
      show(id,line,time,() => shiftOf(id));
    },
    // Say exactly this line and leave the guest's own jokes where they were.
    // Returns false when the guest is out of view, so nobody misses the words.
    tell(id, line, time, shiftOf) {
      const [dx, dy] = shiftOf(id), [x, y] = chats[id].top;
      if (!visible([x+dx,y+dy])) return false;
      hush();
      show(id,line,time,() => shiftOf(id));
      return true;
    },
    update(time) {
      if (current && time>=current.until) {
        current = null;
        bubble.hidden = true;
        // A short breath between the two speakers.
        if (answer) pending = {...answer, at: time+.18};
        answer = null;
      }
      if (pending && time>=pending.at) {
        const {id, line, shift} = pending;
        pending = null;
        // Do not answer from a room the player cannot see.
        const [dx, dy] = shift(), [x, y] = chats[id].top;
        if (visible([x+dx,y+dy])) show(id,line,time,shift,true);
      }
      if (current) place();
    },
    hush,
    reset(newSeed) {
      hush();
      progress.clear();
      if (newSeed !== undefined) seed = newSeed;
    },
    setSeed(s) { seed = s; progress.clear(); },
    get seed() { return seed; }
  };
}
