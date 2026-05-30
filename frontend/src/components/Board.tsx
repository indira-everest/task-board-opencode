import { useState, useCallback } from 'react'
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
  type KeyboardCoordinateGetter,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { Column } from './Column'
import { updateCardPosition } from '../api/client'
import type { Column as ColumnType, Card as CardType } from '../types'

interface BoardProps {
  initialColumns: ColumnType[]
}

const coordinateGetter: KeyboardCoordinateGetter = (event, { currentCoordinates }) => {
  switch (event.code) {
    case 'ArrowRight':
    case 'ArrowDown':
      return { x: currentCoordinates.x, y: currentCoordinates.y + 60 }
    case 'ArrowLeft':
    case 'ArrowUp':
      return { x: currentCoordinates.x, y: currentCoordinates.y - 60 }
  }
  return undefined
}

export function Board({ initialColumns }: BoardProps) {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
  const [error, setError] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [activeCard, setActiveCard] = useState<CardType | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter,
    })
  )

  function handleDragStart(event: DragStartEvent) {
    const cardId = event.active.id as number
    for (const col of columns) {
      const card = col.cards.find(c => c.id === cardId)
      if (card) {
        setActiveCard(card)
        setAnnouncement(`Picked up card "${card.title}"`)
        return
      }
    }
  }

  function handleDragOver(_event: DragOverEvent) {
    // Visual feedback handled by useDroppable isOver in Column
  }

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveCard(null)

    if (!over) {
      setError('Invalid drop target')
      setTimeout(() => setError(null), 2000)
      return
    }

    const activeId = active.id as number

    const sourceColumn = columns.find(col =>
      col.cards.some(c => c.id === activeId)
    )
    if (!sourceColumn) return

    const overId = over.id as number
    const isOverColumn = typeof over.id === 'string' && (over.id as string).startsWith('column-')

    let targetColumn: ColumnType | undefined
    if (isOverColumn) {
      const columnId = Number((over.id as string).replace('column-', ''))
      targetColumn = columns.find(c => c.id === columnId)
    } else {
      targetColumn = columns.find(col =>
        col.cards.some(c => c.id === overId)
      )
    }
    if (!targetColumn) return

    if (sourceColumn.id === targetColumn.id && !isOverColumn) {
      const oldIndex = sourceColumn.cards.findIndex(c => c.id === activeId)
      const newIndex = sourceColumn.cards.findIndex(c => c.id === overId)
      if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return

      const newCards = arrayMove(sourceColumn.cards, oldIndex, newIndex)
      setColumns(prev =>
        prev.map(col =>
          col.id === sourceColumn.id ? { ...col, cards: newCards } : col
        )
      )

      const card = sourceColumn.cards[oldIndex]
      setAnnouncement(`Moved card "${card.title}" to position ${newIndex + 1} in column "${sourceColumn.name}"`)

      updateCardPosition(activeId, sourceColumn.id, card.position).catch(() => {
        setColumns(initialColumns)
        setError('Failed to persist card position')
      })
    } else {
      const cardIndex = sourceColumn.cards.findIndex(c => c.id === activeId)
      if (cardIndex === -1) return
      const card = sourceColumn.cards[cardIndex]

      let newPosition: number
      if (isOverColumn) {
        newPosition = targetColumn.cards.length > 0
          ? targetColumn.cards[targetColumn.cards.length - 1].position + 1000
          : 1000
      } else {
        const targetCardIndex = targetColumn.cards.findIndex(c => c.id === overId)
        newPosition = targetCardIndex >= 0
          ? targetColumn.cards[targetCardIndex].position
          : 1000
      }

      const newSourceCards = sourceColumn.cards.filter(c => c.id !== activeId)
      const newTargetCards = [...targetColumn.cards]
      const insertAt = isOverColumn
        ? newTargetCards.length
        : (targetColumn.cards.findIndex(c => c.id === overId) >= 0
          ? targetColumn.cards.findIndex(c => c.id === overId)
          : newTargetCards.length)
      newTargetCards.splice(insertAt, 0, { ...card, position: newPosition })

      setColumns(prev =>
        prev.map(col => {
          if (col.id === sourceColumn.id) return { ...col, cards: newSourceCards }
          if (col.id === targetColumn.id) return { ...col, cards: newTargetCards }
          return col
        })
      )

      setAnnouncement(`Moved card "${card.title}" to column "${targetColumn.name}"`)

      updateCardPosition(activeId, targetColumn.id, newPosition).catch(() => {
        setColumns(initialColumns)
        setError('Failed to persist card position')
      })
    }
  }, [columns, initialColumns])

  return (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
      {error && (
        <div className="board-error-toast" role="alert">
          {error}
        </div>
      )}
      <div className="board">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {columns.map(col => (
            <Column key={col.id} column={col} />
          ))}
          <DragOverlay>
            {activeCard ? (
              <div className="card card-dragging">
                <span className="card-drag-handle" aria-hidden="true">⠿</span>
                <span className="card-title">{activeCard.title}</span>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </>
  )
}
