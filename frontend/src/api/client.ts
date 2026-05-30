import type { BoardData, Card } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function fetchBoard(): Promise<BoardData> {
  const res = await fetch(`${API_URL}/api/columns`)
  if (!res.ok) {
    throw new Error('Failed to load board data')
  }
  return res.json()
}

export async function updateCardPosition(
  cardId: number,
  columnId: number,
  position: number
): Promise<Card> {
  const res = await fetch(`${API_URL}/api/cards/${cardId}/position`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ columnId, position }),
  })
  if (!res.ok) {
    throw new Error('Failed to persist card position')
  }
  return res.json()
}
