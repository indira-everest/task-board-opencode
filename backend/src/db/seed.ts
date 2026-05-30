import type Database from 'better-sqlite3'

const COLUMNS = [
  { name: 'To Do', position: 1000 },
  { name: 'In Progress', position: 2000 },
  { name: 'Done', position: 3000 },
]

const CARDS = [
  { title: 'Set up project', description: '', columnIndex: 0, position: 1000 },
  { title: 'Design wireframes', description: '', columnIndex: 0, position: 2000 },
  { title: 'Implement auth', description: '', columnIndex: 1, position: 1000 },
]

export function seed(database: Database.Database): void {
  const columnCount = database.prepare('SELECT COUNT(*) as count FROM columns').get() as { count: number }
  if (columnCount.count > 0) return

  const insertColumn = database.prepare('INSERT INTO columns (name, position) VALUES (?, ?)')
  for (const col of COLUMNS) {
    insertColumn.run(col.name, col.position)
  }

  const insertCard = database.prepare('INSERT INTO cards (title, description, column_id, position) VALUES (?, ?, ?, ?)')
  for (const card of CARDS) {
    insertCard.run(card.title, card.description, card.columnIndex + 1, card.position)
  }
}
