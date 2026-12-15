<!-- This is a Component, an element you can use on your pages-->
<!-- A Prop is received from parent

defineProps<{ varName: varType }>()
receives a variable with the name varName and of type varType that is usable in this component

use {{ varName}} to specify the contents of the variable

const emitFunctionName = defineEmits<{eventName: [varName: varType]}>()


 --> 
<!-- An Event is sent back to parent-->
<script setup lang="ts">
    // Hardcoded for now because I dont have enough time to learn Forms :c
    const entry: postEntryType = {
        entry: {
            battery_size: 2500,
            charge_before: 40,
            charge_after: 60,
            energy_cost: 0.3,
            charging_speed: 300
        }
    };

    const emit = defineEmits(['reloadEntries', 'postRequestFailed']);

    const emitReloadEntries = () => {
        emit('reloadEntries');
    };

    const postRequestFailed = () => {
        emit('postRequestFailed');
    };
    
</script>

<template>
    <button stlye="margin: 2%" @click="postEntry(entry, emitReloadEntries, postRequestFailed)">
        Beispiel-Eintrag hochladen 
        (funktioniert nur einmal pro Seite)
    </button>
</template>