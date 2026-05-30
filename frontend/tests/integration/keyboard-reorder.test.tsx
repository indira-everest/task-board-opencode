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

describe('Keyboard accessibility', () => {
  it('renders cards with button role and keyboard navigation attributes', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    const taskA = await screen.findByText('Task A')
    expect(taskA.closest('[role="button"]')).toBeTruthy()
    expect(taskA.closest('[tabindex="0"]')).toBeTruthy()
  })

  it('has aria-live region for announcements', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    await screen.findByText('To Do')
    const liveRegion = document.querySelector('[aria-live="polite"]')
    expect(liveRegion).toBeTruthy()
  })

  it('renders all columns accessible via keyboard', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockColumns),
    } as Response)

    render(<App />)

    expect(await screen.findByText('To Do')).toBeTruthy()
    expect(await screen.findByText('In Progress')).toBeTruthy()
  })
})
