# Cozy Hidden Worlds asset record

Dates below are the first commits in this repository or the date of a change in use. The original [Breadbox Hotel commit](https://github.com/sonnymay/Cozy-Hidden-Worlds/commit/3154150) includes the media and credits generative image tools. Its source files are under `scenes/breadbox-hotel/`. The original generator names, exact prompts and generation dates are absent from that commit. Recover those records and check rights before any commercial release decision.

| Date | Image or sound | Tool and source |
| --- | --- | --- |
| 2026-12-22 | Hotel illustration | Generative image tools. `source.webp` in `3154150` supplies the hotel, guests and luggage tag. |
| 2026-12-22 | Background repairs | Generative image tools. `clean.webp` in `3154150` supplies the background where sprites move. |
| 2026-12-22 | Six Pip poses | Generative image tools. `pip.webp` in `3154150` supplies the sprites for the delivery. |
| 2026-12-22 | Breakfast postcard | Generative image tools. `postcard.webp` in `3154150` supplies the ending and WebP download. |
| 2026-12-22 | Music-box theme | Programmatic composition per the README. `melody.mp3` in `3154150`. The specific rendering tool is unrecorded. |
| 2026-12-22 | Interaction sounds | Web Audio API. `note` and `chord` in `src/game.js` generate the existing effects. |
| 2026-12-22 and 23 | Toolbar and checklist icons | Lucide SVG paths in `src/icons.js`. See [license](licenses/Lucide.txt). |
| 2026-12-23 | Sock, camera and bear pictures and delivery effects | Canvas 2D. `world.js` cuts the finds from the hotel illustration and draws the effects. See `e711e73` and `4f44e62`. |
| 2026-12-24 | Review screenshots | Chromium captures from `7dded94` in `docs/review/` include `before-fox.jpg`, `after-fox.jpg`, `after-phone.jpg` and `after-conversation.jpg`. Documentation only. |
| 2026-12-24 | Postcard toolbar thumbnail | The browser scales the existing `postcard.webp` with CSS. No additional image file. |
| 2026-12-25 | Group photo | `family.webp`. Guests, finds and background cut from `source.webp`, `clean.webp`, `pip.webp` and the in-game drawings, then arranged with Python (Pillow and OpenCV). The tablecloth is drawn in code. No outside images. |

Floating Market art is recorded in [its own folder](scenes/floating-market/ASSETS.md).

The lettering uses [Caveat](licenses/Caveat.txt) and [Nunito](licenses/Nunito.txt) from `assets/fonts/`. Both carry the SIL Open Font License 1.1.

For each new image or sound, log its creation date, tool and prompt or source. Preserve the original and any licenses. Record which layers or edits were used in the game.

## 2026-12-24 · Sound

Sound generated all four originals for this game. FFmpeg encoded the files in `scenes/breadbox-hotel/`. The instrumental has a gentle fade at both ends. Room recordings were levelled and faded. On 2026-12-25 mp3gain lowered `melody.mp3` and `morning.mp3` by 7.5 dB and the three room files by 4.5 dB without re-encoding. The birds were high-pass filtered and trimmed to 5.6 seconds.

| File | Prompt |
| --- | --- |
| `morning.mp3` | Original instrumental for a cozy picture-book hotel at sunrise. Slow lilting 72 bpm, warm felt piano and a delicate music box with muted upright bass and light pizzicato strings. A simple curious theme wanders into a softer contrasting middle and returns gently at the end. Keep it intimate, unhurried, acoustic and low in dynamics, no voices, drums or environmental sounds. End on a soft sustained resolution with a short natural decay. |
| `sparrows.mp3` | An open attic window at sunrise, a couple of tiny sparrows chirping softly in the garden just outside, a light breeze rustling leaves below. A few short natural tweets separated by quiet air. No people, speech, music, or wind buffeting. Gentle close stereo field recording, soft onset and tail. |
| `clock.mp3` | Close, warm room sound of an antique wooden pendulum clock in a peaceful hotel lobby. Soft regular tick tock with tiny wooden mechanism clicks, restrained room reflections and otherwise quiet air. No alarm or chiming, no voices, no music. |
| `oven.mp3` | Quiet cozy bakery. Very gentle close-up crackling of a small wood fire in a brick bread oven. Tiny dry pops over the warm hushed sound of glowing embers, quiet and natural, no big bangs or voices or music. Soft start and tail. |

## 2026-12-24 · Little finds illustrations

Codex authored the following original Canvas 2D drawings in JavaScript for Breadbox Hotel. The game renders them as separate layers over the existing painting. The background and character images are unchanged. The source files below are in `scenes/breadbox-hotel/`.

| Image or layer | Source |
| --- | --- |
| Sealed letter, ball of yarn, night star, bumblebee | `treasures.js` draws the four attic pictures for the checklist, hiding places and returns. |
| Crescent moon, pink seashell, copper key, peacock quill | `treasures.js` draws the four middle-floor pictures. |
| Honey roll, flour butterfly, mint macaron, honey tea | `treasures.js` draws the four bakery and café pictures. |
| Trunk, hampers, drawers, gingham curtains and flap, book, bread box, flour tin and tea tin | `hunt.js` draws each moving front, lining, clasp and green check at the coordinates in `treasures.js`. |
| Instant photo, scarf, return effects and illustrated finale | `hunt.js` draws the photo frame, scarf, flowers, thread, writing, bubbles, lights, ribbon, garland and confetti. The photo uses the lobby crop from `source.webp` at (680, 426), 333 × 154. The garland reuses the twelve drawings and the original sock, camera and teddy cutouts from `world.js`. |

## 2026-12-24 · Hiding places and room jokes

Codex drew the following layers with JavaScript and Canvas 2D. All paths and cutouts use the coordinates of the existing 1536 × 1024 `scenes/breadbox-hotel/source.webp` from `3154150`. The source images and sound files are unchanged. These fronts replace the earlier clasp and glint design.

| Layer | Source and treatment |
| --- | --- |
| Attic suitcase, fruit basket, bookshelf and window box | `treasures.js` traces the original contours. A paper tag, basket weave, book bands and wood edges follow those surfaces. The fruit lifts as a separate piece. |
| Gingham curtain, towel basket, desk drawer and green book | `treasures.js` clips the original cloth, towels, desk grain and single 11 × 27 book spine. The night sky, drawer pull, lining and open pages are drawn paths. |
| Van crate, flour tin, pastry drawer and tea caddy | `treasures.js` uses the original crate slats, tin lid, counter and shelf. New strokes draw the rolled rim, wood recess and leaf motif. |
| Sheep in a nightcap | `hunt.js` draws the sheep above the chest lid cut from (688, 278), 43 × 14. |
| Snail in a post cap | `hunt.js` draws the shell, snail, cap and flap over the envelope cut from (724, 427), 19 × 14. |
| Flour puff | `hunt.js` draws the visitor and flour specks with a jar lid cut from (530, 705), 28 × 11. |
| Whole hotel comparison for Sonny | Playwright and Chromium captured the unobstructed game canvas at 1536 × 1024 with reduced motion and the same camera. `Breadbox-Hotel-Before.png` uses `d9be634` and `Breadbox-Hotel-After.png` uses this change. Both are for review only. |

## Bathtub test pictures

`docs/bathtub-test/*.png` are enlarged crops of `scenes/floating-market/market-sketch.webp` and `scenes/breadbox-hotel/source.webp`. They are for an art test only and are not in any build.

## 2026-12-27 · Opening sounds

Codex created three original effects with JavaScript and the Web Audio API. The source is `openingBuffer` in `src/audio.js`. Each sound lasts 180 ms at 24 kHz in mono and uses no external recording. The hotel assigns these sounds in `scenes/breadbox-hotel/treasures.js` and `scenes/breadbox-hotel/story.js`.

| Sound | Source and use |
| --- | --- |
| Knock | Two damped taps for the suitcase, shelf, desk drawer, crate, pastry drawer and blanket chest. |
| Rustle | Two soft swells of filtered noise for the baskets, window box, curtain, book and mail cubby. |
| Pop | A rising tone that fades quickly for the flour tin, tea caddy and flour jar. |
