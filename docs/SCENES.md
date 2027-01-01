# Making a scene

A new scene is painted layers plus one data file. It needs no drawing code. The [noodle boat corner](../tests/fixtures/noodle-corner.js) is the working example. Breadbox Hotel and the Floating Market have their own drawing code instead.

```
scenes/<world>/scene.js            places, characters, finds and words
scenes/<world>/<piece>/layers.js   the layer list, exported with the art
scenes/<world>/<piece>/*.webp      the layers
```

Add both scripts to `index.html`, layers first, then run `npm run check`. Try it with `npm run dev` at `?world=<world>`.

## The data

A world is made of **pieces**, such as one boat or one stall. Everything inside a piece uses the pixels of its own artboard. `x`, `y` and `scale` place it in the world, and all its characters, finds and speech bubbles move with it.

| Part | Holds |
| --- | --- |
| `size` | World size, always 3:2 |
| `places` | `id, name` and the area it covers. Aim for three finds in each. A clue glides to its place, using the piece's `place` or the item's own. |
| `arrival` | Where the player starts in a big world. The first visit steps back and looks towards `across`, then comes home. |
| `tasks` | The short story. `find` names a character. `tag` is two words. |
| `words`, `postcard` | Every other line the player sees |
| `ending` | Which move plays, how long it lasts and its chords |
| `pieces` | `layers`, position, `characters`, `finds`, `toys`, `moves`, `idle`, `ties` |
| `preview` | A note that the world is unfinished. Nothing links to it and it is left out of the player build. |

- **Piece** · `sharp: 2` keeps a small piece crisp when the player leans in close.
- **Character** · centre and tap radius, the `face` for the tag, its `layers`, what it `says`, and the move that a `tap` plays. `above` and `below` are where speech bubbles point.
- **Find** · `cut` is its box in a layer and `shape` an optional outline. `fill` is a nearby patch that covers the gap once it is taken. `reaction` names who says thanks.
- **Toy** · an area that plays a move when tapped. No words, no points.
- **Move** · steps that take some layers and `hop`, `nod`, `lean`, `shake`, `stretch`, `flat`, `squash`, `raise`, `slide` or `twirl` them around a pivot. `raise` and `slide` go somewhere, wait and come back. `show` reveals a layer for a moment (`turning: true` leaves it out without motion). A `keep` item may go `with` another layer and `hide` puts one away, which swaps two poses.
- **Idle** · gentle movement that never stops. **Tie** · keeps a string attached at both ends.

## Bringing it to life

The [test corner](../tests/fixtures/test-corner/scene.js) uses all of this. Run `npm run corner` to play it. Everything is data. Leave out what a piece does not need.

| Ability | Write this |
| --- | --- |
| **Hiding place** | On a find: `cover: {name, closed, open, front}`, naming its layers, plus `riddle`, `hint` and `size`, the width of the prize. `reaction` is the guest who misses it. That guest gives the hint when asked, and gets the prize. One tap opens it. The prize flies home and stays in the paws at `hold: [x, y, width]`. With `stays: true` a hidden guest pops up behind `front` and stays. |
| **Soft arms, tails and ears** | On a piece: `bends: [{layer, pivot, joint, swing, side, every}]`. `joint` is the radius of the shoulder. `side: 1` or `-1` swings one way only. |
| **Everyday movement** | On a character: `act: 'walk'`, `'hop'`, `'sway'` or `'doze'`. Add `stroll: {to: [x, y], every}` to go there and back, and `shadow` for the layer that stays on the ground. |
| **Traveller** | On a piece: `travels: {path: [{at, x, y}, …], every, first, wheels}`. `at` is in seconds. The same place twice in a row is a stop. `wheels: [{layer, pivot, r}]` turn. Characters on board travel too. Finds and story guests may not. A toy can bring it with `calls: 'piece'`, and the ending with `call: 'piece'`. |
| **Steam** | On a piece: `steam: [{x, y, size, high, count, every, when}]`. `when` is `'moving'` or the name of a move. All steam shares one wisp. A layer called `wisp` in `small` replaces it with a painted one. |
| **Camera in the ending** | `ending.look: [{at, x, y, near}, {at, follow, near}, …]`. `follow` is a guest or a piece. `near: 1` is normal size. Without `near` the whole world is in view. `ending.call` brings a traveller. |
| **Party for the last find** | `party: {duration, look}`. The camera follows `look`, everybody jumps and all the finds parade past. A touch gives the camera back. Then `groupPhoto` opens. |

**Never cut a guest apart.** A limb is painted as its own layer, a little too long at the joint, and the body is painted whole behind it. `npm run finds <world>` shows every find at phone size, with its gold ring, and counts how much of it can be seen. `npm run pink <world>` puts every guest on bright pink at both ends of every movement. Pink inside a guest is a hole and fails. It cannot judge a gap that opens towards the outside, so look at the picture it saves as well. It cannot judge stacking either: a sleeve is drawn over the arm, the arm turns inside it, and the cuff faces the way the arm goes. It needs Playwright.

The [luggage room](../scenes/train-station/scene.js) adds these.

| Ability | Write this |
| --- | --- |
| **A joke that is passed on** | On a toy: `relay: 'yawns'`. On the scene: `relays: {yawns: {every, moves: [[piece, move], …]}}`. A tap starts it there and it goes once round the others. `alone: 11` lets one do it by itself every 11 seconds. `last: [piece, move]` plays when all are done. |
| **Movement that ends with the story** | On an `idle`: `tillEnding: true`. |
| **A secret treasure** | On a piece: `secrets: [{id, name, x, y, r, rest, blink, taps: [{show, move, shift, dim}, …], after, again, prize}]`. Each tap shows its next picture. The last tap sends out the `prize: {picture, size, at, path}`. It is on no list, has no words and no counter. The save remembers it. |
| **A guest without words** | `says: []`. A tap only plays the move. |
| **A special thank you** | On a find: `glad`, a move of the guest who gets it. `spin` turns the prize in their hand. |
| **A guest who stays somewhere new** | On a character: `later: {at, to: [x, y], layers}`. `at` seconds into the ending, these layers take over there for good. |

## A world in parts

A world too big for a phone's memory loads near the player. Set `whole` to one small picture of everything, about 1920 × 1280, with the guests and closed lids in it. It is always in memory, so the screen is never blank.

- **Every piece is a part.** It loads just before it comes into view and leaves when the player has moved on. Travellers and pieces with `always: true` stay.
- **`small`** names a layer set with one little picture for each find and each story guest. The list and the flying prizes use it.
- **Slice wide rooms** with `python3 scripts/slice.py room.png scenes/<world>/<room>`. Keep a guest and everything they own in one part.
- **`ground: true`** marks the painted floor and walls. All grounds are painted before anything that stands on them. **`detail: .5`** means the file is half as large as its place on the artboard.
- A wide place may list several `spots: [[x, y], …]`. A clue visits the nearest one.
- A tap outside every place leads back to the nearest one. So a world can be played while some of it is still a sketch.
- From far away the small picture is enough, so a guest whose part is not loaded holds still there, and an opened lid looks closed.

`npm run check` walks over the whole world with four kinds of screen and stops anything over a budget.

| | Limit |
| --- | --- |
| Always in memory | 20 MB |
| One part | 4 MB |
| Worst screen, with 150 pixels around it | 60 MB |
| First pictures to download | 6 MB |
| Whole download | 16 MB |

A scene that loads all at once keeps its own limits of 60 MB of memory and 8 MB of download.

A folder in `scenes/` counts as a world once a script in it calls `addScene` or `addWorld`. Until then it may hold a sketch and notes.

## A world made of rooms

The [station](../scenes/station/scene.js) joins ten rooms that can each be played alone.

| Ability | Write this |
| --- | --- |
| **Join rooms** | `rooms: [world id, …]`, in the order of their finds. Load the rooms first in `index.html`. Their guests, finds, toys, jokes, places and small pictures come along. Their stories, endings and postcards do not. Toys and relays are then called `room/toy`. |
| **Something of its own** | More `pieces`, last in the row, or `after` or `before` a piece of a room. `instead: ['room/toy']` takes that toy's place. |
| **More to say** | `says: {guest: [line, …]}`, after the lines from the room. |
| **A step that is all the finds** | On the last task: `all: true`. The ending starts by itself when the last find is home, however far the story was. |
| **A guest who answers a task** | On a task: `talks: true`. |
| **A visitor who has to be called** | `travels` without `every`. A toy `calls` it, or `ending.call` does. A toy with `turns` may have one visitor for each: `calls: [piece, …]`. |
| **Show the way there** | On that toy: `look`, a camera path. Any touch takes the view back, and otherwise it goes home by itself. `busy` is a small move for a tap before it is over. |
| **Hearts later on** | A third number in `ending.hearts`, in seconds. |

## Words

Words stay short. The checker allows 32 letters for a clue and 40 for a spoken line.

## The camera

Guests are the same size on screen in every world. A world larger than 1536 × 1024 opens at that **normal** view. The player can lean in **close** or see it all from **far** away, where a tap steps closer. Nothing needs to be set for this.

## Bigger jokes

The [ticket hall](../scenes/ticket-hall/scene.js) uses all of these.

| Ability | Write this |
| --- | --- |
| **A way to follow** | A step with `do: 'ride'` and `amount: [{at, x, y, turn, size, face}, …]`, with `at` from 0 to 1. `face: -1` looks the other way. |
| **Clock hands and split flaps** | `do: 'spin'` makes whole turns. `do: 'flip'` lets a flap fall over so many times. Swap its picture halfway with `show` and `hide`. |
| **Behind a frame** | On a piece: `frames: [{layers, x, y, width, height}]`. Those layers are never seen outside the box. |
| **Something new every tap** | On a toy: `turns: [move, …]`, starting with its `move`. |
| **A lid that closes again** | In a `cover`: `shuts`, in seconds. |
| **Marks that stay** | On a piece: `lasting: {layer: seconds}`, counted from the start of the ending. `ending.then: [{at, piece, move}]` goes on somewhere else. |
| **A thank you with the prize in it** | On the `glad` move: `pocket: {at, for}` puts the prize away for a moment. |
| **A habit** | On a character: `habit: {every, first, steps}`. A small thing they do again and again without a tap, written like a move. It makes room while a tap plays. Give everybody a different `every`. `do: 'drift'` is a `ride` that slows down at every stop. `eager: {find, times}` makes it bigger when that find is the last one left. |
| **Small jumps** | On a character: `spring`, for somebody behind a counter or under a roof. The usual is their height in hundreds. |
| **Hearts for something else** | On a character: `loves: [x, y]`. |
| **A lookalike that is a toy** | On a lookalike: `toy`, the id of the toy that plays too. |

A picture that a part lists several times, like the flaps of the board, is loaded and kept once.

## Layer rules for the art

1. **One artboard per piece.** Every layer is cropped, with its top-left position in the list, ordered back to front.
2. **Separate whatever moves.** One layer for each character, plus the parts that move, such as a head, an arm or a wing.
3. **Paint behind the joins.** Continue the neck under the head. Behind an arm, an ear, a tail or a wing the body is painted whole.
4. **Separate what can be taken or lifted.** One layer for each find and each bowl or lid, with the picture finished underneath. Hiding places need a closed and an open version.
5. **Paint solid things fully solid.** Only shadows, steam and water are see-through.
6. **Paint at two to three times the size shown in the world.** More only makes the download larger.
7. **Characters are the hotel's size in the world.** Small guests are about 100 to 130 world pixels tall and a big baker about 200.
8. **Keep one pencil.** The same brown outline, paper grain and light from the upper left as the hotel.
9. **Export WebP** and record the tool and source in the scene's `ASSETS.md`.

## Jokes across parts

The [waiting room](../scenes/station-waiting-room/scene.js) adds these.

| Ability | Write this |
| --- | --- |
| **A joke that goes on elsewhere** | On a move: `then: [{at, piece, move}]`. |
| **A prize put down where it belongs** | On a find: `set`, a layer that appears when the prize gets home, instead of staying in the paws. |
| **Something on a string** | On a guest: `hangs: [layer, …]`, which also stay in `layers`. The pink check then looks at the body without them. |
| **Somebody else to watch** | On a find: `watch: [guest, …]`. The view makes room for them too, and keeps clear of the buttons at the top. |

## A world that changes

The [Seaside Harbor](../scenes/harbor/scene.js) adds these.

| Ability | Write this |
| --- | --- |
| **Come and go softly** | A step with `do: 'fade'` and `amount: [from, to]`. |
| **What a move leaves behind** | On a move: `keep: [{layer, at, on}, …]`. The layer stays shown or hidden until another move says otherwise. The last word counts. |
| **A guest with something new every tap** | On a character: `turns: [move, …]`, starting with its `tap`. |
| **Only while something is there** | On a find or a toy: `needs`, a layer of the same piece. It cannot be tapped while that layer is hidden. A find also names the toy that brings it out, `by`. The gold ring of a hint plays that toy, so it never stands around something nobody can see. |
| **A find painted on the scene** | On a find: `taken: true`. Its layer disappears when it is found. |
| **A line the first time** | On a toy: `line`. |
| **Finds that move the story on** | `steps: [{find, piece, move, line}, …]`. They play in this order. A find that comes too early gets the line in `waits`. |
| **An evening that stays** | `ending.dusk`: `at`, `for`, `color`, `lights: [{x, y, r, off}]`, one slow `beam` and a `lantern` `{picture, size, glow}` for everyone it touches. `lantern: false` on a character leaves theirs out, and `[x, y]` puts it somewhere else. |
| **An evening without a beam** | Leave out `beam`. Then the lantern needs `from: [x, y]`, `at` and `for`: the lanterns near `from` come on first. A light may have its own `at`. |
| **Something on every head** | `ending.wear: {picture, size, at}` with a picture in `small`, and on each guest who gets one `wears: [x, y, turn, size]`, the middle of its lower edge. It moves with the head and stays until that guest is tapped. |
| **A toy that shows itself once** | `arrival.plays: {toy, at}`, in seconds from the start of the first visit. A touch before that leaves it for the player. |
| **Hidden only while it moves** | `turning: true` on something in `hide`, like in `show`. Without motion it does not count. |
| **Only if he has it already** | `with: layer` on something in `show` or `hide`, or a list of layers: it only counts once a `keep` has brought one of them. `without` is the opposite. |
| **Put a toy back first** | `ending.calm`, a toy whose `turns` go there and back. |
| **Somebody speaks in the ending** | On a cue: `guest` and `line`. |
| **A string that keeps its thickness** | On a tie: `thin: true`. |
| **Pictures made of dots of light** | On the scene: `lights: {picture, size, glow, from, bump, shows}`. `picture` is one dot in `small`. Each entry in `shows` is keyed by `'piece/move'` with `{at, draw, hold, act, leave, dots, missing, motion, fillAt, scatter, ending}`. `missing` stays empty until `fillAt` or after the ending. Without motion, the latest picture stays still until the next tap. |

What an ending leaves behind with `keep` is still there after a reload.
