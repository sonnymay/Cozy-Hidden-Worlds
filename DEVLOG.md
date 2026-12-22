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
