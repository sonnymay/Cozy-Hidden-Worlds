#!/usr/bin/env python3
import json
import os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
doc_dir = os.path.join(root, 'docs/scene-18-bamboo-grove-tea-garden')
os.makedirs(doc_dir, exist_ok=True)

# 1. Plan Data Structure
plan_data = {
    "scene": 18,
    "name": "Bamboo Grove Tea Garden",
    "size": {"width": 2304, "height": 1536},
    "notes": [
        "A plan. Nothing is painted yet. Every spot and size is a planned starting point for the painters and builder.",
        "Every line a player reads: one short sentence, 32 characters at most.",
        "joke is for the team only, never shown in the game.",
        "feet = the middle of the feet. spot = the middle of the thing. Hanging guests: feet = the lowest point.",
        "separatePieces = what moves or appears in the joke. Paint each as its own picture, with the body whole behind it.",
        "Guests get the thin dark outline by code when they are built (style B). Finds, lookalikes and hidden extras that are things get no outline."
    ],
    "places": [
        {"id": 1, "name": "Tea House", "outline": [[0, 0], [780, 0], [780, 760], [0, 760]]},
        {"id": 2, "name": "Bamboo Path", "outline": [[780, 0], [1540, 0], [1540, 760], [780, 760]]},
        {"id": 3, "name": "Koi Pond", "outline": [[780, 760], [1540, 760], [1540, 1536], [780, 1536]]},
        {"id": 4, "name": "Stone Lantern Walk", "outline": [[1540, 0], [2304, 0], [2304, 760], [1540, 760]]},
        {"id": 5, "name": "Tea Cake Garden", "outline": [[1540, 760], [2304, 760], [2304, 1536], [1540, 1536]]}
    ],
    "carousel": {
        "name": "The Bamboo Water Flute Fountain",
        "spot": [420, 880],
        "size": [220, 240],
        "description": "A hand-carved bamboo water fountain with bronze tea bells and paper lantern shutters. Tapping it turns the bamboo rocker as carved bamboo shutters open to cycle 6 merry tea garden scenes."
    },
    "carouselScenes": [
        {"id": "scene-panda-whisk", "name": "Panda Whisking Matcha"},
        {"id": "scene-badger-tray", "name": "Badger Teapot Tray"},
        {"id": "scene-frog-flute", "name": "Frog Bamboo Flute"},
        {"id": "scene-rabbit-dango", "name": "Rabbit Rolling Dango"},
        {"id": "scene-owl-lantern", "name": "Owl Stone Lantern"},
        {"id": "scene-fox-tea-toast", "name": "Fox Tea Bowl Clink"}
    ],
    "mainCharacters": [
        {
            "id": "pip",
            "name": "Pip in strawberry hood",
            "height": 225,
            "description": "White bunny in strawberry hood (ears outside the hood, seeds and green leaves on the hood, no flower or bow), wearing a pale mint-green tea sash and carrying yellow travel suitcase."
        },
        {
            "id": "mei-red-panda",
            "name": "Mei the red panda cub",
            "height": 135,
            "description": "Cheerful red panda cub in bamboo-pattern silk neckerchief, holding a glazed stoneware tea kettle."
        }
    ],
    "guests": [
        # Place 1: Tea House
        {"no": 1, "id": "panda-cub-teapot", "place": 1, "animal": "Panda cub with a small teapot", "prop": "small ceramic teapot", "joke": "He tilts the teapot, pouring green tea into a cup.", "separatePieces": ["small ceramic teapot"], "feet": [310, 470], "height": 145, "width": 130, "says": ["Fresh green tea smells calm!", "Steeping the first sweet cup."], "inTheSketch": True},
        {"no": 2, "id": "badger-tea-tray", "place": 1, "animal": "Badger with a bamboo tea tray", "prop": "bamboo tea tray with cups", "joke": "He balances the tray neatly with both paws.", "separatePieces": ["bamboo tea tray with cups"], "feet": [210, 390], "height": 160, "width": 140, "says": ["Steady paws, tidy tray!", "Four cups ready for guests."], "inTheSketch": True},
        {"no": 3, "id": "owl-tea-bowl", "place": 1, "animal": "Owl holding a warm tea bowl", "prop": "glazed ceramic tea bowl", "joke": "She cradles the warm bowl and sips gently.", "separatePieces": ["glazed ceramic tea bowl"], "feet": [460, 430], "height": 155, "width": 135, "says": ["Warm tea warms the heart.", "A quiet sip in the shade."], "inTheSketch": True},
        {"no": 4, "id": "grey-squirrel-matcha-whisk", "place": 1, "animal": "Grey squirrel with matcha whisk", "prop": "carved bamboo whisk", "joke": "He whisks the green tea bowl into frothy foam.", "separatePieces": ["carved bamboo whisk"], "feet": [180, 560], "height": 125, "width": 110, "says": ["Whisk fast for emerald froth!", "Tiny bubbles make it sweet."], "inTheSketch": True},
        {"no": 5, "id": "dormouse-tea-napkin", "place": 1, "animal": "Dormouse folding linen tea cloth", "prop": "folded linen napkin", "joke": "She smooths the cloth flat with a happy squeak.", "separatePieces": ["folded linen napkin"], "feet": [580, 520], "height": 105, "width": 90, "says": ["Neat folds on every table!", "Clean linen for tea time."], "inTheSketch": True},
        {"no": 6, "id": "tree-frog-kettle-tender", "place": 1, "animal": "Tree frog stoking tea brazier", "prop": "small bamboo fire tongs", "joke": "He adjusts a tiny charcoal ember with a grin.", "separatePieces": ["small bamboo fire tongs"], "feet": [390, 610], "height": 115, "width": 100, "says": ["Ribbit! Water boils just right.", "Gentle heat brews the best."], "inTheSketch": True},
        {"no": 7, "id": "chipmunk-sweet-beans", "place": 1, "animal": "Chipmunk with sweet red beans", "prop": "earthenware bean bowl", "joke": "He inspects a plump red bean and nods.", "separatePieces": ["earthenware bean bowl"], "feet": [480, 670], "height": 120, "width": 105, "says": ["Sweet azuki beans for cakes!", "Simmered slow with honey."], "inTheSketch": True},
        {"no": 8, "id": "cat-tatami-sleeper", "place": 1, "animal": "Calico cat napping on tatami", "prop": "woven reed tatami pillow", "joke": "She curls her tail and purrs softly.", "separatePieces": ["woven reed tatami pillow"], "feet": [620, 420], "height": 135, "width": 120, "says": ["Sunbeams on tatami mats.", "Purr... perfect nap spot."], "inTheSketch": True},
        {"no": 9, "id": "wood-mouse-teacup-stacker", "place": 1, "animal": "Wood mouse stacking teacups", "prop": "stack of porcelain cups", "joke": "He sets a tiny teacup on the stack safely.", "separatePieces": ["stack of porcelain cups"], "feet": [260, 680], "height": 110, "width": 95, "says": ["Stack high, gentle touch!", "Cups for forty-five friends."], "inTheSketch": True},

        # Place 2: Bamboo Path
        {"no": 10, "id": "rabbit-paper-umbrella", "place": 2, "animal": "Rabbit with a paper umbrella", "prop": "painted oil-paper umbrella", "joke": "She twirls the parasol over her shoulder.", "separatePieces": ["painted oil-paper umbrella"], "feet": [890, 340], "height": 140, "width": 125, "says": ["Bamboo shade is so cool!", "Green stalks whisper today."], "inTheSketch": True},
        {"no": 11, "id": "bat-paper-lantern", "place": 2, "animal": "Bat hanging with paper lantern", "prop": "hanging paper lantern", "joke": "He swings gently upside down from a bamboo node.", "separatePieces": ["hanging paper lantern"], "feet": [1120, 260], "height": 115, "width": 100, "says": ["Lantern glows among bamboo.", "Cozy roost up high."], "inTheSketch": True},
        {"no": 12, "id": "fox-cub-small-lantern", "place": 2, "animal": "Fox cub with a small lantern", "prop": "brass handled lantern", "joke": "She holds the lantern high, guiding the path.", "separatePieces": ["brass handled lantern"], "feet": [980, 460], "height": 135, "width": 120, "says": ["Follow the warm amber light!", "The bamboo path is peaceful."], "inTheSketch": True},
        {"no": 13, "id": "woodpecker-bamboo-flute", "place": 2, "animal": "Woodpecker tuning bamboo flute", "prop": "slender bamboo flute", "joke": "He taps a melodic clear tone on the flute.", "separatePieces": ["slender bamboo flute"], "feet": [1340, 310], "height": 125, "width": 110, "says": ["Pure notes echo in the grove.", "Music floats on the wind."], "inTheSketch": True},
        {"no": 14, "id": "shrew-walking-staff", "place": 2, "animal": "Shrew with bamboo staff", "prop": "polished bamboo staff", "joke": "He plants the staff firmly and looks ahead.", "separatePieces": ["polished bamboo staff"], "feet": [1210, 440], "height": 105, "width": 90, "says": ["Step by step along the path.", "Soft moss under tiny feet."], "inTheSketch": True},
        {"no": 15, "id": "swallow-bamboo-bough", "place": 2, "animal": "Swallow on curved bamboo", "prop": "curved green bamboo twig", "joke": "She tilts her wings and whistles brightly.", "separatePieces": ["curved green bamboo twig"], "feet": [840, 580], "height": 115, "width": 100, "says": ["Gliding through tall stalks!", "Bamboo breezes smell sweet."], "inTheSketch": True},
        {"no": 16, "id": "mole-bamboo-sprout", "place": 2, "animal": "Mole patting bamboo sprout", "prop": "wooden garden paddle", "joke": "He gently pats soft dark loam around the shoot.", "separatePieces": ["wooden garden paddle"], "feet": [1080, 620], "height": 125, "width": 110, "says": ["Tender bamboo grows quick!", "Good soil makes strong stems."], "inTheSketch": True},
        {"no": 17, "id": "flying-squirrel-canopy", "place": 2, "animal": "Flying squirrel on bamboo top", "prop": "green bamboo leaf bunch", "joke": "He peeks between leaves and glides across.", "separatePieces": ["green bamboo leaf bunch"], "feet": [1440, 520], "height": 125, "width": 110, "says": ["Green leaves rustle up high!", "The whole garden looks cozy."], "inTheSketch": True},
        {"no": 18, "id": "hedgehog-leaf-parasol", "place": 2, "animal": "Hedgehog under palm leaf", "prop": "broad green palm fan", "joke": "He holds the fan steady over his prickles.", "separatePieces": ["broad green palm fan"], "feet": [1280, 660], "height": 125, "width": 110, "says": ["Shady shelter under leaves.", "No sun on my nose today."], "inTheSketch": True},

        # Place 3: Koi Pond
        {"no": 19, "id": "otter-wooden-dipper", "place": 3, "animal": "River otter with water dipper", "prop": "carved cedar water ladle", "joke": "He dips clear pond water and smiles.", "separatePieces": ["carved cedar water ladle"], "feet": [890, 860], "height": 140, "width": 125, "says": ["Clear cool water for the tea!", "The koi swim right to me."], "inTheSketch": True},
        {"no": 20, "id": "frog-leaf-fan", "place": 3, "animal": "Frog with a leaf fan", "prop": "broad velvet leaf fan", "joke": "He fans the water surface to make tiny ripples.", "separatePieces": ["broad velvet leaf fan"], "feet": [1120, 840], "height": 125, "width": 110, "says": ["Cool water ripples so calm.", "The big gold koi says hello."], "inTheSketch": True},
        {"no": 21, "id": "kingfisher-bridge-rail", "place": 3, "animal": "Kingfisher on bridge rail", "prop": "curved red bridge rail", "joke": "He dips his beak in a smart quick salute.", "separatePieces": ["curved red bridge rail"], "feet": [1340, 890], "height": 115, "width": 100, "says": ["Bright blue feathers shine!", "Watching koi drift under bridge."], "inTheSketch": True},
        {"no": 22, "id": "beaver-stone-bridge-mason", "place": 3, "animal": "Beaver polishing bridge arch", "prop": "stone-polishing cloth", "joke": "He buffs the curved wooden handrail smooth.", "separatePieces": ["stone-polishing cloth"], "feet": [840, 1020], "height": 150, "width": 135, "says": ["Smooth red cedar bridge arch!", "Built strong for all friends."], "inTheSketch": True},
        {"no": 23, "id": "field-mouse-lotus-boat", "place": 3, "animal": "Field mouse by lotus blossom", "prop": "floating pink water lily", "joke": "She dips a tiny paw to guide the blossom.", "separatePieces": ["floating pink water lily"], "feet": [1030, 1060], "height": 110, "width": 95, "says": ["Pink lotus petals float soft.", "Water sparkles in the sun."], "inTheSketch": True},
        {"no": 24, "id": "raccoon-koi-food-bowl", "place": 3, "animal": "Raccoon with koi pellets", "prop": "small earthenware bowl", "joke": "He sprinkles three food pellets into the pond.", "separatePieces": ["small earthenware bowl"], "feet": [1280, 1040], "height": 145, "width": 130, "says": ["Here, gentle koi friends!", "Red and white fish circle round."], "inTheSketch": True},
        {"no": 25, "id": "woodchuck-stepping-stone", "place": 3, "animal": "Woodchuck on stepping stone", "prop": "flat mossy pond stone", "joke": "He balances on one paw and laughs cheerfully.", "separatePieces": ["flat mossy pond stone"], "feet": [910, 1260], "height": 145, "width": 130, "says": ["One step, two steps, splash!", "Dry paws on mossy stones."], "inTheSketch": True},
        {"no": 26, "id": "chipmunk-water-dropper", "place": 3, "animal": "Chipmunk with bamboo dropper", "prop": "slender bamboo pipette", "joke": "She releases one crystal drop into the basin.", "separatePieces": ["slender bamboo pipette"], "feet": [1120, 1310], "height": 120, "width": 105, "says": ["Plink! One clean clear drop.", "Spring water is so sweet."], "inTheSketch": True},
        {"no": 27, "id": "robin-pond-willow", "place": 3, "animal": "Robin on weeping willow", "prop": "slender willow branch", "joke": "She hops between willow twigs and chirps.", "separatePieces": ["slender willow branch"], "feet": [1320, 1280], "height": 110, "width": 95, "says": ["Willow leaves dip in the pond.", "Gentle ripples make music."], "inTheSketch": True},

        # Place 4: Stone Lantern Walk
        {"no": 28, "id": "hedgehog-bamboo-cup", "place": 4, "animal": "Hedgehog with tiny bamboo cup", "prop": "carved green bamboo cup", "joke": "He holds the cup with both paws and sips.", "separatePieces": ["carved green bamboo cup"], "feet": [1640, 290], "height": 125, "width": 110, "says": ["Warm tea warms my prickles.", "Green bamboo smells fresh."], "inTheSketch": True},
        {"no": 29, "id": "badger-lantern-lighter", "place": 4, "animal": "Badger with lantern taper", "prop": "brass lighting taper", "joke": "He lights the stone lantern wick with a gentle puff.", "separatePieces": ["brass lighting taper"], "feet": [1840, 240], "height": 160, "width": 140, "says": ["Warm flame inside gray stone.", "The evening walk glows bright."], "inTheSketch": True},
        {"no": 30, "id": "hare-spiced-plum", "place": 4, "animal": "Hare with pickled sweet plum", "prop": "glazed plum saucer", "joke": "She offers a purple plum with a polite bow.", "separatePieces": ["glazed plum saucer"], "feet": [2060, 260], "height": 150, "width": 130, "says": ["Sweet tart plum pairs with tea.", "A harvest treat from the hill."], "inTheSketch": True},
        {"no": 31, "id": "mole-moss-gardener", "place": 4, "animal": "Mole raking gravel spirals", "prop": "bamboo garden rake", "joke": "He draws a perfect swirl pattern in the gravel.", "separatePieces": ["bamboo garden rake"], "feet": [1680, 460], "height": 125, "width": 110, "says": ["Smooth waves in white gravel.", "Raking keeps the mind calm."], "inTheSketch": True},
        {"no": 32, "id": "possum-rafter-dozer", "place": 4, "animal": "Possum under pavilion eave", "prop": "carved roof bracket", "joke": "She hangs upside down, smiling lazily.", "separatePieces": ["carved roof bracket"], "feet": [1880, 420], "height": 130, "width": 115, "says": ["Breeze tickles my ears.", "A quiet nap above the path."], "inTheSketch": True},
        {"no": 33, "id": "dormouse-lantern-sleeper", "place": 4, "animal": "Dormouse in stone lantern", "prop": "mossy stone window niche", "joke": "He peeks from the warm stone window opening.", "separatePieces": ["mossy stone window niche"], "feet": [2120, 450], "height": 105, "width": 90, "says": ["Stone walls keep out the wind.", "Warm lantern, cozy bed."], "inTheSketch": True},
        {"no": 34, "id": "goldfinch-stone-pagoda", "place": 4, "animal": "Goldfinch on stone pagoda", "prop": "carved granite pagoda tier", "joke": "She flutters to the pagoda roof and trills.", "separatePieces": ["carved granite pagoda tier"], "feet": [1660, 660], "height": 110, "width": 95, "says": ["Singing to the quiet grove.", "Stone towers stand forever."], "inTheSketch": True},
        {"no": 35, "id": "shrew-incense-burner", "place": 4, "animal": "Shrew with brass censer", "prop": "brass incense burner", "joke": "He watches a tiny swirl of aromatic smoke drift.", "separatePieces": ["brass incense burner"], "feet": [1860, 680], "height": 105, "width": 90, "says": ["Sweet cedar incense curls.", "The air smells like spring."], "inTheSketch": True},
        {"no": 36, "id": "canary-moss-rock", "place": 4, "animal": "Canary on velvet moss rock", "prop": "cushion of green moss", "joke": "She pecks a tiny moss seed and trills happily.", "separatePieces": ["cushion of green moss"], "feet": [2080, 640], "height": 110, "width": 95, "says": ["Soft green velvet stones.", "Cheep! The path is calm."], "inTheSketch": True},

        # Place 5: Tea Cake Garden
        {"no": 37, "id": "field-mouse-tea-cake-cart", "place": 5, "animal": "Field mouse with cake cart", "prop": "two-wheeled wooden cart", "joke": "She wheels the cart forward with a cheerful squeak.", "separatePieces": ["two-wheeled wooden cart"], "feet": [1640, 890], "height": 110, "width": 95, "says": ["Warm tea cakes fresh today!", "Sweet rice and azuki honey."], "inTheSketch": True},
        {"no": 38, "id": "skunk-bamboo-steamer", "place": 5, "animal": "Skunk with dumpling steamer", "prop": "tiered bamboo steamer", "joke": "He lifts the lid as fragrant steam curls up.", "separatePieces": ["tiered bamboo steamer"], "feet": [1840, 840], "height": 135, "width": 120, "says": ["Steaming sweet buns inside!", "Smells sweet like honey buns."], "inTheSketch": True},
        {"no": 39, "id": "river-otter-dango-plate", "place": 5, "animal": "River otter offering dango", "prop": "plate of tri-color dango", "joke": "He holds out a skewer of pink, white, and green.", "separatePieces": ["plate of tri-color dango"], "feet": [2060, 860], "height": 140, "width": 125, "says": ["Three colors on every stick!", "Chewy sweet rice dumplings."], "inTheSketch": True},
        {"no": 40, "id": "woodchuck-mochi-mallet", "place": 5, "animal": "Woodchuck with mochi mallet", "prop": "wooden pounding mallet", "joke": "He brings the mallet down with a solid soft thud.", "separatePieces": ["wooden pounding mallet"], "feet": [1680, 1060], "height": 145, "width": 130, "says": ["Thump! Pounding fresh mochi.", "Sweet rice dough turns smooth."], "inTheSketch": True},
        {"no": 41, "id": "chipmunk-sugar-box", "place": 5, "animal": "Chipmunk with sugar box", "prop": "black lacquer candy box", "joke": "She sprinkles sparkling sugar flakes over a cake.", "separatePieces": ["black lacquer candy box"], "feet": [1880, 1020], "height": 120, "width": 105, "says": ["Sparkling sugar for the buns!", "Everything tastes sweeter."], "inTheSketch": True},
        {"no": 42, "id": "hare-sesame-brittle", "place": 5, "animal": "Hare slicing sesame brittle", "prop": "wooden pastry knife", "joke": "She slices a neat crunchy bar of golden brittle.", "separatePieces": ["wooden pastry knife"], "feet": [2120, 1050], "height": 150, "width": 130, "says": ["Crisp honey sesame bars!", "Snap! Crunchy and nutty."], "inTheSketch": True},
        {"no": 43, "id": "dormouse-dango-nibbler", "place": 5, "animal": "Dormouse nibbling rice ball", "prop": "sweet pink rice ball", "joke": "He nibbles the pink dough and wipes his whiskers.", "separatePieces": ["sweet pink rice ball"], "feet": [1660, 1260], "height": 105, "width": 90, "says": ["Chewy and sweet, yum!", "Sugar on my tiny nose."], "inTheSketch": True},
        {"no": 44, "id": "possum-tea-table-bench", "place": 5, "animal": "Possum on cedar bench", "prop": "polished cedar garden bench", "joke": "She pat-pats the empty seat beside her with a smile.", "separatePieces": ["polished cedar garden bench"], "feet": [1860, 1280], "height": 130, "width": 115, "says": ["Room for two on this bench.", "Sip slow, enjoy the garden."], "inTheSketch": True},
        {"no": 45, "id": "robin-tea-bunting", "place": 5, "animal": "Robin by bamboo parasol", "prop": "fringed paper garden umbrella", "joke": "She flutters to the parasol fringe and chirps.", "separatePieces": ["fringed paper garden umbrella"], "feet": [2080, 1240], "height": 110, "width": 95, "says": ["Chirp! Sweet tea cake feast.", "Happy friends in the garden."], "inTheSketch": True}
    ],
    "finds": [
        # Place 1: Tea House
        {"id": "golden-tea-garden-key", "name": "Golden tea-garden key", "place": 1, "spot": [380, 520], "size": 48, "clue": "Which key opens the tea house?", "thanks": "Unlocks the cozy tea house!", "thanksFrom": 1},
        {"id": "carved-bamboo-whisk", "name": "Carved bamboo whisk", "place": 1, "spot": [560, 480], "size": 46, "clue": "Where is the green tea whisk?", "thanks": "Whisks frothy emerald tea!", "thanksFrom": 4},
        {"id": "painted-ceramic-tea-caddy", "name": "Painted ceramic tea caddy", "place": 1, "spot": [220, 620], "size": 46, "clue": "Who holds the floral tea jar?", "thanks": "Keeps fragrant tea fresh!", "thanksFrom": 2},

        # Place 2: Bamboo Path
        {"id": "round-bamboo-glasses", "name": "Round bamboo glasses", "place": 2, "spot": [890, 840], "size": 46, "clue": "Who lost round bamboo glasses?", "thanks": "Sees tall green bamboo sway!", "thanksFrom": 10},
        {"id": "carved-bamboo-flute", "name": "Carved bamboo flute", "place": 2, "spot": [1120, 860], "size": 46, "clue": "Where is the bamboo flute?", "thanks": "Plays a peaceful garden tune!", "thanksFrom": 13},
        {"id": "woven-bamboo-hat", "name": "Woven bamboo hat", "place": 2, "spot": [1340, 920], "size": 48, "clue": "Who wears the woven sun hat?", "thanks": "Shades sunny bamboo paths!", "thanksFrom": 12},

        # Place 3: Koi Pond
        {"id": "wooden-tea-scoop", "name": "Wooden tea scoop", "place": 3, "spot": [890, 1180], "size": 48, "clue": "Who holds the wooden scoop?", "thanks": "Scoops loose green tea leaves!", "thanksFrom": 19},
        {"id": "carved-koi-stepping-stone", "name": "Carved koi stepping stone", "place": 3, "spot": [1120, 1220], "size": 46, "clue": "Where is the carved koi stone?", "thanks": "Steps across the calm pond!", "thanksFrom": 22},
        {"id": "porcelain-floating-lotus", "name": "Porcelain floating lotus", "place": 3, "spot": [1320, 1140], "size": 46, "clue": "Who placed the floating lotus?", "thanks": "Drifts gently beside the koi!", "thanksFrom": 23},

        # Place 4: Stone Lantern Walk
        {"id": "crescent-moon-stone-lantern", "name": "Crescent-moon stone lantern", "place": 4, "spot": [1640, 280], "size": 50, "clue": "Who holds the stone lantern?", "thanks": "Lights mossy evening paths!", "thanksFrom": 29},
        {"id": "mossy-tea-garden-bell", "name": "Mossy tea-garden bell", "place": 4, "spot": [1860, 320], "size": 46, "clue": "Where is the garden bell?", "thanks": "Chimes a quiet garden tone!", "thanksFrom": 28},
        {"id": "brass-bamboo-incense-burner", "name": "Brass incense burner", "place": 4, "spot": [2080, 260], "size": 48, "clue": "Who lights sweet incense?", "thanks": "Fills the path with perfume!", "thanksFrom": 35},

        # Place 5: Tea Cake Garden
        {"id": "striped-tea-packet", "name": "Striped tea packet", "place": 5, "spot": [1640, 1160], "size": 48, "clue": "Where is the striped tea pack?", "thanks": "Steeps sweet blossom tea!", "thanksFrom": 37},
        {"id": "glazed-ceramic-tea-plate", "name": "Glazed ceramic tea plate", "place": 5, "spot": [1880, 1220], "size": 46, "clue": "Who needs the round tea plate?", "thanks": "Holds warm sweet rice cakes!", "thanksFrom": 39},
        {"id": "embroidered-silk-napkin", "name": "Embroidered silk napkin", "place": 5, "spot": [2100, 1180], "size": 48, "clue": "Who dropped the floral napkin?", "thanks": "Smooths the bamboo table!", "thanksFrom": 41}
    ],
    "lookAlikes": [
        {"letter": "a", "id": "curled-tea-leaf", "name": "Curled green tea leaf", "place": 1, "spot": [420, 680], "size": 46, "line": "A green tea leaf, not a whisk!"},
        {"letter": "b", "id": "bamboo-shoot-tip", "name": "Bamboo shoot tip", "place": 2, "spot": [1020, 440], "size": 46, "line": "A bamboo tip, not a flute!"},
        {"letter": "c", "id": "smooth-river-pebble", "name": "Smooth river pebble", "place": 3, "spot": [1240, 1280], "size": 48, "line": "A round pebble, not a scoop!"},
        {"letter": "d", "id": "mossy-roof-tile", "name": "Mossy roof tile", "place": 4, "spot": [1780, 380], "size": 46, "line": "A stone tile, not a lantern!"},
        {"letter": "e", "id": "folded-paper-origami", "name": "Folded paper origami crane", "place": 5, "spot": [1740, 1260], "size": 44, "line": "A paper crane, not tea leaves!"}
    ],
    "hiddenExtras": {
        "rule": "On no list, no words, no counter. Each is its own layer and can be taken out. Zero dragon eggs (all 7 placed by Scene 9).",
        "items": [
            {"name": "Sleepy garden snail resting on mossy bamboo stalk", "feet": [680, 680], "height": 40, "width": 50},
            {"name": "Golden-spotted koi drifting lazily near lotus pad", "feet": [1620, 940], "height": 45, "width": 65}
        ]
    },
    "story": {
        "opening": [
            "Tall bamboo rustles softly in the breeze.",
            "A little red panda brews sweet tea."
        ],
        "steps": [
            {"step": 1, "find": "striped-tea-packet", "fox": "Pip brews fragrant blossom tea in Mei's stoneware kettle.", "line": "Pip brews fragrant blossom tea."},
            {"step": 2, "find": "golden-tea-garden-key", "fox": "Mei unlocks the cedar tea pavilion double doors.", "line": "Mei opens the tea pavilion."},
            {"step": 3, "find": "wooden-tea-scoop", "fox": "Pip scoops fresh matcha into the carved bamboo bowl.", "line": "Pip scoops fresh matcha tea."},
            {"step": 4, "find": "crescent-moon-stone-lantern", "fox": "Mei lights the garden stone lantern along the mossy path.", "line": "Mei lights the garden lamp."}
        ],
        "rule": "Every step line player reads: one short sentence, 32 characters at most."
    },
    "ending": {
        "starts": "when the 15th find is in the tray",
        "about": "18 seconds",
        "steps": [
            "If the Bamboo Water Flute is playing, it completes its spin loop first.",
            "Pip and Mei raise steaming porcelain tea bowls in a warm garden toast.",
            "Gentle emerald bamboo leaves and soft jade sparkles flutter across the tea house and koi pond.",
            "Warm amber stone lanterns and paper lanterns glow softly along the stone path.",
            "Mei does a cheerful tea dance with her tea kettle as animal friends cheer.",
            "Soft peaceful dusk settles across Bamboo Grove Tea Garden, bathing all forty-five friends.",
            "Every guest wears an emerald bamboo sprout pin as peaceful melody swells: 'Calm bamboo tea for all!'",
            "Pip and Mei wave happily from the red bridge by the koi pond."
        ],
        "lines": [
            {"withStep": 7, "line": "Calm bamboo tea for all!"}
        ],
        "after": "Bamboo Grove Tea Garden stays bathed in soft green twilight, water gently ripples, little Mei rests happily with her tea kettle, and every toy still works."
    },
    "postcard": {
        "image": "scenes/bamboo-grove-tea-garden/postcard.webp",
        "alt": "Pip and Mei share warm matcha and sweet rice cakes by the koi pond in Bamboo Grove Tea Garden.",
        "headline": "Calm bamboo tea for all!",
        "text": "Gentle breezes rustle through tall bamboo.\nBamboo Grove Tea Garden glows with peaceful tea cheer.",
        "download": "Bamboo-Grove-Tea-Garden.webp"
    }
}

# Verify line lengths
for g in plan_data['guests']:
    for s in g['says']:
        assert len(s) <= 32, f"Guest {g['id']} says line too long: '{s}' ({len(s)})"
for f in plan_data['finds']:
    assert len(f['clue']) <= 32, f"Find {f['id']} clue too long: '{f['clue']}' ({len(f['clue'])})"
    assert len(f['thanks']) <= 32, f"Find {f['id']} thanks too long: '{f['thanks']}' ({len(f['thanks'])})"
for l in plan_data['lookAlikes']:
    assert len(l['line']) <= 32, f"Lookalike {l['id']} line too long: '{l['line']}' ({len(l['line'])})"
for s in plan_data['story']['steps']:
    assert len(s['line']) <= 32, f"Story line too long: '{s['line']}' ({len(s['line'])})"
for e in plan_data['ending']['lines']:
    assert len(e['line']) <= 32, f"Ending line too long: '{e['line']}' ({len(e['line'])})"

# Write scene-18-data.json
json_path = os.path.join(doc_dir, 'scene-18-data.json')
with open(json_path, 'w') as f:
    json.dump(plan_data, f, indent=2)
print("scene-18-data.json written successfully!")

# Write README.md
readme_content = f"""# Scene 18: Bamboo Grove Tea Garden

A calm green bamboo grove tea garden — tall green bamboo, a small wooden tea house, a stone lantern path, a koi pond with an arched cedar bridge, paper umbrellas, and sweet tea cakes.

It follows the plan format of [Scene 17](../scene-17-autumn-orchard-barn/README.md) and [Scene 16](../scene-16-honeybee-meadow/README.md). [scene-18-data.json](scene-18-data.json) holds the exact machine-readable plan with every spot, size, and separate piece for the painters and builder.

## The idea in one breath

Gentle bamboo breezes, warm emerald matcha, and peaceful garden tranquility! Tap the Bamboo Water Flute Fountain in the Tea House of Bamboo Grove Tea Garden, and merry animal friends pop out across six playful tea garden scenes! Beneath tall rustling bamboo stalks and red cedar rooflines, a peaceful garden bustles with quiet afternoon joy: panda cubs whisk frothy emerald tea, badgers balance cedar tea trays, river otters watch colorful koi swim beneath arched wooden bridges, and field mice wheel carts loaded with warm sweet rice cakes. Mei, a cheerful red panda cub in a bamboo-pattern silk neckerchief, tends the garden kettle. Pip arrives carrying cozy tea treasures — a striped tea packet, the golden tea-garden key, a carved wooden tea scoop, and a crescent-moon stone lantern. In the end, Pip and Mei raise steaming porcelain tea bowls, soft emerald bamboo leaves flutter gently, stone lanterns glow across the mossy paths, and all forty-five friends celebrate under the peaceful dusk: *"Calm bamboo tea for all!"*

## Size and places

The world is **2304 × 1536**, the standard single-canvas scene size: a serene bamboo tea garden with 5 places, 45 guests, 15 finds, and 5 lookalikes.

| Place | Guests | Finds |
| --- | --- | --- |
| Tea House | 9 | Golden tea-garden key, Carved bamboo whisk, Painted ceramic tea caddy |
| Bamboo Path | 9 | Round bamboo glasses, Carved bamboo flute, Woven bamboo hat |
| Koi Pond | 9 | Wooden tea scoop, Carved koi stepping stone, Porcelain floating lotus |
| Stone Lantern Walk | 9 | Crescent-moon stone lantern, Mossy tea-garden bell, Brass incense burner |
| Tea Cake Garden | 9 | Striped tea packet, Glazed ceramic tea plate, Embroidered silk napkin |

Two main characters carry the story:
- **Pip**, the bunny in the strawberry hood (ears outside the hood, seeds and green leaves on the hood, no flower or bow), wearing a pale mint-green tea sash, carrying her yellow travel suitcase.
- **Mei the red panda cub**, 135 high, wearing a bamboo-pattern silk neckerchief, holding a glazed stoneware tea kettle, smiling peacefully beside the tea pavilion.

## The New Fun: The Bamboo Water Flute Fountain

In the Tea House (`[420, 880]`), a hand-carved bamboo water fountain stands with bronze tea bells and paper lantern shutters. Tapping it turns the bamboo water rocker as carved bamboo shutters open to cycle 6 merry tea garden scenes:
1. **Panda Whisking Matcha**: Little panda whisking emerald tea foam (plays on arrival).
2. **Badger Teapot Tray**: Badger balancing four steaming porcelain cups.
3. **Frog Bamboo Flute**: Tree frog trilling a melodious garden tune.
4. **Rabbit Rolling Dango**: Rabbit rolling sweet tri-color rice dumplings.
5. **Owl Stone Lantern**: Wise owl adjusting a warm stone lantern wick.
6. **Fox Tea Bowl Clink**: Little fox cub clinking tiny tea bowls in a toast.

Tapping the fountain again while a scene plays rocks the bamboo spout without interrupting the music.

## The 45 guests

Every guest has one clear prop, an everyday movement (walk, hop, sway, doze), and a joke move when tapped. All dialogue lines are 32 characters or fewer.

### Tea House

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 1 | Panda cub with a small teapot | small ceramic teapot | He tilts the teapot, pouring green tea into a cup. |
| 2 | Badger with a bamboo tea tray | bamboo tea tray with cups | He balances the tray neatly with both paws. |
| 3 | Owl holding a warm tea bowl | glazed ceramic tea bowl | She cradles the warm bowl and sips gently. |
| 4 | Grey squirrel with matcha whisk | carved bamboo whisk | He whisks the green tea bowl into frothy foam. |
| 5 | Dormouse folding linen tea cloth | folded linen napkin | She smooths the cloth flat with a happy squeak. |
| 6 | Tree frog stoking tea brazier | small bamboo fire tongs | He adjusts a tiny charcoal ember with a grin. |
| 7 | Chipmunk with sweet red beans | earthenware bean bowl | He inspects a plump red bean and nods. |
| 8 | Calico cat napping on tatami | woven reed tatami pillow | She curls her tail and purrs softly. |
| 9 | Wood mouse stacking teacups | stack of porcelain cups | He sets a tiny teacup on the stack safely. |

### Bamboo Path

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 10 | Rabbit with a paper umbrella | painted oil-paper umbrella | She twirls the parasol over her shoulder. |
| 11 | Bat hanging with paper lantern | hanging paper lantern | He swings gently upside down from a bamboo node. |
| 12 | Fox cub with a small lantern | brass handled lantern | She holds the lantern high, guiding the path. |
| 13 | Woodpecker tuning bamboo flute | slender bamboo flute | He taps a melodic clear tone on the flute. |
| 14 | Shrew with bamboo staff | polished bamboo staff | He plants the staff firmly and looks ahead. |
| 15 | Swallow on curved bamboo | curved green bamboo twig | She tilts her wings and whistles brightly. |
| 16 | Mole patting bamboo sprout | wooden garden paddle | He gently pats soft dark loam around the shoot. |
| 17 | Flying squirrel on bamboo top | green bamboo leaf bunch | He peeks between leaves and glides across. |
| 18 | Hedgehog under palm leaf | broad green palm fan | He holds the fan steady over his prickles. |

### Koi Pond

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 19 | River otter with water dipper | carved cedar water ladle | He dips clear pond water and smiles. |
| 20 | Frog with a leaf fan | broad velvet leaf fan | He fans the water surface to make tiny ripples. |
| 21 | Kingfisher on bridge rail | curved red bridge rail | He dips his beak in a smart quick salute. |
| 22 | Beaver polishing bridge arch | stone-polishing cloth | He buffs the curved wooden handrail smooth. |
| 23 | Field mouse by lotus blossom | floating pink water lily | She dips a tiny paw to guide the blossom. |
| 24 | Raccoon with koi pellets | small earthenware bowl | He sprinkles three food pellets into the pond. |
| 25 | Woodchuck on stepping stone | flat mossy pond stone | He balances on one paw and laughs cheerfully. |
| 26 | Chipmunk with bamboo dropper | slender bamboo pipette | She releases one crystal drop into the basin. |
| 27 | Robin on weeping willow | slender willow branch | She hops between willow twigs and chirps. |

### Stone Lantern Walk

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 28 | Hedgehog with tiny bamboo cup | carved green bamboo cup | He holds the cup with both paws and sips. |
| 29 | Badger with lantern taper | brass lighting taper | He lights the stone lantern wick with a gentle puff. |
| 30 | Hare with pickled sweet plum | glazed plum saucer | She offers a purple plum with a polite bow. |
| 31 | Mole raking gravel spirals | bamboo garden rake | He draws a perfect swirl pattern in the gravel. |
| 32 | Possum under pavilion eave | carved roof bracket | She hangs upside down, smiling lazily. |
| 33 | Dormouse in stone lantern | mossy stone window niche | He peeks from the warm stone window opening. |
| 34 | Goldfinch on stone pagoda | carved granite pagoda tier | She flutters to the pagoda roof and trills. |
| 35 | Shrew with brass censer | brass incense burner | He watches a tiny swirl of aromatic smoke drift. |
| 36 | Canary on velvet moss rock | cushion of green moss | She pecks a tiny moss seed and trills happily. |

### Tea Cake Garden

| No. | Guest | Holds | Joke |
| --- | --- | --- | --- |
| 37 | Field mouse with cake cart | two-wheeled wooden cart | She wheels the cart forward with a cheerful squeak. |
| 38 | Skunk with dumpling steamer | tiered bamboo steamer | He lifts the lid as fragrant steam curls up. |
| 39 | River otter offering dango | plate of tri-color dango | He holds out a skewer of pink, white, and green. |
| 40 | Woodchuck with mochi mallet | wooden pounding mallet | He brings the mallet down with a solid soft thud. |
| 41 | Chipmunk with sugar box | black lacquer candy box | She sprinkles sparkling sugar flakes over a cake. |
| 42 | Hare slicing sesame brittle | wooden pastry knife | She slices a neat crunchy bar of golden brittle. |
| 43 | Dormouse nibbling rice ball | sweet pink rice ball | He nibbles the pink dough and wipes his whiskers. |
| 44 | Possum on cedar bench | polished cedar garden bench | She pat-pats the empty seat beside her with a smile. |
| 45 | Robin by bamboo parasol | fringed paper garden umbrella | She flutters to the parasol fringe and chirps. |

## The 15 finds

Every find is visible from the first second. Three per place, fifteen in all.

| Letter | Find | Place | Where it hides | Clue | Thank you |
| --- | --- | --- | --- | --- | --- |
| A | Golden tea-garden key | Tea House | Resting beside the carved cedar door lintel. | Which key opens the tea house? | Unlocks the cozy tea house! |
| B | Carved bamboo whisk | Tea House | Hanging from a reed peg near the matcha bowl. | Where is the green tea whisk? | Whisks frothy emerald tea! |
| C | Painted ceramic tea caddy | Tea House | Standing on the low tea table beside the tea tray. | Who holds the floral tea jar? | Keeps fragrant tea fresh! |
| D | Round bamboo glasses | Bamboo Path | Resting on a curved bamboo stalk beside the parasol. | Who lost round bamboo glasses? | Sees tall green bamboo sway! |
| E | Carved bamboo flute | Bamboo Path | Leaning against a mossy stone by the singing swallow. | Where is the bamboo flute? | Plays a peaceful garden tune! |
| F | Woven bamboo hat | Bamboo Path | Hanging from a low bamboo joint near the walking staff. | Who wears the woven sun hat? | Shades sunny bamboo paths! |
| G | Wooden tea scoop | Koi Pond | Resting on the water basin ledge near the otter's ladle. | Who holds the wooden scoop? | Scoops loose green tea leaves! |
| H | Carved koi stepping stone | Koi Pond | Set into the clear water near the red wooden bridge. | Where is the carved koi stone? | Steps across the calm pond! |
| I | Porcelain floating lotus | Koi Pond | Floating gently between green lily pads beside the bridge. | Who placed the floating lotus? | Drifts gently beside the koi! |
| J | Crescent-moon stone lantern | Stone Lantern Walk | Standing on a velvet moss mound beside the gravel path. | Who holds the stone lantern? | Lights mossy evening paths! |
| K | Mossy tea-garden bell | Stone Lantern Walk | Hanging from a cedar bracket beside the stone pagoda. | Where is the garden bell? | Chimes a quiet garden tone! |
| L | Brass incense burner | Stone Lantern Walk | Resting on a smooth granite pedestal by the plum saucer. | Who lights sweet incense? | Fills the path with perfume! |
| M | Striped tea packet | Tea Cake Garden | Standing in a lacquered tray beside the dumpling steamer. | Where is the striped tea pack? | Steeps sweet blossom tea! |
| N | Glazed ceramic tea plate | Tea Cake Garden | Resting on the red-lacquered picnic bench by the dango. | Who needs the round tea plate? | Holds warm sweet rice cakes! |
| O | Embroidered silk napkin | Tea Cake Garden | Draped neatly over the cedar bench arm near the sugar box. | Who dropped the floral napkin? | Smooths the bamboo table! |

## The 5 lookalikes

Five charming distractions that look like a find from far away. Tapping one plays a short, friendly line from a nearby guest.

| Letter | Lookalike | Place | Looks like | Line |
| --- | --- | --- | --- | --- |
| a | Curled green tea leaf | Tea House | Carved bamboo whisk | A green tea leaf, not a whisk! |
| b | Bamboo shoot tip | Bamboo Path | Carved bamboo flute | A bamboo tip, not a flute! |
| c | Smooth river pebble | Koi Pond | Wooden tea scoop | A round pebble, not a scoop! |
| d | Mossy roof tile | Stone Lantern Walk | Crescent-moon stone lantern | A stone tile, not a lantern! |
| e | Folded paper origami crane | Tea Cake Garden | Striped tea packet | A paper crane, not tea leaves! |

## The story

A tiny kind story in four steps, told with the finds. Pip helps Mei prepare sweet ceremonial tea and warm rice cakes for the garden gathering:

1. **Striped tea packet**: Pip brews fragrant blossom tea.
2. **Golden tea-garden key**: Mei opens the tea pavilion.
3. **Wooden tea scoop**: Pip scoops fresh matcha tea.
4. **Crescent-moon stone lantern**: Mei lights the garden lamp.

Every line a player reads is one short sentence, 32 characters at most.

## The ending

When all fifteen finds are collected, the sunset tea celebration begins (~18 seconds):
1. If the Bamboo Water Flute Fountain is playing, it completes its spin loop first.
2. Pip and Mei raise steaming porcelain tea bowls in a warm garden toast.
3. Gentle emerald bamboo leaves and soft jade sparkles flutter across the tea house and koi pond.
4. Warm amber stone lanterns and paper lanterns glow softly along the stone path.
5. Mei does a cheerful tea dance with her tea kettle as animal friends cheer.
6. Soft peaceful dusk settles across Bamboo Grove Tea Garden, bathing all forty-five friends.
7. Every guest wears an emerald bamboo sprout pin as peaceful melody swells: *"Calm bamboo tea for all!"*
8. The ending postcard opens: Pip and Mei sharing warm matcha and sweet rice cakes by the koi pond.

## Hidden extras

Two quiet creatures that live in the garden, on no list, with no words and no counter:
- **Sleepy garden snail resting on mossy bamboo stalk** (`[680, 680]`, 50 × 40) in Bamboo Path.
- **Golden-spotted koi drifting lazily near lotus pad** (`[1620, 940]`, 65 × 45) in Koi Pond.

Zero dragon eggs in Scene 18 (all 7 placed by Scene 9, Sonny's hard rule preserved).

## Postcard

- File: `scenes/bamboo-grove-tea-garden/postcard.webp` (1536 × 1024)
- Headline: *"Calm bamboo tea for all!"*
- Text: *"Gentle breezes rustle through tall bamboo.
Bamboo Grove Tea Garden glows with peaceful tea cheer."*
"""

readme_path = os.path.join(doc_dir, 'README.md')
with open(readme_path, 'w') as f:
    f.write(readme_content)
print("README.md written successfully!")
