import express from 'express'
import cors from 'cors'
import weatherRoutes from './routes/weather.js'
import airQualityRoutes from './routes/airQuality.js'
import geocodeRoutes from './routes/geocode.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/weather', weatherRoutes)
app.use('/api/air-quality', airQualityRoutes)
app.use('/api/geocode', geocodeRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
