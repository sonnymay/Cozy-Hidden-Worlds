# Scene 3 · The Train Station

**Design for Sonny's approval · December 26, 2026.** Nothing is painted or coded yet. Spoiler warning: this page says where everything hides.

[Plain summary for Sonny](#plain-summary-for-sonny) is at the bottom.

## The idea in one breath

Pip steps off the river taxi into a big, busy station. Everybody is going somewhere and nobody is in a hurry. Trains bring silly surprises. In the end Pip leaves on one, and Pip's sleepy suitcase has to run after it.

**The stationmaster's rule:** "Trains leave when you're ready." No clock runs out and no train is ever missed.

## 1. Size and places

![Block map with six places, the little train's track, the canal steps, 15 numbered finds and two treasures](map.svg)

The world is 3072 × 2048, four hotels. It is a doll's house: the front walls are off, so you see into every room.

| Place | Finds | What is there |
| --- | --- | --- |
| Platform | 3 | The Late Band, the stationmaster, flags, the signal. The canal steps below belong to it. |
| Ticket hall | 3 | The tall middle. Big clock, picture board, line map, ticket window |
| Waiting room | 3 | Upstairs. Chess, one very long scarf, a sleeping moose |
| Café corner | 2 | Under the waiting room, open to the platform |
| Luggage room | 2 | Shelves of sleeping suitcases |
| Sleeper train | 2 | Two carriages with one side open: bunks, sink, dining table |

**I kept Ren's six places and changed one thing.** There are two trains:

- **The Sleeper** is parked in front with its side open. It is a place, like a room, and it never leaves.
- **The little train** comes and goes on the track behind it. Nothing you must find is ever on it.

If one train did both jobs, it would drive away with your finds.

**Big on a phone.** Guests keep the same size as in the hotel and market. An upright phone shows about an eighth of the station at a time. Three things stop players getting lost: each room has its own color, the clock tower shows where the middle is, and a clue already glides to the right place.

## 2. Built the new way

### Honest check first

The scene guide works today for a small corner with three finds. It cannot build this station yet. The market got its life from its own code, and if the station copies that code, so must every later scene. So the shared builder learns these things **once**, before the station is wired:

| The builder must learn | Where it comes from |
| --- | --- |
| Hiding places that open, with a riddle and a helping guest | Hotel and market |
| Arms, tails and ears that bend softly | Market, after the art fixes in pull request #15 |
| Everyday movement: walk, hop, sway, doze | Market |
| Something that travels: a train, a boat, a running suitcase | New, small |
| Soft steam | Market |
| A camera that follows the ending, and a party for all 15 | Hotel and market |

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

### Fits on a phone

| Pictures | Memory, estimated |
| --- | --- |
| Soft far background, painted at half size | 6 MB |
| Six places and the canal steps | about 17 MB |
| 48 guests with their moving parts | about 14 MB |
| Trains, surprise loads, suitcases, front pieces, hiding places | about 13 MB |
| **Total** | **about 50 MB. The scene checker's limit is 60 MB.** |

The download must stay under the checker's 8 MB. The market is 5.2 MB.

## 3. Alive

**Always moving, by itself**
- The little train rolls in, waits, puffs and leaves, about once a minute.
- Nine suitcases seem to sleep around the station. Their lids rise and fall. Tap one and it yawns, then the yawn passes to the next suitcase.
- The Late Band plays, one step behind each other. Silent for now, because sound is parked.
- Every guest breathes, sways, hops or walks. The goodbye hippo waves at every train.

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

Neither is on the list, in a clue, in a riddle or on the 15 of 15 screen. No guest mentions them. They have no words. A player who misses them has missed nothing.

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

## 5. The 15 finds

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
| 12 | **Little globe** | Luggage room | In the smallest of the round blue hat boxes. | “The whole world fits on me.” “Open the smallest hat box.” | Hat-box peacock: “I’ve been there. And there!” | It spins on the tail fan like a ball on a finger. |
| 13 | **Compass** | Luggage room | One of the round brass locks on the sticker trunk. | “I always know the way north.” “Check the trunk with stickers.” | Big rhino porter: “This way! No, that way!” | The rhino turns round and round with the needle, then sits down dizzy. |
| 14 | **Lost slipper** | Sleeper train | A blue slipper folded into a blue striped blanket. | “I have a twin, left or right.” “Lift the folded blanket.” | Cow in curlers: “My toes are cozy again!” | The cow puts it on. Three more bare hooves wiggle out of the blanket. |
| 15 | **Toothbrush** | Sleeper train | A green stem among the flowers by the sink. | “I tickle your smile.” “Check the flowers by the sink.” | Toothy crocodile: “All 64 teeth say thanks!” | Brush, brush, and one huge sparkle. Foam bubbles drift down the train. |

**When it is found,** the prize flies to its owner, the owner keeps it, and the small scene in the last column plays.

**All 15:** the Late Band finally plays together. Suitcases dance and tickets fall like confetti.

**Lookalikes.** Six things that look right and are not. Tapping one costs nothing and gets a joke.

| Place | Looks like the find | Joke |
| --- | --- | --- |
| Platform | A round yellow sign | Accordion goat: “That lemon is a sign!” |
| Waiting room | A horse in a painting | Thinking tortoise: “That horse never moves.” |
| Café corner | A second sugar bowl | Hot polar bear: “Just sugar. Very square.” |
| Café corner | A round red doorknob | Milkshake anteater: “That cherry opens a door!” |
| Luggage room | A blue bowling ball | Big rhino porter: “Round, but no oceans.” |
| Sleeper train | A paintbrush in a cup | Toothy crocodile: “That’s a paintbrush. I checked.” |

## 6. The crowd

**48 guests, 8 in each place.** That is 45 new ones and 3 old friends. The market has 47, so we know this number can be painted and checked. The hedgehog is extra.

- **24 talk.** Two or three short lines each. The first is below. All the finders' helpers are here.
- **16 never talk.** Tap one and it does its joke.
- **8 mostly watch or sleep.** They breathe and give one small reaction.
- **All 48 move.** Only the 24 busiest need a separately painted arm, tail or ear. The rest move as a whole, which is cheaper and can never leave a hole.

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

### Who paints what

| ChatGPT: the big pictures that must match | Gemini: one small thing at a time |
| --- | --- |
| Layout sketch | Six surprise loads, minus the otter we already have |
| Soft far background | Ten suitcases (nine sleepers and Pip's), open and closed. Pip's needs feet. |
| Rooms, platform, two carriages, canal steps | The 15 finds, and their hiding places closed and open |
| The crowd, one sheet for each place | Six lookalikes, the wooden map train, one soft steam wisp |
| The little train and the postcard | The hedgehog and the egg are done, apart from the hedgehog's back |

A hiding place must match the room around it. If Gemini's version does not match after two tries, ChatGPT paints it with the room.

## 7. What happens after Sonny says yes

**ChatGPT paints one thing first: a single layout sketch, 1536 × 1024.** Rough shapes and rough characters. It shows the six places, both trains, the board, the map and the canal steps. No separate layers. If Sonny wants changes, only one cheap picture is redone.

| Step | Who | Checked before the next step |
| --- | --- | --- |
| 1. Layout sketch | ChatGPT | Sonny likes it. I check that nothing covers a find and the little train passes in front of nobody. |
| 2. Teach the builder, in its own pull request | Claude | The test corner uses every new part. The hotel and market play exactly as before. All tests pass. |
| 3. One finished room: the luggage room, its guests and two finds | ChatGPT, Gemini | Placed in the game and played. Scene checker and pink check pass. Sonny plays it on his iPhone. |
| 4. The other rooms, one at a time | ChatGPT | Scene checker. Each room is laid over the approved sketch. |
| 5. The crowd, one place at a time | ChatGPT | Pink check on every guest. Same size and pencil as the hotel. |
| 6. Small pieces | Gemini | Real transparency, style, and closed and open versions that line up |
| 7. Wire it: finds, story, Surprise Train, ending, treasures | Claude | Scene checker, all tests, build. A full play-through on phone, small phone, sideways phone and desktop, with reduced motion too. Speed no worse than the market. |
| 8. Sonny plays on his iPhone | Sonny | His fixes, then his yes to merge |

Step 3 is the real test. If one room is right, the other five are the same job again. If it is wrong, we have lost one room and not the whole station.

**The station is done when**
- the scene checker passes and the station folder has no drawing code
- all 15 finds and the story work on every screen size, and with everything holding still
- no guest shows a hole at either end of any movement
- a player can tap the board six times and see six different trains
- Sonny smiles at least once in each of the six places

**Not in this plan:** sound or music, choosing worlds from the map, the egg nest, changes to the hotel or market, or anything on Steam.

**One old idea to retire:** the roadmap lists a future "Night Train" world with sleeper cabins. The Sleeper uses that idea now. I suggest we replace that world with something else.

## Plain summary for Sonny

**What it feels like.** Pip gets off the boat, and the world is suddenly big. A walrus with a tiny whistle runs the station. A hippo cries goodbye to strangers. Suitcases snore. You tap the board, and a very, very long dog arrives by train. At the end Pip leaves, and the suitcase runs after the train. Nobody is ever late.

**What you are approving**
1. Six places in a station four times as big as the hotel, with two trains: one parked to explore, one that comes and goes.
2. The new silly fun: tap the board, get a surprise train.
3. 48 guests, 15 finds, and two secret treasures that no clue mentions.
4. The order of work: one cheap sketch, then one finished room, then the rest.

**Look at these three things first**
1. The map near the top. Does the station make sense to you?
2. The Surprise Train list. Do you smile?
3. The ending with the suitcase. Is that the right goodbye?
