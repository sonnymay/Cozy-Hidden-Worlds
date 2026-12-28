# Luggage room · Scene 3

[At rest](../luggage-room-smooth.webp) · [Before smoothing](../luggage-room.webp) · [Opened](../luggage-room-open.webp) · [Guest poses](../guest-check.webp) · [Inventory](../FILES.md) · [Art sources](../ASSETS.md)

This is the finished room artwork for the station phone trial. Both room pictures are proofs assembled from the same individual WebPs. The open proof shows several reveals together so their alignment is easy to inspect. Only the files in [placement.json](placement.json) belong in the room.

The game shows the `-smooth.webp` copies. To change a piece, edit the original, then run `python3 tools/smooth_grain.py in.png out.png 9` and save the result as its smoothed copy.

**Smoothing rule for this and later rooms:** strength 9 for plain pieces, strength 4 for anything with pale dots or flowers.

## Placement

On the 4,608 × 3,072 station the room starts at **(60, 980)** and measures **1,300 × 560**. The working canvas is 2,600 × 1,120. To convert an art point to a station point, halve its coordinates and add the room origin. Bounds and fields marked `world` already use station coordinates.

Draw layers in list order, from the back forward. Each file path starts here. Use the listed rectangle even when a background image is stored at lower resolution. An omitted `visible` means visible at rest. The three ground pieces overlap by two world pixels at each seam. The shelf fronts, counter, sticker trunk and the lip of the ostrich’s case are independent from the guests they cover. The full-room proofs are for review only.

| Find | Station centre | Hiding place | Guest |
| --- | --- | --- | --- |
| 13 · Little globe | 420, 1420 | Smallest of twelve round blue hat boxes | Hat-box peacock |
| 14 · Compass | 980, 1420 | Middle brass lock on the sticker trunk | Big rhino porter |
| 15 · Heart padlock | 1140, 1190 | Lower middle heart tag over the writing desk | Kangaroo clerk |

Each pair of covers has a common origin and size. Swap the cover, then show the loose find. The blue bowling ball is a lookalike. The shrew’s feet below the sticker trunk are a story clue. Use the complete shrew in front of the trunk for the walk out. The clerk’s paw, both moving tails, the rhino’s arm and the peacock’s fan overlap the bodies. A sleeve is drawn over the top of its arm with its cuff facing the way the arm goes. The armadillo has a second whole pose for rolling.

## Five wordless toys

- Lift the rose lid and show the yawn. Pass it to the seven other sleeping cases. Each has a lining behind its moving lid.
- Roll the luggage trolley forward and back, turning both wheels around their axles.
- Let the two hats jump separately off the fixed stand.
- Swap the dotted umbrella at the handle.
- Lift the little green trunk’s lid to show its eyes.

## Old suitcase

At **(200, 1160)** the top-left case peeks out of the shade. Skip it in the yawn chain. On the first tap it shuts its eye. On the second, shift that closed pose deeper into shadow. On the third, show the open case with Dragon Egg #2. Swap to the empty case and loose orange egg for the roll. This secret is separate from the three finds.

## Phone trial handoff

At scale 0.5 and sharpness 1.5, the estimated decoded sizes including bend poses are 3.62, 3.52 and 3.56 MiB. Use these settings for the first trial. At sharpness 2 the pieces exceed the 4 MiB target. These are estimates from the scene builder, before the full station and physical iPhone test. No interactions are wired in this art branch.
