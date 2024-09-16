import { database } from "../database";
import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Book from "../models/Book";
import { BookFieldTypes } from "../types/types";

// Create new book
export async function createBook(fields: Partial<BookFieldTypes>) {
    return await createTableRecord<Book>(TableNames.BOOKS, fields);
}

// Update book
export async function updateBook(bookId: string, fieldsToUpdate: Partial<BookFieldTypes>) {
    await updateTableRecord<Book>(TableNames.BOOKS, bookId, fieldsToUpdate);
}

// Fetch a book by ID
export async function getBookById(bookId: string): Promise<Book | null> {
    try {
        return await getRecordById<Book>(TableNames.BOOKS, bookId);
        // return book;
    } catch (error) {
        console.log(`Book with ID ${bookId} not found.`);
        return null;
    }
}

// Fetch all books
export async function getAllBooks(): Promise<Book[]> {
    try{
        return await getAllRecordsOfTable<Book>(TableNames.BOOKS);
    } catch{
        return [];
    }
}


export async function deleteBook(bookId: string) {
    try {
        await database.write(async () => {
            // Fetch the book using its ID
            const book = await getBookById(bookId);

            if (book) {
                // Fetch all associated LibraryBook records
                const libraryBookRecords = await book.libraryBooks.fetch();
                
                // Fetch all associated notes records
                const relatedNotes = await book.notes.fetch();

                // Delete each associated LibraryBook
                for (const libraryBook of libraryBookRecords) {
                    await libraryBook.markAsDeleted(); // Soft delete for LibraryBook
                } 

                // Remove all note associations and orphan notes
                for (let note of relatedNotes) {
                    await note.update((noteRecord) => {
                        noteRecord.isOrphaned = true;
                        noteRecord.book = null;
                    });
                }

                // Finally, soft delete the book
                await book.markAsDeleted(); // Soft delete for Book
            } else {
                console.log(`Book with ID ${bookId} not found.`);
            }
        });
    } catch (error) {
        // console.error(`Failed to delete book with ID ${bookId}`, error);
        // throw error;
    }
}


