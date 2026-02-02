const API_BASE = '/api'

export async function fetchWeather(lat, lon) {
  const res = await fetch(`${API_BASE}/weather?lat=${lat}&lon=${lon}`)
  if (!res.ok) throw new Error('Failed to fetch weather')
  return res.json()
}

export async function fetchAirQuality(lat, lon) {
  const res = await fetch(`${API_BASE}/air-quality?lat=${lat}&lon=${lon}`)
  if (!res.ok) throw new Error('Failed to fetch air quality')
  return res.json()
}

export async function searchLocation(query) {
  const res = await fetch(`${API_BASE}/geocode?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Failed to search location')
  return res.json()
}
