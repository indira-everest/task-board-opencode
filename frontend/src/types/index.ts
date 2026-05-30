export interface Card {
  id: number
  title: string
  description: string
  position: number
}

export interface Column {
  id: number
  name: string
  position: number
  cards: Card[]
}

export interface BoardData {
  columns: Column[]
}
