import { BookColumns } from "@/src/data/wmdb/enums/TableColumns";
import useDatabaseTable from "@/src/hooks/useDatabaseTable";
import { Routes } from "@/src/types/Enums";
import { Q } from "@nozbe/watermelondb";
import { router } from "expo-router";
import React, { useEffect, useMemo } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { BookFields } from "../../data/wmdb/enums/ModelFields";
import { TableNames } from "../../data/wmdb/enums/TableNames";
import Book from "../../data/wmdb/models/Book";
import CurrentlyReadingCard from "../cards/CurrentlyReadingCard";
import RecentlyAddedCard from "../cards/RecentlyAddedCard";
import ParallaxBanner from "../carousels/parallax";
import Colors from "../ui/colors";
import NoItemView from "../views/NoItemView";

export default function HomeScreen(): React.JSX.Element {
    // Fetch all books once
    const allBooks = useDatabaseTable<Book>(TableNames.BOOKS, [
        Q.where(BookColumns.CREATED_AT, Q.notEq(null))
    ]);

    // const book = useDatabaseItem<Book>(TableNames.BOOKS, "YAKbaCLgyo66fKpR");

    const currentlyReadingBooks = useMemo(() => {
        return allBooks
            .filter(book => book.lastReadAt) // Filter only books that have a lastReadAt value
            .sort((a, b) => b[BookFields.LAST_READ_AT].getTime() - a[BookFields.LAST_READ_AT].getTime());
    }, [allBooks]);
    const recentlyAddedBooks = useMemo(() => {
        return allBooks
            .slice()
            .sort((a, b) => b[BookFields.CREATED_AT].getTime() - a[BookFields.CREATED_AT].getTime());
    }, [allBooks]);

    function handleNoItemPress() {
        router.push(Routes.ADD)
    }
    async function pullChangesFromDb() {
        // await syncDB()
    }
    useEffect(() => {

    }, [])

    return (
        <ScrollView style={styles.scrollView}
            contentContainerStyle={[
                styles.scrollViewContentContainer,
                allBooks?.length === 0 ? {
                    paddingBottom: 0,
                    flex: 1,
                } : {}
            ]}
        >
            {allBooks?.length > 0 ?
                <>
                    <ParallaxBanner />
                    <CurrentlyReadingCard
                        data={currentlyReadingBooks}
                    />
                    <RecentlyAddedCard
                        data={recentlyAddedBooks}
                    />
                </>
                :
                <NoItemView
                    text="No document added yet. Click on Add button to add a document."
                    onPress={handleNoItemPress}
                />
            }
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
        // backgroundColor: "white",
    },
    scrollViewContentContainer: {
        paddingBottom: 100,
        // flex: 1
    },
})