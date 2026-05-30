import express from 'express'
import type Database from 'better-sqlite3'
import { createColumnsRouter } from '../src/routes/columns.js'
import { createCardsRouter } from '../src/routes/cards.js'

export function createTestApp(db: Database.Database) {
  const app = express()
  app.use(express.json())
  app.use('/api', createColumnsRouter(db))
  app.use('/api', createCardsRouter(db))
  return app
}
