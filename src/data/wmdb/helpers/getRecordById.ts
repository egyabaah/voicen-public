import { Model } from "@nozbe/watermelondb";
import { TableNames } from "../enums/TableNames";
import { database } from "../database";

/**
 * Fetches a record with given id from a specific table.
 * 
 * @param tableName - The name of the table to fetch records from.
 * @param id - Id of record to fetch.
 * @returns A promise that resolves to found record or null.
 */
export async function getRecordById<T extends Model>(tableName: TableNames, id: string): Promise<T | null> {
    try {
        if(!id){
            return null;
        }
        return await database.get<T>(tableName).find(id);
    } catch (error) {
        console.error(`Record with ID ${id} not found in table ${tableName}.`);
        return null;  // Explicit absence of a record
    }
}