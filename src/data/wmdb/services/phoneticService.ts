import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Phonetic from "../models/Phonetic";
import { PhoneticFieldTypes } from "../types/types";

// Create new phonetic
export async function createPhonetic(fields: PhoneticFieldTypes) {
    return await createTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, fields);
}

// Update phonetic
export async function updatePhonetic(phoneticId: string, fieldsToUpdate: Partial<PhoneticFieldTypes>) {
    await updateTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId, fieldsToUpdate);
}

// Fetch a phonetic by ID
export async function getPhoneticById(phoneticId: string): Promise<Phonetic | null> {
    try {
        return await getRecordById<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId);
    } catch (error) {
        console.log(`Phonetic with ID ${phoneticId} not found.`);
        return null;
    }
}

// Fetch all phonetics
export async function getAllPhonetics(): Promise<Phonetic[]> {
    try {
        return await getAllRecordsOfTable<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY);
    } catch {
        return [];
    }
}

// Delete a phonetic
export async function deletePhonetic(phoneticId: string) {
    try {
        await deleteTableRecord<Phonetic>(TableNames.PRONOUNCIATION_DICTIONARY, phoneticId); // Soft delete
    } catch (error) {
        console.log(`Failed to delete phonetic with ID ${phoneticId}`);
    }
}