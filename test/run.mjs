import fs from "node:fs";
import assert from "node:assert";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..", "lib", "client.js");
const source = fs.readFileSync(SRC, "utf8");

// Minimal browser stubs: enough to evaluate the module and exercise pure helpers.
let captured = null;
globalThis.window = {
  __ModuleLoader__: { load: (mod) => { captured = mod; } },
  getSelection: () => null,
  innerWidth: 1200,
  innerHeight: 800,
  addEventListener() {},
  removeEventListener() {},
};
globalThis.document = {
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: () => ({
    setAttribute() {}, style: {}, appendChild() {}, remove() {}, addEventListener() {},
    classList: { toggle() {}, add() {}, remove() {} },
  }),
  createTreeWalker: () => ({ nextNode: () => null }),
  head: { appendChild() {} },
  body: { appendChild() {} },
  addEventListener() {},
  removeEventListener() {},
};
globalThis.NodeFilter = { SHOW_TEXT: 4 };
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };

const react = {
  useState: (value) => [typeof value === "function" ? value() : value, () => {}],
  useEffect: () => {},
  Fragment: Symbol("Fragment"),
  createElement: () => null,
};

new Function(source)();
assert.ok(captured, "module must register with the loader");
const mod = captured.factory((id) => {
  if (id === "react") return react;
  throw new Error("unexpected require: " + id);
});
const {
  HEADER, countItems, buildItem, messageAnchor, normalizeIntents, DEFAULT_INTENTS,
  renumberItems, occurrences, isAssistantKind,
} = mod.__internals;

let checks = 0;
function ok(name, fn) {
  fn();
  checks += 1;
  process.stdout.write(`  ✓ ${name}\n`);
}

ok("module identity", () => {
  assert.strictEqual(mod.name, "selection-followup");
  assert.ok(Array.isArray(mod.inject));
});

ok("message anchors", () => {
  assert.strictEqual(messageAnchor(0, false), "你上一条回答");
  assert.strictEqual(messageAnchor(1, false), "你上上一条回答");
  assert.strictEqual(messageAnchor(3, false), "你倒数第 4 条回答");
  assert.strictEqual(messageAnchor(0, true), "我之前的消息");
  assert.strictEqual(messageAnchor(null, false), "你上面的回答");
});

ok("item formatting", () => {
  assert.strictEqual(
    buildItem(1, "你上一条回答", true, "下单会话大约只有 30 分钟寿命", "请解释。"),
    "1. 你上一条回答中提到：“下单会话大约只有 30 分钟寿命”。请解释。"
  );
  assert.strictEqual(
    buildItem(2, "你上上一条回答，第 2 点", false, "不要连点", "多久？"),
    "2. 你上上一条回答，第 2 点提到：“不要连点”。多久？"
  );
});

ok("item counting", () => {
  assert.strictEqual(countItems(""), 0);
  assert.strictEqual(countItems(HEADER + "\n1. a\n2. b"), 2);
  assert.strictEqual(countItems("1. 用户清单\n\n" + HEADER + "\n1. a"), 1);
});

ok("renumbering after deletion", () => {
  assert.strictEqual(
    renumberItems(HEADER + "\n1. a\n3. b\n3. c"),
    HEADER + "\n1. a\n2. b\n3. c"
  );
  assert.strictEqual(renumberItems("没有开场白\n5. x"), "没有开场白\n5. x");
});

ok("intent normalisation", () => {
  assert.strictEqual(DEFAULT_INTENTS.length, 4);
  assert.deepStrictEqual(
    normalizeIntents([{ label: " 测试 ", q: " 问题 " }, { label: "", q: "x" }, { label: "y" }]),
    [{ id: "测试", label: "测试", q: "问题" }]
  );
  assert.strictEqual(
    normalizeIntents(Array.from({ length: 20 }, (_, i) => ({ label: "b" + i, q: "q" + i }))).length,
    8
  );
});

ok("assistant row kinds", () => {
  assert.strictEqual(isAssistantKind("assistant-step"), true);
  assert.strictEqual(isAssistantKind("assistant"), true);
  assert.strictEqual(isAssistantKind("user"), false);
  assert.strictEqual(isAssistantKind(null), false);
});

ok("quote occurrence counting", () => {
  assert.strictEqual(occurrences("不可解引用 和 可解引用", "不可解引用"), 1);
  assert.strictEqual(occurrences("a b a b a", "a"), 3);
  assert.strictEqual(occurrences("abc", ""), 0);
});

console.log(`\n${checks} checks passed (v${mod.version})`);
