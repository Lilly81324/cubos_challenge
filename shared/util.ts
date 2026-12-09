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
