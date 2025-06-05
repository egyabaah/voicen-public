import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import Book from "@/src/data/wmdb/models/Book";
import BookService from "@/src/data/wmdb/services/BookService";
import { TFileResult } from "@/src/types/types";

export async function createDefaultBook(result: TFileResult): Promise<Book | null> {
    const book = await BookService.createBook({
        [BookFields.TITLE]: result.name,
        [BookFields.LOCAL_PATH]: result.path,
        [BookFields.FILE_SIZE]: result.size,
        [BookFields.FILE_TYPE]: result.mimeType,
        [BookFields.SOURCE_TYPE]: result.sourceType,
        [BookFields.IS_DOWNLOADED]: true,
        [BookFields.LAST_READ_AT]: new Date(Date.now()),
        [BookFields.LAST_READ_PAGE]: 0,
        [BookFields.LAST_PARSED_PAGE]: 0,
        [BookFields.LAST_READ_SENTENCE]: 0,
        [BookFields.IS_COMPLETED_READING]: false,
        [BookFields.READ_PROGRESS]: 0,
        [BookFields.WORD_COUNT]: 0,
        [BookFields.IS_DELETED]: false,
        [BookFields.CREATED_AT]: new Date(Date.now()),
    })
    return book;
} 