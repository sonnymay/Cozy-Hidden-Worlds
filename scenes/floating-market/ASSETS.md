# Floating Market art sources

## Market layout · December 25, 2026

**`market-sketch.webp`** · OpenAI image generation, text only. The input was an original written composition based on Sonny's brief. No images were supplied to the generator. Sharp encoded the 1536 × 1024 result as lossless WebP at native size.

**Prompt summary** · Sketch a high, three-quarter view of a Thai canal looping around an octagonal kite workshop. Two raccoons fly a paper fish. Children carry a kite up a diagonal bridge. Curve market stalls around the left bank and show the interiors of upstairs rooms on the right. Bring Pip in by water taxi at the lower right and float a bath otter past the bridge. Draw little round animals in brown pencil with warm paper, gingham, mango and jade accents.

## Noodle boat study · December 25, 2026

These historical credits apply only to the separate boat study. The study's original [source record](https://github.com/sonnymay/Cozy-Hidden-Worlds/blob/f80945bc2fff18f11cddaefec931c323a54e2313/scenes/floating-market/ASSETS.md) lists the earlier vendor reference and the [hotel style reference](../breadbox-hotel/source.webp). The boat layers and preview are unchanged.

| Asset | Tool and source |
| --- | --- |
| `noodle-boat/water.webp` | OpenAI image generation. Calm jade canal water without animals or objects. Repeated at native size with highlights and color washes drawn in Canvas. |
| `otter-body`, `otter-head`, `otter-reach`, `otter-ladle`, `otter-blink` | OpenAI image generation. Paint a round brown cook in a cream apron, holding a ladle and reaching toward a thief. Pose and style references credited above. Separated in Canvas with an optional closed-eye overlay made from the cook's fur and curved ink strokes. |
| `goose-body`, `goose-head`, `goose-wing` | OpenAI image generation. Standing white goose facing left, bill open for a noodle, smiling with a closed eye. Pose and style references credited above. Separated in Canvas. |
| `pot`, `snacks` | OpenAI image generation. Paint a brass noodle pot on a charcoal stove, then a separate sheet of herbs, a small cup and a blue-and-white noodle bowl. Referenced the supplied market, hotel and new cook. |
| `deck`, `rail`, `stem`, `wake`, `props-shadow`, `otter-shadow`, `goose-shadow`, `noodle`, `steam`, `surprise` | Original paths, gradients, brush marks and seeded texture drawn with Node Canvas at 3072 × 2048. Wooden skiff, multicolored cloth ties, water disturbance, cast shadows and the noodle between the pot and bill. |
| `noodle-boat.webp` | Composite of the visible [study layers](noodle-boat/layers.js) in their recorded order. Canvas and Sharp provided raster composition and WebP export. |

The character and prop sources were drawn separately and placed at or below their native pixel sizes. No audio was added.

`postcard.webp` is `noodle-boat.webp` reduced to 1170 × 780 with Pillow. The test corner borrows the hotel's `melody.mp3`.
