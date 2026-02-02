# Weather & Air Quality Dashboard

A clean, responsive dashboard that displays real-time weather and air quality data for any location using free public APIs.

## Problem Statement

People often need to check both weather conditions and air quality before planning outdoor activities, commutes, or travel. Switching between multiple apps or websites is inconvenient. This dashboard solves that by providing a single view of weather and air quality in one place, with easy location search and geolocation support.

## Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| API | Open-Meteo (Weather + Air Quality + Geocoding) |
| Package Manager | npm |

## Features

- **Weather display** — Current temperature, conditions, humidity, wind speed, feels-like temperature
- **Air quality display** — US AQI index with color-coded levels (Good, Moderate, Unhealthy, etc.), plus PM2.5, PM10, O₃, NO₂
- **Location search** — Search by city name with autocomplete results
- **Geolocation** — "Use my location" button for instant local data
- **Responsive layout** — Works on mobile and desktop
- **Loading and error states** — Clear feedback during data fetch and on failures

## How to Run

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# Install all dependencies (root, client, server)
npm run install:all

# Or install manually:
npm install
cd client && npm install
cd ../server && npm install
```

### Development

```bash
# Run both client and server concurrently
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

### Production Build

```bash
cd client && npm run build
```

Serve the `client/dist` folder with any static file server. The backend must run separately (e.g. `cd server && npm run dev`).

## Screenshots

![Weather & Air Quality Dashboard](screenshots/screenshot.png)

## Folder Structure

```
weather-airquality-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # WeatherCard, AirQualityCard, LocationSearch
│   │   ├── services/       # API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── routes/             # /api/weather, /api/air-quality, /api/geocode
│   ├── services/           # Open-Meteo fetch logic
│   ├── index.js
│   └── package.json
├── package.json            # Root scripts (concurrently)
├── .env.example
├── .gitignore
└── README.md
```