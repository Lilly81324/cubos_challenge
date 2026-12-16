
<script setup lang="ts">
    defineProps<{descriptor: string, value: number, unit: string}>()
    const emit = defineEmits<{save: [message: string]}>()
</script>

<template>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr; grid-column-gap: 5px; overflow: auto">
        <div>{{ descriptor }}</div>
        <div style="text-align: right">{{ value }}</div>
        <div>{{ unit }}</div>
    </div>
</template>