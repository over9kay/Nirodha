# Rules for AI coding assistants

After a context reset, start with [HANDOFF.md](HANDOFF.md). Every assistant follows the rules in [CLAUDE.md](CLAUDE.md). Also read [the design rules](docs/design-rules.md) and [Picking up the work](docs/how-it-works.md#picking-up-the-work). Follow the latest owner request. A proposal in the repository is not permission to start building it.

## Owner preferences

Keep replies, progress updates and drafted text free of emoticons, smileys and emoji. Use plain words. When available, use `aim_free_models` for useful self-contained work or independent checks. Share only necessary context. Private or sensitive material stays on the local text model. Review the results yourself.

## Background game testing

Keep the owner's desktop usable during every test and screenshot. Use only page-scoped input. Never capture, move, hide or confine the real pointer, send desktop clicks or keys, or take focus. A headless browser or hidden window alone is insufficient.

- For browser tests, use `testContext(browser, options)` from [tools/test-context.mjs](tools/test-context.mjs) and then `context.newPage()`. This installs simulated Pointer Lock before page creation, including child frames. Apply this to one-off scripts too. Avoid `browser.newPage()` and unguarded browser contexts. Older ignored scripts can predate the safeguard.
- Simulate the request, exit, element and change event together whenever code reads lock state. Verify the replacement on empty pages and frames without invoking native lock. Keep all test substitutions out of the shipped game.
- For native games, disable cursor grabs, recentering and focus requests in the harness before launching or use a desktop-isolated environment. Keep normal gameplay and system settings unchanged.
- Stop any interfering test immediately and release any capture it caused. If isolation is unavailable, skip only the affected checks, report the gap and continue the others. Get explicit permission before a foreground test that needs real mouse capture.
