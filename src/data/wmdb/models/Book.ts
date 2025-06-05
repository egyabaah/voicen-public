import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { children, date, field, lazy, text } from "@nozbe/watermelondb/decorators";
import Note from "./Note";
import { BookColumns, LibraryBooksColumns, NoteColumns } from "../enums/TableColumns";
import LibraryBook from "./LibraryBook";
import Library from "./Library";

export default class Book extends Model {
    static table = TableNames.BOOKS;

    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: { type: "has_many", foreignKey: LibraryBooksColumns.BOOK_ID },
        [TableNames.NOTES]: {type: "has_many", foreignKey: NoteColumns.BOOK_ID}
    }

    @text(BookColumns.TITLE) title!: string;
    @text(BookColumns.LOCAL_PATH) localPath!: string | null;
    @text(BookColumns.REMOTE_URL) remoteUrl!: string | null;
    @text(BookColumns.FILE_TYPE) fileType!: string;
    @text(BookColumns.THUMBNAIL_PATH) thumbnailPath!: string | null;
    @text(BookColumns.AUDIO_URL) audioUrl!: string | null;
    @date(BookColumns.CREATED_AT) createdAt!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;
    @date(BookColumns.LAST_READ_AT) lastReadAt!: Date;
    @field(BookColumns.LAST_READ_PAGE) lastReadPage!: number | null;
    @field(BookColumns.LAST_READ_SENTENCE) lastReadSentence!: number | null;
    @field(BookColumns.WORD_COUNT) wordCount!: number | null;
    @field(BookColumns.LAST_PARSED_PAGE) lastParsedPage!: number | null;
    @field(BookColumns.READ_PROGRESS) readProgress!: number | null;
    @field(BookColumns.FILE_SIZE) fileSize!: number | null;
    @field(BookColumns.IS_DOWNLOADED) isDownloaded!: boolean | null;
    @field(BookColumns.IS_DELETED) isDeleted!: boolean | null;
    @field(BookColumns.IS_COMPLETED_READING) isCompletedReading!: boolean | null;
    @text(BookColumns.LANGUAGE) language!: string | null;
    @field(BookColumns.TOTAL_PAGES) totalPages!: number | null;
    @field(BookColumns.LAST_READ_WORD) lastReadWord!: number | null;
    @text(BookColumns.SOURCE_TYPE) sourceType!: string | null;

    @children(TableNames.NOTES) notes: Query<Note>

    @lazy
    libraries : Query<Library> = this.collections.get<Library>(TableNames.LIBRARY).query(
        Q.on(TableNames.LIBRARY_BOOKS, LibraryBooksColumns.BOOK_ID, this.id)
    )

    @children(TableNames.LIBRARY_BOOKS) libraryBooks!: Query<LibraryBook>;
}