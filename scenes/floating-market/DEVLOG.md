# Floating Market development log

## December 25, 2026 · Full market art branch

Expanded the original kite-island sketch to a 2304 × 1536 canal market. It has four overlapping background plates, 47 separate guests, seven boats, the drifting bathtub, 15 finds, six lookalikes and eight silent interactions. The otter and goose have a separate full-size stack for the corner review. See [the manifest](FILES.md).

The [review player](index.html) opens the whole scene directly. It offers a helper for every find, three hint steps, a still mode, and a local save separate from the original boat test. The hotel, shared runtime, three-find demo and their build outputs keep their existing behavior.

**Verification**

- `npm test` passed 117 of 117, including eight market regressions. `npm run check` and `npm run build` passed. These last two commands still target the registered worlds and original test corner.
- The four overlapping edges matched across 3,145,728 pixel comparisons. The sprite alpha check caught an empty firefly during cutting. Its glow has a separate mask now. Rendered all 47 guests and inspected the assembled scene, hiding spots and foreground joins.
- Exercised the standalone HTML with Node, Canvas, simulated controls and a local storage stub at 1366 × 658, 390 × 732 and 844 × 291. Checked dragging, pinching, one-tap collection, hints, keyboard activation, completion, replay, reload and motion toggles. No live browser or physical phone was available for this preview.

**Next review** · Check the art and camera on a physical iPhone, especially the three small bridge finds, the arrival and the boat collision. Measure memory for the full scene before integrating it into the shared world loader. Real-player testing, desktop packaging, controller support and release checks remain open.

## December 25, 2026 · File and location review

Regenerated [FILES.md](FILES.md) from the art branch. The 148 art files include the assembled painting and 147 layer images. Three historical previews and 14 other files bring the tracked total to 165. The place name is **Upstairs windows** throughout.

Checked each target against the approved painting. Coordinates below are world pixels from the top left of the 2304 × 1536 market. The Bath duck belongs to the noodle bowl. The duck in the drifting tub is a lookalike. All 15 finds already matched their places. The camera could leave nine outside the selected view at 390 × 732. It now fits the three finds when visiting a place and brings offscreen clues back into view. No art, positions or save IDs changed.

| Place | Find centres on the approved painting |
| --- | --- |
| Canal boats | Bath duck (435, 700) · Pink shell (1283, 1369) · Brass key (2118, 1397) |
| Dock stalls | Honey dipper (46, 661) · Starfruit (408, 303) · Ladybug (190, 289) |
| Upstairs windows | Pearl button (1840, 294) · Gold bell (1435, 190) · Moon charm (2108, 351) |
| Kite bridge | Purple bow (125, 1188) · Pinwheel (523, 1291) · Firefly (602, 1202) |
| Kite workshop | Blue spool (1377, 687) · Daisy stamp (1021, 710) · Paper fish (925, 541) |

All 120 tests passed, including three new checks for the file list, landmarks and camera. The scene checker and offline build passed. The Node input simulation exercised all 15 finds at six viewport sizes with motion on and off. The connected browser was unavailable and the remote browser could not reach the local server. A physical iPhone check remains open.

## December 26, 2026 · Into the game

The market now runs in the shared game. The preview files `index.html`, `play.js`, `hunt.js` and `paint.js` are removed and their work lives in the files listed in [README.md](README.md). Older entries above describe the preview as it was. Two lookalike areas moved a little so they no longer cover the guest beside them.
