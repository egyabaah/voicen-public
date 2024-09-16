import { Q } from "@nozbe/watermelondb";
import { database } from "../database";
import { TableNames } from "../enums/TableNames";
import { createTableRecord } from "../helpers/createRecord";
import { deleteTableRecord } from "../helpers/deleteTableRecord";
import { getAllRecordsOfTable } from "../helpers/getAllRecordsOfTable";
import { getRecordById } from "../helpers/getRecordById";
import { updateTableRecord } from "../helpers/updateRecord";
import Library from "../models/Library";
import LibraryBook from "../models/LibraryBook";
import { LibraryFieldTypes } from "../types/types";

// Create new library
export async function createLibrary(fields: LibraryFieldTypes) {
    return await createTableRecord<Library>(TableNames.LIBRARY, fields);
}

// Update library
export async function updateLibrary(libraryId: string, fieldsToUpdate: Partial<LibraryFieldTypes>) {
    await updateTableRecord<Library>(TableNames.LIBRARY, libraryId, fieldsToUpdate);
}

// Fetch a library by ID
export async function getLibraryById(libraryId: string): Promise<Library | null> {
    try {
        return await getRecordById<Library>(TableNames.LIBRARY, libraryId);
    } catch (error) {
        console.log(`Library with ID ${libraryId} not found.`);
        return null;
    }
}

// Fetch all libraries
export async function getAllLibraries(): Promise<Library[]> {
    try {
        return await getAllRecordsOfTable<Library>(TableNames.LIBRARY);
    } catch {
        return [];
    }
}

// Delete a library
// export async function deleteLibrary(libraryId: string) {
//     try {
//         // Find and soft delete related library_books
//         const libraryBooks = await database.get(LibraryBook).query(
//             Q.where('library_id', libraryId)
//         ).fetch();

//         await database.write(async () => {
//             for (const libraryBook of libraryBooks) {
//                 await libraryBook.markAsDeleted();  // Soft delete library_book
//             }

//             // Soft delete the library
//             const library = await getLibraryById(libraryId);
//             if (library) {
//                 await library.markAsDeleted();
//             }
//         });
//         await deleteTableRecord<Library>(TableNames.LIBRARY, libraryId); // Soft delete
//     } catch (error) {
//         console.log(`Failed to delete library with ID ${libraryId}`);
//     }
// }

export async function deleteLibrary(libraryId: string) {
    try {
        await database.write(async () => {
            // Fetch the library using its ID
            const library = await getLibraryById(libraryId);

            if (library) {
                // Fetch all associated LibraryBook records
                const libraryBookRecords = await library.libraryBooks.fetch();

                // Delete each associated LibraryBook
                for (const libraryBook of libraryBookRecords) {
                    await libraryBook.markAsDeleted(); // Soft delete for LibraryBook
                }

                // Finally, soft delete the library
                await library.markAsDeleted(); // Soft delete for Library
            } else {
                console.log(`Library with ID ${libraryId} not found.`);
            }
        });
    } catch (error) {
        console.error(`Failed to delete library with ID ${libraryId}`, error);
        throw error;
    }
}

export async function removeBookFromLibrary(libraryId: string, bookId: string) {
    try {
        await database.write(async () => {
            // Fetch the LibraryBook record that links the book and library
            const libraryBook = await database
                .get<LibraryBook>(TableNames.LIBRARY_BOOKS)
                .query(
                    Q.where('library_id', libraryId),
                    Q.where('book_id', bookId)
                )
                .fetch();

            if (libraryBook.length > 0) {
                // Perform a soft delete (mark as deleted)
                await libraryBook[0].markAsDeleted();
                // console.log(`Successfully removed book ${bookId} from library ${libraryId}.`);
            } else {
                // console.log(`No association found between book ${bookId} and library ${libraryId}.`);
            }
        });
    } catch (error) {
        // console.error(`Failed to remove book ${bookId} from library ${libraryId}`, error);
        // throw error;
    }
}