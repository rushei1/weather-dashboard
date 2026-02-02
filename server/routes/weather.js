import express from 'express'
import { fetchWeather } from '../services/openMeteo.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const { lat, lon } = req.query
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon query parameters are required' })
    }
    const data = await fetchWeather(parseFloat(lat), parseFloat(lon))
    res.json(data)
  } catch (err) {
    console.error('Weather API error:', err.message)
    res.status(500).json({ error: 'Failed to fetch weather data' })
  }
})

export default router
