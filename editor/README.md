# Nirodha map editor (only on your own computer)

Use the editor to arrange the game's places and leave notes for whoever works on them next. Pick a stone, a tree or the cottage to see what you can move, turn, resize or copy. The editor stays on your computer.

## Start it

1. Open the Nirodha folder on your PC and go into `editor`.
2. Double-click `start-editor.cmd`. Leave the black window open while you work. The editor opens in your browser at [localhost:4173/editor/](http://localhost:4173/editor/).
3. When you are done, close the black window.

On `main`, the launcher checks GitHub for a newer version before opening the editor. If the update would overwrite changes you saved locally, the window lists the files in the way and the editor starts with what you have.

If the window says Node.js is missing, install the [LTS version](https://nodejs.org/) and double-click again.

From a terminal in the Nirodha folder, `npm run editor` starts the editor without checking for updates. For background work use `node editor/server.mjs --no-open` to start the same server without opening a browser. Ctrl+C stops it.

## Find a place

**Scene** opens on **The plain, now** the first time. The editor remembers the last scene you picked when browser storage is available. The list under **Things** changes with the scene.

- For the opening of a new game, choose **The overgrown Sanctum**. The wanderer wakes inside it. To change where the wanderer steps out into the desert, choose **The plain, now** and move **Lone door to the Sanctum**.
- The plain has views of the new avenue, Ajal's hour, the garden and grove of the Ring of Hours, and the distant future under water. The editor draws that last view dry. The plain underneath has its own view at Ajal's hour too.
- You can also visit the room in the rock, the cottage and attic, the third stone, the dark passage, the quarry and the rooms of the Lamp Well and Tide Halls. Look for **The observatory of little worlds**, **The Silent Harbour** and the roof of the three bells in the same list.

The old **Where a new game starts** marker on the plain sets the flower's default position a few steps away. Moving that marker moves the flower and the runestone at its foot. A saved game keeps its own flower position. The Sanctum and the lone door each have their own entry point.

## Use it

- Click a thing in the picture or pick it from the list on the right to bring it into view. A dot marks a change and a pencil marks a note.
- **Move / Turn / Size** (keys 1, 2, 3) choose what the coloured handles do. Drag a handle. Hold Shift to snap movement to whole steps, turns to 15 degrees and scale to tenths.
- Or type exact numbers into the fields. X and Z give the place on the map, Turn is in degrees, and Width, Height and Depth give the size.
- Pick the island in the sky or choose **Flying island (the Wind Ruins, seen from the plain)** from the list. Its green arrow and the **Up** field set how high its underside hangs. In **Top view** it stays out of the way unless selected.
- **Drag the ground** to move the view, **right-drag** to look around, use the **mouse wheel** to zoom or the arrow keys or WASD to slide. **Top view** looks straight down. F looks at the selected thing. The planet and clouds step aside when you look down at the map.
- **Night** shows how things look after dark.
- **Undo** with Ctrl+Z and **Redo** with Ctrl+Y. **Back to original** (or Delete) puts the selected thing back where the code places it.

## Copy

**Copy** (Ctrl+D) puts a copy beside the selected thing, turned and sized like it, and selects the copy so you can drag it straight away. You can copy avenue stones and clusters of plants. The button stays grey for other things. **Remove copy** (or Delete) takes the copy and its note away.

## Notes

Use **Description** to say what the selected thing is and **Instructions** to say what you want done with it. Leave the box before using Undo to take a note back. The notes stay out of the game.

## Save and hand over

**Save** (Ctrl+S) writes both files in your Nirodha folder.

- [site/game/layout.js](../site/game/layout.js) holds the map changes the game uses.
- [docs/map-notes.json](../docs/map-notes.json) holds your descriptions and instructions for the next assistant.

Unsaved changes can survive a reload in the same browser. **Discard unsaved changes** returns to the last saved map and notes. If the editor reports that it downloaded the files instead, put each one in the folder shown above.

To walk through the result, open [the site itself](http://localhost:4173/) from the editor and reload that page after saving. The game opens at the title screen. Choosing a scene in the editor leaves your game progress alone.

To have the changes published, tell the assistant working in your Nirodha folder “adopt my map changes”. Hand over **both files together** as the editor wrote them. If you use Git yourself, include changes to both files in the same commit and push it for review. Only the layout goes on the live site.

## Good to know

- Move the dry tree and Ajal comes along in its shadow.
- The three tall stones at the front are numbered **Front stone 1** to **Front stone 3**. The others are numbered from the front.
- The key and its plate can be moved separately. Move the cottage or the key and the footprints by the key turn towards the cottage.
- **Not editable yet** lists parts of the world you can see but cannot move. On the mountain you can slide both the door in the rock and the slab west of the torch along the wall.
