import { ref } from 'vue'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export function useWeather() {
    const current = ref(null)
    const forecast = ref([])
    const loading = ref(false)
    const error = ref(null)

    const fetchWeather = async (city) => {
      if (!city?.trim()) return

      loading.value = true
      error.value = null
      current.value = null
      forecast.value = []

      try {
          const [currentResult, forecastResult] = await Promise.all([
              axios.get('https://api.openweathermap.org/data/2.5/weather', {
                params: { q: city, appid: API_KEY, units: 'metric', lang: 'ru' }
              }),
              axios.get('https://api.openweathermap.org/data/2.5/forecast', {
                params: { q: city, appid: API_KEY, units: 'metric', lang: 'ru' }
              })
            ])

          current.value = currentResult.data;

          const daily = new Map()
          forecastResult.data.list.forEach(item => {
            const date = new Date(item.dt * 1000)
            const dayKey = date.toLocaleDateString('en-CA')
            if (!daily.has(dayKey) && date.getHours() >= 12) daily.set(dayKey, item)
          })
          forecast.value = Array.from(daily.values()).slice(0, 7)
        } catch (err) {
          error.value = 'Город не найден или произошла ошибка.'
          console.error(err)
        } finally {
          loading.value = false
        }
    }
  return { current, forecast, loading, error, fetchWeather  }
}