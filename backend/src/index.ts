import express from 'express'
import cors from 'cors'
import columnsRouter from './routes/columns.js'
import cardsRouter from './routes/cards.js'

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(cors())
app.use(express.json())

app.use('/api', columnsRouter)
app.use('/api', cardsRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

export default app
