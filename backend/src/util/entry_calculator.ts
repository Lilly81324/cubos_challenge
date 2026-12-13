import { post_entry, entry } from './packet_interfaces'
import { newIdGenerator } from '../main'

/**
 * Creates Object for database from user given data
 * 
 * For Print Debugging use:
 * console.log(`Received: ${JSON.stringify(post, null, 2)}, created (${JSON.stringify(entry, null, 2)})`);
*/
export function entry_calculator(post: post_entry): entry {
    const charge_diff = (post.charge_after - post.charge_before) / 100;
    const total_charge = charge_diff * post.battery_size;
    const entry = {
        id: newIdGenerator(),
        date: Date.now() / 1000,
        charge_time: post.charging_speed == 0 ? 0 : total_charge / post.charging_speed,
        total_charge: total_charge,
        cost: total_charge == 0 ? 0 : post.energy_cost * total_charge,
    }
    return (entry);
}