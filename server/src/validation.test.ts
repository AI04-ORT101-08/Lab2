import test from "node:test";
import assert from "node:assert/strict";
import { taskSchema } from "./validation.js";
test("rejects empty title", () => assert.equal(taskSchema.safeParse({ title: "  " }).success, false));
test("rejects 81-char title", () => assert.equal(taskSchema.safeParse({ title: "a".repeat(81) }).success, false));
test("accepts valid task and defaults status", () => {
  const r = taskSchema.parse({ title: "Write PRD", assignee: "Lan" });
  assert.equal(r.status, "todo");
});
test("rejects bad status", () => assert.equal(taskSchema.safeParse({ title: "x", status: "nope" }).success, false));
