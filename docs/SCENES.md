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
- **Move** · steps that take some layers and `hop`, `nod`, `lean`, `shake`, `stretch` or `squash` them around a pivot. `show` reveals a layer for a moment.
- **Idle** · gentle movement that never stops. **Tie** · keeps a string attached at both ends.

Words stay short. The checker allows 32 letters for a clue and 40 for a spoken line.

## The camera

Guests are the same size on screen in every world. A world larger than 1536 × 1024 opens at that **normal** view. The player can lean in **close** or see it all from **far** away, where a tap steps closer. Nothing needs to be set for this.

## Layer rules for the art

1. **One artboard per piece.** Every layer is cropped, with its top-left position in the list, ordered back to front.
2. **Separate whatever moves.** One layer for each character, plus the parts that move, such as a head, an arm or a wing.
3. **Paint behind the joins.** Continue the neck under the head and the body under the wing, about a quarter of the moving part's width.
4. **Separate what can be taken or lifted.** One layer for each find and each bowl or lid, with the picture finished underneath. Hiding places need a closed and an open version.
5. **Paint solid things fully solid.** Only shadows, steam and water are see-through.
6. **Paint at two to three times the size shown in the world.** More only makes the download larger.
7. **Characters are the hotel's size in the world.** Small guests are about 100 to 130 world pixels tall and a big baker about 200.
8. **Keep one pencil.** The same brown outline, paper grain and light from the upper left as the hotel.
9. **Export WebP** and record the tool and source in the scene's `ASSETS.md`.
