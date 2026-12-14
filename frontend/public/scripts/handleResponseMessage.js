/**
 * Writes out a message in the console and website based on the response code
 * @returns true if Response is NOT positive feedback
 */
export function handleResponseMessage(response) {
    let message = "";
    let error = true;
    if (response.code != undefined) {
        message = response.message;
        if (message == undefined)
            message = `Fehler ${response.status}: Antwort konnte nicht geparset werden`
    }
    else {
        error = false;
        if (response.id != undefined)
            message = `Eintrag #${response.id} wurde gelöscht.`;
        else if (response.entry != undefined)
            message = `Eintrag \n${JSON.stringify(response.entry, null, 2)} erfolgreich hochgeladen.`
        else
            return false;
    }
    console.log(message);
    document.getElementById("ResponseField").innerHTML = message;
    return error;
}

/**
 * 
 * if Valid
 * -> all good
 * else if try to parse
 * -> print message
 * catch not parsing 
 * -> print feed
 * 
 * 
 */