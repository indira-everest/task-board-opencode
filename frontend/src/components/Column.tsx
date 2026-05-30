import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Card } from './Card'
import type { Column as ColumnType } from '../types'

interface ColumnProps {
  column: ColumnType
}

export function Column({ column }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: `column-${column.id}` })

  const columnStyle = {
    outline: isOver ? '2px dashed #6366f1' : 'none',
    outlineOffset: '-2px',
    backgroundColor: isOver ? '#e0e7ff' : undefined,
    transition: 'background-color 200ms ease, outline 200ms ease',
  }

  return (
    <div className="column" style={columnStyle}>
      <h2 className="column-header">{column.name}</h2>
      <SortableContext
        items={column.cards.map(c => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="column-cards">
          {column.cards.length === 0 && isOver && (
            <div className="column-empty-hint">Drop card here</div>
          )}
          {column.cards.map(card => (
            <Card key={card.id} id={card.id} title={card.title} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}
