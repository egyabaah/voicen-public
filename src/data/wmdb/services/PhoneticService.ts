import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Phonetic from "../models/Phonetic";
import { PhoneticFieldTypes } from "../types/types";

class PhoneticService {
    // Create new phonetic
    static async createPhonetic(fields: PhoneticFieldTypes) {
        return await createTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, fields);
    }
    
    // Update phonetic
    static async updatePhonetic(phoneticId: string, fieldsToUpdate: Partial<PhoneticFieldTypes>) {
        await updateTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId, fieldsToUpdate);
    }
    
    // Fetch a phonetic by ID
    static async getPhoneticById(phoneticId: string): Promise<Phonetic | null> {
        try {
            return await getRecordById<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId);
        } catch (error) {
            console.error(`Phonetic with ID ${phoneticId} not found.`);
            return null;
        }
    }
    
    // Fetch all phonetics
    static async getAllPhonetics(): Promise<Phonetic[]> {
        try {
            return await getAllRecordsOfTable<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY);
        } catch {
            return [];
        }
    }
    
    // Delete a phonetic
    static async deletePhonetic(phoneticId: string) {
        try {
            await deleteTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId); // Soft delete
        } catch (error) {
            console.error(`Failed to delete phonetic with ID ${phoneticId}`);
        }
    }
}

export default PhoneticService;