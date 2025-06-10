import { langToLoc } from "@/src/components/others/langToLoc";
import { database } from "../database";
import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import VoicePreference from "../models/VoicePreference";
import { VoicePreferenceFieldTypes } from "../types/types";

class VoicePreferenceService {
    // Create new voice preference
    static async createVoicePreference(fields: VoicePreferenceFieldTypes) {
        // return await createTableRecord<VoicePreference>(TableNames.VOICE_PREFERENCE, fields);
        try {
            const id = langToLoc[fields.language].rawId;
            const currentRecord = await this.getVoicePreferenceById(id);
            if (currentRecord) {
                return await this.updateVoicePreference(id, fields);
            }
            const result = await database.write(async () => {
                const newRecord = await database.get<VoicePreference>(TableNames.VOICE_PREFERENCE).create((record) => {
                    if (!id) return null;
                    record._raw.id = id;
                    Object.entries(fields).forEach(([field, value]) => {
                        (record as any)[field] = value;
                    });
                });
                return newRecord;
            });
            return result;
        } catch (error) {
            console.error(`Failed to create record in table ${TableNames.VOICE_PREFERENCE}:`, error);
            return null;
        }
    }
    
    // Update voice preference
    static async updateVoicePreference(preferenceId: string, fieldsToUpdate: Partial<VoicePreferenceFieldTypes>) {
        await updateTableRecord<VoicePreference>(TableNames.VOICE_PREFERENCE, preferenceId, fieldsToUpdate);
    }
    
    // Fetch a voice preference by ID
    static async getVoicePreferenceById(preferenceId: string): Promise<VoicePreference | null> {
        try {
            return await getRecordById<VoicePreference>(TableNames.VOICE_PREFERENCE, preferenceId);
        } catch (error) {
            // console.log(`Voice preference with ID ${preferenceId} not found.`);
            return null;
        }
    }
    
    // Fetch all voice preferences
    static async getAllVoicePreferences(): Promise<VoicePreference[]> {
        try {
            return await getAllRecordsOfTable<VoicePreference>(TableNames.VOICE_PREFERENCE);
        } catch {
            return [];
        }
    }
    
    // Delete a voice preference
    static async deleteVoicePreference(preferenceId: string) {
        try {
            await deleteTableRecord<VoicePreference>(TableNames.VOICE_PREFERENCE, preferenceId);
        } catch (error) {
            // console.log(`Failed to delete voice preference with ID ${preferenceId}`);
        }
    }

    // Get voice preference by language
    static async getVoicePreferenceByLanguage(language: string): Promise<VoicePreference | null> {
        try {
            const preferences = await getAllRecordsOfTable<VoicePreference>(TableNames.VOICE_PREFERENCE);
            return preferences.find(pref => pref.language === language) || null;
        } catch {
            return null;
        }
    }

    // Update or create voice preference for language
    static async upsertVoicePreference(language: string, fields: Partial<VoicePreferenceFieldTypes>) {
        const existingPreference = await this.getVoicePreferenceByLanguage(language);
        if (existingPreference) {
            await this.updateVoicePreference(existingPreference.id, fields);
            return existingPreference;
        } else {
            return await this.createVoicePreference({
                language,
                ...fields
            });
        }
    }
}

export default VoicePreferenceService;