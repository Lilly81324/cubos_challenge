<!-- This is a page -->
<script lang="ts" setup>
    const { data: response, status, error, refresh } = useFetch('http://localhost:3000/charging-sessions');
    //response.value.entries.forEach((entry) => {console.log(entry)});
    const fun = (() => {console.log("Hello World!")})
</script>

<template>
    <h5>Anyone here?</h5>
    <p v-if="status === 'pending'"">Loading entries</p>
    <p v-else-if="error">Could not load entries</p>
    <EntryList v-on:save="(someone: string) => {console.log(someone)}" v-for="entry in response.entries" :entry="entry" />
    <button @click="refresh()">Refresh</button>
    <button @click="fun()">Fun</button>
</template>