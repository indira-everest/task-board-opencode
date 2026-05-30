import { Router } from 'express'
import type Database from 'better-sqlite3'
import { getDb } from '../db/schema.js'

export function createCardsRouter(db?: Database.Database) {
  const router = Router()

  router.patch('/cards/:id/position', (req, res) => {
    try {
      const cardId = Number(req.params.id)
      const { columnId, position } = req.body

      if (!Number.isInteger(cardId) || !Number.isInteger(columnId) || !Number.isInteger(position)) {
        res.status(400).json({ error: 'Invalid request body' })
        return
      }

      const database = db ?? getDb()
      const existing = database.prepare('SELECT id FROM cards WHERE id = ?').get(cardId) as { id: number } | undefined
      if (!existing) {
        res.status(404).json({ error: 'Card not found' })
        return
      }

      const tx = database.transaction(() => {
        database.prepare(
          'UPDATE cards SET column_id = ?, position = ? WHERE id = ?'
        ).run(columnId, position, cardId)

        const updated = database.prepare(
          'SELECT id, column_id as columnId, position FROM cards WHERE id = ?'
        ).get(cardId) as { id: number; columnId: number; position: number }

        return updated
      })

      const result = tx()
      res.json(result)
    } catch (err) {
      console.error('PATCH /api/cards/:id/position error:', err)
      res.status(500).json({ error: 'Failed to persist card position' })
    }
  })

  return router
}

export default createCardsRouter()
