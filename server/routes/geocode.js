import express from 'express'
import { searchLocation } from '../services/openMeteo.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const { q } = req.query
    if (!q || q.trim().length === 0) {
      return res.status(400).json({ error: 'q (search query) is required' })
    }
    const data = await searchLocation(q.trim())
    res.json(data)
  } catch (err) {
    console.error('Geocode API error:', err.message)
    res.status(500).json({ error: 'Failed to search location' })
  }
})

export default router
