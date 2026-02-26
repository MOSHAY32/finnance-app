import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Placeholder route for transactions list
app.get('/api/transactions', (_req, res) => {
  res.json({
    items: [],
    summary: {
      month: null,
      income: 0,
      expenses: 0,
      balance: 0,
    },
  })
})

app.listen(PORT, () => {
  console.log(`Budget backend listening on port ${PORT}`)
})

