interface entryReturnObj {
    entries: undefined | Array<entryType>,
    refresh: () => void
}

/**
 * Sends GET Request to get entries from backend
 * 
 * @returns json wrapper object containing entries, or undefined if fetching failed
 */
export default async function getEntries(): entryReturnObj  {
    const { data: response, status, error, refresh } = await useFetch('http://localhost:3000/charging-sessions');
    const returnObj: entryReturnObj = {
        entries: undefined,
        refresh: refresh,
    }
    if (status.value == "success" && error.value == undefined) 
        returnObj.entries = response.value.entries;
    return returnObj;
}
