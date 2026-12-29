# Scene 3 · The Train Station

**Design for Sonny's approval · December 26, 2026 · Revised the same night to full city size.** Nothing is painted or coded yet. Spoiler warning: this page says where everything hides.

[Plain summary for Sonny](#plain-summary-for-sonny) is at the bottom.

## The idea in one breath

Pip steps off the river taxi into a big, busy station. Everybody is going somewhere and nobody is in a hurry. Trains bring silly surprises. In the end Pip leaves on one, and Pip's sleepy suitcase has to run after it.

**The stationmaster's rule:** "Trains leave when you're ready." No clock runs out and no train is ever missed.

## 1. Size and places

![Block map with ten places, two tracks, the canal steps, 30 numbered finds and two treasures](map.svg)

The world is **4608 × 3072**. That is nine hotels, or four Floating Markets. It is a doll's house: the front walls are off, so you see into every room. The world grows. The guests stay the same size.

| Place | What is there | Color |
| --- | --- | --- |
| Clock-tower roof · new | The tower, the big bell, pigeons, chimneys, drips and buckets | Sky blue |
| Post office · new | Letter holes, scales, string, and guests who posted themselves | Rose |
| Luggage room | Shelves of sleeping suitcases | Lilac |
| Ticket hall | The tall middle. Big clock, picture board, line map, ticket window | Peach |
| Waiting room | Upstairs. Chess, one very long scarf, a sleeping moose | Pale green |
| Café corner | Under the waiting room, open to the platform | Yellow |
| Platform | The Late Band, the stationmaster, flags, the signal. The canal steps belong to it. | Sand |
| Flower arcade · new | Stalls under a glass roof, a bicycle, too many butterflies | Leaf green |
| Far platform · new | Across the tracks, by a footbridge. They waited so comfortably that they made a camp. | Straw |
| Sleeper train | Two carriages with one side open: bunks, sink, dining table | Night blue |

Every place has **three finds and nine guests**.

**How I judged the ideas**
- **Post office, roof, flower arcade, second platform: yes.** Each has its own look and its own kind of joke.
- **Parcels-and-bicycles yard: no.** With the luggage room and the post office it would be a third room full of boxes. Its bicycle moved to the flower arcade.

**There are still two trains to care about.** The Sleeper is parked with its side open and never leaves. The little train comes and goes on the near track. Other trains pass by on the far track. Nothing you must find is ever on a moving train.

### Big on a phone, honestly

- An upright phone at normal size shows about **a twentieth** of the station. That is about 6 to 8 screens wide and 3 tall, depending on the phone.
- When a phone shows the whole station, a guest is only about 11 pixels tall. That view is a pretty map, not a place to play. A computer shows it much better.
- The station has more guests than the market, but they are more spread out. A phone screen over a room shows about 7 guests, where the market shows about 10. The 50 tap toys below are there to fill that gap.

What stops players getting lost:
1. Each place has its own color and one big landmark. The clock tower always marks the middle.
2. The list of finds goes room by room, three at a time. Nobody searches nine hotels for one spoon.
3. A clue already glides to the right place. A tap from far away already steps closer.

## 2. Built the new way

### Honest check first

The scene guide works today for a small corner with three finds. It cannot build this station yet. This page only plans the work. None of it has been started. The market got its life from its own code, and if the station copies that code, so must every later scene. So the shared builder learns these things **once**, before the station is wired:

| The builder must learn | Where it comes from |
| --- | --- |
| Hiding places that open, with a riddle and a helping guest | Hotel and market |
| Arms, tails and ears that bend softly | Market, after the art fixes in pull request #15 |
| Everyday movement: walk, hop, sway, doze | Market |
| Something that travels: a train, a boat, a running suitcase | New, small |
| Soft steam | Market |
| A camera that follows the ending, and a party for all the finds | Hotel and market |
| **Load the world in parts, only near the player** | New, and the biggest job here |

After that, the station should be **data and pictures only, with no drawing code of its own**. If it still needs some, the builder is not finished, and we should know that before Scene 4.

### What the market taught us

| Lesson | Rule for the station |
| --- | --- |
| The teal patch on the otter was a hole. An arm was cut out and nothing was painted behind it. | Never cut a finished guest apart. A moving arm is painted as its own piece, and the body is painted whole behind it. |
| Stiff pieces looked like cardboard. | Paint the arm a little too long at the shoulder, tucked under the sleeve. The game bends it. |
| An ear lying on a cheek opened a gap. | Paint the cheek under the ear, or let the ear swing only one way. |
| The code-drawn butterfly looked like a sticker. | Every small thing is painted, with the same pencil grain. Code draws nothing the player looks at. |
| The steam looked like rings. | One soft painted wisp, bent and faded by the game. The engine, coffee and giant bun share it. |
| 47 guests were a lot to check by eye. | A picture check puts each guest on bright pink at both ends of every movement. Pink showing inside the guest means a hole, and it fails. |
| Guests in front of a painted fence need the fence in front of them. | Counters, bunks, railings and the train's window sills are separate front pieces. |
| A clue once pointed to the wrong bit of canal. | Every find must sit inside the room it is named after. |

### Does it fit on a phone?

**All at once: no.** The whole station would need about **104 MB** of picture memory. The scene checker stops a scene built from data at **60 MB**, and at **8 MB** of download. The game today loads every picture before a world opens. So this size cannot be built the way the market was.

**In parts: yes, on paper.** This is the city plan we were saving for later. The station needs it now.

- **One small picture of the whole station, 1920 × 1280, is always there.** It is used for the far view and shows for a moment before a sharp part arrives. The screen is never blank and never stops.
- **Each room is sliced into thirds: 35 parts, plus the canal steps.** ChatGPT still paints whole rooms. A script does the slicing.
- **Only the parts on screen and just beside it are in memory.** Parts you leave are let go. Guests carry on where they should be, because their movement is worked out from the clock.

I first tried whole rooms as parts. It failed: up to eight rooms can be needed at once, about 87 MB. Thirds are the largest simple cut that passes. I checked every camera position on the block map:

| Screen, at normal size | Most memory at once, estimated |
| --- | --- |
| Upright phone | about 44 MB |
| Tablet | about 46 MB |
| Sideways phone, or a computer | about 56 MB |
| Limit | 60 MB |

The market uses 64.5 MB, and Sonny has played it on his iPhone. So the station should ask less of the phone than the market does.

**Budgets**

| | Budget | Estimate | Today's checker |
| --- | --- | --- | --- |
| Always in memory | 20 MB | about 17 MB | Not measured |
| One part | 4 MB | up to 3.4 MB | Not measured |
| Worst screen | 60 MB | about 56 MB | Adds up the whole scene and stops it at 60 MB |
| First pictures to download | 6 MB | about 5 MB | Not measured |
| Whole download | **16 MB** | about 14 MB | Stops it at 8 MB |

**Two honest warnings about the checker.** Today it would refuse this station, and it is right to. When the builder learns parts, the checker must learn to measure each part and the worst screen, and stop any scene that is over. The download limit must also go from 8 to 16 MB for a scene in parts. That is small for Steam. On the web only the first 5 MB or so come before play starts.

**What could still go wrong**
- These are estimates, made before any painting exists. The computer's worst screen has only about 4 MB to spare.
- Fast dragging may show a soft picture for a moment before the sharp one arrives.
- Zoomed out between normal and far, the picture is a little soft.
- The one-file test version Sonny opens on his iPhone holds everything inside it, about 19 MB. It tests the memory, but not the loading over the web. We test that from a web address too.

**If the iPhone says no,** the biggest size that works without parts is **3072 × 2048**, the plan before this one, at about 50 MB. In-between sizes do not help: if loading in parts fails, they fail too. We find out in step 3 below, before nine more rooms are painted.

## 3. Alive

**Always moving, by itself**
- The little train rolls in, waits, puffs and leaves, about once a minute.
- **Other trains slide past on the far track:** a milk train, a train of sleeping sheep, and a snail express that takes a very long time.
- **Weather:** one small cloud drifts over the glass roof. Rain runs down the glass, drips land in buckets, then the sun makes a rainbow. The light changes softly. It never gets dark.
- **Twelve pigeons** walk, puff up and fly one lap around the clock tower. They always land in the wrong order.
- **The big clock** ticks backwards sometimes. It is never late, because nobody is.
- Guests cross the footbridge, letters slide down a pipe from the post office, and butterflies move between the flowers.
- Nine suitcases seem to sleep around the station. Their lids rise and fall. Tap one and it yawns, then the yawn passes to the next suitcase.
- The Late Band plays, one step behind each other. Silent for now, because sound is parked.
- Every guest breathes, sways, hops or walks. The goodbye hippo waves at every train.

### Fifty things to tap

Five in each place. No words, no points, no list. Each does one small thing and settles again. They are ordinary toys, the kind the game already has.

| Place | Tap toys |
| --- | --- |
| Clock-tower roof | The bell swings · a chimney blows a heart of smoke · a pigeon puffs into a ball · a bucket overflows · the weather arrow spins |
| Post office | A stamp hops · string unrolls across the floor · a letter hole sneezes letters · the scale bounces · a parcel walks two steps |
| Luggage room | A suitcase yawns · a trolley rolls and bumps back · hats jump off a stand · an umbrella opens · a trunk peeks out |
| Ticket hall | The line map's little train · the lamp swings · tickets shoot out of the slot · the shoe-shine stool spins · a poster winks |
| Waiting room | The heater rattles · the cuckoo clock's bird forgets why it came out · the scarf ripples round everyone · a cushion burps feathers · the fish in the bowl waves |
| Café corner | The coffee machine puffs · a cake wobbles · cups clink along the shelf · the pepper pot sneezes · the menu board spins |
| Platform | The signal changes its mind · the bench see-saws · flags wave in a row · the drinking fountain squirts · a flower tub blooms |
| Flower arcade | A tulip opens · the bicycle bell sets off the butterflies · a watering can pours itself · a cactus blushes · petals fall from a basket |
| Far platform | The kettle lid dances · the washing line swings · the tent sags and pops up · the campfire makes a star · the crossing gate bows |
| Sleeper train | A bunk curtain opens and shuts · a pillow plumps itself · a lamp dims and glows · the soup slides across the table · a window blind snaps up |

### The new silly fun: the Surprise Train

**Tap the picture board. The flaps spin and show a picture. Then the little train brings that thing in.** No words, no waiting, no score.

| Turn | What comes in |
| --- | --- |
| 1 | A dachshund so long that the nose is in the first window and the tail is in the last |
| 2 | The market otter, still in the bathtub, on a flat wagon. Wrong stop. |
| 3 | One giant steamed bun. The mouse driver is eating it. |
| 4 | Penguins on beach chairs under a palm tree |
| 5 | A wagon full of hats. The hats lift. There is a mouse under every one. |
| 6 | Nothing. Then a duckling on a tiny wind-up train. |

Then it starts again. The train's own visits use the same list. Tap the load for one extra joke. A tap while a train is in just makes the flaps flutter.

This is why I like it: you tap because you want to know what is next, and it is always something nice. One more load is one more picture, so we can add to it later.

### The story

| Step | Tag | Clue | Hint | What happens |
| --- | --- | --- | --- | --- |
| 1. Find Pip | Find / Pip | Who just came by boat? | Look by the canal steps. | Pip steps off the taxi boat with one small suitcase. |
| 2. Find the ticket seller | Ticket / please | Who stamps everything? | Look behind the little window. | The mole stamps Pip’s ticket, the counter, and its own nose. |
| 3. Find the tiny porter | Tiny / porter | Whose feet are under that trunk? | Look in the luggage room. | The shrew walks out from under the trunk and takes Pip’s suitcase too. |
| 4. Find the stationmaster | All / aboard | Who tells the trains to go? | Look for a big moustache. | One enormous breath. One tiny peep. Pip’s train comes in. |

**The ending, about nine seconds**
1. The little train waits with its door open. Pip hops on. The whole station waves. The hippo sobs with joy.
2. The skunk's friend gets off. Flowers everywhere.
3. The train leaves. Quiet. One suitcase on the platform opens an eye. It is Pip's.
4. It grows four little feet and runs. It jumps. Pip catches it at the last window.
5. The view steps back over the waving station as the train goes out of the picture.

**Postcard:** Pip and the suitcase asleep together at the train window. Headline: "Room for one more."

After the ending Pip is gone, and everything else still works. Unfound finds stay where they are.

### How the player feels the world grow, without words

1. **Arrival.** The first visit opens close on the little boat from the market, nosing up to the canal steps. Then the view steps back and slides across a station much bigger than the market. The game already has this move. We only need the boat to row in.
2. **The line map.** On the ticket hall wall, a painted line joins a loaf (the hotel), a boat (the market) and a clock (here). Past that, the line runs on to stops wrapped in brown paper, and off the edge of the map. Tap it and a tiny wooden train runs along the line, off the edge, and peeks back in.
3. **Old friends.** The taxi bear, the noodle goose and the bathing otter turn up again. Pip's own suitcase wears a bread sticker and a boat sticker.
4. **Leaving.** As Pip's train goes, the picture board flips every flap to a small strawberry hood. On the line map, the first wrapped stop wiggles.

Nothing new is needed for this. The map is a toy, not a menu. We name no future world, so we promise nothing that isn't built. When Scene 4 exists, its paper comes off. Choosing a world from the map is a later job.

## 4. Two treasures

Neither is on the list, in a clue, in a riddle or on the 30 of 30 screen. No guest mentions them. They have no words. A player who misses them has missed nothing.

**The hedgehog detective · Ticket hall, at the shoe-shine stand (H on the map)**
- Five round brown brushes stand in a row on the magpie's shelf. Four have wooden handles. The fifth is the hedgehog's back.
- It breathes very slightly. The big round "mirror" next to the brushes is his magnifier.
- Tap it. He turns round, sees something suspicious through the magnifier and follows it in a circle. It is his own tail. He is delighted, then goes back to being a brush.
- He can be tapped again and again.

**Dragon Egg 2 · Luggage room, top shelf, far left, half in shadow (E on the map)**
- Eight suitcases really sleep. This one is pretending. One eye is open a crack, and a glint of orange shell shows at the edge of the lid.
- First tap: it shuts the eye and snores, badly. Most players will move on.
- Second tap: it shuffles back into the shadow.
- Third tap: it giggles and opens. The egg is tucked up inside, glossy orange with a dark red-brown number 2. It wobbles and rolls off to its nest.
- There is no time limit between taps. Yawns from the other suitcases skip this one, which is a second quiet hint.

**For keyboard players** both can be reached, named only "Brushes" and "Old suitcase".

**Three things to know**
- I have not seen Gemini's hedgehog or egg files. Ren holds them. Before they go in I check them against our rules. The hedgehog must have **no blue jacket and no red bow tie**, because with the glasses that becomes a famous boy detective. He also needs a view from behind, one small extra picture if there is none.
- The egg is Sonny's own design, his final call on December 25: a glossy orange egg with a dark red-brown number 2. It is egg-shaped, not a ball. This replaces the cream egg in our hunt design.
- The nest is on a world map that doesn't exist yet. Until then the game quietly remembers the egg, so nobody has to find it twice.

## 5. The 30 finds

**Why 30?** It is still three in each place, the same as the market, so the hiding stays as rich. The market had 5 places and 15 finds. The station has 10 places.

- **15 would be too thin.** In a world four times the market, a player would drag past whole empty rooms.
- **More than 30 would be too much.** The list shows three pictures at a time, so 30 is already ten small lists.
- **It never feels like 30.** A player hunts three things in one room, then moves on. The story needs only four steps, and it can end at any time. Progress is saved, so 30 can take many evenings.

They work as in the market. Tap a picture for a riddle. Tap again for the plain clue. The helper gives the plain clue too. One tap on the hiding place opens it and collects the find. Every line below fits the limit of 32 letters.

| # | Find | Place | Hides | Riddle, then clue | Helper says thanks | What happens |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Gold whistle** | Platform | Inside the tuba. Gold on gold. | “I peep but I’m not a chick.” “Look inside the big tuba.” | Stationmaster: “Peep! Now we can go!” | The frog blows and the whistle pops out on a bubble. The stationmaster blows it and every hat on the platform jumps. |
| 2 | **Tiny umbrella** | Platform | Rolled up among the rolled-up flags on a pillar. | “I open when the sky cries.” “Check the rolled-up flags.” | Weepy hippo: “For my happy tears!” | It opens over the hippo and catches the tears, then tips them on the hippo. |
| 3 | **Lemon drop** | Platform | It is the yellow light of the signal post. | “I look sunny and taste sour.” “Check the signal’s yellow light.” | Accordion goat: “Sweet! No, sour!” | The goat’s whole face squeezes shut, just like the accordion. |
| 4 | **Blue ticket** | Ticket hall | In a fold of the giant map, on the blue sea. | “I take you far. Keep me safe.” “Look in the llama’s big map.” | Lost llama: “So that’s where I’m going!” | The map snaps shut with the llama inside, then walks one step on llama legs. |
| 5 | **Little gear** | Ticket hall | Among the brass flowers around the big clock. | “I turn my friends around.” “Look in the big clock.” | Clock bat: “Tick tock! It’s fixed!” | The stuck clock spins all the way round and the bat spins with it. |
| 6 | **Pencil stub** | Ticket hall | Under a stack of striped newspapers. | “I get shorter when I work.” “Lift the newspapers.” | News pelican: “Now, seven across!” | The pelican tucks it behind an ear, finds it has no ears, and keeps it in its beak. |
| 7 | **Chess horse** | Waiting room | A white piece among the eggs in the nest on the moose. | “I’m a horse. I jump in an L.” “Peek in the nest up high.” | Thinking tortoise: “Your move. Take your time.” | The tortoise makes one move. The hare falls off the chair. The moose sleeps on. |
| 8 | **Pink comb** | Waiting room | Standing in the ribs of the pink heater. | “All teeth, no mouth.” “Look on the ribbed heater.” | Shy lion: “My hair is a hit!” | One stroke and the lion’s mane goes perfectly flat. Then, poof. |
| 9 | **Candy cane** | Waiting room | Hooked among the curved umbrella handles. | “I’m a hook you can eat.” “Check the umbrella stand.” | Lookout meerkat: “Minty! I can see farther!” | The meerkat stretches up twice as tall, looks round, and shrinks back. |
| 10 | **Marshmallow** | Café corner | A soft cube in the bowl of sugar cubes. | “I’m a pillow for cocoa.” “Open the sugar bowl.” | Hot polar bear: “A tiny snowball! Thanks!” | Into the cocoa it goes, and the bear sinks happily into its scarf. |
| 11 | **Cherry** | Café corner | One of the red pom-poms along the awning. | “I always get to sit on top.” “Check the awning’s red balls.” | Milkshake anteater: “My shake was lonely!” | It lands on the shake. The anteater slurps it up its long nose, and it pops back out. |
| 12 | **Cookie** | Café corner | A round biscuit in the stack of round coasters. | “I crumble when you hug me.” “Lift the round coasters.” | Full-cheeked gerbil: “There’s always room!” | One cheek is full. The gerbil thinks, then uses the other cheek. |
| 13 | **Little globe** | Luggage room | In the smallest of the round blue hat boxes. | “The whole world fits on me.” “Open the smallest hat box.” | Hat-box peacock: “I’ve been there. And there!” | It spins on the tail fan like a ball on a finger. |
| 14 | **Compass** | Luggage room | One of the round brass locks on the sticker trunk. | “I always know the way north.” “Check the trunk with stickers.” | Big rhino porter: “This way! No, that way!” | The rhino turns round and round with the needle, then sits down dizzy. |
| 15 | **Heart padlock** | Luggage room | Among the heart-shaped leather tags by the desk. | “Keep me shut. I love secrets.” “Check the tags by the desk.” | Kangaroo clerk: “Now, where is the key?” | It locks the pocket, with the paw still inside. The key was in there too. |
| 16 | **Lost slipper** | Sleeper train | A blue slipper folded into a blue striped blanket. | “I have a twin, left or right.” “Lift the folded blanket.” | Cow in curlers: “My toes are cozy again!” | The cow puts it on. Three more bare hooves wiggle out of the blanket. |
| 17 | **Toothbrush** | Sleeper train | A green stem among the flowers by the sink. | “I tickle your smile.” “Check the flowers by the sink.” | Toothy crocodile: “All 64 teeth say thanks!” | Brush, brush, and one huge sparkle. Foam bubbles drift down the train. |
| 18 | **Little alarm clock** | Sleeper train | A round clock among the round plates on the shelf. | “I shout good morning.” “Look behind the round plates.” | Pangolin conductor: “Now nobody oversleeps!” | It shakes. Every sleeper on the train sits up, says nothing, and lies down again. |
| 19 | **Tiny stamp** | Post office | One bright square in the picture made of stamps. | “Lick me and I travel.” “Check the stamp picture.” | Stork postmaster: “Air mail! Stand back!” | The stork sticks it on its own forehead, climbs on the scale and waits to be sent. |
| 20 | **Red wax stick** | Post office | Standing in a jar of red crayons. | “I melt to keep a secret.” “Look in the jar of crayons.” | Love-letter ferret: “Sealed with a paw!” | One big red paw print on the letter, then on the desk, then on the stork. |
| 21 | **Gold paper clip** | Post office | A curl of brass on the curly brass letter scale. | “I hug papers all day.” “Check the brass letter scale.” | Postie beaver: “No more flying forms!” | It clips the papers, then the beaver’s tail, then the beaver to the desk. |
| 22 | **Yellow boot** | Clock-tower roof | Upside down among the yellow chimney pots. | “I love puddles.” “Check the small chimney pots.” | Chimney coati: “Dry toes! On one foot.” | The coati jumps in a puddle with the boot foot. The other foot gets soaked. |
| 23 | **Little telescope** (dropped: every room already has three finds) | Clock-tower roof | A brass tube joined onto the brass gutter pipe. | “I make far things near.” “Check the brass gutter pipe.” | Stargazing tapir: “I can see my own nose!” | The tapir looks through it. Its long nose appears at the other end, enormous. |
| 24 | **Paper crane** | Clock-tower roof | A folded white bird in the row of white pigeons. | “I’m a bird with folded wings.” “Check the row of pigeons.” | Air-mail pilot: “A new co-pilot!” | It gets tiny goggles. The pigeons all want goggles now. |
| 25 | **Little watering can** | Flower arcade | Hanging in the row of green flower pots. | “I make my own rain.” “Check the hanging flower pots.” | Florist rabbit: “Showers for flowers!” | One drop falls. Every flower in the arcade stands up straight. |
| 26 | **Strawberry** | Flower arcade | A small red shape low in the red tulips. | “I wear my seeds outside.” “Look in the red tulips.” | Grazing alpaca: “Oh! I nearly ate a tulip.” | The alpaca eats it politely, then eats the tulips anyway. |
| 27 | **Garden glove** | Flower arcade | Green, with its fingers up, among the cactuses. | “Five fingers, no hand.” “Check the smallest cactus.” | Cactus porcupine: “Now I can hug you!” | The porcupine hugs the cactus. Both look very happy. Nobody else joins in. |
| 28 | **Wind chime** (was the little spoon) | Far platform | On the fence, with its leaf in the flower box. | “I sing when the wind blows.” “Check the flower box.” | Camp-cook warthog: “A dinner bell! Soup’s ready!” | It rings for dinner, and the soup blows a bubble as big as the pot. |
| 29 | **Sunglasses** | Far platform | Pegged between two pairs of black socks. | “I make the day darker.” “Check the washing line.” | Sunbathing seal: “Oh, now it’s bedtime.” | On go the glasses. The seal falls asleep at once and starts to glow pink. |
| 30 | **Banana** | Far platform | Along a yellow stripe of the deck chair. | “I wear a coat. You peel it.” “Look on the yellow deck chair.” | Deck-chair gorilla: “I saved you half. Oh. Oops.” | One bite and it is gone. The gorilla offers you the peel, very kindly. |

**When it is found,** the prize flies to its owner, the owner keeps it, and the small scene in the last column plays.

**When a room's three are all found,** everyone in that room gives one happy jump. No message.

**All 30:** the Late Band finally plays together. The bell swings, the pigeons land in the right order, suitcases dance in all ten places and tickets fall like confetti.

**Lookalikes.** Eleven things that look right and are not, at least one in every place. Tapping one costs nothing and gets a joke.

| Place | Looks like the find | Joke |
| --- | --- | --- |
| Platform | A round yellow sign | Accordion goat: “That lemon is a sign!” |
| Ticket hall | A brass gear in a poster | Clock bat: “That gear is only a daisy.” |
| Waiting room | A horse in a painting | Thinking tortoise: “That horse never moves.” |
| Café corner | A second sugar bowl | Hot polar bear: “Just sugar. Very square.” |
| Café corner | A round red doorknob | Milkshake anteater: “That cherry opens a door!” |
| Luggage room | A blue bowling ball | Big rhino porter: “Round, but no oceans.” |
| Sleeper train | A paintbrush in a cup | Toothy crocodile: “That’s a paintbrush. I checked.” |
| Post office | A plain red crayon | Love-letter ferret: “Just a crayon. I tasted it.” |
| Clock-tower roof | A very boot-shaped chimney | Chimney coati: “That one really is a chimney.” |
| Flower arcade | A strawberry on a hat | Grazing alpaca: “That one’s a button. I checked.” |
| Far platform | A yellow moon-shaped lamp | Deck-chair gorilla: “That banana lights up. Hm.” |

## 6. The crowd

**90 guests, 9 in each place.** The market has 47. That is 83 new ones and 7 old friends. The hedgehog is extra, and so is the bathing otter, who comes in on the Surprise Train.

**Old friends:** Pip, the air-mail pilot and the bread-van raccoon from the hotel. The taxi bear, the noodle goose, the postie beaver and the florist rabbit from the market. The market ones have finished pictures we can use again. The hotel ones are part of the hotel painting, so they need painting once more as separate pieces.

- **45 talk.** Two or three short lines each. The first is below. All the finders' helpers are here.
- **30 never talk.** Tap one and it does its joke.
- **15 mostly watch or sleep.** They breathe and give one small reaction.
- **All 90 move.** About half need a separately painted arm, tail or ear. The rest move as a whole, which is cheaper and can never leave a hole.

**Platform**

| Who | Joke | First line |
| --- | --- | --- |
| Pip | Our traveler. Arrives by boat, leaves by train. | “A boat AND a train!” |
| Stationmaster | A walrus with a huge moustache and a tiny peep. | “Trains leave when you’re ready.” |
| Weepy hippo | Waves goodbye to every train. Knows nobody on them. | “Goodbye, whoever you are!” |
| Accordion goat | Leads the Late Band, which is always one step behind. | “We’re the Late Band. Sorry.” |
| Tuba frog | Puffs up bigger than the tuba. | *Joke, no words* |
| Drum hen | Drums, sits on the drum, checks for an egg. | *Joke, no words* |
| Triangle mouse | Waits, waits, waits. One ting. Bows. | *Joke, no words* |
| Taxi bear | Back from the market. Rests on the oar. | *Watches* |
| Late cheetah | Races for a train that hasn’t left. Sits down to wait. | *Joke, no words* |

**Ticket hall**

| Who | Joke | First line |
| --- | --- | --- |
| Mole ticket seller | Stamps everything within reach. | “One ticket. Stamp! Stamp! Stamp!” |
| Lost llama | Wrapped up in its own giant map. | “We are here. Or here.” |
| Clock bat | Looks after the clock upside down. | “It’s half past upside down.” |
| News pelican | Keeps the morning papers in its beak. | “Hot news! Slightly damp.” |
| Ducklings in a coat | Three of them, stacked up, buying one ticket. | *Joke, no words* |
| Tall giraffe | Reads the board from the wrong side. Bumps the lamp. | *Joke, no words* |
| Shoe-shine magpie | Polishes a shoe, sees itself, falls in love. | *Joke, no words* |
| Photo crab | Takes a picture of everything, always sideways. | *Joke, no words* |
| Sleepy basset | The station guard. The ears cover half the floor. | *Watches* |

**Waiting room**

| Who | Joke | First line |
| --- | --- | --- |
| Thinking tortoise | Has been thinking about this move since Tuesday. | “Hmm. Hmm. Hmm.” |
| Shy lion | Hides a bad hair day behind a newspaper. | “Nobody look at my hair.” |
| Lookout meerkat | Pops up to check for trains. Pops down. | “Train? Train? No. Train?” |
| Skunk with flowers | Waits for a friend, who gets off at the ending. | “My friend is coming today!” |
| Knitting yak | The scarf already goes round everyone in the room. | *Joke, no words* |
| Restless hare | Plays the tortoise. Taps a foot. Taps two feet. | *Joke, no words* |
| Sleeping moose | Three small birds nap on the antlers. | *Watches* |
| Coat-rack opossum | Hangs asleep among the coats. | *Watches* |
| Yo-yo lemur | Very good at yo-yo. Completely tied up. | *Joke, no words* |

**Café corner**

| Who | Joke | First line |
| --- | --- | --- |
| Wombat at the coffee | Draws a face in the foam. It winks. | “Coffee? Cocoa? Hug?” |
| Hot polar bear | Hot cocoa, two scarves, very warm. | “I dressed for the wrong train.” |
| Milkshake anteater | No straw needed. | “Sluuurp. Built-in straw.” |
| Full-cheeked gerbil | Has ordered everything. Is still ordering. | “Mmf mmf, pweese.” |
| Octopus waiter | Eight cups, one bow tie, a bucket on wheels. | *Joke, no words* |
| Two parakeets | One straw. Neither lets go. | *Joke, no words* |
| Snail at the counter | Ordered yesterday. Nearly at the table. | *Joke, no words* |
| Checkered chameleon | Matches the tablecloth. Only the eyes show. | *Watches* |
| Pancake puffin | Flips a pancake. Wears a pancake. | *Joke, no words* |

**Luggage room**

| Who | Joke | First line |
| --- | --- | --- |
| Big rhino porter | Very strong. Carries one envelope. | “Careful. This one’s heavy.” |
| Tiny shrew porter | Carries the trunk. You see only feet. | “Easy! Where’s the wall?” |
| Hat-box peacock | Twelve hat boxes for one weekend. | “I packed light this time.” |
| Kangaroo clerk | Keeps lost things in the pocket. Has lost the pocket key. | “Lost something? Check my pocket.” |
| Rolling armadillo | Curls up and gets mistaken for a ball. | *Joke, no words* |
| Ostrich in a suitcase | Looking for one sock. Head stays in. | *Joke, no words* |
| Sticker gecko | Stuck to the ceiling by its own sticker. | *Watches* |
| Hermit crab | Tried on a suitcase. Kept it. | *Watches* |
| Moth in the wardrobe trunk | Eating a sock, slowly, with a tiny fork. | *Watches* |

**Sleeper train**

| Who | Joke | First line |
| --- | --- | --- |
| Noodle goose | Back from the market, still with the noodle. | “Mmmf.” |
| Pangolin conductor | Punches tickets into little hearts. | “Snip! Sweet dreams.” |
| Cow in curlers | Ready for bed since noon. | “Moo-night, everyone.” |
| Toothy crocodile | Brushing takes about an hour. | “Halfway done. Forty to go.” |
| Top-bunk elephant | The bunk bends in the middle. | *Joke, no words* |
| Bottom-bunk dormouse | Watches the bunk above. Holds it up with one paw. | *Joke, no words* |
| Sheep counting sheep | Counts itself and falls asleep. | *Watches* |
| Bear cub with a torch | Reads under the blanket. The blanket glows. | *Watches* |
| Sleepwalking heron | Walks by on one leg, hugging a pillow. | *Joke, no words* |

**Post office**

| Who | Joke | First line |
| --- | --- | --- |
| Stork postmaster | Checks every parcel for babies. Just in case. | “No babies today. Only socks.” |
| Love-letter ferret | On page forty. Has only written “Dear”. | “Dear… dear… oh dear.” |
| Postie beaver | Back from the market, with the same parcels. | “I went by boat. Never again.” |
| Bread-van raccoon | From the hotel. Posts one warm loaf a day. | “Careful. This letter is warm.” |
| Wrapped-up wolf | Taped itself into its own parcel. | “I’m a present. Don’t peek.” |
| Stamp-licking calf | Long tongue. The stamp always ends up on its nose. | *Joke, no words* |
| Guinea pig on the scale | Weighs itself. Holds its breath. Weighs itself again. | *Joke, no words* |
| Letter-hole mice | Pop out of a different letter hole each time. | *Joke, no words* |
| Cat in a box | The box was not for the cat. | *Watches* |

**Clock-tower roof**

| Who | Joke | First line |
| --- | --- | --- |
| Air-mail pilot | The hotel’s mouse pilot, parked between two pigeons. | “I park where the pigeons say.” |
| Chimney coati | Sweeps the chimneys. Only the eyes are clean. | “I was white this morning.” |
| Stargazing tapir | Waits for stars. It is ten in the morning. | “Shh. The stars are shy.” |
| Weather toad | Holds an umbrella and a sun hat, to be right. | “Sunny, with some buckets.” |
| Bell-ringing ram | Rings the big bell the old way. | “I do it with my head. Hello?” |
| Pigeon-choir robin | Conducts twelve pigeons. None of them look. | *Joke, no words* |
| Weathercock rooster | A real one. Spins, stops, wobbles off dizzy. | *Joke, no words* |
| Bucket platypus | Runs to catch each drip. Wears the last bucket. | *Joke, no words* |
| Basking iguana | Warm roof. No plans. | *Watches* |

**Flower arcade**

| Who | Joke | First line |
| --- | --- | --- |
| Florist rabbit | From the market boat. Has a real shop now. | “My shop stopped floating!” |
| Grazing alpaca | A customer who eats while choosing. | “I’ll take these. I took these.” |
| Cactus porcupine | Found a friend who understands. | “We don’t hug others much.” |
| Nervous bull | Carries forty bouquets for a first date. | “Is this too many flowers?” |
| Sneezing aardvark | Works in a flower shop. Bad idea. Big nose. | “Ah… aah… no. Wait. Aah…” |
| Perfume poodle | One spray, and every butterfly lands on it. | *Joke, no words* |
| Bicycle bulldog | Rides in a small circle with a basket of roses. | *Joke, no words* |
| Butterfly donkey | So still that the butterflies moved in. | *Watches* |
| Flower-pot hamster | Naps in a pot with one daisy on top. | *Watches* |

**Far platform**

| Who | Joke | First line |
| --- | --- | --- |
| Camp-cook warthog | Everyone here got comfy and never left. | “Soup’s on! It’s day nine.” |
| Sunbathing seal | Towel, cold drink, no beach. | “Is this the beach train?” |
| Deck-chair gorilla | Reads a tiny book with great care. | “No rush. I brought a chair.” |
| Laundry aunt | A walrus with the stationmaster’s moustache. Hangs out washing. | “He never calls. He whistles.” |
| Story toucan | Tells train stories at the kettle. | “Once, long ago, one was early.” |
| Wrong-platform emu | Has crossed the footbridge eleven times. | “Is this the other platform?” |
| Tent camel | Folds up the tent. The tent folds up the camel. | *Joke, no words* |
| Toasting newt | Toasts a marshmallow bigger than itself. | *Joke, no words* |
| Hammock orangutan | Arms hang to the floor on both sides. | *Watches* |

### Who paints what

| ChatGPT: the big pictures that must match | Gemini: one small thing at a time |
| --- | --- |
| Layout sketch | Six surprise loads, minus the otter we already have |
| Soft far background | Ten suitcases (nine sleepers and Pip's), open and closed. Pip's needs feet. |
| Ten rooms and the canal steps. The platform and the Sleeper are two pictures each. | The 30 finds, and their hiding places closed and open |
| The crowd, one sheet for each place | Eleven lookalikes, the loose tap toys, the wooden map train, one soft steam wisp |
| The little train, the passing trains and the postcard | The hedgehog and the egg are done, apart from the hedgehog's back |

A hiding place must match the room around it. If Gemini's version does not match after two tries, ChatGPT paints it with the room.

**The honest cost:** this is about twice the painting of the 3072 × 2048 plan. That is why one room is finished and tested before the other nine.

## 7. What happens after Sonny says yes

**ChatGPT paints one thing first: a single layout sketch, 2304 × 1536,** which is half the real size. Rough shapes and rough characters. It shows the ten places, both tracks, the trains, the footbridge, the board, the map and the canal steps. The block map above is its guide. No separate layers. If Sonny wants changes, only one cheap picture is redone.

| Step | Who | Checked before the next step |
| --- | --- | --- |
| 1. Layout sketch | ChatGPT | Sonny likes it. I check that nothing covers a find, all ten places are easy to tell apart, and the little train passes in front of nobody. |
| 2. Teach the builder, in its own pull request, **only when Sonny says so** | Claude | The test corner uses every new part, including loading in parts. The checker measures each part and the worst screen. The hotel and market play exactly as before. All tests pass. |
| 3. One finished room, the luggage room with its nine guests and three finds, inside a **full-size** station. The sketch and copies of the room stand in for the other nine. | ChatGPT, Gemini, Claude | Scene checker and pink check pass. Sonny drags across the whole station on his iPhone, fast. No blank screen, no reload, no crash. **If this fails, we go back to 3072 × 2048 here.** |
| 4. The other rooms, one at a time | ChatGPT | Scene checker. Each room is laid over the approved sketch. |
| 5. The crowd, one place at a time | ChatGPT | Pink check on every guest. Same size and pencil as the hotel. |
| 6. Small pieces | Gemini | Real transparency, style, and closed and open versions that line up |
| 7. Wire it: 30 finds, 50 tap toys, story, Surprise Train, ending, treasures | Claude | Scene checker, all tests, build. A full play-through on phone, small phone, sideways phone and desktop, with reduced motion too. Speed no worse than the market. |
| 8. Sonny plays on his iPhone | Sonny | His fixes, then his yes to merge |

Step 3 is the real test. If one room is right, the other nine are the same job again. If it is wrong, we have lost one room and not the whole station.

**The station is done when**
- the scene checker passes, with every budget in section 2, and the station folder has no drawing code
- all 10 places, 90 guests and 50 tap toys are in and alive
- all 30 finds and the story work on every screen size, and with everything holding still
- no guest shows a hole at either end of any movement
- a player can tap the board six times and see six different trains
- every phone screen over a room has something moving and something to tap
- a fast drag across the whole station on a real iPhone never shows a blank screen or reloads the page
- Sonny smiles at least once in each of the ten places

**Not in this plan:** sound or music, choosing worlds from the map, the egg nest, changes to the hotel or market, or anything on Steam.

**The ladder shifts.** The old plan grew step by step: Scene 3 at 3072 × 2048, a small town in Scene 4 at 3840 × 2560, and a big city in Scene 5 at 4608 × 3072. The station has now taken the city's size. So Scenes 4 and 5 don't need to be bigger. They can be any size that suits their story, up to this one, and they get loading in parts for free. After the biggest station, "wow" has to come from new places and new jokes. We design them when we get there.

**One old idea to retire:** the roadmap lists a future "Night Train" world with sleeper cabins. The Sleeper uses that idea now. I suggest we replace that world with something else.

## Plain summary for Sonny

**What it feels like.** Pip gets off the little boat, and the world is suddenly huge. A walrus with a tiny whistle runs the station. A hippo cries goodbye to strangers. Suitcases snore. Pigeons fly around the clock tower. Across the tracks, some guests waited so happily that they put up a tent. You tap the board, and a very, very long dog arrives by train. At the end Pip leaves, and the suitcase runs after the train. Nobody is ever late.

**What you are approving**
1. **Size:** 4608 × 3072. Four times the market.
2. **Ten places.** New: clock-tower roof, post office, flower arcade, far platform.
3. **90 guests, 30 finds, 50 things to tap,** and the same two secret treasures. Three finds in each room, like the market.
4. **Loading in parts.** All at once is too much for a phone. In parts it should fit. We test that on your iPhone with one finished room before the rest is painted. If it fails, we go back to 3072 × 2048.
5. **About twice the painting** of the smaller plan.

**First job after your yes:** one rough sketch, 2304 × 1536.

**Look at these three things first**
1. The map near the top. Can you tell the ten places apart?
2. The new guests on the far platform and the roof. Do you smile?
3. The phone answer in section 2. Are you happy to test one room first?
