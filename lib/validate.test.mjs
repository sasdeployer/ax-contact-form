import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, LIMITS } from "./validate.mjs";

const ok = { name: "Ada Lovelace", email: "ada@example.com", subject: "Hello there", message: "I would like to know more about your work." };

test("a complete, valid message has no errors", () => {
  assert.deepEqual(validateContact(ok), {});
});
test("every field is required", () => {
  const e = validateContact({ name: " ", email: "", subject: "", message: "" });
  assert.deepEqual(Object.keys(e).sort(), ["email", "message", "name", "subject"]);
});
test("email must look like an address", () => {
  for (const email of ["ada", "ada@", "@example.com", "ada@example", "a b@example.com"]) {
    assert.ok(validateContact({ ...ok, email }).email, email);
  }
});
test("minimum and maximum lengths", () => {
  assert.ok(validateContact({ ...ok, name: "A" }).name);
  assert.ok(validateContact({ ...ok, subject: "Hi" }).subject);
  assert.ok(validateContact({ ...ok, message: "Too short" }).message);
  assert.ok(validateContact({ ...ok, message: "x".repeat(LIMITS.message.max + 1) }).message);
});
test("non-string input is rejected, not crashed on", () => {
  const e = validateContact({ name: 42, email: null, subject: {}, message: [] });
  assert.equal(Object.keys(e).length, 4);
  assert.deepEqual(Object.keys(validateContact(null)).length, 4);
});
