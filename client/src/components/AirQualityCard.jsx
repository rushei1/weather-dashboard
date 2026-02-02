import { useState, useEffect } from 'react'
import { fetchAirQuality } from '../services/api'

const AQI_LABELS = {
  1: { label: 'Good', color: '#22c55e' },
  2: { label: 'Moderate', color: '#eab308' },
  3: { label: 'Unhealthy for sensitive', color: '#f97316' },
  4: { label: 'Unhealthy', color: '#ef4444' },
  5: { label: 'Very unhealthy', color: '#a855f7' },
  6: { label: 'Hazardous', color: '#7c2d12' },
}

function getAQILevel(aqi) {
  if (aqi <= 50) return 1
  if (aqi <= 100) return 2
  if (aqi <= 150) return 3
  if (aqi <= 200) return 4
  if (aqi <= 300) return 5
  return 6
}

export default function AirQualityCard({ location, loading: externalLoading, error: externalError }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!location) return
    setLoading(true)
    setError(null)
    fetchAirQuality(location.lat, location.lon)
      .then(setData)
      .then(() => setLoading(false))
      .catch((err) => {
        setError(err.message)
        setData(null)
        setLoading(false)
      })
  }, [location?.lat, location?.lon])

  const showLoading = loading || externalLoading
  const showError = error || externalError

  if (showLoading && !data) return <div className="card air-quality-card loading">Loading...</div>
  if (showError && !data) return <div className="card air-quality-card error">{showError}</div>
  if (!data) return <div className="card air-quality-card">No data</div>

  const c = data.current
  const aqi = c.us_aqi ?? 0
  const level = getAQILevel(aqi)
  const { label, color } = AQI_LABELS[level] || AQI_LABELS[1]

  return (
    <div className="card air-quality-card">
      <h2>Air Quality</h2>
      <div className="aqi" style={{ color }}>
        <span className="aqi-value">{aqi}</span>
        <span className="aqi-label">{label}</span>
      </div>
      <div className="pollutants">
        <span>PM2.5: {c.pm2_5 ?? '—'} µg/m³</span>
        <span>PM10: {c.pm10 ?? '—'} µg/m³</span>
        <span>O₃: {c.ozone ?? '—'} µg/m³</span>
        <span>NO₂: {c.nitrogen_dioxide ?? '—'} µg/m³</span>
      </div>
    </div>
  )
}
