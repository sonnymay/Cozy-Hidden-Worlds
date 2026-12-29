// Fourteen finds of the harbor are written but not painted yet. For tests only, this
// gives each of them a borrowed picture, so the whole route can be played today.
const names = ['feather-duster','sand-bucket','snow-globe','lamp-plug','sand-dollar','message-in-a-bottle','crank-handle','blue-marble','little-anchor','light-bulb','snorkel-mask','sun-cream','fishing-float','ship-bell','gold-coin'];
const file = 'scenes/harbor/art/capybara/lamp-plug.webp';
const edit = source => {
  const list = /const painted = \[[^\]]*\]/;
  if (!source.includes("id: 'harbor'") || !list.test(source)) return source;
  return `function addWithPictures(scene) {
    for (const piece of scene.pieces) for (const item of piece.finds||[]) {
      if (!layerSets[piece.layers]) addLayers(piece.layers,{width: 4608, height: 3072, layers: []});
      const {layers} = layerSets[piece.layers];
      if (!layers.some(layer => layer.id===item.layer)) layers.push({id: item.layer, file: '${file}', x: item.x-45, y: item.y-19, width: 90, height: 38, detail: 1});
    }
    addScene(scene);
  }
`+source.replace(list,'const painted = '+JSON.stringify(names)).replace('addScene((','addWithPictures((');
};
module.exports = {names, edit};
