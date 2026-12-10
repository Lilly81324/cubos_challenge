import { post_entry, entry } from '../communication/util'
import { newIdGenerator } from '../index'


/**
 * Used to hold information about one session entry
 * 
 * id: unique identifying number to differentiate entries
 * date: amount of seconds between epoch and the time charging started
 * charge_time: amount of seconds that this charging process took
 * total_charge: amount of kwh charged in this session
 * cost: amount of euros that this session cost
export interface entry {
    id: number,
    date: number,
    charge_time: number,
    total_charge: number,
    cost: number
}

 * Used to hold information for adding a new session entry
 * 
 * date: amount of seconds between epoch and request sent out
 * battery_size: capacity that the charge battery can hold in mwh
 * charge_before: how full the batt was before the charging process in %
 * charge_after: how full the batt is after the charging process in %
 * energy_cost: how many euros one kilowatthour costs
 * charging_speed: how many kilowats are added to the battery (?per hour?) in kw(?/h?)
export interface post_entry {
    date: number
    battery_size: number,
    charge_before: number,
    charge_after: number,
    energy_cost: number,
    charging_speed: number
}
 */


export function entry_calculator(post: post_entry): entry {
    const charge_diff = (post.charge_after - post.charge_before) / 100;
    const total_charge = charge_diff * post.battery_size
    const entry = {
        id: newIdGenerator(),
        date: Date.now() / 1000,
        charge_time: total_charge / post.charging_speed,
        total_charge: total_charge,
        cost: total_charge == 0 ? 0 : post.energy_cost * total_charge,
    }
    return (entry);
}