/* What a save tells the four travellers. readTales turns whatever was stored
   (nothing, an old journey, a damaged one) into a clean record: true only for
   true, counts only inside their range, and the gifts already given decide who
   has been met, whether the door stands open and whether the chorus may sing.
   Offline and deterministic: no game, browser, server or subprocess. */
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const load = () => import(pathToFileURL(path.join(__dirname, "site", "game", "tales.js")).href);

const FLAGS = ["fox", "kite", "boat", "spider", "chime", "pool", "tablets", "gate", "star", "chorus", "lamp", "outside"];
const FRESH = { ...Object.fromEntries(FLAGS.map(id => [id, false])), gifts: 0, wind: 0, bends: 0, seam: 0 };

test("a missing save begins a fresh journey", async () => {
  const { readTales } = await load();
  for (const old of [undefined, null, {}]) assert.deepEqual(readTales(old), FRESH);
  assert.deepEqual(Object.keys(readTales()).sort(), Object.keys(FRESH).sort());
});

test("only a real true counts as done", async () => {
  const { readTales } = await load();
  const t = readTales({ pool: true, tablets: "true", star: 1, lamp: true, outside: "yes", chime: {} });
  assert.equal(t.pool, true);
  assert.equal(t.lamp, true);
  assert.equal(t.tablets, false);
  assert.equal(t.star, false);
  assert.equal(t.outside, false);
  assert.equal(t.chime, false);
});

test("counts are kept at their limits and dropped beyond them", async () => {
  const { readTales, ALL, RIBBONS, BENDS, STITCHES } = await load();
  assert.deepEqual([ALL, RIBBONS, BENDS.length, STITCHES.length], [15, 3, 4, 3]);
  const top = readTales({ gifts: 15, wind: 3, bends: 4, seam: 3 });
  assert.deepEqual([top.gifts, top.wind, top.bends, top.seam], [15, 3, 4, 3]);
  const mid = readTales({ gifts: 6, wind: 1, bends: 2, seam: 2 });
  assert.deepEqual([mid.gifts, mid.wind, mid.bends, mid.seam], [6, 1, 2, 2]);
  const over = readTales({ gifts: 16, wind: 4, bends: 5, seam: 4 });
  assert.deepEqual([over.gifts, over.wind, over.bends, over.seam], [0, 0, 0, 0]);
  for (const bad of [-1, 2.5, "3", NaN, Infinity, null, true]) {
    const t = readTales({ gifts: bad, wind: bad, bends: bad, seam: bad });
    assert.deepEqual([t.gifts, t.wind, t.bends, t.seam], [0, 0, 0, 0], `value ${String(bad)}`);
  }
});

test("a gift means that traveller has been met", async () => {
  const { readTales, hasGift } = await load();
  // bit order follows PEOPLE: fox 1, kite 2, boat 4, spider 8
  const t = readTales({ gifts: 5 });
  assert.deepEqual([t.fox, t.kite, t.boat, t.spider], [true, false, true, false]);
  assert.equal(hasGift(t, "fox"), true);
  assert.equal(hasGift(t, "kite"), false);
  assert.equal(hasGift(t, "boat"), true);
  assert.equal(hasGift(t, "spider"), false);
  const spider = readTales({ gifts: 8 });
  assert.deepEqual([spider.fox, spider.kite, spider.boat, spider.spider], [false, false, false, true]);
  // met without a gift stays met
  assert.equal(readTales({ kite: true, gifts: 0 }).kite, true);
});

test("the door opens once the fox is met and the bell has rung", async () => {
  const { readTales } = await load();
  assert.equal(readTales({ fox: true, chime: true }).gate, true);
  assert.equal(readTales({ gifts: 1, chime: true }).gate, true);
  assert.equal(readTales({ fox: true }).gate, false);
  assert.equal(readTales({ chime: true }).gate, false);
  // an open door is never closed again by an older save
  assert.equal(readTales({ gate: true }).gate, true);
});

test("the chorus sings only after all four gifts", async () => {
  const { readTales } = await load();
  assert.equal(readTales({ chorus: true, gifts: 15 }).chorus, true);
  assert.equal(readTales({ chorus: true, gifts: 14 }).chorus, false);
  assert.equal(readTales({ chorus: true, gifts: 7 }).chorus, false);
  assert.equal(readTales({ chorus: true, gifts: 99 }).chorus, false);
  const all = readTales({ gifts: 15 });
  assert.deepEqual([all.fox, all.kite, all.boat, all.spider], [true, true, true, true]);
});

test("the save itself is left untouched and unknown keys are dropped", async () => {
  const { readTales } = await load();
  const old = { gifts: 3, chime: true, wind: 9, secret: "x" };
  const copy = structuredClone(old);
  const t = readTales(old);
  assert.deepEqual(old, copy);
  assert.notEqual(t, old);
  assert.equal("secret" in t, false);
  assert.equal(t.wind, 0);
  assert.equal(t.gate, true);
});
