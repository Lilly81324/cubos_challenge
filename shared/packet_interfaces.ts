/**
 * Used to hold information about one session entry
 * 
 * id: unique identifying number to differentiate entries
 * date: amount of seconds between epoch and the time charging started
 * charge_time: amount of seconds that this charging process took
 * total_charge: amount of kwh charged in this session
 * cost: amount of euros that this session cost
 */
export interface entry {
    id: number,
    date: number,
    charge_time: number,
    total_charge: number,
    cost: number
}

/**
 * Need Wrapper object cause JSON has to be an object,
 * and cant JUST be an array :/
 */
export interface entry_list {
    entries: Array<entry>
}

/**
 * Used to hold information for adding a new session entry
 * 
 * date: amount of seconds between epoch and request sent out
 * battery_size: capacity that the charge battery can hold in mwh
 * charge_before: how full the batt was before the charging process in %
 * charge_after: how full the batt is after the charging process in %
 * energy_cost: how many euros one kilowatthour costs
 * charging_speed: how many kilowats are added to the battery (?per hour?) in kw(?/h?)
 */
export interface post_entry {
    date: number
    battery_size: number,
    charge_before: number,
    charge_after: number,
    energy_cost: number,
    charging_speed: number
}


// =============================== Request Objects ================================


/**
 * Used to Post a new entry in the backend
 * Client > Server
 * 
 * date: amount of seconds between epoch and request sent out
 * battery_size: capacity that the charge battery can hold in mwh
 * charge_before: how full the batt was before the charging process in %
 * charge_after: how full the batt is after the charging process in %
 * energy_cost: how many euros one kilowatthour costs
 * charging_speed: how many kilowats are added to the battery (?per hour?) in kw(?/h?)
 * 
 * Possible responses: invalid data, serverside error, get_response
 */
export interface post_request {
    entry: post_entry
}


// =============================== Response Objects ================================


/**
 * Used to return the data for one specific entry
 * Server > Client
 * 
 * entry: the entry to return
 */
export interface get_response {
    entry: entry
}

/**
 * Used to return all the entries stored in the backend
 * Server > Client
 * 
 * entries: list of entries to return
 */
export interface get_all_response {
    entries: Array<entry>
}

/**
 * Used to inform Client deletion was successfull
 * Server > Client
 * 
 * id: deleted entries id
 */
export interface delete_response {
    message: string,
    id: number
}

/**
 * Used to inform Client of a failed Request
 * Server > Client
 * 
 * @member code Http status code representing the issue
 * @member message Will hold more concrete info on what the error is about
 */
export interface error_response {
    code: number,
    message: string,
}
