# Cozy Hidden Worlds: independent review

December 24, 2026. Reviewed `main` at `4f44e62`. Line numbers refer to that commit.

**How it was checked.** Played in Chromium at 1440×810, 2560×1440, and emulated iPhone 13 portrait and landscape. I tapped around before reading the source, though I had read the README, which includes the solution. **Not checked:** real phones, a real GPU, a controller, Safari or Firefox, and I could not listen to the audio. The music and sound score comes from code and file data only.

## Verdict

**Overall: 4.5 / 10 as a product to sell. About 7 / 10 as a two-day prototype.**

The painting is good enough to stop someone scrolling. The game under it is about four taps long. It has a lovely first minute and no second one.

| Category | Score | Why |
| --- | --- | --- |
| First impression and art | 8 | Clear theme, readable rooms, warm palette, no menu in the way. Soft on large screens. |
| Character animation | 5 | The kittens, pilot and Pip's hop are charming. Most others are one rigid cut-out rocking on a pivot. Several animals never move. |
| Personality and interaction | 4 (6 with this branch) | Funny lines, but one per guest, printed far from the speaker. |
| Hidden-object gameplay | 3 | Seven targets, none really hidden. Pip is large and in the open. |
| Difficulty and accessibility | 6 | Excellent two-step hints, keyboard play and reduced motion. Little challenge for anyone who wants it. |
| Satisfaction and replay | 3 | A beautiful postcard. Then nothing new, and a reload erases everything. |
| Music and sound | 4 | One 38-second loop. No room sounds. Music and effects share one switch. Not listened to. |
| Desktop and mobile | 6 | Works on both. The clue tag hides the pilot on landscape phones. |
| Performance and loading | 7 | About 2.8 MB, 0.7 ms of script per draw. Runs at half the intended smoothness. |
| Code and maintainability | 6 | Small, dependency-free and unusually well tested. Dense, and one long file mixes many jobs. |
| Scaling to dozens of worlds | 3 | The shared engine names Breadbox, breakfast and the sock directly. |
| Steam readiness | 2 | No saves, menu, settings, desktop build or controller support yet. |

## Straight answers

**What feels professional?** The illustration, the luggage tag, the postcard, and the care around hints, reduced motion and keyboard play. The sock delivery is the best moment in the game because a find causes something to happen.

**What feels amateur or unfinished?** Characters pivot like paper puppets. The camera and teddy give a line of text, while the sock gets a whole scene. Finding all three gives another line of text. There is no title screen, save or settings.

**What is boring, confusing or repetitive?** Tapping a guest twice repeated the same line. 56% of the scene gave only a sparkle, including the badger, deer, chipmunk, bread van and cake case. The breakfast clues name the target and show its picture, so there is little to work out.

**What makes the world feel artificial?** Everyone loops alone. Nobody looked at, answered or walked to anyone else until a quest told them to. Nothing can be opened, moved or looked behind.

**What would make players fall in love?** Knowing the residents. Small stories that continue, things that open, and a hotel that visibly changes because you helped.

**Why would someone pay?** Today, they would not. They might pay for 10 to 15 worlds with this art, dozens of finds each, and animals they recognise from world to world.

**What could beat the competition?** Depth of character, not size. Lost and Found Co. launched at [$17.99 with 26+ scenes](https://www.gamespress.com/Lost-and-Found-Co-Launches-Today-on-Steam), and its developer reports a [97% positive Steam rating](https://www.gamedeveloper.com/press-release/lost-and-found-co-expands-with-new-content-new-languages-and-its-biggest-discount-yet). Hidden Folks offers [32 areas at an $11.99 list price](https://www.dekudeals.com/items/hidden-folks?platform=all). We cannot win on quantity. "Every find helps someone, and they remember it" is a promise we could own.

## Code review

### Confirmed problems

| Severity | Where | Problem |
| --- | --- | --- |
| High | `src/game.js:223` | The limiter aims for 50 fps but skips every second frame on a 60 Hz display. Measured **30 draws per second**. Allowing about 2 ms of tolerance gave 60 in the same browser. |
| High | `src/game.js:40-42` | All progress lives in memory. A reload loses it. (Already on the roadmap.) |
| High | `src/game.js:2,133-141,158,171-172,227-233,307` | The shared engine names `breadboxStory`, `Breadbox`, `sockReturned`, the pilot, Fox's bed coordinates and the breakfast timing. A second world cannot load without editing it. |
| Medium | `source.webp`, `clean.webp` | The art is 1536×1024. It is stretched 1.4× to fill a 1440p screen and 2.7× when zoomed in. It looks visibly soft. |
| Medium | `src/game.js:202-206` | The postcard does not trap keyboard focus. Tab reaches the hidden game canvas behind it. |
| Medium | `src/styles.css:16`, `world.js:156-159` | On a landscape phone the clue tag covers the pilot at rest. |
| Medium | `scenes/breadbox-hotel/world.js:26-105` | Each character is a hand-traced SVG path in code. This is the largest cost of adding a world. |
| Low | `src/game.js:18,29-37` | Music and effects have fixed volumes and one switch. |
| Low | `label.js:4,7`, `index.html:35-37` | Clue words are painted into a canvas, and one is part of the illustration. Translation will need changes here. |
| Low | `src/game.js:314` | Any startup failure says "Open in a browser to play", even when an image failed. |

### Likely, not confirmed

- The MP3 loop may leave a small gap each time it repeats. Listen on real devices.
- Several full-size canvases per world could add up on phones if worlds are not released. Measure when Scene 2 exists.
- `src/game.js:259` freezes the camera wherever it is on each press, so a quick tap during a hint pan may leave the view part-way.

### What to keep

No runtime dependencies, scene data separate from most logic, tests that run the real input handlers, and a repeatable single-file build. Do not rewrite this in a game engine now. Extract the world interface while building Scene 2.

## Top 10 improvements

| # | Improvement | Player impact | Effort | Importance |
| --- | --- | --- | --- | --- |
| 1 | Guests talk, answer each other and have several lines | High | Small | **Done on this branch** |
| 2 | Fix the 30 fps limiter | High | Tiny | Critical |
| 3 | Really hide things: 12 to 15 finds, with drawers, curtains and lids that open | Very high | Medium | Critical |
| 4 | Every find causes a small scene, and all finds cause a finale | Very high | Medium | Critical |
| 5 | Save progress, settings and postcards | High | Small | Critical |
| 6 | A world interface, then Scene 2 built through it | High | Medium | Critical |
| 7 | Better acting: separate heads, arms and blinks for the main characters | High | Large | High |
| 8 | Room sounds, longer music, separate volume controls | High | Medium | High |
| 9 | Art at 3072×2048 or larger, with layers separated at creation | Medium | Medium | High, before more worlds are painted |
| 10 | Title, world picker, album, settings and controller support | Medium | Medium | High for Steam |

## 30-day roadmap, December 25 to January 23

| Days | Work | Milestone |
| --- | --- | --- |
| 1–5 | Frame limiter, dialog focus, hint and touch polish, saves | The hotel is smooth and remembers you |
| 6–12 | 12 to 15 finds, five things that open, a scene for every find, a finale. Room sounds | **The hotel takes 15 to 20 minutes and stays fun** |
| 13–14 | Watch five new players. Say nothing. Note where they smile and stop | Four of five start without help, and three ask for another world |
| 15–18 | Fix what they struggled with. Extract the world interface | The engine contains no hotel names |
| 19–26 | Floating Market with layered, high-resolution art | A second world added through scene files alone |
| 27–30 | Picker and album, desktop build test, second playtest | Two finished worlds on Windows, and an owner decision on scope |

**Change to the current roadmap:** move the Floating Market later. One world that people love teaches more than two thin ones, and mistakes copied into Scene 2 cost twice.

**Before any Steam decision:** the README says the illustrations were made with generative tools. Valve's [content survey](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) has a generative AI section covering content made during development. Keep a record of how each asset was made, and read the current rules before submitting.

## Implemented: the guests talk

Why this one: talking to animals is what players do most, and it was the weakest part. A guest's words appeared as a toast at the bottom or top of the screen, away from the guest, and never changed. It is reusable in every world and does not overlap the work planned for December 25 to 29.

| Before | After |
| --- | --- |
| ![Fox's line appears far away at the bottom](docs/review/before-fox.jpg) | ![Fox dreams in a thought bubble](docs/review/after-fox.jpg) |

![The badger answers the deer](docs/review/after-conversation.jpg)

<img src="docs/review/after-phone.jpg" width="280" alt="A speech bubble on a portrait phone">

- Speech bubbles grow from the speaker, follow moving characters and avoid the controls. Sleeping Fox gets a thought bubble.
- Every guest has two or three lines before breakfast, up from one. All but one can start a short exchange that a neighbour answers.
- Five animals can now speak: the deer, badger, chipmunk and two more hedgehogs. That makes 30 guests, up from 25.
- Hints and story clues still use the toast and always interrupt small talk. Screen readers hear every line. Answers bring no sparkles when motion is paused.
- `src/chats.js` is shared by all worlds. `scenes/breadbox-hotel/chats.js` holds only words and positions.

**Acceptance criteria, all met**

- [x] Tapping a guest shows the line at that guest, inside the frame and clear of the controls. Checked in Chromium for all 30 guests at five screen sizes.
- [x] Repeat taps give new lines, and a neighbour answers once.
- [x] A hint, story step or another guest cancels a waiting answer.
- [x] The breakfast story, all three finds and replay still work in the single-file build.

**Tests:** 33 pass, including 8 new ones. Two existing assertions changed on purpose: the guest count, and what a second tap on the pilot says. The shared test setup moved to `tests/harness.cjs`.

**Remaining limits:** the five new speakers sparkle but do not move, because they have no separate artwork. The bread van and cake case still do nothing. The confirmed problems above are reported, not fixed.

## Splitting the work

| ChatGPT | Claude Code |
| --- | --- |
| Hints and touch (Dec 25), saves (Dec 26) | Frame limiter and dialog focus |
| New finds, their animations and the hotel finale | World interface, then a second-scene skeleton |
| Scene art, sound and written lines | Desktop build, performance, controller support, reviews |

ChatGPT owns `scenes/`. Claude Code owns the engine side of `src/`. The exceptions are hints and saves, which ChatGPT already has planned. Whoever edits `src/game.js` should merge the same day, because both sides need it.
