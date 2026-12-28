# Platform · Scene 3

[At rest](../platform.webp) · [Open](../platform-open.webp) · [Guests on pink](../platform-guest-check.webp) · [Inventory](FILES.md) · [Art sources](ASSETS.md)

![A long wooden platform with a red canopy, a band of four animals, a waving hippo and a running cheetah](../platform.webp)

## Assembly

The platform runs along the tracks, from **(0, 1590) to (3040, 2010)** in the 4608 × 3072 station. [placement.json](placement.json) uses a 6080 × 840 local artboard. Halve local coordinates and add the room origin. Draw all grounds first, then everything else in list order. There are eight west-to-east sections. The canopy belongs to the grounds. The playable room is in [scenes/platform](../../platform/scene.js).

The room is about seven times wider than tall, so only the middle strip of the painting shows. The **footbridge** is on top. It is the painted one, and it goes on over the tracks in the joined station. Everybody stands on the planks and nobody on the bridge.

## Six guests

| Guest | How the pieces go together |
| --- | --- |
| Late cheetah | Scarf tail, body, then the scarf’s collar. |
| Accordion goat | Body, accordion, then both hooves. The far hoof goes along when the accordion opens. |
| Tuba frog | The fixed body of task 027, tuba, then both hands on top. |
| Drum hen | Drum, egg, hen. The egg only shows while she is up. |
| Triangle mouse | Body, triangle, beater, then both paws. The beater is a piece of its own. |
| Weepy hippo | Body, hanky, then the fingers. |

## Three finds

| Find | Hides | What happens |
| --- | --- | --- |
| 1 · Gold whistle | In the tuba, gold on gold | The hen blows it, hears a peep and looks for a chick. Everybody jumps. |
| 2 · Tiny umbrella | Between the rolled-up flags | It opens over the hippo, catches the tears, and tips. |
| 3 · Lemon drop | It is the yellow light of the signal | The goat’s whole face squeezes shut, like the accordion. |

The plan gave the whistle to the stationmaster. There is no painting of him yet, so the hen gets it, with a line of her own. Every find hides near the guest who gets it, so a phone shows both.

## Loose things

The drum, the egg, the triangle, the beater, the hanky and the scarf’s tail move on their own, so they are listed under `hangs`. The pink check then looks at the bare body behind them.
