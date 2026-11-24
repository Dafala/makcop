const { test } = require("node:test");
const assert = require("node:assert/strict");
const { hashPassword, verifyPassword, makeToken, tokenHash, isToken } = require("../security.cjs");

test("password hashing is salted and verifies correct password", async () => {
  const password = "a-very-long-test-password-12345!";
  const first = await hashPassword(password);
  const second = await hashPassword(password);
  assert.notEqual(first, second);
  assert.equal(await verifyPassword(password, first), true);
  assert.equal(await verifyPassword("wrong password", first), false);
  assert.equal(await verifyPassword(password, "not-a-hash"), false);
});
test("account tokens are random, validated and one-way hashed", () => {
  const a = makeToken();
  const b = makeToken();
  assert.equal(isToken(a), true);
  assert.equal(isToken(b), true);
  assert.notEqual(a, b);
  assert.equal(tokenHash(a).length, 64);
  assert.notEqual(tokenHash(a), tokenHash(b));
  assert.equal(isToken("invalid"), false);
});
