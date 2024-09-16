import { Model } from "@nozbe/watermelondb";
import { TableNames } from "../enums/TableNames";
import { database } from "../database";

/**
 * Fetches all records from a specific table.
 * 
 * @param tableName - The name of the table to fetch records from.
 * @param database - The database instance.
 * @returns A promise that resolves to an array of records.
 */
export async function getAllRecordsOfTable<T extends Model>(tableName: TableNames): Promise<T[]> {
    try {
        const collection = database.get<T>(tableName);
        return await collection.query().fetch();  // Fetch all records
    } catch (error) {
        console.error(`Failed to fetch records from table ${tableName}`, error);
        throw error;  // Rethrow to let the service handle it
    }
}
