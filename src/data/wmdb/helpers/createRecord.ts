import { Model } from "@nozbe/watermelondb";
import { database } from "../database";
import { TableNames } from "../enums/TableNames";

/**
 * Creates a new record in a specific table.
 * 
 * @param tableName - The name of the table to create new record in.
 * @param fields - Fields of new record.
 * @returns A promise that resolves to the newly created record or null.
 */
export async function createTableRecord<T extends Model>(tableName: TableNames, fields: Partial<any>) : Promise<T | null> {
    try {
        const result = await database.write(async () => {
            const newRecord = await database.get<T>(tableName).create((record) => {
                Object.entries(fields).forEach(([field, value]) => {
                    (record as any)[field] = value;
                });
            });
            return newRecord;
        });
        return result;
    } catch (error) {
        console.error(`Failed to create record in table ${tableName}:`, error);
        return null;
    }
}
