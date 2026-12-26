// The art branch keeps its collection and play state separate from the three-find test.
const MarketHunt = (() => {
  const d=MARKET;
  function restore(text) {
    let ids;
    try { ids=JSON.parse(text) } catch {}
    return new Set(d.finds.filter(f=>Array.isArray(ids) && ids.includes(f.id)).map(f=>f.id));
  }
  function target(id,place,found) {
    const missing=d.finds.filter(f=>!found.has(f.id));
    return missing.find(f=>f.id===id) || missing.find(f=>f.place===place) || missing[0];
  }
  function hint(item,stage) {
    return [item.riddle,item.tip,item.name][Math.min(stage,2)];
  }
  function touch(x,y,scale,found,guests) {
    // Use the closest centre when padded targets meet at overview scale.
    const hits=[];
    function add(type,id,cx,cy,r,value) {
      const distance=Math.hypot(x-cx,y-cy);
      if (distance <= Math.max(r,24/scale)) hits.push({type,id,distance,value});
    }
    for (const f of d.finds) if (!found.has(f.id)) add('find',f.id,f.x,f.y,Math.max(32,.73*f.size),f);
    for (const [id,cx,cy,r] of d.toys) {
      const actor=guests.find(g=>g.id===id);
      add('toy',id,actor?.x??cx,actor?.y??cy,r);
    }
    for (const [cx,cy,r,line] of d.decoys) {
      const otter=guests.find(g=>g.id==='bath-otter');
      const drift=cy===1254 && otter ? otter.x-d.bath[1] : 0;
      add('decoy','lookalike',cx+drift,cy,r,line);
    }
    for (const g of guests) add('guest',g.id,g.x,g.y,g.r,g);
    const hit=hits.sort((a,b)=>a.distance-b.distance)[0];
    if (!hit) return null;
    if (hit.type==='find') {
      found.add(hit.id);
      return {...hit, message:hit.value.thanks,helper:hit.value.helper};
    }
    if (hit.type==='decoy') return {...hit, message:hit.value};
    if (hit.type==='guest') {
      const item=d.finds.find(f=>f.helper===hit.id && !found.has(f.id));
      if (item) return {...hit,item,message:item.tip};
      if (hit.id==='postie'||hit.id==='florist') return {type:'toy',id:'bump'};
    }
    return hit;
  }
  function camera(w,h,x,y,zoom) {
    const min=Math.min(w/d.width,h/d.height);
    const scale=Math.max(min,Math.min(zoom,Math.max(min,2.6)));
    function keep(v,size,visible) {
      return visible>=size ? size/2 : Math.max(visible/2,Math.min(size-visible/2,v));
    }
    return {x:keep(x,d.width,w/scale),y:keep(y,d.height,h/scale),scale,min};
  }
  // The place centre is a preference. The canal's three hiding spots span
  // two stretches of water, so fit the actual targets before clamping to shore.
  function placeCamera(w,h,place) {
    const [,cx,cy]=d.places[place];
    const targets=d.finds.filter(f=>f.place===place);
    const xs=targets.map(f=>f.x), ys=targets.map(f=>f.y);
    const desired=Math.max(.76,Math.min(w/920,h/620));
    const pad=Math.max(32,48*desired);
    const fit=(pixels,points)=>(pixels-2*pad)/Math.max(1,Math.max(...points)-Math.min(...points));
    const scale=Math.min(desired,fit(w,xs),fit(h,ys));
    if (scale<=0) return camera(w,h,cx,cy,0);
    function centre(preferred,pixels,points) {
      const half=(pixels/2-pad)/scale;
      return Math.max(Math.max(...points)-half,Math.min(preferred,Math.min(...points)+half));
    }
    return camera(w,h,centre(cx,w,xs),centre(cy,h,ys),scale);
  }
  return {restore,target,hint,touch,camera,placeCamera};
})();
