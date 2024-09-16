import { Model } from "@nozbe/watermelondb";
import { Associations, AssociationInfo } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date, immutableRelation } from "@nozbe/watermelondb/decorators";
import { BookColumns, LibraryBooksColumns } from "../enums/TableColumns";

export default class LibraryBook extends Model {
    static table = TableNames.LIBRARY_BOOKS;
    static associations: Associations = {
        [TableNames.LIBRARY]: {type: "belongs_to", key: LibraryBooksColumns.LIBRARY_ID},
        [TableNames.BOOKS]: {type: "belongs_to", key: LibraryBooksColumns.BOOK_ID}
    }

    @date(LibraryBooksColumns.CREATED_AT) createdAt!: Date;
    @immutableRelation(TableNames.LIBRARY, LibraryBooksColumns.LIBRARY_ID) libraryId!: string;
    @immutableRelation(TableNames.BOOKS, LibraryBooksColumns.BOOK_ID) bookId!: string;
}