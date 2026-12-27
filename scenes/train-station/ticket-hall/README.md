# Ticket hall · Scene 3

[At rest](../ticket-hall.webp) · [Open](../ticket-hall-open.webp) · [Guests on pink](../ticket-hall-guest-check.webp) · [File inventory](FILES.md) · [Art sources](ASSETS.md)

![Ticket hall with the three finds hidden](../ticket-hall.webp)

## Place the hall

The room begins at **(1420, 680)** and measures **1500 × 860** on the 4608 × 3072 station. [placement.json](placement.json) uses a 3000 × 1720 artboard. Halve local coordinates and add the room origin. Bounds and fields named `world` already use station units.

Draw the layers in order from back to front. File paths start in this folder. Each entry gives the full display rectangle. A smaller stored image uses the factor `detail`. Layers are visible at rest unless marked false. Load the three ground strips with a five-world-pixel overlap. The background has no guests, board, clock or stalls. Each guest belongs to a single section. Keep the ticket seller behind the counter and the stamping arm over it, tucked under the sleeve. Both ears sit behind the basset’s head. The sleeve is two pieces: all of it behind the arm, and its near side with the button in front, so the arm comes out of the cuff. The magpie’s polishing wing, the giraffe’s tail and the crab’s camera also move independently.

## Reveals

| Find | Station centre | Cover and reaction |
| --- | --- | --- |
| 4 · Blue ticket | 1850, 1400 | Open the blue sea fold. The llama’s map snaps shut around it and takes one step on the exposed hooves. |
| 5 · Little gear | 2170, 860 | Swing the middle brass flower aside. The clock hands and the upside-down bat spin together. |
| 6 · Pencil stub | 2700, 1380 | Lift the tied newspapers. The pelican tries to tuck the pencil behind a missing ear, then keeps it in its beak. |

Swap each closed cover for its open counterpart at the same origin. Reveal its separate find, then pass it to the named guest. The gear on the smiling daisy poster is a lookalike. For the llama’s last pose, swap the broad map and sea fold for the narrow map in front of the complete llama.

## Story, toys and departures

The mole stamps Pip’s ticket, then the sill, then its own nose. Each impression is separate. The ducklings share one coat and count as one guest. The guard sleeps on the mat below the board.

- The wooden train follows the wall map from the loaf to the boat, clock and wrapped stops. It runs out of view and peeks back.
- The lamp beside the departure board swings on its loop when tapped or nudged by the giraffe.
- Three tickets fan out from the brass slot.
- The shoe-shine cushion turns above the fixed pedestal.
- The daisy poster winks on the same rollers.

Each flap takes a picture at its centre. The six arrivals show the long dog, bathing otter, steamed bun, holiday penguin, hats and tiny duckling train. When Pip leaves, repeat the strawberry hood on all four flaps and wiggle the first wrapped stop. These are pictures for the board. The trains themselves belong outside this room.

## Fifth brush

Keep four wooden brushes on the left. The next spot at **(1560, 1330)** is reserved for Claude to place the existing detective. No hedgehog is included. In art pixels, the guest rectangle is **(230, 1248, 100, 104)** and the magnifier rectangle is **(331, 1224, 105, 128)**. Set the feet on the shelf at **y = 1324**. The bottom allowance overlaps the front edge of the shelf. The name for the whole group is “Brushes”.

## Phone trial

The three sections at scale 0.5 and sharpness 1.5 use an estimated **3.64, 3.94 and 3.81 MiB** decoded, including prepared limb poses. The proofs are outside that budget. Sharpness 2 was also used for joint inspection. This branch supplies artwork and placement data only. Interactions and physical phone testing are still to come.
