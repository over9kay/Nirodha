/* Every test page and child frame gets its own pointer lock in memory.
   Install this before creating any pages, even for one-off screenshots. */
export const testContext = async (browser, options) => {
  const context = await browser.newContext(options);
  await context.addInitScript(() => {
    const { document, Document, Element, Event } = globalThis;
    let locked = null;
    const change = element => {
      if (locked === element) return;
      locked = element;
      queueMicrotask(() => document.dispatchEvent(new Event("pointerlockchange", { bubbles: true })));
    };
    // These replacements never call the browser's real pointer methods.
    Object.defineProperty(Element.prototype, "requestPointerLock", {
      value: async function requestPointerLock() { change(this); }, configurable: false, writable: false,
    });
    Object.defineProperties(Document.prototype, {
      pointerLockElement: { get: () => locked, configurable: false },
      exitPointerLock: { value: () => change(null), configurable: false, writable: false },
    });
  });
  return context;
};
