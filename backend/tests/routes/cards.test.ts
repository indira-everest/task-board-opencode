import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import Database from 'better-sqlite3'
import { createTestApp } from '../helpers.js'

describe('PATCH /api/cards/:id/position', () => {
  let db: Database.Database
  let app: ReturnType<typeof createTestApp>

  beforeEach(() => {
    db = new Database(':memory:')
    db.pragma('foreign_keys = ON')
    db.exec(`
      CREATE TABLE columns (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        position INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE cards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT DEFAULT '',
        column_id INTEGER NOT NULL,
        position INTEGER NOT NULL DEFAULT 0,
        FOREIGN KEY (column_id) REFERENCES columns(id) ON DELETE CASCADE
      );
      CREATE UNIQUE INDEX idx_cards_column_position ON cards(column_id, position);
    `)
    db.prepare('INSERT INTO columns (name, position) VALUES (?, ?)').run('To Do', 1000)
    db.prepare('INSERT INTO columns (name, position) VALUES (?, ?)').run('In Progress', 2000)
    db.prepare('INSERT INTO columns (name, position) VALUES (?, ?)').run('Done', 3000)
    db.prepare('INSERT INTO cards (title, description, column_id, position) VALUES (?, ?, ?, ?)').run('Card 1', '', 1, 1000)
    db.prepare('INSERT INTO cards (title, description, column_id, position) VALUES (?, ?, ?, ?)').run('Card 2', '', 1, 2000)
    db.prepare('INSERT INTO cards (title, description, column_id, position) VALUES (?, ?, ?, ?)').run('Card 3', '', 2, 1000)
    app = createTestApp(db)
  })

  it('should return 200 and update card position on success', async () => {
    const res = await request(app)
      .patch('/api/cards/1/position')
      .send({ columnId: 2, position: 1500 })
      .expect(200)

    expect(res.body).toEqual({
      id: 1,
      columnId: 2,
      position: 1500,
    })
  })

  it('should return 200 and update card within the same column', async () => {
    const res = await request(app)
      .patch('/api/cards/2/position')
      .send({ columnId: 1, position: 500 })
      .expect(200)

    expect(res.body).toEqual({
      id: 2,
      columnId: 1,
      position: 500,
    })
  })

  it('should return 400 for invalid request body', async () => {
    const res = await request(app)
      .patch('/api/cards/1/position')
      .send({ columnId: 'invalid', position: 1500 })
      .expect(400)

    expect(res.body).toHaveProperty('error')
  })

  it('should return 404 for non-existent card', async () => {
    const res = await request(app)
      .patch('/api/cards/999/position')
      .send({ columnId: 1, position: 1000 })
      .expect(404)

    expect(res.body).toHaveProperty('error')
  })

  it('should return 400 for missing required fields', async () => {
    const res = await request(app)
      .patch('/api/cards/1/position')
      .send({})
      .expect(400)

    expect(res.body).toHaveProperty('error')
  })

  it('should return 500 when database error occurs', async () => {
    db.close()
    const res = await request(app)
      .patch('/api/cards/1/position')
      .send({ columnId: 1, position: 1000 })
      .expect(500)

    expect(res.body).toHaveProperty('error')
  })
})
