import { useState } from 'react'
import WeatherCard from './components/WeatherCard'
import AirQualityCard from './components/AirQualityCard'
import LocationSearch from './components/LocationSearch'

function App() {
  const [location, setLocation] = useState({ lat: 28.6139, lon: 77.209, name: 'New Delhi' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  return (
    <div className="app">
      <header className="header">
        <h1>Weather & Air Quality</h1>
        {location.name && <p className="city-name">{location.name}</p>}
        <LocationSearch
          onLocationChange={setLocation}
          onLoadingChange={setLoading}
          onErrorChange={setError}
        />
        {error && <p className="global-error">{error}</p>}
      </header>
      <main className="dashboard">
        <WeatherCard location={location} loading={loading} error={error} />
        <AirQualityCard location={location} loading={loading} error={error} />
      </main>
    </div>
  )
}

export default App
