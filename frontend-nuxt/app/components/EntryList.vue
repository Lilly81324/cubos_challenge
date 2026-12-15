<!-- This is a Component, an element you can use on your pages-->
<!-- A Prop is received from parent

defineProps<{ varName: varType }>()
receives a variable with the name varName and of type varType that is usable in this component

use {{ varName}} to specify the contents of the variable

const emitFunctionName = defineEmits<{eventName: [varName: varType]}>()


 --> 
<!-- An Event is sent back to parent-->
<script setup lang="ts">
    const { data: response, status, error, refresh } = await useFetch('http://localhost:3000/charging-sessions');
</script>

<template>
    <div v-if="(status == 'success')" style="display: grid; grid-template-columns: repeat(5, 1fr); grid-column-gap: 010px; grid-row-gap: 10px; overflow: auto"">
        <Entry  v-for="entry in response.entries" :entry="entry" />
    </div>
    <p v-else-if="(error)">"Error while getting Entries"</p>
    <button @click="refresh()">Refresh</button>
    <button @click="printResponse()">Print Response</button>
</template>