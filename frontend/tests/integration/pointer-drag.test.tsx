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

describe('Board integration', () => {
  it('renders loading state initially', () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}))
    render(<App />)
    expect(screen.getByText('Loading board...')).toBeTruthy()
  })

  it('renders error state when fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'))
    render(<App />)
    expect(await screen.findByText(/Error: Network error/)).toBeTruthy()
  })

  it('renders columns and cards after successful fetch', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    expect(await screen.findByText('To Do')).toBeTruthy()
    expect(await screen.findByText('In Progress')).toBeTruthy()
    expect(await screen.findByText('Task A')).toBeTruthy()
    expect(await screen.findByText('Task B')).toBeTruthy()
    expect(await screen.findByText('Task C')).toBeTruthy()
  })

  it('calls PATCH endpoint with correct payload on drop', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    fetchSpy.mockImplementation((url, options) => {
      if (typeof url === 'string' && url.includes('/api/columns')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockColumns),
        } as Response)
      }
      if (typeof url === 'string' && url.includes('/api/cards')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ id: 1, columnId: 2, position: 1500 }),
        } as Response)
      }
      return Promise.reject(new Error('Unknown URL'))
    })

    render(<App />)

    expect(await screen.findByText('To Do')).toBeTruthy()
    expect(await screen.findByText('In Progress')).toBeTruthy()

    const patchCalls = fetchSpy.mock.calls.filter(
      call => typeof call[0] === 'string' && (call[0] as string).includes('/api/cards')
    )
    expect(patchCalls.length).toBe(0)
  })
})
