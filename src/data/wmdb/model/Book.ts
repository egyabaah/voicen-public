import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { children, date, field, lazy, text } from "@nozbe/watermelondb/decorators";
import Note from "./Note";

export default class Book extends Model {
    static table = TableNames.BOOKS;

    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: { type: "has_many", foreignKey: "book_id" },
        [TableNames.NOTES]: {type: "has_many", foreignKey: "book_id"}
    }

    @text("title") title!: string;
    @text("local_path") localPath?: string | null;
    @text("remote_url") remoteUrl?: string | null;
    @text("file_type") fileType!: string;
    @text("thumbnail_path") thumbnailPath?: string | null;
    @text("audio_url") audioUrl?: string | null;
    // @date("created_at") dateAdded!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;
    @date("last_read_at") dateLastRead!: Date;
    @field("last_read_page") lastReadPage?: number;
    @field("last_read_sentence") lastReadSentence?: number;
    @field("word_count") wordCount?: number;
    @field("last_parsed_page") lastParsedPage?: number;
    @field("read_progress") readProgress?: number;
    @field("file_size") fileSize?: number;
    @field("is_downloaded") isDownloaded?: boolean;
    @field("is_deleted") isDeleted?: boolean;
    @field("is_completed_reading") isCompletedReading?: boolean;

    @children(TableNames.NOTES) notes: Query<Note>

    @lazy
    libraries : Query<Model> = this.collections.get(TableNames.LIBRARY).query(
        Q.on(TableNames.LIBRARY_BOOKS, "book_id", this.id)
    )
}