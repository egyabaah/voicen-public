import { useMemo } from 'react';
import { Q } from '@nozbe/watermelondb';
import useDatabaseTable from '@/src/hooks/useDatabaseTable';
import { TableNames } from '@/src/data/wmdb/enums/TableNames';
import { BookColumns } from '@/src/data/wmdb/enums/TableColumns';
import { BookFields } from '@/src/data/wmdb/enums/ModelFields';
import Book from '@/src/data/wmdb/models/Book';

/**
 * Shared data hook for all HomeScreen variants.
 * Returns allBooks, currentlyReadingBooks and recentlyAddedBooks.
 */
export function useHomeData() {
    const allBooks = useDatabaseTable<Book>(TableNames.BOOKS, [
        Q.where(BookColumns.CREATED_AT, Q.notEq(null)),
    ]);

    const currentlyReadingBooks = useMemo(
        () =>
            allBooks
                .filter(book => book.lastReadAt)
                .sort((a, b) => b[BookFields.LAST_READ_AT].getTime() - a[BookFields.LAST_READ_AT].getTime()),
        [allBooks],
    );

    const recentlyAddedBooks = useMemo(
        () =>
            allBooks
                .slice()
                .sort((a, b) => b[BookFields.CREATED_AT].getTime() - a[BookFields.CREATED_AT].getTime()),
        [allBooks],
    );

    return { allBooks, currentlyReadingBooks, recentlyAddedBooks };
}
