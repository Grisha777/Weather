<script setup>
    defineProps({ message: String })
</script>

<template>
    <div class="bg-red-500/90 text-white px-4 py-3 rounded-lg text-center">
        {{ message }}
    </div>
</template>