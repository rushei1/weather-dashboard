import { useState, useEffect, useRef } from 'react'
import { searchLocation } from '../services/api'

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debouncedValue
}

export default function LocationSearch({ onLocationChange, onLoadingChange, onErrorChange }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const containerRef = useRef(null)
  const debouncedQuery = useDebounce(query.trim(), 300)

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setResults([])
      setShowResults(false)
      return
    }
    let cancelled = false
    onLoadingChange(true)
    onErrorChange?.(null)
    searchLocation(debouncedQuery)
      .then((data) => {
        if (!cancelled) {
          setResults(Array.isArray(data) ? data : [])
          setShowResults(true)
        }
      })
      .catch((err) => {
        if (!cancelled) onErrorChange?.(err.message)
      })
      .finally(() => {
        if (!cancelled) onLoadingChange(false)
      })
    return () => { cancelled = true }
  }, [debouncedQuery])

  async function handleSearch() {
    if (!query.trim()) return
    if (query.trim().length < 2) return
    onLoadingChange(true)
    onErrorChange?.(null)
    try {
      const data = await searchLocation(query.trim())
      setResults(Array.isArray(data) ? data : [])
      setShowResults(true)
    } catch (err) {
      onErrorChange?.(err.message)
    } finally {
      onLoadingChange(false)
    }
  }

  function handleSelect(result) {
    onErrorChange?.(null)
    const parts = [result.name, result.admin1 !== result.name ? result.admin1 : null, result.country].filter(Boolean)
    const displayName = parts.length > 0 ? parts.join(', ') : result.name
    onLocationChange({ lat: result.latitude, lon: result.longitude, name: displayName })
    setQuery(result.name)
    setShowResults(false)
    setResults([])
  }

  function handleUseMyLocation() {
    onLoadingChange(true)
    onErrorChange(null)
    if (!navigator.geolocation) {
      onErrorChange('Geolocation is not supported')
      onLoadingChange(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onErrorChange?.(null)
        onLocationChange({ lat: pos.coords.latitude, lon: pos.coords.longitude, name: 'Your location' })
        setQuery('')
        setShowResults(false)
        onLoadingChange(false)
      },
      () => {
        onErrorChange('Location access denied')
        onLoadingChange(false)
      }
    )
  }

  return (
    <div className="location-search" ref={containerRef}>
      <input
        type="text"
        placeholder="Search city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleUseMyLocation}>Use my location</button>
      {showResults && debouncedQuery.length >= 2 && (
        <ul className="search-results">
          {results.length > 0 ? (
            results.map((r) => (
              <li key={`${r.latitude}-${r.longitude}`} onClick={() => handleSelect(r)}>
                {r.name}, {r.admin1 || r.country_code}
              </li>
            ))
          ) : (
            <li className="no-results">No cities found</li>
          )}
        </ul>
      )}
    </div>
  )
}
