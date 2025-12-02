<script setup>
  import { ref, computed, onMounted } from 'vue'
  import { useWeather } from './useWeather'
  import Search from './components/Search.vue'
  import ErrorMessage from './components/error.vue'
  import Weather from './components/Weather.vue'

  const cityCurrent = ref('Moscow')
  const selectedForecastDay = ref(null)

  const { current, forecast, loading, error, fetchWeather } = useWeather()

  const handleSearch = () => {
    selectedForecastDay.value = null
    fetchWeather(cityCurrent.value)
  }

  onMounted(() => {
    fetchWeather(cityCurrent.value)
  })

  const displayWeather = computed(() => { return selectedForecastDay.value || current.value })
  const isForecast = computed(() => !!selectedForecastDay.value)

  const selectForecastDay = day =>  selectedForecastDay.value = day
  const selectCurrentWeather = () => selectedForecastDay.value = null

  const city = computed(() => current.value?.name || '')
  const country = computed(() => current.value?.sys?.country || '')

  const formatDate = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    })
  }
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-400 to-blue-700 text-white p-4">
    <div class="max-w-4xl mx-auto pt-8">
      <h1 class="text-5xl font-bold  text-center mb-8">Погода</h1>

      <Search v-model="cityCurrent" :loading="loading" @search="handleSearch" placeholder="Например: Питер, Paris, Tokyo..."/>

      <div v-if="error" class="mt-6">
        <ErrorMessage :message="error"/>
      </div>

      <div v-else-if="displayWeather" class="mt-8 space-y-10">
        <Weather :data="displayWeather" :city-name="city" :country="country" :is-forecast="isForecast"/>

        <div>
          <h2 class="text-2xl font-semibold text-center mb-4">Прогноз на неделю</h2>
          <div class="flex justify-center">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 w-full max-w-2xl md:max-w-full">
              <div @click="selectCurrentWeather"
                class="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center cursor-pointer hover:bg-white/25 transition"
                :class="{ 'ring-2 ring-white/60': !isForecast }">

                <div class="text-sm font-medium mb-1">Сегодня</div>
                <div class="text-xs opacity-80 mb-1">
                  {{ formatDate(current?.dt) }}
                </div>

                <img v-if="current?.weather?.[0]?.icon"
                  :src="`https://openweathermap.org/img/wn/${current.weather[0].icon}.png`" class="w-10 h-10 mx-auto"/>
                <div class="font-bold mt-1">{{ current ? Math.round(current.main.temp) : '–' }}°С</div>
              </div>

              <div v-for="(day, i) in forecast" :key="i" @click="() => selectForecastDay(day)"
                class="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center cursor-pointer hover:bg-white/25 transition"
                :class="{ 'ring-2 ring-white/60': isForecast && selectedForecastDay?.dt === day.dt }">

                <div class="text-sm font-medium mb-1 capitalize">
                  {{ new Date(day.dt * 1000).toLocaleDateString('ru-RU', { weekday: 'short' }) }}
                </div>
                <div class="text-xs opacity-80 mb-1">
                  {{ formatDate(day.dt) }}
                </div>

                <img :src="`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`" class="w-10 h-10 mx-auto"/>
                <div class="font-bold mt-1">{{ Math.round(day.main.temp_max) }}°С</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>