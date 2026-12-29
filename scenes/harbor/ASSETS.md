# Where the harbor's art comes from

| Pictures | Source |
| --- | --- |
| Background, water, boats, posts, café lights, lamp and front pieces | Claude's master pack for Scene 4, background layers |
| All 45 guests and their moving pieces | Claude's master pack, painted by ChatGPT and Gemini, all checked |
| Harbor master, lost pup | Claude's master pack |
| Big plug, drain, whale, sea floor | The plug pack |
| Lamp plug | A stand-in drawn by Claude, until the painted one is here |
| Pup jumping, empty boat, pup hug, crab at the tea party, lost socks | Task 056, `art/scene-4-ending` |
| Pip | The painted Pip of the Floating Market, `actors/pip.webp` |
| Lantern | The harbor master's own lantern, made small |
| Fishing line, rings on the water | Drawn in code |
| `postcard.webp` | A picture of the finished ending, taken from the game |

Nothing was taken from anywhere else, and the originals were not changed. `layers.js` was made together with the art.

## The line around the guests

It is painted into the pictures, so it costs nothing while playing.

- 2 scene pixels wide, dark warm brown `#552F17`, about 95% solid, with a soft edge of about 1 pixel.
- Around the outside of the guest and the things they hold. Also on Pip, the harbor master and the lost pup.
- No line where two moving parts join. Things that fly off alone have their own.
- No line on finds, on strings, or on light, air and seeds.

The octopus in the Fish Market keeps his chef hat, like the octopus in the station café.

## Still to paint

**Finds.** The words, places, clues and thanks of all 15 are in [scene.js](scene.js). These 14 have no picture in the repository, so they are not in the game yet:
`feather-duster`, `sand-bucket`, `snow-globe`, `sand-dollar`, `message-in-a-bottle`, `crank-handle`, `blue-marble`, `little-anchor`, `light-bulb`, `snorkel-mask`, `sun-cream`, `fishing-float`, `ship-bell`, `gold-coin`

To add one: put its picture in `art/finds/`, list it in `layers.js` under `harbor/finds` (`gold-coin` goes in `harbor/below`), and add its name to `painted` at the top of `scene.js`. Finds get no line.

**Lookalikes.** Blue flower pot, sand cookie, toy wind-up key, yellow pear, mint candy.

**Surprises on the sand.** Flat fish in bed, bathtub with a fish, clam choir, shrimp with a vacuum cleaner. The tea party and the socks take turns until then.

**Small things.** Pip with a yellow suitcase, and the final lamp plug. The painting of the pup asleep is ready but has no place in the ending yet.
