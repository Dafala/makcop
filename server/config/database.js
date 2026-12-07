const mysql = require("mysql2/promise");
const fs = require("fs");

const isProduction = process.env.NODE_ENV === "production";

const ssl = {
  rejectUnauthorized: true,
  verifyIdentity: true
};

if (process.env.DB_SSL_CA) {
  ssl.ca = fs.readFileSync(process.env.DB_SSL_CA);
}

if (!isProduction &&
    process.env.DB_SSL_INSECURE === "true") {
  ssl.rejectUnauthorized = false;
  ssl.verifyIdentity = false;
  console.warn("WARNING: Database TLS verification disabled for development.");
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 20,
  charset: "utf8mb4",
  timezone: "Z",
  ssl
});

module.exports = pool;
