# The Floating Market

**Scene 2 · Rough layout · December 25, 2026**

![Pip arrives by water taxi as a bath otter drifts past the bridge to a kite workshop on a canal island](market-sketch.webp)

Pip waves to the cat on the lower-right landing. Follow the water taxi's wake past the otter in his bathtub, then cross the bridge with the kite carriers. A red fish kite marks the island so it is easy to spot from either bank.

| Place | What to look for |
| --- | --- |
| Canal boats | Pip's arrival dock, a floating bookshop, pottery and a parcel boat |
| Dock stalls | The left bank curves from a coconut stand to a bun steamer and flower garlands |
| Kite bridge | A procession carries a long paper kite up from the lower-left bank |
| Upstairs windows | Music, sewing and breakfast above a basket being lowered to the right dock |
| Kite workshop | Two raccoons fly the fish kite while a mouse untangles ribbon under the worktable |

The 1536 × 1024 postcard sets the layout of a 2304 × 1536 world. Multiply sketch coordinates by 1.5 for rough placement. Keep characters near hotel size at the same zoom. The target is about 45 characters and three finds in each place, 15 in all. The sketch shows positions and activity. The guest list and hiding spots can change after the phone test.

## Noodle boat study

![An apron-wearing otter reaches for the noodle a goose is stealing from the pot](noodle-boat.webp)

The boat has its own 3072 × 2048 artboard. Use [layers.js](noodle-boat/layers.js) to place the 21 cropped WebPs in order, back to front, at their top-left pixel coordinates. Draw layers marked `visible` for the pictured pose. The water is independent of the boat.

- Hide the `otter-` and `goose-` layers, `noodle` and `surprise` for a clean, stocked boat. Hide `water` to isolate the boat and wake.
- The two heads, reaching paw, ladle arm, wing and shadows have separate layers. Toggle `otter-blink` over the head to close the cook's eyes. The goose already has a closed eye. These pieces are cut for the study pose. Moving them far enough to reveal their joins would require painting the hidden surfaces.

## Playable test corner

`?world=floating-market` opens the boat as a small world with two clues, three finds and two toys. It is built from [scene.js](scene.js) alone, following [the scene guide](../../docs/SCENES.md). Players cannot reach it from the game and it is left out of the player build. `npm run build` writes it to `dist/Noodle-Boat-Preview.html`.

The boat is shown close up here, at half its artboard. In the market it should be about a tenth, so the otter stands as tall as a hotel guest.

**Layer check, December 25, 2026**

- **Alignment · good.** The 21 layers rebuild the reference picture. Fewer than 1 in 10,000 pixels differ visibly.
- **Style · good.** Outlines, blush, texture and warmth sit well beside the hotel. The boat's wood is a little grainier than the painted characters.
- **Movement · limited.** Nothing is painted behind the head, arms and wing, so they can only move slightly. Whole characters move freely.
- **Finds · need their own layers.** The egg, shrimp and chili are part of the pot and snack layers. A copied patch covers the gap for now.
- **Still missing** · hiding places with a closed and an open version.

The current market sketch shows a different noodle boat, with a dog and a bear. Decide which one stays before the final painting.

[Art sources](ASSETS.md)
