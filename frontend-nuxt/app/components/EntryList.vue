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
    /*
    const getEntryReturnObj: {
        entries: undefined | Array<entryType>,
        refresh: () => void
    } = getEntries();
    const entries = getEntryReturnObj.entries;
    const refresh = getEntryReturnObj.refresh;*/
    function postRequestFailed() {
        alert("Der Server konnte den Eintrag nicht hochladen");
    }
    function deleteRequestFailed() {
        alert("Der Server konnte den Eintrag nicht löschen");
    }
</script>

<template>
    <div v-if="(status == 'success')" style="display: grid; grid-template-columns: repeat(5, 1fr); grid-column-gap: 010px; grid-row-gap: 10px; overflow: auto"">
        <Entry  @reloadEntries="refresh()" @deleteRequestFailed="deleteRequestFailed()" v-for="entry in response.entries" :entry="entry" />
    </div>
    <p v-else-if="(error)">"Fehler beim Laden der Einträge"</p>
    <button @click="refresh()">Refresh</button>
    <PostButton @reloadEntries="refresh()" @postRequestFailed="postRequestFailed()" />
</template>