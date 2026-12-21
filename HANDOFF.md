# Nirodha handoff

Read this first after a new chat or a context reset. Then read [CLAUDE.md](CLAUDE.md), the [design rules](docs/design-rules.md) and [Picking up the work](docs/how-it-works.md#picking-up-the-work). [README.md](README.md) lists controls, commands and files. [How it works](docs/how-it-works.md) contains puzzle spoilers and implementation details.

## Where to resume

**The playable game includes the Sanctum and the four travellers.** The most recent gameplay checkpoint for this handoff is [#137](https://github.com/over9kay/Nirodha/pull/137), commit `37884b5`. It shipped after the six parts of Phase 9, the movement and shading pass and the nearby action controls. Both the GitHub Check and Live site workflows passed on that release. A documentation or tooling merge can put `main` ahead of that gameplay checkpoint.

**Phase 10 is a proposal awaiting the owner's decision.** The last design conversation suggested [The Forgotten Road, 10A through 10F](docs/phase-10.md). No implementation has been requested yet. The owner's earlier approval to finish Phase 9 and permission to merge green work do not authorize a new phase. If asked what's next, start with that outline. If asked to build, follow the scope in the latest request.

Before editing, check `git status -sb`, `git log -5 --oneline`, `git fetch origin main` and `git log --oneline HEAD..origin/main`. Check for another assistant's work and open pull requests. Preserve every local change, especially `site/game/layout.js` and `docs/map-notes.json`. Read the relevant map notes before working on an object. The owner edits the world locally. Each approved step normally gets its own PR. Adopt both editor files together when asked, without hand edits. Work on a branch and return the shared checkout to an up-to-date `main` once the work lands.

## Project and saves

- [Play Nirodha](https://nirodha.liquidbrain.games/) or open [the gallery path](https://liquidbrain.games/nirodha/). This repository is [over9kay/Nirodha](https://github.com/over9kay/Nirodha). The owner's Windows checkout is `C:\AIProjects\Nirodha`.
- The gallery, legal notice and custom subdomain routing live in [over9kay/liquidbrain-start](https://github.com/over9kay/liquidbrain-start). The Nirodha Worker is still named `liquidbrain` and serves `/nirodha/`. Keep that binding. Only `site/` contains public assets. Keep the other games in their own repositories. In particular, `over9kay/bennikay` is shared with another developer and has different rules for merging. Follow its own `AGENTS.md` there.
- Saved progress and sound live in the player's browser under `liquidbrain.progress.v1` and `liquidbrain.sound.v1`. Each origin has its own storage. To recover older progress in the same browser profile try the gallery path or [the old host with the explicit path](https://liquidbrain.liquidbrain.games/nirodha/). The bare old host redirects to the new host. Keep the keys and give new fields safe defaults.
- Continue restores the saved position. New journey asks for confirmation before replacing progress. **Opening a URL with `?reset` immediately clears progress on that origin.** Never use it to inspect a player's save. Test in isolated profiles.
- Nirodha is a procedural browser game. No runtime packages, external requests or build step. The bundled three.js is r170. The art uses thin pen outlines, flat washes and drawn shadows. Maintain the day, night and reduced-motion versions.

## What shipped

| Change | Where to look |
| --- | --- |
| The plain, four temples, four times, two endings | [Technical guide](docs/how-it-works.md), `site/game/scene.js`, `world/` under `site/game/` |
| Phases 6–8 | Temple artwork, fossil-shell travel, the SAIL ascent and the bell roof above the sea |
| Phase 9A–9F, [#129](https://github.com/over9kay/Nirodha/pull/129) through [#134](https://github.com/over9kay/Nirodha/pull/134) | Board the whale, explore the Silent Harbour, record echoes, chart four skies, solve the observatory and bring three duets home. Save state lives in `progress.harbour`. |
| [#135](https://github.com/over9kay/Nirodha/pull/135) and [#136](https://github.com/over9kay/Nirodha/pull/136) | Walking, cloth, flight and shade. One action and an ink marker appear within reach. Use E or the lower-right button. Clicks and taps still work. Runes and clock hands are dragged. |
| [#137](https://github.com/over9kay/Nirodha/pull/137) | Title, skippable awakening, overgrown Sanctum, lone gate, four animated travellers, conversations, optional riddles, paired shortcuts and the bell coda. Save state lives in `progress.tales`. |

### First steps and late game

1. Choose Begin. Talk to Little Eclipse and ring the bronze bell in either order. The pool turns the sky and the tablets offer clues. The arch opens onto the desert. A returning player can reach the same court from the lone arch on the plain.
2. The lantern stands ahead. The key lies south of the arch, revealed by its light at night. The key opens the cottage. The copy goes to the mountain. Follow the white rabbit to the hollow tree for the watch. The watch belongs in the mountain dial.
3. The first stone on the left has four slots. Take W from the small obelisk and use it with I, N and D for flight. AJAL reveals the trapdoor to the plain underneath and LAJA calls the figure back. The two endings are the embrace and the empty cloak. The wanderer and Ajal stay silent. Keep Ajal unnamed in dialogue and the interface. Preserve the carved अजल clue.
4. Take a cold lantern to the torch by day. The blue flame opens a safe route through the mountain to the quarry. The Lamp Well gives the warm flame, the Wind Ruins the sundial pointer, the Ring of Hours the third hand and the Tide Halls the S rune. In the fourth time, SAIL leads up to the bell roof and the harbour. See [Above the sea](docs/how-it-works.md#above-the-sea-phase-8) and [The Silent Harbour](docs/how-it-works.md#the-silent-harbour-phase-9).
5. The travellers' stories run alongside that journey. Find the fox in the court, the child by the obelisk, the sailor east of the avenue and the Seamstress in the quarry. Each completed story unlocks a two-way shortcut. Ring the bronze bell again after all four. That scene leaves the game playable. See [the precise solutions and save fields](docs/how-it-works.md#the-sanctum-and-the-four-travellers).

## Finding the work

- `site/game/scene.js` joins the world, rules, inputs, transitions and saving. `kit.js` supplies shared materials, stage and part registration. `lens.js`, `pen.js`, `characters.js`, `walker.js` and `walking.js` cover framing, rendering, movement and cloth. Use `part()` and `put()` for editable world objects.
- The title uses `title.js` and `site/title.css`. Actions use `actions.js` and `action-button.js`. Conversations and scenes use `encounter.js` and `site/encounter.css`. `tales.js` holds the riddles and saved defaults. `world/sanctum.js` and `world/pilgrims.js` place everything. `world/strangers.js` and `world/stranger-ink.js` link the four individual drawing modules.
- The owner's revised studies are local in `tools/shots/four-strangers/`. Older messages use the previous folder name. Read `Character guide.md`, `Day-HD.png`, `Night-HD.png` and the revised functions in `Four strangers.html` if available. The tracked drawing code remains the reference on a clean clone. Keep the Seamstress exactly twice as tall as the wanderer (ground to shell crest against ground to hood), the sleeping fox's night shadow, the child's kite pulling against the wind and the old man's folded paper boat.
- `tools/shots/` and the original `Music/` are ignored by Git. Preserve them on the owner's machine. The browser only needs tracked assets. Original music stays local. Use `npm run music` only when updating tracks.
- `debug/` and `editor/` are local tools. The debug window opens with the key left of 1 in the locally served game. Its flags and location list can test advanced saves. The map editor has its own [guide](editor/README.md).

## Testing and publishing

Use Node.js 22 as in CI. For a fresh clone use `npm ci` and `npx playwright install chromium`. On Windows, `npm.cmd` works if PowerShell blocks the script wrapper.

- `npm start` serves the game at http://localhost:8080/. The owner can launch the editor at http://localhost:4173/editor/ with `npm run editor`. Use `node editor/server.mjs --no-open` for background work. The Windows launchers also try to update the checkout.
- Follow [AGENTS.md](AGENTS.md) for all background tests. Use `testContext` from `tools/test-context.mjs` before creating any Playwright page, including one-off screenshots. Keep input page-scoped. Avoid old ad hoc scripts that bypass this helper.
- Run `npm run check` before merging. The four stages cover files, lint, flight and game checks. At this checkpoint there are 229 browser visits including the path and editor. Allow roughly 20–25 minutes. Keep the tested source stable. `npm run shots` also saves pictures. Inspect day, night, phone, desktop and still views for visual changes.
- Open a PR and squash-merge when the checks are green. The owner authorized routine merges. Verify the Cloudflare **Workers Builds: liquidbrain** check and GitHub **Live site** workflow on the merge commit. `npm run check:live` compares the gallery path. Check the public subdomain separately, allowing for its gallery and legal links. See [Publishing](docs/how-it-works.md#publishing).

## Working with the owner

- Explain in plain words and show pictures for visual changes. Keep replies and drafted text free of emoji and emoticons. Give a clear opinion when asked. Distinguish your choices from the owner's instructions.
- If a decision belongs to the owner, offer a few choices and a recommendation. For approved work, continue through testing and release. A request to pause after a step means finish that step, record its checkpoint and wait. A checkpoint is the merged commit on `main`.
- Give the player freedom to explore. Without progress the journey may be long and hard. Steer through visible clues and let players choose their route. The owner cites Dark Souls 1 and 3 for how temples connect and open meaningful shortcuts back. Preserve exploration and the quiet view. Keep playtime and distance hidden. The lens normally looks north. The owner designs clues outside its view. The wanderer's legs have knees and no feet. Its hands stay tucked away while walking. The original owner decisions and outstanding design choices are in [Picking up the work](docs/how-it-works.md#picking-up-the-work).

## Unresolved design choices

The owner can still decide the purpose of the blank stone under the hour tower, whether to enlarge the mountain dial and whether its room should lead somewhere else. Earlier working assumptions remain documented under “Loose ends” in the technical guide. The [temple design history](docs/temple-history.md) preserves the early decisions step by step.

## Earlier plans outside this repository

These owner-held Claude documents record earlier proposals and a walkthrough. They can require access from the owner's account. Use the checked-in guides for current behaviour and treat open design calls in old plans as proposals.

- Game progression and puzzle ideas: https://claude.ai/artifact/K51oqjZWeL49tNf6wvpCB6
- The three temples: https://claude.ai/artifact/Xc8KwdJgwLhCHQBXSGPdPa
- The fourth time: https://claude.ai/artifact/2rqk4QLCrXFtvLFsmzG8rs
- The temple under the sea: https://claude.ai/artifact/LQzywKbZnfGFbqgsAQpRfh
- Walkthrough (the full solution in play order): https://claude.ai/artifact/HZUKyhpw8toNtBYiUU6efz
