# Flower arcade · Scene 3

[At rest](../flower-arcade.webp) · [Open](../flower-arcade-open.webp) · [Guests on pink](../flower-arcade-guest-check.webp) · [Inventory](FILES.md) · [Art sources](ASSETS.md)

![Flower stalls under a glass roof, with a fountain, a bulldog on a bicycle and seven more guests](../flower-arcade.webp)

## Assembly

The arcade stands under the café corner, from **(3080, 1585) to (4560, 2005)** in the 4608 × 3072 station. [placement.json](placement.json) uses a 2960 × 840 local artboard. Halve local coordinates and add the room origin. Draw all grounds first, then everything else in list order. There are five west-to-east sections. The playable room is in [scenes/flower-arcade](../../flower-arcade/scene.js).

## Eight guests

| Guest | How the pieces go together |
| --- | --- |
| Grazing alpaca | Body and flower only. The painted whole is not used, because its stem became the mouth. |
| Nervous bull | The cup is on top. He never smells the flowers. |
| Perfume poodle | The bottle and its puff lie under the body, so nothing hides the nose. The old whole is not used. |
| Hamster in the flower pot | Pot, hamster, then the front of the pot. The loose vine curl is gone. The pot stands by the fountain. |
| Bulldog on a bicycle | Half as big again as the others. The bell sits 5 source pixels lower and goes wherever the bicycle goes. No shake lines. |
| Donkey with butterflies | The butterfly is on top. No bow on the tail. |
| Sneezing aardvark | The hanky is on top. No glasses, no yellow sweater. |
| Hedgehog in a pot | The porcupine painting, called a hedgehog in the game. Two pictures swap. He never slides out. |

## Three finds

| Find | Hides | What happens |
| --- | --- | --- |
| 25 · Little watering can | The middle hanging pot under the green awning, away from the hamster and the fountain | The hamster gives one small shower, and flowers all over the room stand up. |
| 26 · Strawberry | A red tulip in the tub | The alpaca wears it as a hat, and has a tulip anyway. |
| 27 · Garden glove | The smallest cactus | The hedgehog finally hugs the cactus. |

Three grey watering cans are painted in the background. The clear one answers “That one is much too big!”

The plan gave the watering can to a florist rabbit. There is no painting of that rabbit yet, so the hamster gets it.

## Loose things

The teacup, the bicycle bell, the hanky and the donkey’s butterflies are let go of, so they are listed under `hangs`. The pink check then looks at the bare body behind them.
