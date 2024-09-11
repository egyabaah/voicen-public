import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date, lazy, text } from "@nozbe/watermelondb/decorators";
import { LibraryBooksColumns, LibraryColumns } from "../enums/TableColumns";

export default class Library extends Model {
    static table = TableNames.LIBRARY;
    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: {type: "has_many", foreignKey: LibraryBooksColumns.LIBRARY_ID}
    }

    @text(LibraryColumns.TITLE) title!: string;
    @text(LibraryColumns.DESCRIPTION) description!: string;
    @date(LibraryColumns.CREATED_AT) createdAt!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;

    @lazy
    book : Query<Model> = this.collections.get(TableNames.BOOKS).query(
        Q.on(TableNames.LIBRARY_BOOKS, LibraryBooksColumns.LIBRARY_ID, this.id)
    )
}