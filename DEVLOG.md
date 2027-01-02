# Cozy Hidden Worlds development log

Dates follow America/Chicago. Each entry records the playable change, how it was checked, the next priority and the remaining work for a Steam release decision.

## 2026-12-22 · Scene 1, Breadbox Hotel

### Built

- Established Cozy Hidden Worlds as the game and Breadbox Hotel as its first scene. Separated the scene's illustrations, animation, guest dialogue and objectives from the shared game controls.
- Finished the breakfast story. Find Pip, choose jam, visit the bear baker and ring the desk bell. Pip hops across the hotel to Fox. A postcard opens at the end and the guests have new things to say.
- Added 25 interactive areas, a hint followed by a visual cue, optional music and sound, zoom, drag, keyboard controls and reduced motion. The pilot and bread lift now respond at their animated positions.
- Fixed the initial speaker icon, a visible seam in the changing clue tag and the ending for a very fast playthrough with motion paused.
- Added local play, an offline HTML packager, asset notices, play instructions, a test suite and a roadmap.

### Checked

- All nine Node tests passed. They cover the offline package, guest locations, story and replay, alternate jam jars, hints, moving targets, reduced motion, portrait navigation, initial icons and control state.
- Built the single-file game and checked that the source server delivered all 14 runtime files byte for byte. Rendered all six tag states and sampled 16 full-resolution frames of the delivery.
- Played from the first clue through the illustrated ending and replay in a desktop browser. Checked sound controls, the pilot, the updated labels and the browser console. No application errors appeared.
- Earlier checks covered a narrow browser view. Physical phone testing, controller testing and desktop packaging remain open.

### Next

Add an optional three-object hunt in the hotel, with any-order collection, a clear count and no penalty for repeat taps.

### Remaining before a Steam decision

Only Scene 1 is playable. Reloading clears progress. The next milestones include a scene picker, saves, new worlds, feedback from players, performance checks, desktop builds and a review of assets and store materials. See [ROADMAP.md](ROADMAP.md) for the full list. The project owner makes the release decision.

## 2026-12-23 · Little finds at Breadbox Hotel

### Built

- Finished the optional search for a blue sock, a travel camera and a teddy bear. The checklist uses pictures from the hotel illustration. Find the three in any order, even with the checklist folded away. Multiple matching socks count once.
- Added keyboard selection, written clues and a gold ring that follows each object. Finding the highlighted object restores the previous view unless the player has panned or zoomed. With motion off, the ring stays still and the view changes immediately.
- Kept breakfast independent. The checklist hides during delivery. **Keep exploring** preserves progress and **Play again** clears both activities.
- Corrected an overlap between the teddy and desk bell on small screens. Fixed a 55-pixel shift that could clip the checklist when leaving the postcard.

### Checked

- All 18 Node tests passed, including nine new tests covering all six collection orders, repeat taps, different socks, optional play, postcard progress, hints, camera control, small screens and keyboard input. The offline build succeeded.
- In desktop Chrome, collected two items, finished breakfast, returned to the hotel, completed the hunt and replayed. Checked the two hints, collapsed checklist, count and checkmarks. Both postcard buttons left the frame in place after the fix. No game errors appeared in the console.
- Checked all three picture cutouts and rendered the gold rings with motion on and off. A long full-resolution render was terminated. Reran the position check using 241 smaller frames. All 6,748 checks passed for the three items and the bell across seven scales.
- The extra phone layout preview returned HTTP 404. Portrait and small landscape input were simulated. Physical phone testing and listening checks remain open.

### Next

Have the pilot return the sock to the laundry crew, with a reaction in both rooms and a quiet version for players who turn off motion.

### Remaining before a Steam decision

Reloading still clears progress. Work remains on saves, more worlds, the scene picker and album, player and accessibility testing, performance, desktop packaging, asset review and store materials. See [ROADMAP.md](ROADMAP.md) for the full list.

## 2026-12-23 · Second pass · A special delivery

### Built

- Completed the Dec 24 guest exchange early. When the blue sock comes loose, the mouse pilot catches it on the paper plane and drops it into the laundry basket. The squirrels wag their tails and the pilot answers their hearts with one of his own. The pilot and laundry crew have new replies after the delivery.
- Kept the exchange optional and playable alongside breakfast. A narrow view briefly frames both rooms. Players can take over by dragging. The sock stays in the basket through **Keep exploring** and goes back on the line with **Play again**.
- Added a quiet alternative. With reduced motion or pause active, the sock arrives immediately with still hearts, a written thank-you and no sock chime. Pausing during the flight completes the return once. Newer clues take priority over the thank-you.

### Checked

- All 25 Node tests passed, including the 18 existing checks and seven new ones. The new checks cover the flight and both reactions, offline reduced motion, pausing in four phases, message timing, breakfast and replay, portrait framing and tapping the pilot separately from the sock. The standalone HTML build succeeded.
- Inspected rendered animation frames and played the scene in desktop Chrome. Verified the flight, basket, both replies, paused collection, mid-flight pause, resuming, all three finds, the breakfast postcard and replay. No game errors appeared in the console.
- Fixed two issues found during testing. A small-screen tap on the pilot could select the sock, and pausing mid-flight could leave the launch message visible after delivery. Both fixes have regression tests.
- Phone sizes and the system reduced-motion preference were simulated. Physical phone testing and listening checks remain open.

### Next

Refine hints and touch controls. Keep the clues clear of their targets and check that a second hint brings an offscreen object into view on narrow screens.

### Remaining before a Steam decision

Progress still resets on reload. Remaining work includes saves and recovery, more worlds, a picker and album, accessibility and player testing, desktop builds and performance checks, asset review and store materials. See [ROADMAP.md](ROADMAP.md) for the full list.

## 2026-12-24 · Guests talk, with an independent review

### Built

- Moved guest replies from the distant toast into speech bubbles that follow the speaker and avoid the controls. Hints and story clues keep the toast.
- Gave every guest more lines. Many start a short exchange that a neighbour answers. Added the deer, badger, chipmunk and two more hedgehogs, for 30 guests.
- Wrote [CLAUDE_REVIEW.md](CLAUDE_REVIEW.md) with scores, confirmed bugs, ten ranked improvements and a 30-day plan.

### Checked

- All 33 Node tests passed, including eight new ones. The standalone build succeeded and played from the first clue through the finds, postcard and replay in Chromium without errors.
- Checked the bubble position for every guest at five screen sizes, plus keyboard and reduced-motion play. Phones were emulated. Physical phones and listening checks remain open.

### Next

Fix the frame limiter in `src/game.js`. It draws 30 times a second on a 60 Hz screen instead of the intended 50. Then continue with hints, touch controls and saves.

## 2026-12-24 · Hints and touch controls

### Built

- Started from `203d9c6`. Claude Code had already fixed the frame limiter and postcard focus in PR #2. Both fixes are covered by the 35 baseline tests.
- Moved controls into the side margins on wide phones. The pilot is visible beneath the tag even at 568 × 320.
- The first breakfast clue explains how to ask again. The next hint shows the target in a gold ring, keeping it above the checklist. Clues change sides when their targets move. Reduced motion shows a stationary ring immediately.
- A light tap lets a hint pan finish. A drag takes control. Pinching follows the point between both fingers.

### Checked

- All 38 Node tests passed and the standalone HTML build succeeded. Three new tests cover all four breakfast hints above a bottom panel, interrupted pans and two-finger input.
- Played all seven targets with both hints through the postcard, continued exploring and replayed in Chromium at 12 sizes from 320 × 568 to 1366 × 768. Covered the source and offline builds, normal and reduced motion. Checked the pilot on landscape layouts and two-finger zoom and drag in both phone orientations.
- Phone sizes and touch were emulated. Physical devices, Safari, Firefox and listening checks remain untested.

### Next

Save progress, settings and postcards, then hand off to Claude Code. Before a Steam decision, the hotel still needs more hidden finds, reactions, audio, player testing and the remaining desktop and asset checks in [ROADMAP.md](ROADMAP.md).

## 2026-12-24 · Return visits and earned postcards

### Built

- Save the current breakfast step, collected item IDs, checklist position, pause and sound choices and earned postcard locally. The hotel uses the versioned browser storage key `cozy-hidden-worlds:v1:breadbox-hotel`. An interrupted delivery resumes in its finished state.
- Replaying starts both hunts over. The photo button keeps the earned postcard available during a new hunt. Closing it preserves the player's current view. The illustration is the existing postcard, with no new media. [ASSETS.md](ASSETS.md) records the available sources and gaps.
- Sound waits for an interaction on return. A system request for reduced motion takes priority at startup. If browser storage fails, the game warns the player and continues in memory.

### Checked

- All 43 Node tests passed and the offline build succeeded. Five new tests cover reloads, replay, settings, damaged saves, unknown and duplicate item IDs, denied reads and failed writes.
- Played the reload and postcard sequence in Chromium at 1366 × 768, 768 × 1024, 844 × 390, 568 × 320, 390 × 844 and 320 × 568 across the local server and standalone HTML. Checked interrupted flights, the breakfast ending, all finds, downloads, replay, saved preferences and returning to a zoomed view. Reran all seven hints at 12 sizes and two-finger gestures in both phone orientations.
- Simulated blocked storage, exhausted quota, missing data and malformed JSON in Chromium. Verified playback state and the first gesture, including muting first. No listening test, physical phones, Safari, Firefox or cross-version save migrations were tested.

### Handoff

Both assigned changes are complete. Claude Code takes the shared code separation next. Leave `src/game.js` untouched until Sonny confirms the merge. The next gameplay work is 12–15 hiding places and finds, followed by individual reactions, a finale and sound. The hotel comes before the Floating Market.

Before a Steam decision, migration and recovery, player and hardware tests, desktop builds, asset provenance and rights review, and store preparation remain open. See [ROADMAP.md](ROADMAP.md).

## 2026-12-24 · Worlds separate from the shared game

### Built

- Started from `e54b2b4`. Each world now registers one definition with its art, words, tasks, finds, sounds, ending and rules. The shared code in `src/` no longer names the hotel, its guests or its coordinates. `src/worlds.js` documents every part.
- Moved the breakfast timing, hop sounds, postcard text, clue tag and special guest sounds into the hotel's folder. Moved the gold hint ring from the hotel into the shared game, so every world gets it.
- `?world=<id>` opens a world. One world loads per page visit, so leaving it frees its pictures, music and animation. The hotel stays the default and keeps its save slot.
- No visible change for players.

### Checked

- All 47 Node tests passed, including four new ones, and the offline build succeeded. A tiny test-only world plays from first clue to replay with its own save and no change to `src/`. Another test fails if shared code names a world.
- Compared with `e54b2b4`: 2,537 recorded states of messages, sounds, camera, controls and saves were identical, and 23 rendered frames had no different pixels.
- Played finds, a mid-story reload, breakfast, postcard and replay in Chromium on desktop, emulated portrait and landscape phones, reduced motion and the offline file. Physical phones, Safari, Firefox and listening checks remain untested.

### Known limits

- Sound and motion choices are saved per world. Share them before adding a world picker.
- The offline file embeds the media of every world, so it will grow with each one.
- Scenes must have a 3:2 shape. Sparkles and character motion are still drawn by each world.

### Next

Grow the hotel to 12 to 15 finds behind things that open, in `scenes/breadbox-hotel/`.

## 2026-12-24 · Sounds of the hotel

- Verified PR #3 at `5ff475b`, the 47 baseline tests and offline build. Added a 90-second original instrumental after the 38-second opening theme, with brief sparrow, clock and bakery sounds for the three floors. All four new recordings and prompts are in [ASSETS.md](ASSETS.md).
- Added a reusable mixer with saved Music, Rooms and Effects sliders. Sound starts off. Muting stops the room cue and pausing motion silences room interactions. Worlds without room sounds keep their single track and hide the unused slider.
- All 49 Node tests and the offline build passed. Updated the package check to require five embedded recordings. Checked the recordings and track changes, keyboard access, mute, zero volume and reloading levels in Chromium on desktop and emulated portrait and landscape phones, including the offline file. Physical phones, Safari and device speaker levels remain unchecked.
- Next up are the expanded hunt and finale, then Claude Code's review. Hardware tests, accessibility, save migration and asset review remain on the [roadmap](ROADMAP.md).

## 2026-12-24 · Fifteen Little finds and the hotel thank-you

- Hid twelve new drawings behind moving fronts, four on each floor. Open a hiding place, then select its treasure. The five-page checklist gives a written clue and a gold ring. Hints distinguish closed places from open ones. A manual drag keeps control of the camera.
- All fifteen finds have a scene. The camera develops a family photo, the kittens get their yarn and a quill writes the owl's story. A garland of the fifteen finds appears once the last scene finishes. Reduced motion shows still reactions and a still garland.
- Preserved the hotel and original find ids. Existing finds and the earned postcard carry over. Open places survive reloads. The drawings, cover animations and finale stay in the hotel folder. The shared code handles paging, keyboard stops, opening, saves and an optional screen overlay.
- All 56 Node tests passed, including the 49 from `f65a87f` with updated collection totals. Seven new hunt and save tests cover opening, hints, keyboard play, overlapping returns, pausing, replay and a three-find save. The offline build passed.
- In Chromium, completed the hunt and breakfast, reloaded mid-hunt and after the finale, opened the postcard and replayed. Tested server and offline builds across 1366 × 768, 1024 × 768, 844 × 390, 568 × 320, 390 × 844 and 320 × 568 with normal or reduced motion. Finished the hunt by keyboard at 1366 × 768, 390 × 844 and 568 × 320. Phone sizes were emulated. Physical phones, Safari, Firefox and player testing remain unchecked.
- Stop here for Claude Code's review. No new world started. The [roadmap](ROADMAP.md) lists remaining playtests, hardware, accessibility, asset rights and desktop work before Sonny's release decision.

## 2026-12-24 · Review of the fifteen finds

- Reviewed `108a4c5`. All 56 tests passed. Opened and collected all fifteen finds in Chromium on desktop, emulated portrait and landscape phones, reduced motion and the offline file, with a reload partway through. The finale played once each time and did not repeat after a reload.
- Fixed Pip running behind the new desk drawer and towel basket during breakfast. Hiding places now belong to the room and are drawn before the guests.
- A fast double tap no longer collects a prize before it is seen. Four older tests and one test helper tapped twice in the same instant, so they now wait for the cover to open.
- Guests react when their gift arrives. The owl's page no longer covers its face, and the finale heart no longer touches the lettering.
- All 58 tests pass, including two new ones for the double tap and the reactions. Drawing order was checked by eye, not by a test. Physical phones, Safari, Firefox and listening remain untested.
- Still open: the twelve covers look added on top of the painting and share the same gold catch, so they are easy to spot. See the [roadmap](ROADMAP.md).

## 2026-12-24 · Breadbox Hotel hiding places, jokes and missing pictures

- Started from PR #4 on `d9be634`. All 58 existing tests and the offline build passed before changes.
- Matched the twelve moving fronts to the painted room objects, removed the shared gold catch and glint, and sized the green book to one spine. The hotel and all fifteen find ids are unchanged. Covers still draw before guests. A tap on the curtain tie now opens the curtain even after breakfast, and the bed still opens the postcard.
- Added a sleepy sheep, an express delivery snail and a flour puff. Each opens with a tap or keyboard selection. Reduced motion shows a still pose. These repeatable jokes leave the checklist, breakfast and saves alone.
- The picture list fills gaps with missing finds, skips completed groups and hides the arrow when one group remains. Reload starts with the first missing picture. Updated play instructions and the [asset record](ASSETS.md).
- All 65 tests passed with `npm test`. Seven new tests cover stable ids and book taps, Pip in front of open furniture, repeat visits to jokes, keyboard and reduced motion, out-of-order pictures, missing pictures on reload and replay, and the curtain after breakfast. `npm run build` produced the standalone game.
- In Chromium, completed all 15 finds and breakfast at 1366 × 768, 390 × 844, 844 × 390, 320 × 568 and 568 × 320 across served and offline builds. Checked mouse and emulated touch, jokes, two-level hints, the open curtain on reload, the finale, postcard and replay. Completed the keyboard hunt and all three jokes at 1366 × 768 and 390 × 844. Also resumed a saved breakfast with two missing pictures and one open book at desktop and both phone orientations.
- Stop here for Claude Code's review. No new world started. Fresh-player testing, a physical iPhone with sound, Safari and Firefox remain unchecked. The [roadmap](ROADMAP.md) tracks further playtests, accessibility, rights and disclosures, desktop packaging and hardware checks before Sonny's release decision.

## 2026-12-24 · Review of the hiding places

- Reviewed `d32c5d0`. All 65 tests passed. Collected all fifteen finds in Chromium on desktop, emulated portrait and landscape phones, reduced motion and the offline file. Checked all three jokes, the missing-first list, three older saves, hint rings, keyboard play and Pip crossing in front of the open basket and drawer.
- The closed covers now read as part of the painting.
- Fixed one clue. The bee's hint mentioned a watering can that is not in the picture.
- Opening a cover or a joke is silent. A soft opening sound would help. Physical phones, Safari, Firefox, listening and new players remain untested.

## 2026-12-24 · Calmer clues and a safe Play again

- After breakfast the bulb used to become Play again and cleared everything in one tap. It now always gives hints, and moves on to finds that are still missing. Play again is only on the postcard. It asks first, says what will be cleared and puts Keep my progress where a fast second tap lands.
- Written clues and the gold ring stay until the object is found. Guests, jokes and short messages borrow the space, then the clue returns. Tapping the clue or pressing Escape puts it away. Moving the picture hides a find's ring and shows its written clue again.
- On phones, the end of a tap could close a clue that had just appeared under the finger. Only a tap that starts on the clue closes it now.
- All 73 tests pass, including eight new ones. Older tests now confirm before replaying, and one chat test expects the waiting clue to return. Checked in Chromium on desktop, emulated phones down to 320 × 568, reduced motion and the offline file. Physical phones, Safari, Firefox and listening remain untested.

## 2026-12-25 · A friendlier first minute on phones

- A tall phone opens with Pip in view instead of off to the side, also after a resize and on replay. Desktop now gets a first message too.
- The postcard says how many little finds are still hiding.
- Buttons on phones are at least 44 px. A fifth toolbar button moves to a second row when it cannot fit.
- A first visit offers music and sounds once, beside the speaker. It leaves after an answer, the first find, the first story step or 20 seconds, and never returns.
- iPhones and iPads ignore the volume a page asks for, so music played at full level there. The music files are now 7.5 dB quieter and the room sounds 4.5 dB quieter, changed without re-encoding. Desktop starts slightly softer than before. Levels saved earlier are raised to match. On devices with fixed volume, Music and Rooms become on/off switches with a short note. A page cannot offer a smooth music slider there, and cannot detect the Silent switch that mutes tap sounds.
- Fixed a save warning that could wait forever behind a clue.
- All 79 tests pass, including six new ones. One chat test now puts the welcome clue away first. Checked in Chromium on desktop and six emulated phone layouts. A real iPhone still has to confirm the volume switches and the loudness.

## 2026-12-25 · Shorter riddles

- The five trial riddles and the guests' help are now one short sentence each. A test limits them to 36 characters. The [fun test](FUN_TEST.md) lists "too much reading or confusing" as a failure sign.

## 2026-12-25 · A livelier hunt with fewer words

- One tap opens a hiding place and collects the find. The lid opens, the prize shows itself for a moment and then its little scene plays. A fast double tap is harmless. Older saves with an open place still work.
- The message before each scene is gone. The guest who gets the find says thank you in a bubble. If that guest is out of view, the words appear as a message instead. On phones the view stays until the bubble closes.
- The kittens' yarn, the teddy on their bed, the key wall and the envelopes at the desk now get a short joke. None of them counts as a find.
- Guests only answer taps on their own floor. The laundry squirrels used to answer for the keys on the wall below.
- Each find flies to Little finds, bounces and gets a check mark. Without motion it simply appears there.
- "Tap again" and "Ask again" are explained once and remembered in the save. Every plain clue and thank-you is at most 36 characters, checked by a test.
- All 94 tests pass, including seven new ones. Tests of the old second tap, longer clues, launch messages and repeated "Tap again" were changed on purpose. All 15 finds and the finale checked in Chromium on desktop, emulated phones, reduced motion and the offline file. Real phones, Safari, Firefox and new players remain untested.

## 2026-12-25 · Fun round 1

- Player #1 reported that the clue bar covered the bottom floor on an upright iPhone. The clue and Little finds now sit on a wooden shelf below the picture there. Nothing with words lies on the guests, clues can wait as long as needed, and more of the hotel fits across the screen. The picture is about 16% smaller at 390 × 664. On other screens the clue lies on the grass along the bottom edge and moves up only when its target is there.
- Seven painted things do something silly without words: the pans, the van key, the cakes, the hall painting, the mushrooms, the daisies and the bread. They award nothing and save nothing. They are not Tab stops.
- Hiding places open in four ways. Some rattle first, some peek and change their mind, some fling the prize up and some swing open. Flour, bubbles, leaves or sparkles come out with it.
- The last find ends in a group photo with every guest and all 15 finds. It is kept like the postcard. The picture is assembled from the hotel's own artwork.
- Neighbours cheer as Pip hops past with breakfast.
- All 102 tests pass, including eight new ones. Changed on purpose: two tests of the old clue position, the embedded picture count and the end of the party. Checked in Chromium on desktop, emulated phones, reduced motion and the offline file. Real phones, Safari, Firefox and new players remain untested.

### 2026-12-26 · Asking Fox for help after breakfast

- The moon riddle points to the sleepy guest, but tapping Fox after breakfast opened the postcard and erased the clue. While a Little finds clue is active, guests can now answer first. The luggage tag still opens the postcard. The bed shortcut returns when the player dismisses the clue or collects the item.
- All 123 tests passed, including three new checks for taps, keyboard help on a restored save and finding the moon last with the gold ring and group photo. Scene checks and the offline build passed. All 15 clues survived a tap on Fox with motion on and reduced.
- Rendered the hotel art in five simulated desktop and phone layouts, including the offline game. Browser layout and touch on hardware remain unverified. Local Chromium was missing and the cloud browser could not reach the local server.
- Next, include the hunt after breakfast in the [five-find test](FUN_TEST.md) with 3–5 new players. Real iPhone, Safari and Firefox checks, save migration, accessibility, desktop testing and asset rights review remain before Sonny's Steam decision.

### 2026-12-27 · Small sounds when the hotel opens up

- The 12 covered finds and three repeatable jokes now make a soft knock, rustle or pop to match what opens. The Effects slider controls them independently of music and room sounds. Quick repeat taps cannot pile up sounds. Pausing motion, muting or leaving the page stops them.
- All 127 tests passed. Four new checks cover the 15 openings, sample levels, double taps, independent volumes, mute, older saves, hints, keyboard input and reduced motion. Scene checks and the offline build passed.
- Rendered the hotel with a Node canvas and simulated pointer input at 1366 × 768, 390 × 664 and 844 × 390, including the offline build. Three runs triggered all 45 expected opening sounds. Two reduced-motion runs triggered none in 30 taps. Each run collected exactly 12 finds. Checked the audio samples and playback calls. Local Chromium was unavailable and the cloud browser could not reach the local server, so browser layout, physical touch and listening still need testing.
- Next, try the [five-find test](FUN_TEST.md) with 3–5 new players, including a hunt after breakfast. Listen on a real iPhone with Effects alone and again with music and room sounds. Safari, Firefox, save migration, accessibility, desktop packaging and asset rights checks remain before Sonny's Steam decision.

## 2026-12-25 · First scene built from data

- `src/scenes.js` turns a data file and painted layers into a playable world. `docs/SCENES.md` describes the format and the layer rules. `npm run check` finds missing layers, long lines, overlapping finds and heavy art.
- One Floating Market corner uses it. The otter cook and the noodle thief play from first clue to photo with no code of their own. It opens with `?world=floating-market`, is not linked from the game and is left out of the player build.
- Sound, volume, motion and the lessons already seen are now shared by all worlds. An older hotel save supplies them the first time. Hotel progress stays in its own slot.
- All 109 tests pass, including seven new ones. Older tests now use storage with one slot per key, as in a browser. Their checks are unchanged. Played in Chromium on desktop, emulated phones, reduced motion and the offline file. Real phones and Safari remain untested.

## 2026-12-25 · A camera for bigger worlds

- Guests keep the same size on screen in every world. A larger world opens at that normal view, with a close view and a far view of everything. Breadbox Hotel is unchanged.
- The first visit to a big world steps back to show it all, then returns to the new arrival. One tap skips it. It never plays with reduced motion.
- Asking for a clue glides to the right place without showing the thing itself. The next tap shows the gold ring. A tap from far away steps closer. Turning a phone keeps the place.
- `scenes/market-walk` tries this on the rough market drawing with the painted noodle boat in it. It is a stand-in, is not in the player build and will be deleted when the painted market arrives.
- All 120 tests pass, including eleven new ones. Checked in Chromium on desktop and emulated phones. A real iPhone remains untested.

## 2026-12-26 · The Floating Market is playable

- The painted market is a real world in the shared game, at `?world=floating-market` and as `dist/Floating-Market.html`. It replaces the `market-walk` stand-in, which is deleted. The hotel does not link to it yet.
- Everybody moves. 45 guests walk, hop, sway, pull or doze, each in their own time, with paws, tails and ears cut from the paintings. The otter cook and the goose use the parts of the boat study and fight over one noodle. Boats bob and two of them bump. The bathtub drifts. Fish jump, a kingfisher flies out and back, fireflies glow and the big kite swims in the wind.
- Pip rows in on the first visit while the camera steps back. Four short story steps end in a tug of war, a snap and a cheer across the market.
- One tap opens a hiding place. The prize flies to its owner, who keeps it.
- One camera. The art preview had its own player and camera. Both are gone. A clue now always leaves its target on screen and clear of the buttons, on six screen sizes. Place names were right. The canal needed a second camera spot.
- The three-find corner is now the worked example for `docs/SCENES.md`, in `tests/fixtures/`.
- All 133 tests passed at this point. Real taps in Chromium played both worlds to the end, with all 15 finds, on two phone sizes, landscape, desktop, reduced motion and the offline files. A frame takes 9 to 13 ms at 390 × 664 without a graphics chip. The hotel takes 5.5 ms. A real iPhone, Safari and Firefox remain untested.

## 2026-12-26 · No more flat patches in the market

- Player #1 saw a flat teal shape across the otter cook's ladle arm. It was a hole. The arm had been cut out of the painting and nothing was painted behind it, so the canal showed through. The chest, shoulder and apron are painted in, and the arm now stays on the shoulder while the ladle stirs.
- All 47 guests checked at both ends of every movement. Limbs now bend softly out of the joint instead of turning as one stiff piece. Where a piece uncovers the guest, the gap is mended with that guest's own paint. The scene README lists who was repaired.
- The butterflies are painted pictures and the steam is a soft curling wisp.

## 2026-12-28 · Keep clues clear of Little finds

- In compact landscape windows the picture row could cover the clue and its close button. Clues now sit above that row, wrap between side controls and move up when a hiding place or gold ring needs the space. The welcome leaves room for the music offer. Asking for a hint dismisses the offer without switching on sound.
- All 366 tests passed, including four new checks for the layout rules, the first music offer, the mint macaron drawer with motion on and off, and a wrapped clue across a resize. Scene checks and the offline build passed.
- Simulated the hotel layout at 26 screen sizes with two bottom insets and checked the market and station at seven sizes each. Rendered the offline hotel with Node canvas at eight sizes, tried all 15 picture hints and tapped Pip and the jam. The controls and inputs were simulated. Local Chromium was missing, the cloud browser could not reach the game and Qt WebEngine rendered a blank window. Live browser layout and physical touch remain unverified.
- Next, check landscape clues on a real iPhone with sound and run the [five-find test](FUN_TEST.md) with 3–5 new players, including a hunt after breakfast. Safari and Firefox, save migration, accessibility, desktop packaging and asset rights still need checks before Sonny decides on Steam.

## 2026-12-29 · Keep the gold ring in view when the phone turns

- Turning a narrow window upright left the baker 42 pixels offscreen while the clue still pointed to a gold ring. Little finds lost both the ring and the selected picture. The game now keeps the same hint step, frames the ring again without replaying its chime and fits the previous view to the new screen when you collect the find. Dismissed rings stay dismissed.
- All 391 tests passed, including five new checks for breakfast, the selected picture after breakfast, repeated turns during a pan, dismissal and the harbor coin. Scene checks and the offline build passed.
- Played the hotel in WebKitGTK at 1200 × 800, 320 × 568, 390 × 844, 480 × 320 and 568 × 320. Tried the first hint, dismissal and the mint macaron drawer with motion on and in the offline file with motion paused. Collected all 15 hotel finds after resizing. After breakfast, the bulb still pointed to the selected macaron. In Seaside Harbor the coin was 98% visible in the ring and a click collected it.
- Next, run the [five-find test](FUN_TEST.md) with 3–5 new players. The browser checks used mouse input. Real iPhone touch and sound, Safari, Firefox and Chromium still need checks. Before Sonny decides on Steam, test saves across updates, accessibility and desktop packaging, and verify asset rights and disclosures.

## 2026-12-30 · Keep helping with the chosen find

- Before breakfast, pressing the bulb during the yarn riddle replaced it with Pip’s location. The bulb and **H** now continue the selected picture’s hints through the gold ring, even after folding the list or changing pages. The luggage tag goes straight back to the story. Collecting the item or dismissing its clue also returns the bulb to the story.
- All 414 tests passed. Three new tests reproduced the problem before the fix. They cover folded pictures, switching back to a partly solved story step, choosing another picture and pressing Escape. The one-time lesson test now uses the tag to ask for breakfast help. Scene checks and the offline build passed. A separate simulation checked all 90 picture hints across the five worlds.
- Played Breadbox Hotel in WebKitGTK with mouse and keyboard at 1200 × 800, 390 × 844, 568 × 320 and 320 × 568. Tried the yarn, letter, tag, Escape, Pip and jam with motion on in the served game and paused in the offline file. On a restored save after breakfast, the bulb showed the moon’s hiding place and the tag opened the postcard.
- Next, watch 3–5 new players try the [five riddles](FUN_TEST.md) before and after breakfast. See how they ask for the next hint. Real iPhone touch and sound, Safari, Firefox and Chromium still need checks. Save migration, accessibility, desktop packaging and asset rights review remain before Sonny’s Steam decision.

## 2026-12-31 · Guests remember what you found

- Tap a guest after a Little find arrives to hear what happened next. The pilot and laundry crew already remembered the sock. The other 14 gifts now have follow-ups too. Find both the yarn and the star in either order for a joke from the kittens. After breakfast the clock remembers the moon so Fox’s bed can still open the postcard. Guests use the current visit’s saved finds, and a selected riddle still takes priority.
- On short phones the tag could hide the start of Bluebird’s reply. Guest bubbles now choose the spot above or below the speaker that needs the smallest sideways shift to clear the controls. They refit when the screen turns.
- All 459 tests passed with `npm test`. Six new regression tests cover the follow-ups, arrival timing and repeat taps, clues and saved visits, the postcard, side controls and turning the phone mid-line. `npm run check` and `npm run build` passed.
- Played in WebKitGTK with mouse input at 1200 × 800 and in the offline file at 390 × 844 and 568 × 320. Checked motion on desktop and paused on phone, the riddle, both gifts, a reply during rotation, reload, the postcard and replay. A separate browser layout check found zero overlaps with controls in 672 bubble placements across 16 sizes. Guest taps also worked in Floating Market and Seaside Harbor on desktop and in landscape.
- Next, watch 3–5 new players try the [five-find test](FUN_TEST.md) before and after breakfast. See whether they revisit anyone without prompting. Real iPhone touch and sound, Safari, Firefox and Chromium still need checks. Before Sonny decides on Steam, test save migration, accessibility and desktop packaging and verify asset rights and disclosures.

## 2027-01-01 · Keep your place when you revisit a photo

- Opening a saved postcard could send the next hint back to the blue sock, even while the old clue still asked for the fruit basket. All three ways out of the album now keep the selected picture, clue and view. The first breakfast postcard still returns to the hotel overview.
- If the phone turns while the album is open, the ring waits for the checklist to reappear before it moves into place. Small screens can now zoom to full artwork scale. At 480 × 320 the jam ring cleared the checklist by five pixels.
- All 462 tests passed with `npm test`. Three new regression tests cover the hint sequence and all three exits, replay and dismissal, and the jam ring after rotation. `npm run check` and `npm run build` passed.
- Played in WebKitGTK with mouse and keyboard at 1200 × 800 in the served game and 390 × 844, 568 × 320 and 480 × 320 in the offline file. Checked motion on and paused, flipping photos, canceling and confirming a restart, collecting yarn and jam, earning the breakfast postcard and asking for the next hint.
- Next, watch 3–5 new players try the [five riddles](FUN_TEST.md) before and after breakfast. Check whether they return to guests unprompted. Real iPhone touch and audio, Safari, Firefox and Chromium remain untested this run. Save migration, accessibility, desktop packaging and hardware checks, and asset rights still need work before Sonny decides on Steam.

## 2027-01-02 · Keep the Little finds picture with its clue

- Asking about the sealed letter and then picking up the camera used to move the letter off the page while its clue stayed up. A brass magnifying glass now marks the current picture. The list follows it through pickups and respects a page you chose yourself. The bulb and **H** bring the picture back without unfolding the list.
- The checklist uses the existing pictures and marks the selection with `aria-current`. Dismissing the clue, finding the item or starting over clears it. No art, sound, find IDs or saved data changed.
- All 466 tests passed with `npm test`, including four new tests for page changes, a folded checklist, dismissal and replay, and resuming after breakfast. In a separate check, each of the 15 finds stayed marked while collecting the other 14 first. The marker cleared on all 15 completions. `npm run check` and `npm run build` passed.
- Played with mouse and keyboard in WebKitGTK at 1200 × 800 with motion on in the served game and 390 × 844 turning to 568 × 320 with motion paused in the offline build. Checked the letter and camera, opening a photo during the yarn riddle, browsing away, folding the list, asking for the next hint and collecting the yarn.
- Next, watch 3–5 new players try the [five riddles](FUN_TEST.md) before and after breakfast. See whether they tap the marked picture for help and return to guests on their own. Real iPhone touch and audio, Safari, Firefox and Chromium remain untested this run. Save migration, accessibility, desktop packaging, hardware tests and asset rights still need review before Sonny decides on Steam.
