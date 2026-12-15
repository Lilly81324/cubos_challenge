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
export interface postEntryType {
    battery_size: number,
    charge_before: number,
    charge_after: number,
    energy_cost: number,
    charging_speed: number
}