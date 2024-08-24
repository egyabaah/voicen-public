import { Model, Relation } from "@nozbe/watermelondb"
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date, field, immutableRelation, text } from "@nozbe/watermelondb/decorators"
import Book from "./Book";

export default class Note extends Model {
    static table = TableNames.NOTES;

    static associations: Associations = {
        [TableNames.BOOKS]: {type: "belongs_to", key: "book_id"}
    }
    @field("page") page!: number;
    @field("sentence_index") sentenceIndex!: number;
    @text("initial_text") initialText!: string;
    @text("current_text") currentText!: string;
    @date("created_at") dateAdded!: Date;
    @date("updated_at") dateUpdated!: Date;
    // @date("deleted_at") dateDeleted?: Date;
    @immutableRelation(TableNames.BOOKS, "book_id") book!: Relation<Book>;
}