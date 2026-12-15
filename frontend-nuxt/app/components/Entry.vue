
<script setup lang="ts">
    defineProps<{entry: {id: number; date: number; charge_time: number; total_charge: number; cost: number}}>()
    function gibDate(seconds) {
        const timestring = `${
        (
            new Date(seconds * 1000)
        ).toLocaleString('de-DE', {
            timezone: 'Europe/Berlin'})
        }`
        return (timestring)
    }
    const nothing = "";
    const idText = "ID:";
    const dateDec = "Datum:";
    const dateUnit = "s seit Epoch"
    const chargeTimeDesc = "Ladedauer:";
    const chargeTimeUnit = "Stunden";
    const totalChargeDesc = "Geladen:";
    const totalChargeUnit = "kwh";
    const costDesc = "Kosten:";
    const costUnit = "Euro";

    // Define emit function to be emitting an array of events, here just one
    const emit = defineEmits(['reloadEntries', 'deleteRequestFailed']);
    // Define function for emitting event, again?
    // What is the point of this repetition?
    const emitReloadEntries = () => {
        emit('reloadEntries');
    }
    const emitDeleteFailed = () => {
        emit('deleteRequestFailed');
    }
</script>

<template>
    <div style="background-color: rgb(4, 44, 27)">
        <div class="card" style="display: grid; grid-template-rows: repeat(5, 1fr); grid-column-gap: 010px; grid-row-gap: 10px; overflow: auto">
            <p style="text-align: right">#{{ entry.id }}</p>
            <p style="text-align: center">{{ gibDate(entry.date) }}</p>
            <EntryLine :descriptor="chargeTimeDesc" :value="entry.charge_time" :unit="chargeTimeUnit" />
            <EntryLine :descriptor="totalChargeDesc" :value="entry.total_charge" :unit="totalChargeUnit" />
            <EntryLine :descriptor="costDesc" :value="entry.id" :unit="costUnit" />
        </div>
        <button @click="deleteEntry(entry.id, emitReloadEntries, emitDeleteFailed)">Löschen</button>
    </div>
</template>