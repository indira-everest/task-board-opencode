import { useState, useEffect } from 'react'
import { fetchBoard } from './api/client'
import { Board } from './components/Board'
import type { Column } from './types'

function App() {
  const [columns, setColumns] = useState<Column[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchBoard()
      .then(data => {
        setColumns(data.columns)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="board-loading">Loading board...</div>
  if (error) return <div className="board-error">Error: {error}</div>

  return <Board initialColumns={columns} />
}

export default App
