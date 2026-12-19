import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { updateTableRecord } from "../helpers/updateRecord";
import LibraryBook from "../models/LibraryBook";
import { LibraryBooksFieldTypes } from "../types/types";

class LibraryBookService {
    // Create new library book
    static async createLibraryBook(fields: LibraryBooksFieldTypes) {
        return await createTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, fields);
    }

    // Update library book
    static async updateLibraryBook(libraryBookId: string, fieldsToUpdate: Partial<LibraryBooksFieldTypes>) {
        await updateTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, libraryBookId, fieldsToUpdate);
    }

    // Delete librarybook
    static async deleteLibraryBook(libraryBookId: string) {
        try {
            await deleteTableRecord<LibraryBook>(TableNames.LIBRARY_BOOKS, libraryBookId);
        } catch (error) {
            console.error(`Failed to delete LibraryBook with ID ${libraryBookId}`);
        }
    }
}

export default LibraryBookService;
