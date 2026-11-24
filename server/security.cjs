"use strict";
const { randomBytes, createHash, scrypt: scryptCallback, timingSafeEqual } = require("node:crypto");
const { promisify } = require("node:util");
const scrypt = promisify(scryptCallback);
const SCRYPT_OPTIONS = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const VERSION = "scrypt-v1";

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = await scrypt(password, salt, 64, SCRYPT_OPTIONS);
  return [VERSION, salt, derived.toString("hex")].join(":");
}
async function verifyPassword(password, stored) {
  if (typeof stored !== "string") return false;
  const [version, salt, hex, extra] = stored.split(":");
  if (version !== VERSION || extra || !/^[0-9a-f]{32}$/.test(salt || "") || !/^[0-9a-f]{128}$/.test(hex || "")) return false;
  const actual = Buffer.from(hex, "hex");
  const candidate = await scrypt(password, salt, actual.length, SCRYPT_OPTIONS);
  return timingSafeEqual(actual, candidate);
}
const makeToken = () => randomBytes(32).toString("hex");
const tokenHash = token => createHash("sha256").update(token).digest("hex");
const isToken = token => typeof token === "string" && /^[0-9a-f]{64}$/.test(token);
module.exports = { hashPassword, verifyPassword, makeToken, tokenHash, isToken };
