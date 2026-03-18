import Database from "better-sqlite3";

const db = new Database("pos.db");

db.prepare(
  `
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price INTEGER
)
`,
).run();

export default db;
