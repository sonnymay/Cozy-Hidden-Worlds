# Cozy Hidden Worlds roadmap

Updated December 24, 2026. The project owner alone decides whether to offer the game for sale on Steam.

## Direction

Build a collection of original, lively hidden-object scenes. A player should be able to start with one tap, explore without pressure and see how helping someone changes the scene. Keep timed challenges out of the main path. Let small surprises reward curiosity even if the player picks another object.

## Playable now

- [x] Scene 1, Breadbox Hotel. Four clues lead to an animated breakfast delivery and illustrated postcard.
- [x] Thirty interactive guests and objects, guest reactions after the story, two levels of hints, optional music, zoom and reduced-motion support.
- [x] Dec 23 · Little finds. Collect a blue sock, a travel camera and a teddy bear in any order. The picture checklist offers clues and tracks each item once. The hunt can continue after the postcard.
- [x] Dec 23 · Second pass, completed the Dec 24 exchange early. The pilot catches a loose blue sock and returns it to the squirrels’ basket. Both rooms react. Reduced motion gives an immediate, silent thank-you.
- [x] Dec 24 · Guests talk. Lines appear in speech bubbles beside the speaker, change on repeat taps and can bring an answer from a neighbour. See [CLAUDE_REVIEW.md](CLAUDE_REVIEW.md) for the full review behind this change.
- [x] Dec 24 · [PR #2](https://github.com/sonnymay/Cozy-Hidden-Worlds/pull/2) fixed the frame limiter and postcard focus issues reported in the review.
- [x] Dec 24 · Hints and touch controls. Wide phones use the space beside the hotel. The second hint frames a gold ring clear of the controls. Pinching follows both fingers and a drag takes over a hint pan.
- [x] Dec 24 · Local saves. Breakfast progress, finds, settings and earned postcards survive reloads in the same browser when storage is available. Replay keeps the postcard.
- [x] Local browser build, standalone offline packaging and automated regression checks.

## Next priorities

**Handoff to Claude Code.** Both hints and local saves are complete. Stop gameplay changes here. Leave `src/game.js` untouched until Sonny confirms Claude Code's separation of shared code from the hotel has merged. During the wait, limit work to planning new finds and preparing their art and sounds. Finish Breadbox Hotel before beginning the Floating Market.

| Order | Work | How to check it |
| --- | --- | --- |
| 1 | Claude Code separates shared code from the hotel. | Keep existing saves, hints, guest interactions, delivery and replay working. |
| 2 | Grow the hotel to 12–15 hidden finds behind drawers, curtains, lids and other objects. | Check touch, keyboard and hints for closed and open hiding places. |
| 3 | Give every find a small animated scene and add a finale. | Check different orders, replay and reduced motion. |
| 4 | Add room sounds, longer music and separate volume controls. | Check audio settings on reload and keep silent play available. |

After the hotel, add a world picker and postcard album, then build an original Floating Market with layered art. Test switching scenes, independent progress, interactions and animation performance.

## Worlds after the first two

- **Festival Village** · Find the missing paper lanterns and watch neighbours light up the square.
- **Night Train** · Follow a mix-up of luggage tags between the dining car and sleeper cabins.
- **Rainy Café** · Match forgotten umbrellas to regulars and discover who left a sketch in the window seat.
- **More worlds** · Expand from playtest feedback. Give each scene a distinct sound, discovery and reason to return.

## Work remaining before a Steam release decision

- [ ] Agree on the scope of the paid game, finish the selected worlds and measure how often players start and finish without help. First target for testing is four of five new players starting unassisted.
- [ ] Test saves, migration, interrupted play, recovery, offline use and reset behavior across updates. Check that leaving a world releases its resources.
- [ ] Check readability, keyboard navigation, controller support, reduced motion, separate sound controls, localization and small displays with players.
- [ ] Select the desktop runtime and target systems. Profile load time, memory and frame pacing. Test windowed and full-screen modes, clean installs, updates and uninstalls on actual target hardware.
- [ ] Complete the [asset record](ASSETS.md), recover missing tool and source details, review commercial rights and check applicable Steamworks requirements and disclosures before submission.
- [ ] Prepare a reproducible desktop build and a recovery procedure. Validate any selected Steam features. Collect and triage playtest issues.
- [ ] Draft store materials from real gameplay, review the product description and support plan, and present the remaining risks to the owner for a decision.

## Daily practice

Use the latest main branch and respect the handoff above. Implement one visible improvement, run the tests and offline build, and play on desktop and phone layouts. Update this file and append a dated entry in [DEVLOG.md](DEVLOG.md). Keep the README accurate. Record sources for new images and sounds in `ASSETS.md`. Commit tested work with a date and a concise description. Verify the result on main and record blockers honestly.
