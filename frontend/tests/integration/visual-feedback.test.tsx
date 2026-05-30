import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../../src/App'

const mockColumns = {
  columns: [
    {
      id: 1,
      name: 'To Do',
      position: 1000,
      cards: [
        { id: 1, title: 'Task A', description: '', position: 1000 },
        { id: 2, title: 'Task B', description: '', position: 2000 },
      ],
    },
    {
      id: 2,
      name: 'In Progress',
      position: 2000,
      cards: [
        { id: 3, title: 'Task C', description: '', position: 1000 },
      ],
    },
  ],
}

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('Visual feedback', () => {
  it('renders cards with drag handle', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    await screen.findByText('Task A')
    const handles = document.querySelectorAll('.card-drag-handle')
    expect(handles.length).toBe(3)
  })

  it('renders error toast when fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: 'Failed to load board data' }),
    } as Response)

    render(<App />)

    expect(await screen.findByText(/Error/)).toBeTruthy()
  })

  it('renders columns in a horizontal layout', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    await screen.findByText('To Do')
    const board = document.querySelector('.board')
    expect(board).toBeTruthy()
    expect(board?.children.length).toBe(2)
  })
})
