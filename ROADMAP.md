# Cozy Hidden Worlds roadmap

Updated January 2, 2027. The project owner alone decides whether to offer the game for sale on Steam.

## Direction

Build a collection of original, lively hidden-object scenes. A player should be able to start with one tap, explore without pressure and see how helping someone changes the scene. Keep timed challenges out of the main path. Keep every line short and simple, with little to read and no puzzles that need hard thinking. Let small surprises reward curiosity even if the player picks another object.

## Playable now

- [x] Scene 1, Breadbox Hotel. Four clues lead to an animated breakfast delivery and illustrated postcard.
- [x] Thirty interactive guests and objects, guest reactions after the story, two levels of hints, optional music, zoom and reduced-motion support.
- [x] Dec 23 · Little finds. Collect a blue sock, a travel camera and a teddy bear in any order. The picture checklist offers clues and tracks each item once. The hunt can continue after the postcard.
- [x] Dec 23 · Second pass, completed the Dec 24 exchange early. The pilot catches a loose blue sock and returns it to the squirrels’ basket. Both rooms react. Reduced motion gives an immediate, silent thank-you.
- [x] Dec 24 · Guests talk. Lines appear in speech bubbles beside the speaker, change on repeat taps and can bring an answer from a neighbour. See [CLAUDE_REVIEW.md](CLAUDE_REVIEW.md) for the full review behind this change.
- [x] Dec 24 · [PR #2](https://github.com/sonnymay/Cozy-Hidden-Worlds/pull/2) fixed the frame limiter and postcard focus issues reported in the review.
- [x] Dec 24 · Hints and touch controls. Wide phones use the space beside the hotel. The second hint frames a gold ring clear of the controls. Pinching follows both fingers and a drag takes over a hint pan.
- [x] Dec 24 · Local saves. Breakfast progress, finds, settings and earned postcards survive reloads in the same browser when storage is available. Replay keeps the postcard.
- [x] Dec 24 · Worlds are separate from the shared game. A new world loads from its own folder with `?world=<id>`. See `src/worlds.js`.
- [x] Dec 24 · A second instrumental, three room sounds and separate saved volume controls for music, rooms and effects.
- [x] Dec 24 · Fifteen Little finds. Twelve new treasures sit behind moving covers across three floors. Hints, touch and keyboard support both opening and collecting. Open places and earned finds survive reloads.
- [x] Dec 24 · A short scene for every find, a thank-you when all fifteen finish and still alternatives with reduced motion.
- [x] Dec 24 · All twelve hiding places follow the original painting. The green book fits its shelf. The shared gold catches and glints are gone. Pip crosses in front of open furniture.
- [x] Dec 24 · Three repeatable jokes, one on each floor, leave the hunt and breakfast unchanged.
- [x] Dec 24 · The picture list fills gaps with missing finds after each pickup and on reload. The arrow disappears when all remaining pictures fit.
- [x] Dec 26 · Scene 2, Floating Market. A canal market larger than the screen with 47 moving guests, four story steps and 15 finds. Opens at `?world=floating-market`, not from the hotel yet.
- [x] Local browser build, standalone offline packaging and automated regression checks.

## Next up · Finish the hotel

The hiding places are reviewed and approved. Keep the hotel id and all find ids stable. Hotel content belongs in `scenes/breadbox-hotel/` and reusable behavior belongs in `src/`.

- [x] Dec 24 · Playing again asks first, the bulb always gives hints and clues wait for the player.
- [x] Dec 25 · Phones open on Pip, buttons are at least 44 px, music starts softer and the postcard counts what is still hiding.
- [x] Dec 25 · One tap opens and collects, guests say their own thanks, lookalikes get jokes and finds fly to the list.
- [x] Dec 25 · Clues moved off the picture. Seven silly toys, four ways to open a hiding place, a group photo ending and neighbours who cheer for breakfast.
- [x] Dec 26 · Fox can answer the moon riddle after breakfast. Tapping the bed opens the postcard only when no Little finds clue is active. The luggage tag still works throughout.
- [x] Dec 27 · Twelve hiding places and three jokes make a soft knock, rustle or pop as they open. Effects controls the volume. Pausing motion silences these sounds.
- [x] Dec 28 · Landscape clues leave space for the picture list, the luggage tag and the side buttons. A clue moves up to reveal a low hiding place or hint ring.
- [x] Dec 29 · Turning the phone keeps the selected clue and its gold ring in view. Checked the first hint, mint macaron drawer and clue dismissal in a narrow landscape browser with motion on and paused.
- [x] Dec 30 · The bulb and **H** keep helping with the selected Little find even before breakfast, including when the pictures are folded or on another page. Tap the luggage tag to switch back to breakfast.
- [x] Dec 31 · Hotel guests remember all 15 finds. Tap again after a delivery to hear what happened next. The kittens have a special reply once they have both the yarn and the star. Guest bubbles fit around phone controls and adjust when the screen turns.
- [x] Jan 1 · Reopening the photo album keeps your place in the hunt. The same riddle, clue or ring returns when you close it, even if you turn the phone.
- [x] Jan 2 · A brass magnifying glass marks the Little find you're looking for. Collecting another object keeps that picture in view. If you browse away, the next hint brings its page back.
- [ ] Run the [five-find fun test](FUN_TEST.md) with riddles and helpful guests. Include a hunt after breakfast. Watch for players returning to guests on their own, then decide on the other ten riddles.
- [ ] Test with 3 to 5 new players. Note where they get stuck, which taps they miss and whether anyone finds a joke.
- [ ] Test on a real iPhone with sound, including turning the phone during a hint. Check Safari and Firefox.
- [ ] Fix what those tests show. Sonny then decides whether the hotel is finished.

- [x] Dec 25 · Worlds share sound, motion and lessons already seen. Each keeps its own progress.
- [x] Dec 25 · One Floating Market test corner built from data and painted layers. See [docs/SCENES.md](docs/SCENES.md).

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

Use the latest main branch. Implement one visible improvement, run the tests and offline build, and play on desktop and phone layouts. Update this file and append a dated entry in [DEVLOG.md](DEVLOG.md). Keep the README accurate. Record sources for new images and sounds in `ASSETS.md`. Commit tested work with a date and a concise description. Verify the result on main and record blockers honestly.
