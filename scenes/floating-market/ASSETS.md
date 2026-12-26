# Floating Market art sources

## Market layout · December 25, 2026

**`market-sketch.webp`** · OpenAI image generation, text only. The input was an original written composition based on Sonny's brief. No images were supplied to the generator. Sharp encoded the 1536 × 1024 result as lossless WebP at native size.

**Prompt summary** · Sketch a high, three-quarter view of a Thai canal looping around an octagonal kite workshop. Two raccoons fly a paper fish. Children carry a kite up a diagonal bridge. Curve market stalls around the left bank and show the interiors through the Upstairs windows on the right. Bring Pip in by water taxi at the lower right and float a bath otter past the bridge. Draw little round animals in brown pencil with warm paper, gingham, mango and jade accents.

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

## Full market art · December 25, 2026

All new source sheets were painted for Cozy Hidden Worlds with OpenAI image generation. The design follows the written brief and the original kite workshop sketch. The existing noodle boat is reused under the study credits above. No new sound or music is included.

The table records the source image and prompt summary for each export. [FILES.md](FILES.md) lists each filename. Shared direction for the new paintings was a bright Thai canal market seen from above, honey light, clear brown outlines, creamy paper texture, and separate transparent subjects. Keep silhouettes clear on a phone. No signs or lettering.

| Source painting | Prompt summary and derived layers |
| --- | --- |
| Thai Floating Market Dock Stalls | A diagonal wooden promenade under red and golden parasols, palms, coconuts, citrus, a steamer and garlands. Keep the path clear of people. Exported as `scenery/northwest.webp`. |
| Three Thai Stilt Shophouses | Upstairs windows overlook the canal from three stilt houses with carved roofs, gingham curtains, instruments, a sewing table and a tea service. Leave space for guests behind the rail. Exported as `scenery/northeast.webp` and its foreground rail. |
| Sunny octagonal kite workshop platform | A sunny, freestanding eight-sided timber pier for making kites. Lay out patterned paper, brushes, paint and rolled paper. Exported as `scenery/island.webp` and a table foreground. |
| Floating market sprite prop atlas | Diagonal lantern bridge, red flying fish kite, roofed arrival landing with luggage, and flower gate. Exported to `props/` with the bridge railing in `foreground/`. |
| Six Thai Merchant Boat Sprites | Unoccupied wooden water taxi with canopy, painted ceramics, pineapple skiff, floating bookshop, lotus seller and parcel boat. The six hulls and front planks are in `boats/` and `foreground/`. |
| Thai Canal Market Animal Friends | Five stall shoppers with snacks and bags, five vendors with food and flowers, five upstairs musicians, tailors and tea guests. Actor group from `mali` through `tea-pig` in market data order. |
| Adorable Thai Market Animal Sprite Sheet | Tea server and landing helpers, kite twins, three painters, napping kitten, tangled ribbon, spool carrier and kite parade. Actors from `tea-bunny` through `fox`. |
| Adorable Thai canal market sprite sheet | Bridge walkers, a frog, strawberry-hood Pip, the boat pilot, greeter, merchants, bathing otter and dock duck. Actors from `gingham` through `skiff-duck`, including the crews. |
| Twenty charming game item sprites | Separate pocket treasures with clear silhouettes, a lily pad, woven basket, ceramic jar, straw hat, parcel and lotus. All `finds/` except the duck, plus the six matching props. |
| Blue blossom lid and sunny bath duck | A blue blossom porcelain lid and a small yellow duck. Exported as `props/lid.webp` and `finds/bath-duck.webp`. |

**Assembly and masks** · Node, Sharp and Canvas. Connected shapes were isolated from each source sheet. The firefly uses a separate soft mask for its halo. Four 1536 × 1024 sheets were drawn at world coordinates over the boat study's water with painted highlights. Identical overlaps are stored in lossless WebP. The four sheets have no guests. The full assembled view is `market.webp`.

- `corner/` groups the existing artboard at 3072 × 2048. The water, cook, thief, foreground and two bowl states share one origin. The small deck, cook, thief, rail and three bowl states are exports for the large map.
- `covers/` uses the six prop paintings, the workshop paper and a bridge lantern for its movable covers. Rim masks come from the original painted fruit, parasol, cloth, eaves, gate and flowers. The firefly glow, open interiors, small wakes, shadows, kite string, bubbles and paper plane use original Canvas shapes.
- Scene placement is recorded in `scenery/placement.json` and `market.js`. The test corner in `scene.js` and the historical layers in `noodle-boat/` are unchanged.

## Made for the playable market · December 26, 2026

No new source painting. All were made from the art above with Pillow.

| Asset | Source |
| --- | --- |
| `backdrop.webp` | The four sheets in `sheets/` joined at their listed positions, 2304 × 1536, WebP quality 90. The game loads this one file of about 1 MB. |
| `cook/*.webp` | Nine otter and goose layers from `noodle-boat/`, reduced to a third. What the moving pieces used to hide is painted in, with fur, apron and feather texture taken from the same layers: the otter's shoulder, chest and apron behind the ladle arm, the start of the reaching arm, and the goose's back behind the wing. |
| `props/butterfly-*.webp` | Three butterflies drawn as shapes, then given the pencil grain of the painted otter and the ink brown of the guests. |

Fireflies, jumping fish, petals, bubbles, steam, hearts, stars, confetti, ripples and the long noodle are drawn in code by `world.js`. Moving paws, tails and ears are cut from the painted guests while the world opens, and anything they uncover is mended with paint from the same guest. Nothing is saved.
