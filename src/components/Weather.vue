<script setup>
  import { computed } from 'vue'

  const props = defineProps({
    data: { type: Object, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    isForecast: { type: Boolean, default: false }
  })

  const displayDate = computed(() => {
    const date = new Date(props.data.dt * 1000)
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })
  })

  const windSpeed = computed(() => {
    const speed = props.data.wind?.speed
    return speed ? (speed * 3.6).toFixed(0) : '–'
  })
</script>

<template>
  <div class="bg-white/20 backdrop-blur-sm rounded-3xl p-6 text-center shadow-xl">
    <div class="text-2xl font-semibold mb-1">{{ data.name }}, {{ data.sys.country }}</div>

    <div class="text-lg opacity-90 mb-2">{{ displayDate }}</div>

    <div class="text-6xl font-bold my-2">{{ Math.round(data.main.temp) }}°С</div>
    <div class="text-xl capitalize mb-3">{{ data.weather[0].description }}</div>
    
    <img v-if="data.weather[0].icon"
      :src="`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`"
      :alt="data.weather[0].description" class="w-24 h-24 mx-auto"/>
    
    <div v-if="!isForecast" class="mt-3 text-lg">
      Ощущается как {{ Math.round(data.main.feels_like) }}°С
    </div>
    
    <div class="mt-2 opacity-90">
      Влажность: {{ data.main.humidity }}% - Ветер: {{ windSpeed }} км/ч
    </div>
  </div>
</template>