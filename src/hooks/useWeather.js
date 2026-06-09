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

const SEVERITY = { '11': 7, '13': 6, '10': 5, '09': 4, '50': 3, '04': 2, '03': 1, '02': 0, '01': 0 }

export function useWeather() {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)

  const fetchWeather = () => {
    return new Promise((resolve, reject) => {
      setError(null)
      if (!navigator.geolocation) { reject('Geolocation not supported.'); return }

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
              fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`),
            ])

            if (!forecastRes.ok) throw new Error('Weather service unavailable.')

            const data = await forecastRes.json()
            const geo = await geoRes.json()

            const city = geo?.address?.city || geo?.address?.town || geo?.address?.village || geo?.address?.county || 'Your Location'
            const country = geo?.address?.country_code?.toUpperCase() || ''

            const now = new Date()
            const currentHour = now.getHours()
            const times = data.hourly.time
            const startIdx = Math.max(0, times.findIndex(t => new Date(t).getHours() >= currentHour))

            // Grab next 3 hours after current
            const slots = Array.from({ length: 4 }, (_, i) => {
              const j = startIdx + i
              const code = data.hourly.weathercode[j]
              const isDay = data.hourly.is_day[j] === 1
              return {
                icon: WMO_TO_ICON(code, isDay),
                temp: data.hourly.temperature_2m[j],
                feelsLike: data.hourly.apparent_temperature[j],
                humidity: data.hourly.relativehumidity_2m[j],
                windSpeed: data.hourly.windspeed_10m[j],
                pop: data.hourly.precipitation_probability[j],
              }
            })

            // Pick the most severe condition in the next 2-3 hours (slots 1–3)
            const upcoming = slots.slice(1, 4)
            const dominant = upcoming.reduce((best, slot) => {
              const sev = SEVERITY[slot.icon.slice(0, 2)] ?? 0
              const bestSev = SEVERITY[best.icon.slice(0, 2)] ?? 0
              return sev > bestSev ? slot : best
            }, upcoming[0])

            // Average temp over next 3 hours
            const avgTemp = Math.round(upcoming.reduce((s, sl) => s + sl.temp, 0) / upcoming.length)
            const avgFeels = Math.round(upcoming.reduce((s, sl) => s + sl.feelsLike, 0) / upcoming.length)
            const maxPop = Math.max(...upcoming.map(s => s.pop))
            const avgWind = Math.round(upcoming.reduce((s, sl) => s + sl.windSpeed, 0) / upcoming.length)

            const result = {
              city, country,
              icon: dominant.icon,
              temp: avgTemp,
              feelsLike: avgFeels,
              humidity: dominant.humidity,
              windSpeed: avgWind,
              pop: maxPop,
            }

            setWeather(result)
            resolve(result)
          } catch (err) {
            const msg = err.message || 'Failed to fetch weather.'
            setError(msg); reject(msg)
          }
        },
        (err) => {
          const msg = err.code === 1 ? 'Location access denied. Please enable it and try again.' : 'Could not get your location.'
          setError(msg); reject(msg)
        },
        { timeout: 10000 }
      )
    })
  }

  return { weather, fetchWeather, error, setWeather }
}
