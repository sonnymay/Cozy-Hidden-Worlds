// The meeting point between the shared game and its worlds. Each world calls
// addWorld once from its own folder. Nothing else in src/ may name a world.
//
// New scenes are written as data and turned into this by src/scenes.js. See
// docs/SCENES.md. The first world is written by hand.
//
// A world definition holds:
//   id         Folder name. Also names the save slot, so never change it.
//   scene      Scene number, shown to players.
//   title      World name, shown to players.
//   size       {width, height} of the coordinate space, in a 3:2 shape. Larger
//              paintings are fine. Draw them scaled into this space.
//   art        {name: image path}. Every image loads before the world opens.
//   melody     Music path.
//   moreMusic  Optional music paths to play in order before looping.
//   arrival    Optional {x, y, across} for a world larger than one screen.
//   sky        Optional {height, color}. A little more sky over the top edge of a
//              big world, so the buttons never cover what stands up there.
//   placeOf(item)  Optional. The part of a big world, {x, y}, that a clue visits.
//              The camera moves over as far as needed to have the item in view.
//   roomAt(x, y)  Optional function returning a short ambience path or null.
//              A guest only answers taps in their own room.
//   postcard   {image, alt, headline, text, download}
//   words      Lines that mention this world: loading, start, instructions,
//              wholeView, ending, allFound, allThanks. Optional startWhole
//              replaces start when the whole picture is already in view.
//   tasks      Story steps in order: {label, pic, x, y, r, clue, tip, chime}.
//              With talks: true the guest also says something when tapped for it.
//              A last step with all: true is over once every find is home.
//   finds      Optional objects: {id, name, sprite, reaction, x, y, r, hint}.
//              Add exchange {thanks, view} when a find plays a scene. The guest
//              named by reaction says thanks. Keep it to one short line.
//              An optional cover {name} opens and gives its prize in one tap.
//              Its shape, opening and contents belong to the scene.
//              A cover or surprise may set sound to 'knock', 'rustle' or 'pop'.
//              Set addStop to keep the guest's own keyboard stop as well.
//              An optional riddle is offered before the plain hint.
//   surprises  Optional repeatable interactions {id, name, x, y, r, line}.
//              Each gets a keyboard stop and calls scene.openSurprise(item, time).
//              Their temporary state stays in the scene, outside the save. With
//              keep: true, openSurprise returns true when a treasure comes out.
//              It is saved, and openSurprise(item, time, true) restores it.
//   guests     [id, x, y, radius, spoken name, first line]
//   lookalikes Optional things that resemble a find: {x, y, width, height,
//              guest, line}. That guest makes a short joke about it.
//   toys       Optional {id, x, y, width, height}. The scene's playToy(toy, time)
//              answers a tap with a short, wordless animation.
//   groupPhoto Optional {image, alt, headline, text, download}, earned with the
//              last find and shown when the scene stops celebrating.
//   chats      More lines and bubble positions. A guest may be left out.
//   sounds     {guest id: {chord: [...]} or {notes: [[...], ...]}}. Optional.
//   ending     {duration, quietStart, cues, view(world, elapsed)}. Times are
//              seconds. quietStart is where a player without motion joins. The
//              view is {x, y}, and near: 1 brings it to normal walking size.
//   build(art, tools)              Returns the animated scene described below.
//   drawTag(ctx, scene, step)      Paints the 318 x 154 clue tag. The two steps
//                                  after the last task are the ending and photo.
//   matches(step, x, y, scale)     Did this tap complete the current task?
//   findAt(x, y, scale, scene)     Which optional object is here, or null?
//   reply(guest, done, scene)      The guest's current opening line.
//   help(guest id, find id)        Optional. What this guest says while the
//                                  player looks for that find, or null.
//   gone(id, done)                 Has this guest left their usual place?
//   apart(x, y, u, v)              Optional. True when two spots are in different
//                                  rooms, so a tap in one never reaches the other.
//   opensPostcard(x, y)            Spot that reopens the photo after the story.
//
// The scene that build returns provides:
//   draw(ctx, time, state, view), where view is the visible part of the world, fire(id, x, y, time, big), quiet(on), reset(),
//   center(guest), findCenter(find), icon(ctx, sprite, x, y, size),
//   startExchange(findId, alreadySeen), and exchangeStage(findId), which is
//   'waiting', 'playing', 'thanks' or 'done'.
//   openFind(find, alreadyOpen) is required for covered finds. One tap opens
//   and collects. Older saves restore open covers before the first frame.
//   Optional drawOverlay(ctx, time, width, height) uses screen coordinates
//   in CSS pixels, independent of the current pan or zoom.
//   A big world may come in parts. ready(view) then resolves when the first view
//   is sharp, and view also has near, where 1 is normal size, and ahead, the part
//   the camera is on its way to. tools.loadPicture(src) fetches a later picture.
//   Optional partyView(time) leads the camera, {x, y, near}, while celebrating.
//   tripView(time) does the same for something a toy has started far away.
// state.endingAt is the time the ending began, or -1.
const worlds = [];
function addWorld(world) {
  if (worlds.some(other => other.id===world.id)) throw new Error('Two worlds share the id '+world.id);
  // A world made of rooms comes before them, so a file with only these opens it.
  const first = world.rooms ? worlds.findIndex(other => world.rooms.includes(other.id)) : -1;
  worlds.splice(first<0 ? worlds.length : first,0,world);
}

// Open a world with ?world=its-id. Anything else opens the first one. Each world
// gets its own page visit, so leaving it frees its pictures, music and animation.
function chooseWorld(search = '') {
  const id = new URLSearchParams(search).get('world');
  return worlds.find(world => world.id===id) || worlds[0];
}
