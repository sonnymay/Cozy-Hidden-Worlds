# Café corner · Scene 3

[At rest](../cafe-corner.webp) · [Open](../cafe-corner-open.webp) · [Guests on pink](../cafe-corner-guest-check.webp) · [Waiting-room grips](../cafe-corner-grips.webp) · [Inventory](FILES.md) · [Art sources](ASSETS.md)

![The café under the striped awning, with eight cups in the air and two birds sharing one straw](../cafe-corner.webp)

## Assembly

The yellow café opens onto the platform below the waiting room. The rectangle runs from **(2980, 980) to (4510, 1540)** in the 4608 × 3072 station. The counter follows the sketch across the centre, with two lamps over the upper row and the sugar bowl, milkshake, checked table and coasters below.

[placement.json](placement.json) uses a 3060 × 1120 local artboard. Halve local coordinates and add the room origin. Bounds and fields named `world` are already in station units. Keep this common origin for all sections. Image dimensions equal the rectangle size times `detail`, which defaults to 1. Draw all grounds first, then everything else in list order, skipping layers with `visible` set to false. Load a section using the full extent of its layers. Keep the projecting tips of tails and tentacles.

There are **six west-to-east sections**. Each holds a complete group of guests or props. Ground strips overlap by six station pixels. At scale 0.5 and sharpness 1.5 the project’s part estimator gives these decoded sizes including cached poses and shared images within each section.

| Section | Main landmarks | Stored bytes¹ | Decoded at 1.5 | Decoded at 2 |
| --- | --- | ---: | ---: | ---: |
| 1 | Wombat and polar bear | 235,462 | 2,302,452 | 3,616,268 |
| 2 | Coffee machine and sugar | 198,668 | 1,847,700 | 2,675,564 |
| 3 | Waiter and anteater | 277,234 | 3,281,848 | 3,945,372 |
| 4 | Birds and checked table | 223,656 | 2,192,704 | 3,506,408 |
| 5 | Cherry, cake and gerbil | 189,012 | 1,761,820 | 2,469,056 |
| 6 | Puffin, cups and coasters | 253,322 | 2,286,472 | 3,719,880 |

¹ Each section counts its own files once. The whole café shares 104 WebPs across 142 placements, using 1,215,576 bytes on disk. Shared files appear in more than one row. The octopus’s cups and tentacles use `detail: 0.75` to match the planned display resolution. Sharpness 2 is an additional inspection setting.

Keep the review pictures and waiting-room grips out of the café loader. The cast, toy groups, pivots and story cues describe the art for integration. There is no playable room in this folder.

## Three finds

Swap each closed layer for its open partner at the same origin. Reveal the separate prize at its own rectangle, then send it to the recipient. The room gives one happy jump when all three are found. Everyone waves when Pip leaves.

| Find | Station centre | Reveal and reaction |
| --- | --- | --- |
| 10 · Marshmallow | 3350, 1380 | The top sugar cubes slide to the left rim. The marshmallow lands in the cocoa. The bear sinks into its scarves. |
| 11 · Cherry | 4000, 1080 | One wool ball swings up. The cherry lands on the shake. The anteater slurps it up and pops it back out. |
| 12 · Cookie | 4300, 1400 | The top coaster lifts. The gerbil takes the biscuit in both paws, then fills its other cheek. |

Tap the second sugar bowl and the polar bear says “Just sugar. Very square.” The anteater answers the round red doorknob with “That cherry opens a door!”

## Nine guest groups

The pink proof runs left to right in this order. The top row shows rest. The next two show the extremes of the loose parts. Every guest has a whole body behind the moving pieces. The spoon, mug, skillet and all eight cups have their own transparent layers. The `grips` entries list the props that share a moving limb’s pivot. Each of those props uses the same bend settings as its limb. Apply the shared turn once. Release the pancake for its flight. Keep the two ivory sleeves over the long ends of the wombat’s forearms. Keep the six lower cups paired with the matching tentacles by side and colour.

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

## Waiting-room grips

[Both guests holding their props](../cafe-corner-grips.webp) · [Grip placement](rider/grips.json)

Use the waiting-room artboard. The coordinates below are local pixels. Paint each overlay in front of its prop and turn them together around the same pivot. The newspaper keeps its original rectangle. Shift the bouquet 62 pixels right and 13 down from the original waiting-room placement to put the stems between the paws.

| Guest | Prop rectangle (x, y, w, h) | Paw rectangle | Pivot |
| --- | --- | --- | --- |
| Lion | 913, 212, 382, 208 | 900, 298, 408, 61 | 1104, 400 |
| Skunk | 1908, 698, 192, 186 | 1932, 789, 121, 44 | 1960, 790 |

Resolve the overlay files from [rider/](rider/) and the original props from the waiting room. These three rider files match [the waiting-room grip commit](https://github.com/sonnymay/Cozy-Hidden-Worlds/commit/7aa45da09080aa997d1d5d9567f5373ee27328f8). If those layers are already present, use that single set. The café branch leaves the waiting-room files unchanged.

## Inspection

An offline canvas check used the [builder’s pose preparation](https://github.com/sonnymay/Cozy-Hidden-Worlds/blob/ad0009b5f18c0525d186558ebd796ff89582f0f5/src/scenes.js) and [pink check](https://github.com/sonnymay/Cozy-Hidden-Worlds/blob/ad0009b5f18c0525d186558ebd796ff89582f0f5/scripts/pink.cjs). All 162 samples passed with zero exposed interior pixels. Each guest was sampled at rest and eight points across the swing at both sharpness settings. The chameleon was inspected out from behind the cloth, with its normal eyes on its head. The separate eyes move across the cloth in the café.

At both settings, 32 contact pairs kept overlapping at rest and at both extremes. These checks include the sleeves, the straw ends, every cup and every tentacle base. The rider proof uses the original waiting-room bodies and props. Touch play and physical phone memory remain for the wired scene.
