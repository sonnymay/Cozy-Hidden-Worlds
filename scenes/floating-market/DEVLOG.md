# Floating Market development log

## December 25, 2026 · Full market art branch

Expanded the original kite-island sketch to a 2304 × 1536 canal market. It has four overlapping background plates, 47 separate guests, seven boats, the drifting bathtub, 15 finds, six lookalikes and eight silent interactions. The otter and goose have a separate full-size stack for the corner review. See [the manifest](FILES.md).

The [review player](index.html) opens the whole scene directly. It offers a helper for every find, three hint steps, a still mode, and a local save separate from the original boat test. The hotel, shared runtime, three-find demo and their build outputs keep their existing behavior.

**Verification**

- `npm test` passed 117 of 117, including eight market regressions. `npm run check` and `npm run build` passed. These last two commands still target the registered worlds and original test corner.
- The four overlapping edges matched across 3,145,728 pixel comparisons. The sprite alpha check caught an empty firefly during cutting. Its glow has a separate mask now. Rendered all 47 guests and inspected the assembled scene, hiding spots and foreground joins.
- Exercised the standalone HTML with Node, Canvas, simulated controls and a local storage stub at 1366 × 658, 390 × 732 and 844 × 291. Checked dragging, pinching, one-tap collection, hints, keyboard activation, completion, replay, reload and motion toggles. No live browser or physical phone was available for this preview.

**Next review** · Check the art and camera on a physical iPhone, especially the three small bridge finds, the arrival and the boat collision. Measure memory for the full scene before integrating it into the shared world loader. Real-player testing, desktop packaging, controller support and release checks remain open.
