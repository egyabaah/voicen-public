import { Model, Relation } from "@nozbe/watermelondb"
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date, field, immutableRelation, text } from "@nozbe/watermelondb/decorators"
import Book from "./Book";
import { NoteColumns } from "../enums/TableColumns";

export default class Note extends Model {
    static table = TableNames.NOTES;

    static associations: Associations = {
        [TableNames.BOOKS]: {type: "belongs_to", key: NoteColumns.BOOK_ID}
    }
    @text(NoteColumns.TITLE) title!: string;
    @text(NoteColumns.BOOK_TITLE) bookTitle!: string;
    @field(NoteColumns.PAGE) page!: number;
    @field(NoteColumns.SENTENCE_INDEX) sentenceIndex!: number;
    @text(NoteColumns.INITIAL_TEXT) initialText!: string;
    @text(NoteColumns.CURRENT_TEXT) currentText!: string;
    @date(NoteColumns.CREATED_AT) createdAt!: Date;
    @date(NoteColumns.UPDATED_AT) updatedAt!: Date;
    @field(NoteColumns.IS_ORPHANED) isOrphaned!: boolean | null;
    @text(NoteColumns.COLOR) color?: string | null;
    // @date("deleted_at") dateDeleted?: Date;
    @immutableRelation(TableNames.BOOKS, NoteColumns.BOOK_ID) book!: Relation<Book> | null;
}