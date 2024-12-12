
// BookService.ts
import { database } from "../database";
import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Book from "../models/Book";
import { BookFieldTypes } from "../types/types";

class BookService {
    // Create new book
    static async createBook(fields: Partial<BookFieldTypes>): Promise<Book | null> {
        return await createTableRecord<Book>(TableNames.BOOKS, fields);
    }

    // Update book
    static async updateBook(bookId: string, fieldsToUpdate: Partial<BookFieldTypes>): Promise<void> {
        await updateTableRecord<Book>(TableNames.BOOKS, bookId, fieldsToUpdate);
    }

    // Fetch a book by ID
    static async getBookById(bookId: string): Promise<Book | null> {
        try {
            return await getRecordById<Book>(TableNames.BOOKS, bookId);
        } catch (error) {
            console.log(`Book with ID ${bookId} not found.`);
            return null;
        }
    }

    // Fetch all books
    static async getAllBooks(): Promise<Book[]> {
        try {
            return await getAllRecordsOfTable<Book>(TableNames.BOOKS);
        } catch (error) {
            console.log('Failed to fetch all books', error);
            return [];
        }
    }

    // Delete book and associated records.
    static async deleteBook(bookId: string): Promise<void> {
        try {
            await database.write(async () => {
                const book = await this.getBookById(bookId);
                if (!book) {
                    console.log(`Book with ID ${bookId} not found.`);
                    return;
                }

                const libraryBookRecords = await book.libraryBooks.fetch();
                const relatedNotes = await book.notes.fetch();

                for (const libraryBook of libraryBookRecords) {
                    await libraryBook.markAsDeleted();
                }

                for (let note of relatedNotes) {
                    await note.update((noteRecord) => {
                        noteRecord.isOrphaned = true;
                        noteRecord.book = null;
                    });
                }

                await book.markAsDeleted();
            });
        } catch (error) {
            console.error(`Failed to delete book with ID ${bookId}`, error);
        }
    }
}

export default BookService;