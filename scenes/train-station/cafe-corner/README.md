# Café corner · Scene 3

[At rest](../cafe-corner.webp) · [Open](../cafe-corner-open.webp) · [Guests on pink](../cafe-corner-guest-check.webp) · [Inventory](FILES.md) · [Art sources](ASSETS.md)

![The café under the striped awning, with eight cups in the air and two birds sharing one straw](../cafe-corner.webp)

## Assembly

The yellow café opens onto the platform below the waiting room. The rectangle runs from **(2980, 980) to (4510, 1540)** in the 4608 × 3072 station. The counter follows the sketch across the centre, with two lamps over the upper row and the sugar bowl, milkshake, checked table and coasters below.

[placement.json](placement.json) uses a 3060 × 1120 local artboard. Halve local coordinates and add the room origin. Bounds and fields named `world` are already in station units. Keep this common origin for all sections. Image dimensions equal the rectangle size times `detail`, which defaults to 1. Draw all grounds first, then everything else in list order, skipping layers with `visible` set to false. Load a section using the full extent of its layers. Keep the projecting tips of tails and tentacles.

There are **six west-to-east sections**. Each holds a complete group of guests or props. Ground strips overlap by six station pixels. At scale 0.5 and sharpness 1.5 the project’s part estimator gives these decoded sizes including cached poses and shared images within each section.

| Section | Main landmarks | Bytes with poses |
| --- | --- | ---: |
| 1 | Wombat and polar bear | 2,245,516 |
| 2 | Coffee machine and sugar | 1,847,700 |
| 3 | Waiter and anteater | 3,175,384 |
| 4 | Birds and checked table | 2,192,704 |
| 5 | Cherry, cake and gerbil | 1,761,820 |
| 6 | Puffin, cups and coasters | 2,243,764 |

Keep the three large review pictures out of the loader. The cast, toy groups, pivots and story cues describe the art for integration. There is no playable room in this folder.

## Three finds

Swap each closed layer for its open partner at the same origin. Reveal the separate prize at its own rectangle, then send it to the recipient. The room gives one happy jump when all three are found. Everyone waves when Pip leaves.

| Find | Station centre | Reveal and reaction |
| --- | --- | --- |
| 10 · Marshmallow | 3350, 1380 | The top sugar cubes slide to the left rim. The marshmallow lands in the cocoa. The bear sinks into its scarves. |
| 11 · Cherry | 4000, 1080 | One wool ball swings up. The cherry lands on the shake. The anteater slurps it up and pops it back out. |
| 12 · Cookie | 4300, 1400 | The top coaster lifts. The gerbil takes the biscuit in both paws, then fills its other cheek. |

The small green bowl and the round red doorknob are lookalikes. Their replies and the riddles, plain clues and thanks are in the placement file.

## Nine guest groups

The pink proof runs left to right in this order. The top row shows rest. The next two show the extremes of the loose parts. Every guest has a whole body behind the moving pieces. Keep the spoon, mug, cups and pan attached to the painted grips.

| Guest | Movement and contact |
| --- | --- |
| Wombat at the coffee | The spoon paw emerges from the shirt cuff. The far paw steadies the cup on the counter. Swap the foam smile for a wink. |
| Hot polar bear | Tilt the paw with the blue mug. Add a second sweat drop above the two scarves. |
| Milkshake anteater | Sway the brush tail. Leave the glass standing and dip the snout into the cream. |
| Full-cheeked gerbil | Flick the curled tail. Show the spare cheek after the cookie disappears. |
| Octopus waiter | Eight arms hold eight cups. Rock the high pair gently. Keep the bucket and all arms together when rolling. |
| Two parakeets | The pair counts as one guest in the plan. The two wings flap separately. Move both bills with the straw, whose ends sit behind the beaks. |
| Snail at the counter | Waggle the feelers together as the snail crosses the back edge of the table. |
| Checkered chameleon | Only the eyes move across the cloth at rest. The proof shows the whole guest with its curling tail. Hide the loose eyes for an unobstructed peek. |
| Pancake puffin | Tip the skillet from the shoulder. Keep the pancake with the pan until the flip, then land it on the puffin’s head. |

## Five wordless toys

Puff a wisp from the brass coffee wand. Wobble the sponge on its stationary stand. Tip the three shelf cups in sequence. Send three drops flying when the pepper pot sneezes. Spin the picture menu about its centre.

## Inspection

The offline canvas check sampled **89 poses** at sharpness 1.5 and 2 with the project’s bend planner and pink-hole detector. No pink pixels appeared inside the moving guests. An additional check verified the shoulder and tail overlaps, the straw ends, the hidden chameleon, the three cover pairs and the three map centres. The open proof shows the five toys in action together for inspection. Actual touch play and memory on an iPhone still need verification after wiring.
