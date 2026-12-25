# The Floating Market

**Scene 2 · Art review · December 25, 2026**

![Rough layout with Pip's arrival at lower left, a parade of market boats, a bathtub below the bridge and a lotus garden at lower right](market-sketch.webp)

Pip arrives by water taxi at the lower-left landing. Follow the boats past the noodle thief to the bath otter drifting under the bridge. The arch links the fruit sellers on the left to the garland makers on the right.

| Place | Landmark |
| --- | --- |
| Canal boats | Pip's landing, the noodle skiff and the mango sticky rice boat |
| Dock stalls | Striped awnings, fruit baskets and a falling mango |
| Bridge | A parasol, two baskets and a bathtub passing underneath |
| Upstairs windows | Bears and neighbours sharing the long balcony above the stalls |
| Lotus garden | A pink lotus cove, a frog paddler and a garland pavilion |

This 1536 × 1024 sketch maps to a 2304 × 1536 world. Multiply sketch coordinates by 1.5 for rough placement. Keep guests near their hotel size and use one zoom system. The plan is about 45 characters and 15 finds, three per place. The drawing only indicates activity and spacing.

## Noodle boat study

![An apron-wearing otter reaches for the noodle a goose is stealing from the pot](noodle-boat.webp)

The boat has its own 3072 × 2048 artboard. Use [layers.json](noodle-boat/layers.json) to place the 21 cropped WebPs in order, back to front, at their top-left pixel coordinates. Draw layers marked `visible` for the pictured pose. The water is independent of the boat.

- Hide the `otter-` and `goose-` layers, `noodle` and `surprise` for a clean, stocked boat. Hide `water` to isolate the boat and wake.
- The two heads, reaching paw, ladle arm, wing and shadows have separate layers. Toggle `otter-blink` over the head to close the cook's eyes. The goose already has a closed eye. These pieces are cut for the study pose. Moving them far enough to reveal their joins would require painting the hidden surfaces.

## Handoff

Art only. The game still loads the hotel. This branch keeps the unregistered folder separate because the world-count test treats every folder under `scenes/` as a playable world. Check that assumption before merging. Next, try three finds on an iPhone using the rough layout before committing to final painting.

[Art sources](ASSETS.md)
