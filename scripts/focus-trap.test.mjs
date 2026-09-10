import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { bindFocusTrap, collectFocusable } = await loadTypeScript(
  new URL("../lib/focus-trap.ts", import.meta.url),
);

/**
 * A minimal stand-in for the pieces of the DOM the trap touches: element order,
 * focusability, focus calls, and a document that dispatches keydown to capture
 * listeners.
 */
function createEnvironment() {
  const order = [];
  const focused = [];

  const element = ({ focusable = true, visible = true, tabIndex = null, children = [] } = {}) => {
    const node = {
      focusable,
      isConnected: true,
      children,
      matches: () => focusable,
      getAttribute: (name) => (name === "tabindex" ? tabIndex : null),
      querySelectorAll: () => node.children,
      getClientRects: () => (visible ? [{}] : []),
      focus() {
        environment.document.activeElement = node;
        focused.push(node);
      },
      compareDocumentPosition(other) {
        const here = order.indexOf(node);
        const there = order.indexOf(other);
        if (here === there) return 0;
        return here < there ? 4 /* FOLLOWING */ : 2 /* PRECEDING */;
      },
    };
    // Children are built before their container, so creation order already
    // matches document order for these fixtures.
    order.push(node);
    return node;
  };

  const listeners = new Set();
  const environment = {
    order,
    focused,
    element,
    document: {
      activeElement: null,
      addEventListener: (type, handler) => type === "keydown" && listeners.add(handler),
      removeEventListener: (_type, handler) => listeners.delete(handler),
    },
    press(key, { shiftKey = false } = {}) {
      let defaultPrevented = false;
      const event = {
        key,
        shiftKey,
        preventDefault: () => {
          defaultPrevented = true;
        },
      };
      for (const handler of listeners) handler(event);
      return defaultPrevented;
    },
    get listenerCount() {
      return listeners.size;
    },
  };
  return environment;
}

function withEnvironment(run) {
  const environment = createEnvironment();
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  const originalNode = Object.getOwnPropertyDescriptor(globalThis, "Node");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: environment.document,
  });
  Object.defineProperty(globalThis, "Node", {
    configurable: true,
    value: { DOCUMENT_POSITION_PRECEDING: 2, DOCUMENT_POSITION_FOLLOWING: 4 },
  });
  try {
    run(environment);
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else delete globalThis.document;
    if (originalNode) Object.defineProperty(globalThis, "Node", originalNode);
    else delete globalThis.Node;
  }
}

test("focusable controls are collected in document order, without duplicates", () => {
  withEnvironment(({ element }) => {
    const first = element();
    const second = element();
    const panel = element({ focusable: false, children: [first, second] });
    // The panel is passed alongside a control it already contains.
    const found = collectFocusable([first, panel]);
    assert.deepEqual(found, [first, second]);
  });
});

test("hidden controls stay out of the cycle", () => {
  withEnvironment(({ element }) => {
    const visible = element();
    const hidden = element({ visible: false });
    const panel = element({ focusable: false, children: [visible, hidden] });
    assert.deepEqual(collectFocusable([panel]), [visible]);
  });
});

test("controls that opt out of the tab order are skipped", () => {
  withEnvironment(({ element }) => {
    const link = element();
    // Search results are anchors kept out of the tab order on purpose.
    const option = element({ tabIndex: "-1" });
    const panel = element({ focusable: false, children: [link, option] });
    assert.deepEqual(collectFocusable([panel]), [link]);
  });
});

test("Tab cycles forward and wraps at the end", () => {
  withEnvironment((environment) => {
    const { element } = environment;
    const first = element();
    const second = element();
    const panel = element({ focusable: false, children: [first, second] });

    bindFocusTrap({ containers: [panel] });
    assert.equal(environment.document.activeElement, first, "focuses the first control");

    assert.equal(environment.press("Tab"), true, "the trap handles Tab itself");
    assert.equal(environment.document.activeElement, second);
    environment.press("Tab");
    assert.equal(environment.document.activeElement, first, "wraps to the start");
  });
});

test("Shift+Tab cycles backwards and wraps at the start", () => {
  withEnvironment((environment) => {
    const { element } = environment;
    const first = element();
    const second = element();
    const panel = element({ focusable: false, children: [first, second] });

    bindFocusTrap({ containers: [panel] });
    environment.press("Tab", { shiftKey: true });
    assert.equal(environment.document.activeElement, second, "wraps to the end");
    environment.press("Tab", { shiftKey: true });
    assert.equal(environment.document.activeElement, first);
  });
});

test("a focusable container joins the cycle, as the menu trigger does", () => {
  withEnvironment((environment) => {
    const { element } = environment;
    const trigger = element();
    const link = element();
    const panel = element({ focusable: false, children: [link] });

    bindFocusTrap({ containers: [trigger, panel], initialFocus: link });
    assert.equal(environment.document.activeElement, link);
    environment.press("Tab");
    assert.equal(environment.document.activeElement, trigger, "wraps back to the trigger");
  });
});

test("Escape reports out and the release restores the previous focus", () => {
  withEnvironment((environment) => {
    const { element } = environment;
    const opener = element();
    const link = element();
    const panel = element({ focusable: false, children: [link] });

    opener.focus();
    environment.focused.length = 0;

    let escapes = 0;
    const release = bindFocusTrap({
      containers: [panel],
      onEscape: () => {
        escapes += 1;
      },
    });
    assert.equal(environment.document.activeElement, link);
    assert.equal(environment.press("Escape"), true);
    assert.equal(escapes, 1);

    release();
    assert.equal(environment.document.activeElement, opener, "focus goes back to the opener");
    assert.equal(environment.listenerCount, 0, "the key listener is removed");
  });
});

test("a released trap ignores later key presses", () => {
  withEnvironment((environment) => {
    const { element } = environment;
    const first = element();
    const second = element();
    const panel = element({ focusable: false, children: [first, second] });

    const release = bindFocusTrap({ containers: [panel] });
    release();
    environment.focused.length = 0;
    assert.equal(environment.press("Tab"), false);
    assert.deepEqual(environment.focused, []);
  });
});

test("an empty overlay swallows Tab rather than letting focus escape", () => {
  withEnvironment((environment) => {
    const panel = environment.element({ focusable: false });
    bindFocusTrap({ containers: [panel] });
    assert.equal(environment.press("Tab"), true);
  });
});
