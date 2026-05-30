import { Router } from 'express'
import type Database from 'better-sqlite3'
import { getDb } from '../db/schema.js'

export function createColumnsRouter(db?: Database.Database) {
  const router = Router()

  router.get('/columns', (_req, res) => {
    try {
      const database = db ?? getDb()

      const columns = database.prepare('SELECT id, name, position FROM columns ORDER BY position ASC').all() as {
        id: number
        name: string
        position: number
      }[]

      const result = columns.map(col => {
        const cards = database.prepare(
          'SELECT id, title, description, position FROM cards WHERE column_id = ? ORDER BY position ASC'
        ).all(col.id) as { id: number; title: string; description: string; position: number }[]

        return {
          id: col.id,
          name: col.name,
          position: col.position,
          cards: cards.map(c => ({
            id: c.id,
            title: c.title,
            description: c.description,
            position: c.position,
          })),
        }
      })

      res.json({ columns: result })
    } catch {
      res.status(500).json({ error: 'Failed to load board data' })
    }
  })

  return router
}

export default createColumnsRouter()
