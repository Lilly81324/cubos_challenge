<!-- This is a page -->
<script lang="ts" setup>
    const emit = defineEmits<{save: [message: string]}>()
</script>

<template>
    <h5>Anyone here?</h5>
    <p v-if="status === 'pending'"">Loading entries</p>
    <p v-else-if="error">Could not load entries</p>
    <EntryList/>
</template>