import { BookColumns } from "@/src/data/wmdb/enums/TableColumns";
import useDatabaseTable from "@/src/hooks/useDatabaseTable";
import { Routes } from "@/src/types/Enums";
import { Q } from "@nozbe/watermelondb";
import { router } from "expo-router";
import React, { useEffect, useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BookFields } from "../../data/wmdb/enums/ModelFields";
import { TableNames } from "../../data/wmdb/enums/TableNames";
import Book from "../../data/wmdb/models/Book";
import CurrentlyReadingCard from "../cards/CurrentlyReadingCard";
import RecentlyAddedCard from "../cards/RecentlyAddedCard";
import ParallaxBanner from "../carousels/parallax";
import Colors, { TColorObject } from "../ui/colors";
import NoItemView from "../views/NoItemView";
import { useTranslation } from "react-i18next";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function HomeScreen(): React.JSX.Element {
    const { t } = useTranslation();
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
    const styles = useThemedStyles(makeStyles);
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
                    {/* <ParallaxBanner /> */}
                    <View style={{minHeight: 20 + (Math.min(currentlyReadingBooks.length, 3) * 86)}}>
                        <CurrentlyReadingCard
                            data={currentlyReadingBooks}
                        />
                    </View>
                    <View style={{marginTop: 10, minHeight: 20 + (Math.min(recentlyAddedBooks.length, 3) * 86)}}>
                        
                        <RecentlyAddedCard
                            data={recentlyAddedBooks}
                        />
                    </View>
                </>
                :
                <NoItemView
                    text={t("home.no_item_text")}
                    onPress={handleNoItemPress}
                />
            }
        </ScrollView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground,
    },
    scrollViewContentContainer: {
        paddingBottom: 140,
    },
})