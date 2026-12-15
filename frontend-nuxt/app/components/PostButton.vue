<!-- This is a Component, an element you can use on your pages-->
<!-- A Prop is received from parent

defineProps<{ varName: varType }>()
receives a variable with the name varName and of type varType that is usable in this component

use {{ varName}} to specify the contents of the variable

const emitFunctionName = defineEmits<{eventName: [varName: varType]}>()


 --> 
<!-- An Event is sent back to parent-->
<script setup lang="ts">
const props = defineProps<{entry: {id: number; date: number; charge_time: number; total_charge: number; cost: number}}>()
const emit = defineEmits<{save: [message: string]}>()
</script>

<template>
    <article class="card">
        <p>{{ entry.id }}</p>
        <p>{{ entry.date }}</p>
        <p>{{ entry.charge_time }}</p>
        <p>{{ entry.total_charge }}</p>
        <p>{{ entry.cost }}</p>
        <button @click="console.log('leel')">Save</button>
    </article>
</template>