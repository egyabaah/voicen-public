import { Model, Q, Query } from "@nozbe/watermelondb";
import { Associations } from "@nozbe/watermelondb/Model";
import { TableNames } from "../enums/TableNames";
import { date, lazy, text } from "@nozbe/watermelondb/decorators";

export default class Library extends Model {
    static table = TableNames.LIBRARY;
    static associations: Associations = {
        [TableNames.LIBRARY_BOOKS]: {type: "has_many", foreignKey: "library_id"}
    }

    @text("title") title!: string;
    @text("description") description!: string;
    @date("created_at") dateAdded!: Date;
    // @date("updated_at") dateUpdated?: Date;
    // @date("deleted_at") dateDeleted?: Date;

    @lazy
    book : Query<Model> = this.collections.get(TableNames.BOOKS).query(
        Q.on(TableNames.LIBRARY_BOOKS, "library_id", this.id)
    )
}