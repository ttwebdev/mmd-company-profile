/**
 * Seed / Update Admin Account in MySQL (admin_users)
 * Usage on cPanel Terminal:
 *   ADMIN_SEED_EMAIL="info@meghadigital.co.id" ADMIN_SEED_PASSWORD="your-strong-password" node scripts/seed-admin.mjs
 * Or define ADMIN_SEED_EMAIL & ADMIN_SEED_PASSWORD in .env and run:
 *   npm run seed:admin
 */
import "dotenv/config";
import crypto from "node:crypto";
import mariadb from "mariadb";

const email = (process.env.ADMIN_SEED_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_SEED_PASSWORD || "";
const name = (process.env.ADMIN_SEED_NAME || "Administrator Megha Digital").trim();
const databaseUrl = process.env.DATABASE_URL || "";

if (!databaseUrl) {
  console.error("ERROR: DATABASE_URL belum diatur di .env");
  process.exit(1);
}

if (!email || !email.includes("@")) {
  console.error(
    "ERROR: Set ADMIN_SEED_EMAIL (contoh: info@meghadigital.co.id) di .env atau command line."
  );
  process.exit(1);
}

if (!password || password.length < 8) {
  console.error("ERROR: Set ADMIN_SEED_PASSWORD (minimal 8 karakter) di .env atau command line.");
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(password, salt, 64).toString("hex");
const passwordHash = `scrypt:${salt}:${derived}`;

const parsed = new URL(databaseUrl);

const conn = await mariadb.createConnection({
  host: parsed.hostname || "127.0.0.1",
  port: parsed.port ? Number(parsed.port) : 3306,
  user: decodeURIComponent(parsed.username || "root"),
  password: decodeURIComponent(parsed.password || ""),
  database: parsed.pathname.replace(/^\//, ""),
});

try {
  await conn.query(
    `INSERT INTO admin_users (email, name, passwordHash, role, tokenVersion, createdAt, updatedAt)
     VALUES (?, ?, ?, 'ADMIN', 1, NOW(), NOW())
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       passwordHash = VALUES(passwordHash),
       tokenVersion = tokenVersion + 1,
       updatedAt = NOW()`,
    [email, name, passwordHash]
  );
  console.log(`OK: Akun admin "${email}" berhasil dibuat/diperbarui di MySQL.`);
} finally {
  await conn.end();
}

