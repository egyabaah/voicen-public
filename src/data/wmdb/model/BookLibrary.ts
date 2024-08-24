import { Model } from "@nozbe/watermelondb";
import { Associations, AssociationInfo } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date } from "@nozbe/watermelondb/decorators";

export default class LibraryBook extends Model {
    static table = TableNames.LIBRARY_BOOKS;
    static associations: Associations = {
        [TableNames.LIBRARY]: {type: "belongs_to", key: "library_id"},
        [TableNames.BOOKS]: {type: "belongs_to", key: "book_id"}
    }

    @date("created_at") dateAdded!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;
}