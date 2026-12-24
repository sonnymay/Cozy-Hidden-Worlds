# Cozy Hidden Worlds roadmap

Updated December 23, 2026. The project owner alone decides whether to offer the game for sale on Steam.

## Direction

Build a collection of original, lively hidden-object scenes. A player should be able to start with one tap, explore without pressure and see how helping someone changes the scene. Keep timed challenges out of the main path. Let small surprises reward curiosity even if the player picks another object.

## Playable now

- [x] Scene 1, Breadbox Hotel. Four clues lead to an animated breakfast delivery and illustrated postcard.
- [x] Thirty interactive guests and objects, guest reactions after the story, two levels of hints, optional music, zoom and reduced-motion support.
- [x] Dec 23 · Little finds. Collect a blue sock, a travel camera and a teddy bear in any order. The picture checklist offers clues and tracks each item once. The hunt can continue after the postcard.
- [x] Dec 23 · Second pass, completed the Dec 24 exchange early. The pilot catches a loose blue sock and returns it to the squirrels’ basket. Both rooms react. Reduced motion gives an immediate, silent thank-you.
- [x] Dec 24 · Guests talk. Lines appear in speech bubbles beside the speaker, change on repeat taps and can bring an answer from a neighbour. See [CLAUDE_REVIEW.md](CLAUDE_REVIEW.md) for the full review behind this change.
- [x] Local browser build, standalone offline packaging and automated regression checks.

## Remaining priorities for the first week

These are priorities, subject to playtest feedback and bugs. A date is a target. Check off work only when implemented and tested.

| Target date | Work | How to check it |
| --- | --- | --- |
| Dec 25 | Refine hints and touch controls. | At narrow phone and desktop sizes, keep clues clear of targets. A second hint brings an offscreen object into view. |
| Dec 26 | Save each scene's progress, settings and earned postcards locally. | Reload mid-hunt, complete it and reopen. Test missing, invalid and unavailable storage. Keep replay separate from clearing saved data. |
| Dec 27 | Add a world picker and postcard album. | Resume the hotel, view its postcard and return to the picker. Only playable worlds have start buttons. |
| Dec 28 | Create the first playable Floating Market search. | Enter a distinct illustrated Scene 2, find three items with hints, finish, then revisit Scene 1 with its own progress intact. |
| Dec 29 | Animate the market and test performance. | Align boat and vendor interactions with the artwork. Measure frame times and repeat scene changes to check for accumulating animation loops or music. |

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
- [ ] Inventory original, generated and third-party assets. Keep source and license records, review commercial rights, and check applicable Steamworks requirements and disclosures before submission.
- [ ] Prepare a reproducible desktop build and a recovery procedure. Validate any selected Steam features. Collect and triage playtest issues.
- [ ] Draft store materials from real gameplay, review the product description and support plan, and present the remaining risks to the owner for a decision.

## Daily practice

Use the latest main branch. Prioritize a regression or the next highest-impact playable change, implement it, test it, update this file and append a dated entry in [DEVLOG.md](DEVLOG.md). Keep the README accurate. Commit tested work with a date and a concise description. Verify the result on main. Record blockers honestly and keep the queue moving beyond this first week.
