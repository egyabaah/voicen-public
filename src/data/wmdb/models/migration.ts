import { createTable, schemaMigrations } from "@nozbe/watermelondb/Schema/migrations";
import { TableNames } from "../enums/TableNames";

export default schemaMigrations({
    migrations: [
        {
            toVersion: 2,
            steps: [
                createTable({
                    name: TableNames.VOICE_PREFERENCE,
                    columns: [
                        { name: "language_code", type: "string" },
                        { name: "voice_id", type: "string", isOptional: true },
                        { name: "locale", type: "string", isOptional: true },
                    ]
                })
            ]
        }
    ]
})