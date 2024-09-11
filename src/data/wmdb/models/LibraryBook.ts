import { Model } from "@nozbe/watermelondb";
import { Associations, AssociationInfo } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date } from "@nozbe/watermelondb/decorators";
import { LibraryBooksColumns } from "../enums/TableColumns";

export default class LibraryBook extends Model {
    static table = TableNames.LIBRARY_BOOKS;
    static associations: Associations = {
        [TableNames.LIBRARY]: {type: "belongs_to", key: LibraryBooksColumns.LIBRARY_ID},
        [TableNames.BOOKS]: {type: "belongs_to", key: LibraryBooksColumns.BOOK_ID}
    }

    @date(LibraryBooksColumns.CREATED_AT) createdAt!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;
}