import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Note from "../models/Note";
import { NoteFieldTypes } from "../types/types";

// Create new note
export async function createNote(fields: NoteFieldTypes) {
    return await createTableRecord<Note>(TableNames.NOTES, fields);
}

// Update note
export async function updateNote(noteId: string, fieldsToUpdate: Partial<NoteFieldTypes>) {
    await updateTableRecord<Note>(TableNames.NOTES, noteId, fieldsToUpdate);
}

// Fetch a note by ID
export async function getNoteById(noteId: string): Promise<Note | null> {
    try {
        return await getRecordById<Note>(TableNames.NOTES, noteId);
    } catch (error) {
        console.log(`Note with ID ${noteId} not found.`);
        return null;
    }
}

// Fetch all notes
export async function getAllNotes(): Promise<Note[]> {
    try{
        return await getAllRecordsOfTable<Note>(TableNames.NOTES);
    } catch{
        return [];
    }
}

// Delete a note
export async function deleteNote(noteId: string) {
    try {
        await deleteTableRecord<Note>(TableNames.NOTES, noteId); // Soft delete
    } catch (error) {
        console.log(`Failed to delete note with ID ${noteId}`);
    }
}
