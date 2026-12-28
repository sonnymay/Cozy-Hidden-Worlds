# Waiting room · Scene 3

[At rest](../waiting-room.webp) · [Open](../waiting-room-open.webp) · [Guests on pink](../waiting-room-guest-check.webp) · [Inventory](FILES.md) · [Art sources](ASSETS.md)

![The yak’s scarf winds around the chess players and both benches](../waiting-room.webp)

## Placement

The waiting room occupies **(2980, 420) to (4510, 940)** on the 4608 × 3072 station. It is 1530 × 520 world pixels. [placement.json](placement.json) uses a 3060 × 1040 artboard. Halve each local coordinate and add the room origin. The bounds and fields named `world` already use station units.

Keep the full artboard origin for every section. Paths in the layer list start in this folder. The image dimensions are the display rectangle multiplied by `detail`, which defaults to 1. Show each layer unless `visible` is false. Draw the four grounds first, then the remaining layers in list order. The sections are numbered west to east and listed in paint order **1, 3, 2, 4** so the chess table, radiator and scarf joins overlap correctly. The ground strips overlap by five station pixels.

The sketch’s two rows stay in place. The lower right bench seats the skunk and lemur. The opossum hangs between the coats above the umbrella handles. Draw the wicker stand and its brass rim as one piece in front of the umbrellas. The cuckoo door clears the birds.

## Finds

| Find | Station centre | What opens | Reaction |
| --- | --- | --- | --- |
| 7 · Chess horse | 3300, 600 | The middle egg lifts aside in the antler nest. | The tortoise plays one move. The hare falls off the chair. The moose sleeps on. |
| 8 · Pink comb | 3800, 840 | One pink rib slides left. | The lion’s mane goes flat, then springs back. |
| 9 · Candy cane | 4350, 700 | One curved handle leans aside. | The meerkat stretches to twice its height, looks out, then shrinks. |

Each closed and open pair occupies the same transparent rectangle. Swap the two layers and show the independent prize. Keep the basket in front and the chair under the hare. The horse in the wall painting is a lookalike. The tortoise says “That horse never moves.”

## Guests and movement

The guest proof shows three rows, with the resting pose first. The columns run from left to right in the order below. Bodies are complete behind the loose pieces. The hare’s vest is sleeveless. The yak’s fur and each hoof move together, with the scarf between the lap and both forelegs.

| Guest | Moving pieces and registration |
| --- | --- |
| Sleeping moose | Turn the ear at the cheek. Keep the nest and antlers together. The three napping birds can breathe independently. |
| Thinking tortoise | Bend the long foreleg from the shell towards the board. |
| Restless hare | Tap one foot and then both. Both thighs remain on the whole body. |
| Shy lion | He has no front legs, so the paper never leaves his lap. Lower it for a peek, or let it unfold upwards from its bottom edge while he ducks. Swap to the flat-hair picture for the comb. |
| Lookout meerkat | Flick the tail. Keep the feet at local y = 405 for the double-height pose. |
| Knitting yak | Alternate the two needle tips above the red scarf. |
| Skunk with flowers | Sway the white-tipped tail and lift the bouquet. Three hidden loose flowers can scatter when the friend arrives at the ending. |
| Yo-yo lemur | Sway the tail and swing the yo-yo outwards from the paw. The string wrapped around the belly stays tangled. |
| Coat-rack opossum | Let the sleeper rock under the curled tail. Keep the loop on the peg. |

## Five wordless toys

- Rattle the pink heater ribs in sequence. Only the current centre rib should move.
- Swing the acorn. The cuckoo steps out and forgets what it wanted to say.
- Ripple the scarf from the yak to the tassels. Its ordered runs cross three sections and need to move together.
- Squash the cushion to send three loose feathers into the air.
- Let the goldfish wave its small fin in the bowl.

## Repairs made while wiring

All of them reuse the same paintings.

- The ten contact shadows were almost white. They are now the warm brown of the other rooms.
- The scarf showed cut ends where its runs meet. The runs now line up and overlap softly, and the lower one climbs into the roll.
- The coral hook and the candy cane floated behind the stand. The stand is now two pieces, front and back, and both sit 44 local pixels lower, inside it.
- The shy lion was replaced on 2026-12-28. The old one had painted front legs that showed when the paper went up. The new one sits in the same place at the same size, and the paper and its paws are one layer.
- The flat-haired lion was tidied later that day: no loose mane under the ears, and a clean outline. Both lions are exactly 213 × 237 pixels in the same place, or he would jump when they swap. The flat mane stays for one second, then poofs back a little too big before it settles.
- A pair of paws holds the flowers, painted on 2026-12-27. They lie right in front of the bouquet and share its every move. The bouquet sits 62 pixels right and 13 down from its first place, between the paws.

## Art checks

At scale 0.5 and sharpness 1.5, the four sections from west to east use an estimated **3.70, 3.32, 3.26 and 1.74 MiB** including prepared poses. The review pictures stay out of the layer list. All 102 sampled guest poses at sharpness 1.5 and 2 passed the project’s pink-hole test in an offline canvas check. The pictures and registration data are ready for integration. The room is wired in [station-waiting-room](../../station-waiting-room/scene.js). The pink check covers 987 poses there. Testing on a real phone is still to do.
