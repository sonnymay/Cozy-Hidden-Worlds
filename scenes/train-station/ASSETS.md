# Train station art sources

## Luggage room · 2026-12-26

The original paintings for this room were made with OpenAI ImageGen for Cozy Hidden Worlds. The references were the [revised station plan](https://github.com/sonnymay/Cozy-Hidden-Worlds/blob/daf382a6feccee34027c1ab218c21d379d8070cf/docs/scene-3-train-station/README.md), the [approved big sketch](https://github.com/sonnymay/Cozy-Hidden-Worlds/blob/67db0bf3c18d0fca46beffdab4465da7164e5e64/scenes/train-station/station-sketch-big.webp) and the game’s [Breadbox Hotel painting](../breadbox-hotel/source.webp). Sonny designed the glossy orange egg and its dark red-brown numeral.

The following source sheet names and prompt summaries apply to the [individual exports](FILES.md). The common direction was a front-facing, warm railway cutaway with honey wood, brown pencil lines, paper grain, soft pink cheeks and separate, unobstructed pieces. The source sheets stay outside the game.

| Original PNG | Painting brief and exported pieces |
| --- | --- |
| Empty vintage railway luggage room.png | Empty lilac room with timber frame, floorboards, trailing plants and warm lamp. Three overlapping ground panels. |
| Six cozy railway animal sprites.png | Complete rhino and shrew porters, clerk, blue peacock, walking armadillo and hermit crab. Keep filled bodies behind the moving pieces. |
| Railway Hotel Animal Sprite Sheet.png | Head-down ostrich with sock, sticker gecko, moth with tiny fork, separate feather fan, curled armadillo and red suitcase back. |
| Storybook animal sprite parts sheet.png | Extended porter arm with letter, clerk paw and tail, gecko tail, loose key and blue bowling ball. |
| Railway hotel luggage furniture collection.png | Shelves and front strips, two stacks of round boxes, tag board, counter, open wardrobe and sticker trunk. |
| Vintage Railway Luggage Hidden Objects.png | Three prizes and matching cover components. Blue box and lid, brass lock and socket, leather tags and their reverse. |
| Sleeping Suitcase Family Sprite Sheet.png | Eight sleepy lower cases, each with its own separately painted lid. |
| Sleepy suitcase sprite atlas.png | Lining, yawn, plum case, quilt, eye, smile and orange egg. Four registered suitcase poses and loose egg. |
| Dollhouse luggage room prop set.png | Hat stand, two hats, green trunk in pieces, dotted umbrella in two states, rug, flowers and ivy. |
| Cozy railway accessory sprite sheet.png | Sleeve cap for the clerk (cuff closed and turned towards the arm later), sock, tasseled key, red case front, claim papers, pencil and soft contact shadow used under guests and furniture. |
| Storybook railway luggage room set.png | Writing shelf, ticket, ledger, ink, trolley frame and a separate brass wheel reused twice. |

On the same date the separated paintings were registered, scaled and packed with Sharp/libvips. The two full-room views use the exported layers. The pink inspection sheet uses those same guest layers, Node Canvas and the pose math from [the scene builder](https://github.com/sonnymay/Cozy-Hidden-Worlds/pull/17). No audio or external stock assets were added.

`whole.webp` is the approved big sketch above, made smaller, with the painted room placed at its real spot. `postcard.webp` is a crop of the room's exported layers. Both were made with Pillow and nothing new was painted. The music is the hotel's own track, as in the other test worlds.

### Smoothed copies · 2026-12-28

Sonny kept this room and asked for less paper grain. [tools/smooth_grain.py](../../tools/smooth_grain.py) ran at strength 9 on 103 pieces and at strength 4 on the 8 with pale dots or flowers (the wardrobe, the two hat box piles, the hidden hat box closed and open, and the three wall panels). The results were saved as `-smooth.webp` at quality 90 with the exact same see-through edge. The lantern had a floor shadow painted into the wall behind it. It was lifted out of the two smoothed wall panels by brightening the wall back to the colour around it, so the glow and wallpaper are the original paint. Nothing was repainted and the originals are untouched.
