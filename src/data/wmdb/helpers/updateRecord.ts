import { Alert } from "react-native";
import { database } from "../database";
import Book from "../models/Book";
import { TableNames } from "../enums/TableNames";
import { BookFields } from "../enums/ModelFields";
import { Model } from "@nozbe/watermelondb";



/**
 * Update a record in a specific table.
 * 
 * @param tableName - The name of the table to update record from.
 * @param fields - Fields of new record.
 * @param recordId - Id of record to update.
 * @returns A promise that resolves to void.
 */
export async function updateTableRecord<T extends Model>(
    tableName: TableNames,
    recordId: string,
    fieldsToUpdate: Partial<any>
) {
    try {
        const record = await database.get<T>(tableName).find(recordId);

        await record.update((recordToUpdate) => {
            Object.entries(fieldsToUpdate).forEach(([field, value]) => {
                if (field in recordToUpdate) {
                    (recordToUpdate as any)[field] = value; // Type assertion for dynamic fields
                }
            });
        });

        console.log(`Record ${recordId} in table ${tableName} updated successfully`);
    } catch (error) {
        console.error(`Failed to update record ${recordId} in table ${tableName}:`, error);
    }
}
