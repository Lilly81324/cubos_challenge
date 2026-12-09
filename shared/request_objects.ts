export enum methods {
    M_Post = "post",
    M_Get = "get",
    M_Delete = "delete"
}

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
    method: methods.M_Post,
    date: number
    battery_size: number,
    charge_before: number,
    charge_after: number,
    energy_cost: number,
    charging_speed: number
}

/**
 * Used to request information about all entries from backend
 * Client > Server
 * 
 * Possible responses: serverside error, get_all response
 */
export interface get_all_request {
    method: methods.M_Get,
}

/**
 * Used to Delete an existing entry in the backend
 * Client > Server
 * 
 * id: unique identifying number to specify the entry to delete
 * 
 * Possible responses: No such entry, serverside error, delete_response
 */
export interface delete_request {
    method: methods.M_Delete,
    id: number
}
