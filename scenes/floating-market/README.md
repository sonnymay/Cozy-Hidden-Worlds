# The Floating Market

**Scene 2 · Playable · December 26, 2026**

![The Floating Market with a kite workshop surrounded by busy canal boats](market.webp)

Run `npm run dev` from the repository root and open [`?world=floating-market`](http://127.0.0.1:4173/?world=floating-market), or run `npm run build` and open `dist/Floating-Market.html`, one file that plays offline. The hotel does not link here yet. That needs its own painting of the way out.

- **The story** · Find Pip, the bather, the kite flyer and the noodle thief. It ends with one very long noodle and the whole market cheering.
- **15 finds** · One tap opens the hiding place, the prize flies home to its owner, and the owner keeps it. All 15 start a party.
- Lanterns, flower pots, the big kite, the buns and the water answer a tap without words. The flower and parcel boats bump by themselves, or when tapped.
- With reduced motion, or the pause button, everything holds still and stays playable.

[Full file list](FILES.md) · [Sources](ASSETS.md) · [Original-size corner stack](corner/layers.json)

## How it is put together

| File | Holds |
| --- | --- |
| [market.js](market.js) | Where everything stands: guests, boats, finds and camera spots |
| [people.js](people.js) | Who each guest is: how they move, which paw waves, what they say |
| [life.js](life.js) | The movements themselves: walk, hop, sway, pull, doze, bump |
| [parts.js](parts.js) | Cuts paws, tails and ears out of the painted guests when the world opens |
| [world.js](world.js) | Draws it all |
| [story.js](story.js) | Hands it to the shared game |
| [art.js](art.js) | Every picture the game loads |

To make a guest livelier, change one line in `people.js`. An outline only has to be roughly right, because the painted ink line decides where a paw ends.

Check a new part against bright magenta at both ends of its swing. A limb bends by itself. If moving it uncovers a cheek or a chest, add a `mend`, or a `side` so it only swings over the body. Repaired this way on December 26: the otter cook, the goose, the juggler, the kingfisher, the pinwheel cub, the tailor, Mali, the bun waiter and the coconut pup. The lute player, tea pig, flower boat rabbit, biggest fan and kite helper swing one way only. The sloth, garland seller and welcome cat were cut again.

## One camera

The market uses the shared camera in `src/game.js`. The preview's own player and camera are gone. Its good idea stayed: a clue must bring the hiding place into view. The shared camera glides to the named place, then moves over just far enough that the target is on screen and not under a button.

**Do the place names fit?** Yes. All 15 finds sit in the painted area they are named after. The Bath duck is a canal find because its bowl is on a boat on the canal. What was wrong was the camera: Canal boats had one camera spot, at the taxi pier, far from the noodle boat. It now has two, and a clue visits the nearer one. `tests/camera.test.cjs` checks every find and story step from three starting points on six screen sizes, with and without motion.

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

The first three-find corner is now the worked example for [the scene guide](../../docs/SCENES.md). It lives in `tests/fixtures/noodle-corner.js`, is played by the tests and is never shipped.

**Historical layer check for the original test corner, December 25, 2026**

- **Alignment · good.** The 21 layers rebuild the reference picture. Fewer than 1 in 10,000 pixels differ visibly.
- **Style · good.** Outlines, blush, texture and warmth sit well beside the hotel. The boat's wood is a little grainier than the painted characters.
- **Movement · limited.** Nothing is painted behind the head, arms and wing, so they can only move slightly. Whole characters move freely.
- **Finds · need their own layers.** The egg, shrimp and chili are part of the pot and snack layers. A copied patch covers the gap for now.
- **Still missing** · hiding places with a closed and an open version.

The large market keeps the otter and goose. Its 15 finds are independent of the three study items.

[Art sources](ASSETS.md)
