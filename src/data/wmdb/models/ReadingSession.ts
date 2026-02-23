import { Model } from "@nozbe/watermelondb";
import { date, field, text } from "@nozbe/watermelondb/decorators";
import { TableNames } from "../enums/TableNames";
import { ReadingSessionColumns } from "../enums/TableColumns";

/**
 * WatermelonDB model for a single daily reading session.
 * One record per book per calendar day.
 */
export default class ReadingSession extends Model {
    static table = TableNames.READING_SESSIONS;

    /** Calendar date of the session in YYYY-MM-DD format. */
    @text(ReadingSessionColumns.DATE) date!: string;

    /** Book that was read in this session. */
    @text(ReadingSessionColumns.BOOK_ID) bookId!: string;

    /** Total listening/reading seconds accumulated during the session. */
    @field(ReadingSessionColumns.DURATION_SECONDS) durationSeconds!: number;

    /** Number of sentences listened to during the session. */
    @field(ReadingSessionColumns.SENTENCES_READ) sentencesRead!: number;

    /** Whether the user hit their daily reading goal during this session. */
    @field(ReadingSessionColumns.COMPLETED_GOAL) completedGoal!: boolean;

    /** Timestamp when the session record was first created. */
    @date(ReadingSessionColumns.CREATED_AT) createdAt!: Date;
}
