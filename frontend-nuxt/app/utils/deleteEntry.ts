/**
 * Sends out Delete Request for an Entry, and then sends out an event that should reload the entries
 * 
 * @param id id of the Entry to delete
 * @param emitReload function to emit event to parent that should reload entries
 */
export default async function deleteEntry(
    id: number, 
    emitReload: () => void,
    emitDelFail: () => void
) {
    const { data: response, status, error, refresh } = await useFetch(`http://localhost:3000/charging-sessions/:${id}`, {method: 'DELETE'});
    if (status.value == "success" && !error.value)
        emitReload();
    else {
        emitDelFail();
    }

}