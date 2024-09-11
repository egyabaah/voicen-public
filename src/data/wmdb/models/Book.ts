import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { children, date, field, lazy, text } from "@nozbe/watermelondb/decorators";
import Note from "./Note";
import { BookColumns, LibraryBooksColumns, NoteColumns } from "../enums/TableColumns";

export default class Book extends Model {
    static table = TableNames.BOOKS;

    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: { type: "has_many", foreignKey: LibraryBooksColumns.BOOK_ID },
        [TableNames.NOTES]: {type: "has_many", foreignKey: NoteColumns.BOOK_ID}
    }

    @text(BookColumns.TITLE) title!: string;
    @text(BookColumns.LOCAL_PATH) localPath?: string | null;
    @text(BookColumns.REMOTE_URL) remoteUrl?: string | null;
    @text(BookColumns.FILE_TYPE) fileType!: string;
    @text(BookColumns.THUMBNAIL_PATH) thumbnailPath?: string | null;
    @text(BookColumns.AUDIO_URL) audioUrl?: string | null;
    // @date("created_at") dateAdded!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;
    @date(BookColumns.LAST_READ_AT) lastReadAt!: Date;
    @field(BookColumns.LAST_READ_PAGE) lastReadPage?: number;
    @field(BookColumns.LAST_READ_SENTENCE) lastReadSentence?: number;
    @field(BookColumns.WORD_COUNT) wordCount?: number;
    @field(BookColumns.LAST_PARSED_PAGE) lastParsedPage?: number;
    @field(BookColumns.READ_PROGRESS) readProgress?: number;
    @field(BookColumns.FILE_SIZE) fileSize?: number;
    @field(BookColumns.IS_DOWNLOADED) isDownloaded?: boolean;
    @field(BookColumns.IS_DELETED) isDeleted?: boolean;
    @field(BookColumns.IS_COMPLETED_READING) isCompletedReading?: boolean;

    @children(TableNames.NOTES) notes: Query<Note>

    @lazy
    libraries : Query<Model> = this.collections.get(TableNames.LIBRARY).query(
        Q.on(TableNames.LIBRARY_BOOKS, LibraryBooksColumns.BOOK_ID, this.id)
    )
}