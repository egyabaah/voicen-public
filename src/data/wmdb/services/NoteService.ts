import { NOTE_ID_COUNTER_STORAGE_KEY } from "@/src/components/others/constants";
import storage from "../../rnmmkv/storage";
import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Note from "../models/Note";
import { NoteFieldTypes } from "../types/types";
import { database } from "../database";

class NoteService {
    // 
    static generateNoteNumber(): string{
        let counter = storage.getNumber(NOTE_ID_COUNTER_STORAGE_KEY) || 0;
        counter++;
        storage.set(NOTE_ID_COUNTER_STORAGE_KEY, counter);
        // if ()
        return "Note#" + counter;
    }
    // Create new note
    static async createNote(fields: NoteFieldTypes) {
        // return await createTableRecord<Note>(TableNames.NOTES, fields);
        return database.write(async () => {
            const newNote = await database.get<Note>(TableNames.NOTES).create(note => {
                note.title = fields.title;
                note.bookTitle = fields.bookTitle;
                note.page = fields.page;
                note.sentenceIndex = fields.sentenceIndex;
                note.initialText = fields.initialText;
                note.currentText = fields.currentText || "";
                note.createdAt = fields.createdAt;
                note.updatedAt = fields.updatedAt || new Date();
                note.isOrphaned = fields.isOrphaned ?? null;
                note.color = fields.color ?? null;
                
                // Assign the book relation using WatermelonDB's method
                // note.book.set(fields.book)
                note.book?.set(fields.book)
            });
    
            return newNote;
        });
    }
    
    // Update note
    static async updateNote(noteId: string, fieldsToUpdate: Partial<NoteFieldTypes>) {
        await updateTableRecord<Note>(TableNames.NOTES, noteId, fieldsToUpdate);
    }
    
    // Fetch a note by ID
    static async getNoteById(noteId: string): Promise<Note | null> {
        try {
            return await getRecordById<Note>(TableNames.NOTES, noteId);
        } catch (error) {
            console.error(`Note with ID ${noteId} not found.`);
            return null;
        }
    }
    
    // Fetch all notes
    static async getAllNotes(): Promise<Note[]> {
        try{
            return await getAllRecordsOfTable<Note>(TableNames.NOTES);
        } catch{
            return [];
        }
    }
    
    // Delete a note
    static async deleteNote(noteId: string) {
        try {
            await deleteTableRecord<Note>(TableNames.NOTES, noteId); // Soft delete
        } catch (error) {
            console.error(`Failed to delete note with ID ${noteId}`);
        }
    }
}

export default NoteService;