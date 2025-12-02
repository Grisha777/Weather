<script setup>
    import { ref, watch } from 'vue'

    const props = defineProps({
        modelValue: String,
        placeholder: String,
        loading: Boolean
    })
    
    const emit = defineEmits(['update:modelValue', 'search'])
    const request = ref(props.modelValue)
    watch(request, (val) => emit('update:modelValue', val))
    
    const onSubmit = () => { if (request.value.trim()) emit('search') }
</script>

<template>
    <div class="flex justify-center w-full">
      <form @submit.prevent="onSubmit" class="flex gap-2 max-w-lg w-full">
        <input v-model="request" type="text" :placeholder="placeholder"
          class="flex-1 px-4 py-3 border rounded-full shadow-md focus:outline-none focus:ring-2"/>
        <button type="submit" :disabled="loading"
          class="bg-black text-white font-medium px-6 py-3 rounded-[10px] 
          border border-transparent transition-colors hover:border-white cursor-pointer">
          {{ loading ? 'Поиск...' : 'Найти' }}
        </button>
      </form>
    </div>
</template>