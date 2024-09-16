import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { children, date, lazy, text } from "@nozbe/watermelondb/decorators";
import { LibraryBooksColumns, LibraryColumns } from "../enums/TableColumns";
import LibraryBook from "./LibraryBook";
import Book from "./Book";

export default class Library extends Model {
    static table = TableNames.LIBRARY;
    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: {type: "has_many", foreignKey: LibraryBooksColumns.LIBRARY_ID}
    }

    @text(LibraryColumns.TITLE) title!: string;
    @text(LibraryColumns.DESCRIPTION) description!: string;
    @date(LibraryColumns.CREATED_AT) createdAt!: Date;

    @lazy
    books: Query<Book> = this.collections.get<Book>(TableNames.BOOKS).query(
        Q.on(TableNames.LIBRARY_BOOKS, LibraryBooksColumns.LIBRARY_ID, this.id)
    );
    
    @children(TableNames.LIBRARY_BOOKS)
    libraryBooks!: Query<LibraryBook>;
}