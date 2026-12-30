# Bass Bait '98
Open index.html. No build step or local server is needed (internet is needed for three.js and fonts).

These are plain scripts sharing one global scope, so the order of the tags in index.html matters. Don't convert to ES modules without a local server.

| File in js/ | What is in it |
|---|---|
| audio | sound effects and music |
| textures, materials | procedural textures, PS1 shader |
| scene, terrain, scenery | renderer, lakebed, props |
| angler, tackle, effects | character, rods and lures, line and particles |
| fish-textures, fish | PS1 side-profile fish textures, species tables and 3D models |
| state, save, shop, encyclopedia, challenges, modes, trophy, actions | game state and HUD, localStorage save/load, tackle shop & upgrades/skins, fish log, bounty board, tournaments/time attack/title, 3D trophy room viewer, cast/bite/catch |
| input | keyboard, mouse, touch |
| loop-world, loop-phases, loop-fight, loop-fish, loop-camera | per-frame updates |
| main | starts the loop |

For an AI agent: open only the files a task needs.
