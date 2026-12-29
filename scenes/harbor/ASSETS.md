# Where the harbor's art comes from

| Pictures | Source |
| --- | --- |
| Background, water, boats, posts, café lights, lamp and front pieces | Claude's master pack for Scene 4, background layers |
| All 45 guests and their moving pieces | Claude's master pack, painted by ChatGPT and Gemini, all checked |
| Harbor master, lost pup | Claude's master pack |
| Big plug, drain, whale, sea floor | The plug pack |
| 14 finds and 5 lookalikes | Painted by Gemini, Tasks 054 and 055, in Claude’s fixed copies from the final pack |
| Lamp plug | Painted by Claude, final pack |
| Pup asleep, pup jumping, empty boat, pup hug | Task 056, in Claude’s copies from the final pack (v13) |
| The six surprises on the sand | Final pack (v13). The clams are Claude’s two-row choir, cut into five |
| Water swirl, small lantern | Made by Claude from the harbor’s own art, final pack (v13) |
| Foam at the boat | Claude, final pack |
| Pip and her yellow suitcase | Final pack (v13), two pictures: the suitcase, and Pip on top |
| Fishing line, rings on the water | Drawn in code |
| `postcard.webp` | A picture of the finished ending, taken from the game |

Nothing was taken from anywhere else, and the originals were not changed. `layers.js` was made together with the art.

## The line around the guests

It is painted into the pictures, so it costs nothing while playing.

- 2 scene pixels wide, 1.6 on the lost pup at sea, dark warm brown `#4A2A14`, about 95% solid, with a soft edge of about 1 pixel.
- Around the outside of the guest and the things they hold. Also on Pip, the harbor master and the lost pup.
- No line where two moving parts join. Things that fly off alone have their own.
- No line on finds (Sonny’s word; the final pack suggests 1 pixel), on the surprises, on strings, or on light, air and seeds.

The octopus in the Fish Market keeps his chef hat, like the octopus in the station café.

## Finds and lookalikes

14 finds and 5 lookalikes were painted by Gemini (Tasks 054 and 055) on pink paper. The pink was taken away, the paper grain was smoothed with `tools/smooth_grain.py`, and each picture was made to fit its hiding place.

- **Strength 4**, for pale dots or flowers: sand bucket, snow globe, sand dollar, sand cookie, yellow pear.
- **Strength 9**, for the rest: feather duster, lamp plug, message in a bottle, crank handle, blue marble, little anchor, light bulb, snorkel mask, sun cream, fishing float, ship bell, gold coin, blue flower pot, toy wind-up key, mint candy.
- No outline was added.
- The bucket, the bottle, the coin and the wind-up key have a picture of their own for the world. The icons show the whole thing.
- A leaf, a little foam, some sand and some ice lie in front of the duster, the bottle, the coin and the marble.

The pictures in the world are in `art/finds/` (the coin is in `art/below/`, the marble in `art/ice-box/`, the plug in `art/capybara/`). The bigger icons for the list are in `art/small/`. To swap one, replace both files and keep the middle in the same place. Its words, place and tap circle are in [scene.js](scene.js).

## Still to paint

Nothing. Everything in the plan is painted and in the game.
