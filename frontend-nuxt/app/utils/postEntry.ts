/**
 * Sends out Post Request for an Entry, and then sends out an event that should reload the entries
 * 
 * @param entry object containing the data to post
 * @param emitReload function to emit event to parent that should reload entries
 * @param emitPostFail function to emit event that Posting doesnt work
 */
export default async function postEntry(
    entry: postEntryType,
    emitReload: () => void,
    emitPostFail: () => void
) {
    const options = {
        method: 'POST',
        body: JSON.stringify(entry)
    };
    const { data, status, error } = await useFetch("http://localhost:3000/charging-sessions", options);
    if (status.value == "success" && !error.value)
        emitReload();
    else {
        emitPostFail();
    }

}