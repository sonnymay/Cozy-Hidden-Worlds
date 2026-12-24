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

The lettering uses [Caveat](licenses/Caveat.txt) and [Nunito](licenses/Nunito.txt) from `assets/fonts/`. Both carry the SIL Open Font License 1.1.

For each new image or sound, log its creation date, tool and prompt or source. Preserve the original and any licenses. Record which layers or edits were used in the game.
