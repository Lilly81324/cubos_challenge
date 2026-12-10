import { entry } from './util'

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
 * Used to inform Client of a post request with malformed data
 * Error Code 400
 * Server > Client
 * 
 * message: potentially empty string, will hold more concrete info on which field was wrong
 */
export interface invalid_data_response {
    message: string,
}

/**
 * Used to inform Client that the entry with the given id does not exist
 * Error Code 404
 * Server > Client
 * 
 * missing_id: the id that does not exist
 */
export interface missing_entry_response {
    missing_id: number
}

/**
 * Used to inform Client that the server is having issues
 * Error Code 500
 * Server > Client
 * 
 * message: potentially empty string, will hold more concrete info on whats wrong
 */
export interface server_error_response {
    message: string
}
