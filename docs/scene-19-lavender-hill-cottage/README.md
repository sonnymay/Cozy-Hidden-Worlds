# Scene 19: Lavender Hill Cottage

A calm, fragrant stone cottage on a sunlit lavender hill — sweeping purple lavender rows, a cozy thatched stone cottage with a flower garden, a honey-and-beehive porch by a glass greenhouse, a mossy stone hill path over a gentle brook, and a sunny flower tea terrace.

It follows the plan format of [Scene 18](../scene-18-bamboo-grove-tea-garden/README.md) and builds directly around Gemini's verified concept and try-out paintings (Tasks 114 & 115: the hill concept, 9 guests, and 5 finds). [scene-19-data.json](scene-19-data.json) holds the exact machine-readable plan with every spot, size, and separate piece for the painters and builder.

## The idea in one breath

Warm purple breezes, golden clover honey, and unhurried hillside tea! Tap the Lavender Windmill Teapot Box beside the cottage steps in Lavender Hill Cottage, and its lilac pinwheel spins open six fragrant hillside scenes! Across rolling lavender rows, sunlit stone walls, a glass greenhouse with straw beehives, and a little wooden footbridge over a singing brook, forty-five cozy animal friends enjoy an easy afternoon: hedgehogs gather lavender baskets, rabbits water garden blooms, bear cubs hug clover honey jars, badgers balance steaming tea trays, and field mice wheel warm lavender cake carts. Willow, a gentle cottage mouse in a lavender-sprig apron, warms the porcelain teapot while Pip arrives with cozy treasures — a striped lavender tea packet, the golden cottage key, a wooden garden scoop, and a crescent-moon garden lantern. In the end, Pip and Willow raise warm teacups as purple petals drift, porch lanterns glow across the stone steps, and all forty-five friends celebrate in calm golden twilight: *"Sweet lavender tea for all!"*

## Size and places

The world is **2304 × 1536**, the standard single-canvas scene size: a sunlit lavender hillside with 5 places, 45 guests (9 per place), 15 finds (3 per place), and 5 lookalikes. Every guest and find rests on a real painted surface with a soft warm contact shadow.

| Place | Guests | Finds |
| --- | --- | --- |
| Cottage Garden | 9 | Golden cottage key, Terracotta seed pot, Ribbon herb shears |
| Lavender Rows | 9 | Round lavender glasses, Woven lavender wreath, Pressed flower locket |
| Hill Path | 9 | Wooden garden scoop, Copper garden trowel, Painted porcelain teacup |
| Honey Porch | 9 | Crescent-moon garden lantern, Brass beehive smoker, Floral honey dipper |
| Flower Tea Terrace | 9 | Striped lavender tea packet, Glazed honey pot, Embroidered tea cozy |

Two main characters carry the story:
- **Pip**, the bunny in the strawberry hood (ears outside the hood, seeds and green leaves on the hood, no flower or bow), wearing a soft lavender-ribbon sun apron and carrying her yellow travel suitcase.
- **Willow the cottage mouse**, 135 high, wearing a woven lavender-sprig apron and holding a warm glazed porcelain honey teapot beside the flower tea terrace.

## The New Fun: The Lavender Windmill Teapot Box

Beside the Cottage Garden stone steps (`[420, 880]`), a carved wooden music-and-windbox stands with lilac pinwheel blades and warm painted shutters. Tapping it spins the pinwheel as the shutters swing open to cycle 6 fragrant hillside scenes:
1. **Honeybees Pollen Waltz**: Golden bees waltzing over swaying purple lavender (plays on arrival).
2. **Hedgehog Tying Sachet**: Hedgehog tying a lilac ribbon around a plump lavender sachet.
3. **Bear Cub Honey Drizzle**: Bear cub drizzling golden clover honey onto a warm biscuit.
4. **Owl Pressing Blossoms**: Owl gently pressing purple stems inside a flower book.
5. **Badger Pouring Hill Tea**: Badger pouring steaming lavender tea into a floral cup.
6. **Mouse Frosting Cake**: Field mouse swirling sweet frosting onto a tiny lavender cake.

Tapping the box again while a scene plays spins the wooden pinwheel blades gently without interrupting the melody.

## The 45 guests

Every guest has one clear prop, an everyday movement (walk, hop, sway, doze), and a joke move when tapped. All nine Gemini Tasks 114 & 115 try-out guests are included (marked `inTheSketch: true` in JSON). Every player-read dialogue line is one short sentence, 32 characters or fewer.

### Cottage Garden

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 1 | Rabbit with a watering can | tin garden watering can | She tips the spout to sprinkle purple blooms. |
| 2 | Owl with a flower book | pressed flower field book | She opens a page to admire a pressed blossom. |
| 3 | Bat with dried lavender | tied bunch of dried lavender | He swings gently beneath the cottage eave. |
| 4 | Robin on cottage shutter | carved oak window shutter | She hops along the shutter rail and chirps. |
| 5 | Grey squirrel with herb bundle | twine-tied rosemary sprig | He sniffs the fragrant herbs and twitches his tail. |
| 6 | Dormouse on potting shelf | tiny clay flower pot | He peeks out of a warm terracotta pot. |
| 7 | Wood mouse with seed pouch | linen wildflower seed bag | She shakes three tiny seeds into her palm. |
| 8 | Calico cat on windowsill | flower-box window cushion | She stretches lazily along the warm sill. |
| 9 | Mole polishing garden boots | muddy little garden boots | He buffs one boot shiny with a soft rag. |

### Lavender Rows

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 10 | Hedgehog with a lavender basket | woven lavender harvest basket | He lifts the basket high to share the scent. |
| 11 | Fox cub with a lavender bunch | ribbon-tied lavender bouquet | She waves the fragrant bouquet like a wand. |
| 12 | Chipmunk with ribbon spool | wooden lilac ribbon spool | He unrolls a curly ribbon around his paws. |
| 13 | Hare with a lace sun parasol | cream cotton hill parasol | She twirls the parasol slowly in the breeze. |
| 14 | Goldfinch on lavender stalk | swaying purple flower spike | She balances on a bending stalk and trills. |
| 15 | Woodchuck by wicker hamper | open woven harvest hamper | He pats the brimming hamper with a proud grin. |
| 16 | Swallow gliding over blooms | purple petal in beak | She banks smoothly over the fragrant rows. |
| 17 | Shrew with flower comb | small wooden blossom comb | He combs purple buds cleanly into a cup. |
| 18 | Possum on low stone wall | warm flat wall stone | She swings her tail off the sunlit stone wall. |

### Hill Path

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 19 | Frog with a sun hat | wide woven straw sun hat | He tips his big brim and gives a sunny ribbit. |
| 20 | River otter by wooden bridge | stack of smooth brook stones | He balances one flat pebble atop the stack. |
| 21 | Beaver tending wooden bridge | small cedar hand plane | He smooths the wooden rail and nods happily. |
| 22 | Duckling splashing in brook | floating purple flower petal | She paddles in a circle chasing a petal. |
| 23 | Turtle on flagstone steps | checked picnic scarf | He climbs one sunny step at a peaceful pace. |
| 24 | Corgi on wooden path bench | folded plaid hill blanket | He pats the folded blanket beside him kindly. |
| 25 | Kingfisher on bridge post | mossy wooden bridge post | He tilts his bright head at the clear brook. |
| 26 | Mouse by umbrella barrel | striped garden umbrella | She peeks over the rim of the wooden barrel. |
| 27 | Sparrow on mossy stone step | tiny crumb of scone | She hops down two stone steps chirping gaily. |

### Honey Porch

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 28 | Bear cub with a honey jar | golden jar of clover honey | He hugs the honey jar and licks his sticky nose. |
| 29 | Raccoon by greenhouse door | wooden seedling tray | He checks tiny green sprouts inside the glass. |
| 30 | Skunk tending woven hives | gentle straw hive hat | He waves politely to three drifting honeybees. |
| 31 | Woodpecker on glass roof | wooden roof finial | He taps a cheerful rhythm on the cedar frame. |
| 32 | Canary by tall sunflowers | bright yellow sunflower head | She flutters between tall yellow petals. |
| 33 | Ferret at potting bench | row of little clay pots | He lines up three neat pots with a grin. |
| 34 | Tree frog on watering jug | enamel garden jug | He peeks out of the jug spout and smiles. |
| 35 | Dormouse with honey spoon | tiny wooden honey dipper | She twirls a golden drop on the dipper tip. |
| 36 | Wood pigeon on stone wall | sprig of thyme | She coos softly while watching the bees. |

### Flower Tea Terrace

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 37 | Badger with a lavender tea tray | wooden tea tray with teapot | He balances the steaming tray with steady paws. |
| 38 | Field mouse with a lavender cake cart | two-wheeled cake cart | She wheels the warm frosted cake cart forward. |
| 39 | Red squirrel with scone basket | cloth-lined scone basket | He lifts the napkin as warm aroma drifts up. |
| 40 | Bluebird on flower arch | blooming vine archway | She flutters above the arch singing brightly. |
| 41 | Cream kitten on tea cushion | floral velvet terrace pillow | She kneads the soft cushion and purrs warmly. |
| 42 | Koala knitting a tea cozy | knitted lilac yarn ball | He knits one cozy stitch with sleepy delight. |
| 43 | Capybara balancing teacup | floral porcelain cup and saucer | He holds the cup calm and steady on his paw. |
| 44 | Weasel with brass sugar tongs | bowl of white sugar cubes | He drops one neat sugar cube with a flourish. |
| 45 | Ladybug on flower pot rim | terracotta marigold pot | She walks neatly around the sunny clay rim. |

## The 15 finds

Every find is visible from the first second. Three per place, fifteen in all, including all five Gemini Task 115 try-out finds (`golden-cottage-key`, `round-lavender-glasses`, `striped-lavender-tea-packet`, `wooden-garden-scoop`, `crescent-moon-garden-lantern`).

| Letter | Find | Place | Clue | Thank you |
| --- | --- | --- | --- | --- |
| A | Golden cottage key | Cottage Garden | Which key opens the cottage? | Unlocks the warm tea porch! |
| B | Terracotta seed pot | Cottage Garden | One clay pot holds fresh seeds. | Ready to plant purple buds! |
| C | Ribbon herb shears | Cottage Garden | Snip-snip shears trim herbs. | Clean snips for sweet stems! |
| D | Round lavender glasses | Lavender Rows | Who lost round purple glasses? | Now every blossom is clear! |
| E | Woven lavender wreath | Lavender Rows | One purple ring hangs on a door. | Smells lovely on the porch! |
| F | Pressed flower locket | Lavender Rows | One gold charm holds a petal. | Keeps summer close forever! |
| G | Wooden garden scoop | Hill Path | One wood scoop lifts loose buds. | Scoops fragrant purple buds! |
| H | Copper garden trowel | Hill Path | One bright spade digs soft soil. | Plants blossoms by the path! |
| I | Painted porcelain teacup | Hill Path | One floral cup waits for tea. | Just right for a warm sip! |
| J | Crescent-moon garden lantern | Honey Porch | One moon lamp lights the porch. | Glows softly at twilight! |
| K | Brass beehive smoker | Honey Porch | One brass puff calms the bees. | Gentle puff keeps bees calm! |
| L | Floral honey dipper | Honey Porch | One grooved wand drizzles gold. | Swirls sweet honey in tea! |
| M | Striped lavender tea packet | Flower Tea Terrace | One striped pack holds tea buds. | Brews fragrant hill tea! |
| N | Glazed honey pot | Flower Tea Terrace | One glossy pot holds clover. | Sweet honey for warm scones! |
| O | Embroidered tea cozy | Flower Tea Terrace | One quilted hat warms a pot. | Keeps every cup piping hot! |

## The 5 lookalikes

Five charming distractions that look like a find from far away. Tapping one plays a short, friendly line (32 chars max) from a nearby guest.

| Letter | Lookalike | Place | Line |
| --- | --- | --- | --- |
| a | Brass door knocker | Cottage Garden | That knocks, never unlocks! |
| b | Purple clover tuft | Lavender Rows | Wild clover, not a wreath! |
| c | Wooden shoe horn | Hill Path | That fits boots, not buds! |
| d | Glass bee feeder | Honey Porch | That feeds bees, not light! |
| e | Folded recipe card | Flower Tea Terrace | A cake recipe, not tea pack! |

## The story

A tiny kind story in four steps, told with the finds. Pip helps Willow prepare a calm lavender honey tea afternoon on the hill:

1. **Striped lavender tea packet**: Pip steeps sweet lavender tea.
2. **Golden cottage key**: Willow opens the garden porch.
3. **Wooden garden scoop**: Pip scoops fresh purple buds.
4. **Crescent-moon garden lantern**: Willow lights the porch lamp.

Every line a player reads is one short sentence, 32 characters at most.

## The ending

When all fifteen finds are collected, the twilight lavender tea celebration begins (~18 seconds):
1. If the Lavender Windmill Teapot Box is playing, it finishes its pinwheel turn first.
2. Pip and Willow raise warm porcelain teacups of lavender honey tea on the terrace.
3. Soft purple lavender petals and warm golden pollen sparkles drift gently across the hillside.
4. Crescent-moon garden lanterns and cottage windows glow warmly along the stone path and porch.
5. Willow does a cheerful little tea-tray dance as honeybees hum and friends cheer.
6. Gentle golden twilight settles softly over Lavender Hill Cottage, bathing all forty-five friends.
7. Every guest wears a tiny tied lavender sprig pin as peaceful music swells: *"Sweet lavender tea for all!"*
8. Pip and Willow wave happily from the flower tea terrace above the purple rows.

## Hidden extras (no dragon egg)

All seven dragon eggs are placed by Scene 9, so Scene 19 has **no dragon egg**. Two quiet hidden extras tuck into the hillside with no list, no counter, and no words:
- A sleepy bumblebee curled inside a purple lavender blossom (`[1080, 480]`).
- A tiny painted garden snail resting on the mossy bridge wall (`[700, 1140]`).

## Postcard

- **Image:** `scenes/lavender-hill-cottage/postcard.webp`
- **Headline:** `Sweet lavender tea for all!`
- **Text:** `Warm purple breezes drift across the sunny hill.` / `Lavender Hill Cottage glows with honey and tea cheer.`
- **Download:** `Lavender-Hill-Cottage.webp`
