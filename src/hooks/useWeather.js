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

            const [forecastRes, geoRes, aqiRes] = await Promise.all([
              fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
                `&hourly=temperature_2m,apparent_temperature,precipitation_probability,weathercode,windspeed_10m,relativehumidity_2m,is_day` +
                `&forecast_days=2&timezone=auto`
              ),
              fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`),
              fetch(
                `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
                `&hourly=us_aqi&timezone=auto&forecast_days=1`
              ),
            ])

            if (!forecastRes.ok) throw new Error('Weather service unavailable.')

            const data = await forecastRes.json()
            const geo = await geoRes.json()
            const aqiData = aqiRes.ok ? await aqiRes.json() : null

            const city = geo?.address?.city || geo?.address?.town || geo?.address?.village || geo?.address?.county || 'Your Location'
            const country = geo?.address?.country_code?.toUpperCase() || ''

            const now = new Date()
            const currentHour = now.getHours()
            const times = data.hourly.time
            const startIdx = Math.max(0, times.findIndex(t => new Date(t).getHours() >= currentHour))

            // Grab next 4 hours — forecast_days=2 gives 48 entries so no out-of-bounds
            const slots = Array.from({ length: 4 }, (_, i) => {
              const j = startIdx + i
              const code = data.hourly.weathercode[j] ?? 0
              const isDay = data.hourly.is_day[j] === 1
              return {
                icon: WMO_TO_ICON(code, isDay),
                temp: data.hourly.temperature_2m[j] ?? null,
                feelsLike: data.hourly.apparent_temperature[j] ?? null,
                humidity: data.hourly.relativehumidity_2m[j] ?? 0,
                windSpeed: data.hourly.windspeed_10m[j] ?? 0,
                pop: data.hourly.precipitation_probability[j] ?? 0,
              }
            })

            // Pick the most severe condition in the next 2-3 hours (slots 1–3)
            const upcoming = slots.slice(1, 4)
            const dominant = upcoming.reduce((best, slot) => {
              const sev = SEVERITY[slot.icon.slice(0, 2)] ?? 0
              const bestSev = SEVERITY[best.icon.slice(0, 2)] ?? 0
              return sev > bestSev ? slot : best
            }, upcoming[0])

            // Average temp over next 3 hours (filter nulls)
            const validTemps = upcoming.map(s => s.temp).filter(v => v !== null)
            const validFeels = upcoming.map(s => s.feelsLike).filter(v => v !== null)
            const avgTemp = validTemps.length ? Math.round(validTemps.reduce((a, b) => a + b, 0) / validTemps.length) : null
            const avgFeels = validFeels.length ? Math.round(validFeels.reduce((a, b) => a + b, 0) / validFeels.length) : null
            const maxPop = Math.max(...upcoming.map(s => s.pop))
            const avgWind = Math.round(upcoming.reduce((s, sl) => s + sl.windSpeed, 0) / upcoming.length)

            // AQI — current hour value
            let aqi = null
            if (aqiData?.hourly?.us_aqi) {
              const aqiHour = aqiData.hourly.us_aqi[startIdx] ?? aqiData.hourly.us_aqi[0]
              if (aqiHour !== null && !isNaN(aqiHour)) aqi = Math.round(aqiHour)
            }

            const result = {
              city, country,
              icon: dominant.icon,
              temp: avgTemp,
              feelsLike: avgFeels,
              humidity: dominant.humidity,
              windSpeed: avgWind,
              pop: maxPop,
              aqi,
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
