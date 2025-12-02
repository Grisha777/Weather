# Приложение погоды

### В данном репозитории представлен Pet-проект "Погода"

Технологии: HTML5, Tailwind CSS, TypeScript, Vue, Vite, публичное API (https://api.openweathermap.org/data/2.5/weather)

Реализовано:
1) Отбражение данных в выбранном городе с публичного API в виде карточки
2) Прогноз погоды на неделю вперёд

![Фото1](./src/assets/Weather.png)

Пример кода запроса данных
```JavaScript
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
```