import { useState } from 'react'

const WMO_TO_ICON = (code, isDay) => {
  const d = isDay ? 'd' : 'n'
  if (code === 0) return `01${d}`
  if (code <= 2) return `02${d}`
  if (code === 3) return `04${d}`
  if (code <= 48) return `50${d}`
  if (code <= 55) return `09${d}`
  if (code <= 67 || (code >= 80 && code <= 82)) return `10${d}`
  if (code <= 77 || code === 85 || code === 86) return `13${d}`
  return `11${d}`
}

const WMO_LABEL = (code) => {
  if (code === 0) return 'Clear Sky'
  if (code === 1) return 'Mainly Clear'
  if (code === 2) return 'Partly Cloudy'
  if (code === 3) return 'Overcast'
  if (code <= 48) return 'Foggy'
  if (code <= 55) return 'Drizzle'
  if (code <= 65) return 'Rain'
  if (code <= 67) return 'Freezing Rain'
  if (code <= 77) return 'Snow'
  if (code <= 82) return 'Rain Showers'
  if (code <= 86) return 'Snow Showers'
  if (code === 95) return 'Thunderstorm'
  return 'Severe Storm'
}

export function useWeather() {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)

  const fetchWeather = () => {
    return new Promise((resolve, reject) => {
      setError(null)

      if (!navigator.geolocation) {
        const err = 'Geolocation not supported.'
        setError(err)
        reject(err)
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const { latitude: lat, longitude: lon } = pos.coords

            const [forecastRes, geoRes] = await Promise.all([
              fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
                  `&hourly=temperature_2m,apparent_temperature,precipitation_probability,weathercode,windspeed_10m,relativehumidity_2m,is_day` +
                  `&forecast_days=1&timezone=auto`
              ),
              fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
              ),
            ])

            if (!forecastRes.ok) throw new Error('Weather service unavailable.')

            const forecastData = await forecastRes.json()
            const geoData = await geoRes.json()

            const city =
              geoData?.address?.city ||
              geoData?.address?.town ||
              geoData?.address?.village ||
              geoData?.address?.county ||
              'Your Location'
            const country = geoData?.address?.country_code?.toUpperCase() || ''

            const now = new Date()
            const currentHour = now.getHours()

            const times = forecastData.hourly.time
            const startIdx = times.findIndex((t) => {
              const h = new Date(t).getHours()
              return h >= currentHour
            })
            const idx = startIdx >= 0 ? startIdx : 0

            const slots = Array.from({ length: 4 }, (_, i) => {
              const j = idx + i
              const code = forecastData.hourly.weathercode[j]
              const isDay = forecastData.hourly.is_day[j] === 1
              return {
                index: i,
                dt: new Date(times[j]).getTime() / 1000,
                temp: forecastData.hourly.temperature_2m[j],
                feelsLike: forecastData.hourly.apparent_temperature[j],
                humidity: forecastData.hourly.relativehumidity_2m[j],
                description: WMO_LABEL(code),
                icon: WMO_TO_ICON(code, isDay),
                windSpeed: forecastData.hourly.windspeed_10m[j],
                pop: forecastData.hourly.precipitation_probability[j],
              }
            })

            const result = { city, country, current: slots[0].icon, slots }
            setWeather(result)
            resolve(result)
          } catch (err) {
            const msg = err.message || 'Failed to fetch weather.'
            setError(msg)
            reject(msg)
          }
        },
        (err) => {
          const msg =
            err.code === 1
              ? 'Location access denied. Please enable location and try again.'
              : 'Could not get your location.'
          setError(msg)
          reject(msg)
        },
        { timeout: 10000 }
      )
    })
  }

  return { weather, fetchWeather, error, setWeather }
}
