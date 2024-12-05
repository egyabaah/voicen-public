import { Model } from "@nozbe/watermelondb";
import { TableNames } from "../enums/TableNames";
import { getRecordById } from "./getRecordById";
import { database } from "../database";

/**
 * Delete a record in a table.
 * 
 * @param tableName - The name of the table to delete record from.
 * @param recordId - Id of record to delete.
 * @returns A promise that resolves to void.
 */
export async function deleteTableRecord<T extends Model>(tableName: TableNames, recordId: string) {
    try {
        // const record = await database.get<T>(tableName).find(recordId);
        const record = await getRecordById<T>(tableName, recordId);
        await database.write(async () => {
            await record?.markAsDeleted();  // This is a soft delete
        });
    } catch (error) {
        console.error(`Failed to delete record from table ${tableName} with ID ${recordId}`, error);
        throw error;  // Rethrow to let the service handle it
    }
}