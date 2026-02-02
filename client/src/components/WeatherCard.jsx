import { useState, useEffect } from 'react'
import { fetchWeather } from '../services/api'

const WEATHER_CODES = {
  0: 'Clear',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Snow',
  75: 'Heavy snow',
  80: 'Slight rain showers',
  81: 'Rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail',
}

export default function WeatherCard({ location, loading: externalLoading, error: externalError }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!location) return
    setLoading(true)
    setError(null)
    fetchWeather(location.lat, location.lon)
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

  if (showLoading && !data) return <div className="card weather-card loading">Loading...</div>
  if (showError && !data) return <div className="card weather-card error">{showError}</div>
  if (!data) return <div className="card weather-card">No data</div>

  const c = data.current
  const desc = WEATHER_CODES[c.weather_code] || 'Unknown'

  return (
    <div className="card weather-card">
      <h2>Weather</h2>
      <div className="temp">{c.temperature_2m}{data.current_units?.temperature_2m || '°C'}</div>
      <div className="desc">{desc}</div>
      <div className="details">
        <span>Feels like {c.apparent_temperature}{data.current_units?.temperature_2m || '°C'}</span>
        <span>Humidity {c.relative_humidity_2m}%</span>
        <span>Wind {c.wind_speed_10m} {data.current_units?.wind_speed_10m || 'km/h'}</span>
      </div>
    </div>
  )
}
