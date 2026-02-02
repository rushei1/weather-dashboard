const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'

export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature',
    timezone: 'auto',
  })
  const res = await fetch(`${WEATHER_URL}?${params}`)
  if (!res.ok) throw new Error('Weather API request failed')
  return res.json()
}

export async function fetchAirQuality(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    hourly: 'us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide',
    forecast_days: 1,
  })
  const url = `${AIR_QUALITY_URL}?${params}`
  const res = await fetch(url)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Air quality API failed: ${res.status} ${text.slice(0, 100)}`)
  }
  const data = await res.json()
  const h = data.hourly
  if (!h?.time?.length) throw new Error('Invalid air quality response')
  const idx = h.time.length - 1
  return {
    ...data,
    current: {
      time: h.time[idx],
      us_aqi: h.us_aqi?.[idx],
      pm2_5: h.pm2_5?.[idx],
      pm10: h.pm10?.[idx],
      ozone: h.ozone?.[idx],
      nitrogen_dioxide: h.nitrogen_dioxide?.[idx],
    },
  }
}

export async function searchLocation(query) {
  const params = new URLSearchParams({
    name: query,
    count: 5,
    language: 'en',
    format: 'json',
  })
  const res = await fetch(`${GEOCODE_URL}?${params}`)
  if (!res.ok) throw new Error('Geocode API request failed')
  const data = await res.json()
  return data.results || []
}
