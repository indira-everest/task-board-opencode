import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface CardProps {
  id: number
  title: string
}

export function Card({ id, title }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition ?? 'transform 200ms ease',
    opacity: isDragging ? 0.4 : 1,
    boxShadow: isDragging
      ? '0 8px 24px rgba(0,0,0,0.15)'
      : '0 1px 3px rgba(0,0,0,0.1)',
    scale: isDragging ? '1.02' : '1',
    zIndex: isDragging ? 100 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="card"
      aria-label={`Card: ${title}. Press space or enter to start dragging.`}
      {...attributes}
      {...listeners}
    >
      <span className="card-drag-handle" aria-hidden="true">⠿</span>
      <span className="card-title">{title}</span>
    </div>
  )
}
