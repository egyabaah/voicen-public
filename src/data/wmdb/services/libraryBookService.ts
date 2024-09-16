import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { updateTableRecord } from "../helpers/updateRecord";
import LibraryBook from "../models/LibraryBook";
import { LibraryBooksFieldTypes } from "../types/types";

// Create new library book
export async function createLibraryBook(fields: LibraryBooksFieldTypes) {
    return await createTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, fields);
}

// Update library book
export async function updateLibraryBook(libraryBookId: string, fieldsToUpdate: Partial<LibraryBooksFieldTypes>) {
    await updateTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, libraryBookId, fieldsToUpdate);
}

// Delete librarybook
export async function deleteLibraryBook(libraryBookId: string) {
    try {
        await deleteTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, libraryBookId);
    } catch (error) {
        console.log(`Failed to delete LibraryBook with ID ${libraryBookId}`);
    }
}
