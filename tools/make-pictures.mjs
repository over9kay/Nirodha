/* npm run pictures: make the two pictures the site shows outside the game.

   site/share.png             what a link to the site looks like when it is shared (1200 x 630):
                              the avenue seen from a little farther south at night, without the hint and the corner link
   site/apple-touch-icon.png  the tab icon (site/favicon.svg) as a 180 px picture, for phones' home screens

   Run it again when the opening view has changed enough that the share picture looks out of date.
   Needs Playwright, like the game start check. */
import fs from "node:fs";
import path from "node:path";
import { SITE, serve } from "./site.mjs";
import { testContext } from "./test-context.mjs";

const SHARE = { width: 1200, height: 630 };   // the size link previews expect
const ICON = 180;
const VIEW = { x: 0, z: 110 };   // enough room above the island to see the ruins and clear the title

let chromium;
try { ({ chromium } = await import("playwright")); }
catch { console.error("Playwright is not installed. Run:  npm install  and then  npx playwright install chromium"); process.exit(2); }

const site = await serve();
const browser = await chromium.launch();

const context = await testContext(browser, { viewport: SHARE, reducedMotion: "reduce", deviceScaleFactor: 1 });
await context.addInitScript(walker => localStorage.setItem("liquidbrain.progress.v1", JSON.stringify({ walker, night: true })), VIEW);
const page = await context.newPage();
await page.goto(`${site.url}/`);
// The menu pauses drawing. Enter the saved night view before taking the picture.
await page.locator("#begin").filter({ hasText: "Continue" }).click();
await page.locator("#title-screen").waitFor({ state: "detached" });
await page.locator("body.gl-ready #stage canvas").waitFor();
await page.addStyleTag({ content: ".hint,.corner,.tag{display:none!important}" });
await page.waitForTimeout(1500);
await page.screenshot({ path: path.join(SITE, "share.png") });
await context.close();

const iconContext = await testContext(browser, { viewport: { width: ICON, height: ICON }, deviceScaleFactor: 1 });
const icon = await iconContext.newPage();
await icon.setContent(`<body style="margin:0">${fs.readFileSync(path.join(SITE, "favicon.svg"), "utf8")}</body>`);
await icon.screenshot({ path: path.join(SITE, "apple-touch-icon.png") });

await browser.close();
await site.close();
console.log("Wrote site/share.png and site/apple-touch-icon.png");
