# The Floating Market

**Scene 2 · Full art preview · December 25, 2026**

![The Floating Market with a kite workshop surrounded by busy canal boats](market.webp)

Open [index.html](index.html) locally or run `npm run dev` from the repository root and visit [the full market](http://127.0.0.1:4173/scenes/floating-market/index.html). This silent art preview runs independently of Claude's three-find corner. It uses a separate local save. The hotel, world selector and player build are unchanged.

- Drag to explore. Pinch, scroll or use + and − to zoom. **All** shows the entire canal. Choose a place below the painting to bring all three hiding spots into view. If your next clue is offscreen, the hint shows its place before the gold ring points to the exact spot.
- Tap a find or its hiding place once. The three pictures put missing finds first. Tap one repeatedly for a riddle, a plain clue, then a gold ring. Some guests offer help, others play a trick. The boats sometimes bump.
- **Still** holds the scene steady. It starts from your device's reduced-motion setting. Arrow keys pan, F shows the whole world, H gives the next hint, and Enter on the canvas collects a circled find. **Replay** appears after all 15.
- [Full file list](FILES.md) · [Sources](ASSETS.md) · [Market data](market.js) · [Original-size corner stack](corner/layers.json)

## Five places

[Original layout sketch](market-sketch.webp)

Pip waves to the cat on the lower-right landing. Follow the water taxi's wake past the otter in his bathtub, then cross the bridge with the kite carriers. A red fish kite marks the island so it is easy to spot from either bank.

| Place | What to look for |
| --- | --- |
| Canal boats | Pip's arrival dock, a floating bookshop, pottery and a parcel boat |
| Dock stalls | The left bank curves from a coconut stand to a bun steamer and flower garlands |
| Kite bridge | A procession carries a long paper kite up from the lower-left bank |
| Upstairs windows | Music, sewing and breakfast above a basket being lowered to the right dock |
| Kite workshop | Two raccoons fly the fish kite while a mouse untangles ribbon under the worktable |

The 2304 × 1536 world has 47 distinct guests and three finds per place. Each background sheet is 1536 × 1024. Top-left origins are (0, 0), (768, 0), (0, 512) and (768, 512). Composite these first, then place the people, boats and foregrounds using the full-world positions. No character crosses a cut in a background sheet.

The six files in [corner](corner/) use the same 3072 × 2048 frame. Draw 01 through 04 in order and use either version of 05. Use the original study for smaller moving parts.

## Noodle boat study

![An apron-wearing otter reaches for the noodle a goose is stealing from the pot](noodle-boat.webp)

The boat has its own 3072 × 2048 artboard. Use [layers.js](noodle-boat/layers.js) to place the 21 cropped WebPs in order, back to front, at their top-left pixel coordinates. Draw layers marked `visible` for the pictured pose. The water is independent of the boat.

- Hide the `otter-` and `goose-` layers, `noodle` and `surprise` for a clean, stocked boat. Hide `water` to isolate the boat and wake.
- The two heads, reaching paw, ladle arm, wing and shadows have separate layers. Toggle `otter-blink` over the head to close the cook's eyes. The goose already has a closed eye. These pieces are cut for the study pose. Moving them far enough to reveal their joins would require painting the hidden surfaces.

## Original playable test corner

`?world=floating-market` opens the boat as a small world with two clues, three finds and two toys. It is built from [scene.js](scene.js) alone, following [the scene guide](../../docs/SCENES.md). Players cannot reach it from the game and it is left out of the player build. `npm run build` writes it to `dist/Noodle-Boat-Preview.html`.

The boat is shown close up here, at half its artboard. In the market it should be about a tenth, so the otter stands as tall as a hotel guest.

**Historical layer check for the original test corner, December 25, 2026**

- **Alignment · good.** The 21 layers rebuild the reference picture. Fewer than 1 in 10,000 pixels differ visibly.
- **Style · good.** Outlines, blush, texture and warmth sit well beside the hotel. The boat's wood is a little grainier than the painted characters.
- **Movement · limited.** Nothing is painted behind the head, arms and wing, so they can only move slightly. Whole characters move freely.
- **Finds · need their own layers.** The egg, shrimp and chili are part of the pot and snack layers. A copied patch covers the gap for now.
- **Still missing** · hiding places with a closed and an open version.

The large market keeps the otter and goose. Its 15 finds are independent of the three study items.

[Art sources](ASSETS.md)
