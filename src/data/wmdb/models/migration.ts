import { addColumns, createTable, schemaMigrations } from "@nozbe/watermelondb/Schema/migrations";
import { TableNames } from "../enums/TableNames";

export default schemaMigrations({
    migrations: [
        {
            toVersion: 3,
            steps: [
                createTable({
                    name: TableNames.READING_SESSIONS,
                    columns: [
                        { name: "date", type: "string", isIndexed: true },
                        { name: "book_id", type: "string", isIndexed: true },
                        { name: "duration_seconds", type: "number" },
                        { name: "sentences_read", type: "number" },
                        { name: "completed_goal", type: "boolean" },
                        { name: "created_at", type: "number" },
                    ]
                })
            ]
        },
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
                }),
                addColumns({
                    table: TableNames.BOOKS,
                    columns: [
                        { name: "source_type", type: "string", isOptional: true }
                    ]
                })
            ]
        }
    ]
})