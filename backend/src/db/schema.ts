import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { seed } from './seed.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const defaultDbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../data/board.db')

let db: Database.Database | null = null

export function getDb(dbPath?: string): Database.Database {
  const resolvedPath = dbPath ?? defaultDbPath
  if (!db || db.memory !== (resolvedPath === ':memory:')) {
    if (db) db.close()
    if (resolvedPath !== ':memory:') {
      const dir = path.dirname(resolvedPath)
      fs.mkdirSync(dir, { recursive: true })
    }
    db = new Database(resolvedPath)
    db.pragma('journal_mode = WAL')
    db.pragma('foreign_keys = ON')
    initSchema(db)
    seed(db)
  }
  return db
}

export function createTestDb(): Database.Database {
  const testDb = new Database(':memory:')
  testDb.pragma('foreign_keys = ON')
  initSchema(testDb)
  seed(testDb)
  return testDb
}

function initSchema(database: Database.Database): void {
  database.exec(`
    CREATE TABLE IF NOT EXISTS columns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      position INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      column_id INTEGER NOT NULL,
      position INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (column_id) REFERENCES columns(id) ON DELETE CASCADE
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_cards_column_position ON cards(column_id, position);
  `)
}

export function resetDb(): void {
  if (db) {
    db.close()
    db = null
  }
  try {
    if (defaultDbPath !== ':memory:') {
      fs.unlinkSync(defaultDbPath)
    }
  } catch { /* ignore */ }
}
