import { readFileSync } from 'fs';
import { join } from 'path';
import Database from 'better-sqlite3';

const dbDir = join(process.cwd(), 'src/db');

const db = new Database('keycaps.db');

const productColumns = [
  ['category', "TEXT NOT NULL DEFAULT 'Full set'"],
  ['profile', "TEXT NOT NULL DEFAULT 'Cherry'"],
  ['material', "TEXT NOT NULL DEFAULT 'PBT'"],
  ['palette', "TEXT NOT NULL DEFAULT 'signal'"],
  ['keys', `TEXT NOT NULL DEFAULT '["ESC", "A", "B", "↵"]'`],
  ['badge', 'TEXT'],
] as const;

function initDb() {
  const schema = readFileSync(join(dbDir, 'schema.sql'), 'utf-8');
  db.exec(schema);

  const existingColumns = new Set(
    (db.prepare('PRAGMA table_info(products)').all() as { name: string }[]).map(
      (column) => column.name,
    ),
  );
  for (const [name, definition] of productColumns) {
    if (!existingColumns.has(name)) {
      db.exec(`ALTER TABLE products ADD COLUMN ${name} ${definition}`);
    }
  }

  const { count } = db.prepare('SELECT COUNT(*) as count FROM products').get() as {
    count: number;
  };

  if (count === 0) {
    const seed = readFileSync(join(dbDir, 'seed.sql'), 'utf-8');
    db.exec(seed);
  }
}

initDb();

export { db };
