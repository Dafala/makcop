const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(crypto.scrypt);

const options = {
  N: 32768,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024,
};

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");

  const hash = await scrypt(password, salt, 64, options);

  return `scrypt-v1:${salt}:${hash.toString("hex")}`;
}

async function verifyPassword(password, storedHash) {
  const [version, salt, hash] = storedHash.split(":");

  if (version !== "scrypt-v1" || !salt || !hash) {
    return false;
  }

  const calculated = await scrypt(password, salt, 64, options);

  const original = Buffer.from(hash, "hex");

  return (
    original.length === calculated.length &&
    crypto.timingSafeEqual(original, calculated)
  );
}

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

function hashToken(token) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

module.exports = {
  hashPassword,
  verifyPassword,
  generateToken,
  hashToken,
};