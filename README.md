# Cozy Hidden Worlds

Explore a busy illustrated world at your own pace. Each small find helps a character, changes something nearby or uncovers a tiny story.

**Scene 1 · Breadbox Hotel** is playable now. A rabbit in a strawberry hood has a breakfast surprise for a sleepy fox.

**Scene 2 · [Floating Market](scenes/floating-market/README.md)** can be played on its own at `?world=floating-market`. The hotel does not lead there yet. The festival village, train and café are planned worlds. The game opens in the hotel.

![Pip in the three-storey Breadbox Hotel](scenes/breadbox-hotel/source.webp)

## Play

1. Download the project with **Code → Download ZIP** on GitHub, or clone it. Extract the whole folder.
2. Open **index.html** in a current desktop browser. Keep the folders alongside it. The first screen says **Find Pip**. If your browser limits local files, use the local server below.
3. Find the bunny in a strawberry hood and tap or click. The luggage tag shows the next clue. Take as long as you like. A clue stays until you find the object or tap the clue away. Tap other guests to hear what they have to say. Tap again for another line, and a neighbour may answer.
4. Watch the delivery, then save the illustrated postcard, play again or keep exploring. Try the front desk a second time.

**Little finds** is an optional hunt for 15 objects in any order. Tap the blue sock, travel camera and teddy bear directly. Four more treasures hide on each floor. Tap a drawer, curtain or lid once to open it and collect the treasure inside. A small green check marks a place you've finished.

When the pictures sit along the bottom, look just above them for your clue. It moves up if the hiding place or gold ring needs that space. Turning your phone keeps the same clue and brings any active gold ring back into view. Tap the clue or press **Esc** to put it away. Asking for a hint closes the first music offer. You can still turn sound on with the speaker.

Three other spots open to a little joke, one on each floor. Visit them as often as you like. Your breakfast and hunt progress stay the same.

With sound and motion on, listen for a soft knock, rustle or pop when a hiding place or joke opens. Adjust **Effects** to change these sounds and the chimes. You can turn **Music** and **Rooms** down separately.

A brass magnifying glass marks the picture you asked about. Pick up something else and that picture stays in view as the list fills gaps. Use the arrow to browse other pages. Tap the bulb or press **H** for the next hint and the list returns to your picture. If you folded the list, it stays folded.

The arrow disappears when three or fewer pictures are left. You can collect any find even with the list folded. Each find starts a little scene. Once all 15 are home, the guests send a thank-you. With motion paused, you'll see still pictures instead. You can skip the hunt or finish it after breakfast with **Keep exploring**.

**Visit again.** Once a find’s little scene ends, tap the guest to hear what happened next. Try the kittens after finding the yarn, then visit again with the night star. After breakfast, the clock can tell you about Fox’s moon. Guests remember your finds when you load a saved visit. **Play again** starts them fresh.

**A special delivery.** Find a blue sock and watch the mouse pilot catch it on a paper plane and carry it to the squirrels’ laundry basket. Tap the pilot and the laundry crew afterward to see what they say. You can keep playing throughout.

With reduced motion enabled when the game opens, or with motion paused, the sock goes straight to the basket with still hearts and a written thank-you. There’s no flight or sock chime. Pausing mid-flight also finishes the delivery. Resuming motion leaves the sock in the basket.

### Returning to the hotel

Your browser automatically saves breakfast progress, finds, open hiding places, the folded checklist, the motion and sound settings and the postcard you earn. Return in the same browser at the same address. The checklist opens to the first missing item. A save from the three-item hunt keeps those finds. A delivery interrupted by a reload finishes offscreen. Sound starts off on a first visit, and the game offers once to turn it on. If you left it on, playback waits for an interaction. Your device's reduced-motion preference takes priority when opening the hotel.

Find all 15 and every guest gathers for a group photo. Once you have both photos, the round button on the card turns to the other one.

After breakfast, tap the luggage tag to see the postcard. While a Little finds clue is active, you can ask Fox for help without opening the postcard. Find the item or dismiss the clue and the bed opens the postcard again.

When you revisit an earned photo, choose **Keep exploring**, press **Esc** or tap outside the card to return to the same spot with your riddle, clue or gold ring. The bulb and **H** pick up where you left off, even after breakfast. The download button saves a separate WebP image.

**Play again** asks first and tells you what will be cleared. It keeps your settings and photos. During a replay, tap the small photo in the toolbar to open the album.

Sound, motion and the lessons you have seen are shared by every world. Each world keeps its own progress. Saves stay on this device. Clearing the site's browser data removes the save. Private browsing and local HTML files may limit storage. If saving is unavailable, you can still play through the whole hotel in the current tab.

| What you want to do | Controls |
| --- | --- |
| Find an object or talk to a guest | Tap or click |
| Get a breakfast hint | Tap the luggage tag for a written clue. Ask again for a gold ring. With motion off, the view changes instantly and the ring stays still. The bulb and **H** also help with breakfast when no Little finds clue is active. |
| Get a Little finds hint | Tap an item picture for a clue. Five finds give a riddle first, and guests can help. For the next hint, tap the same picture, use the bulb or press **H**. The bulb and **H** work even with the list folded. The last hint shows a gold ring and tells you what to open. Collecting the item restores your previous view unless you moved it yourself. |
| Hide or show the item pictures | Tap the **Little finds** counter. You can still collect items with the pictures hidden. |
| Move around | Drag the picture to take over a hint pan. On wide phones, turn sideways to move the tag and buttons to the sides of the hotel. |
| Play | Tap things in the painting that are not guests. Some do something silly. |
| Zoom | Pinch and move both fingers to explore, scroll or use the zoom button or **Z**. |
| Pause background movement | Use the pause button. The story still works. |
| Turn sound on or off | Tap the speaker to toggle sound and open settings. **M** toggles sound. **V** opens or closes the settings without changing mute. |
| Balance the sounds | Adjust Music, Rooms and Effects separately. On an iPhone or iPad, Music and Rooms are on/off switches because the device sets loudness with its own buttons. Tapping a room with sound and motion on plays a brief recording. Try the attic, the clock and the bakery. |
| Navigate with a keyboard | Focus the picture, use **Tab** or **Shift+Tab** for guests and objects and **Enter** or **Space** to select. One press opens a hiding place and collects the find. Arrow keys pan. **Esc** puts away a clue or closes the postcard. |

<details>
<summary>Show the breakfast solution</summary>

Find Pip reading on the right side of the middle floor. Choose a strawberry jam jar downstairs, then the bear baker holding the bread paddle. Ring the small gold bell at reception.

</details>

## Develop and test

Use Node.js 20 or newer. The repository includes the media, fonts and icons. There are no npm packages to install. From the project root, run the following commands as needed.

| Command | Result |
| --- | --- |
| `npm run dev` | Serve the game at the address printed in the terminal. Stop with Ctrl+C. |
| `npm run corner` | Serve the scene builder's test corner, a numbered test world that is never shipped. |
| `npm run pink` | Put every guest of the test corner on bright pink to find holes. Needs Playwright. |
| `npm test` | Run the Node tests for breakfast, guest conversations, Little finds, missing pictures, opening hiding places, room jokes, returns, the finale, controls, motion, hints, saves, sound, replay and packaging. |
| `npm run check` | Check the art, words and layout of every scene made from data. |
| `npm run build` | Create `dist/Cozy-Hidden-Worlds.html`, a single-file copy that plays offline, and `dist/Floating-Market.html` for Scene 2. |

The tests simulate browser input and the frame clock. Check the real art, motion, sound and downloads in a browser as well. The generated single-file copy is intentionally excluded from version control. The root page uses the source files directly.

- `docs/SCENES.md` explains how to make a scene from data and painted layers.
- `src/` contains speech bubbles, input, the camera, sound, local saves, the play loop, controls and styles.
- `scenes/breadbox-hotel/` contains story data, guest conversations, interaction areas, the animation renderer, the luggage tag, the four WebP illustrations, two music tracks and three room sounds. `treasures.js` contains the hidden objects and their painted covers. `hunt.js` handles the openings, room jokes, returns and finale.
- `src/worlds.js` describes what a world must provide. The rest of `src/` never names a world.
- `scripts/` contains the local server and offline packager.
- `tests/` contains repeatable gameplay and packaging checks.
- `assets/fonts/` and `licenses/` contain Caveat and Nunito fonts and notices for both fonts and the Lucide icons. The illustrations were created with generative image tools for this game. The original music-box theme and interaction sounds were composed programmatically. Sound generated the second instrumental and room recordings.

### Add a world

1. Create `scenes/<world-id>/` with its art, music and a `story.js` that calls `addWorld({...})`. The full list of parts is at the top of `src/worlds.js`. Use the hotel as the example.
2. Give its files unique top-level names, because all worlds share one page.
3. Add its scripts to `index.html` after the hotel's, with `story.js` last.
4. Open it with `?world=<world-id>`. The first world listed opens by default.
5. Run `npm test`. It checks that each world has every part the game needs. No change to `src/` should be necessary.

See [the asset record](ASSETS.md) for sources, [the roadmap](ROADMAP.md) for upcoming work and [the development log](DEVLOG.md) for tested changes and open issues. This is a browser prototype. The project owner makes the Steam release decision.
