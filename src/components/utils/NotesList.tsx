import { NoteFields } from "@/src/data/wmdb/enums/ModelFields";
import { NoteColumns } from "@/src/data/wmdb/enums/TableColumns";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import Note from "@/src/data/wmdb/models/Note";
import useDatabaseTable from "@/src/hooks/useDatabaseTable";
import { Q } from "@nozbe/watermelondb";
import { FlashList } from "@shopify/flash-list";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import NoteItemCard from "../cards/NoteItemCard";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { FontStyles, Margins } from "../ui/styles/styles";
import { formatDate } from "./displayUtils";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";

// const sampleData = [1, 2, 3, 4, 5, 6, 3, 5, 2, 2, 5]
export default function NotesList() :  React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const allNotes = useDatabaseTable<Note>(TableNames.NOTES, [
        Q.where(NoteColumns.CREATED_AT, Q.notEq(null))
    ]);

    const updateCounter = useRef(0);


    const sortedNotes = useMemo(() => {
        // console.log("Changed")
        // Hack to force rerender data when a deep object property changes but not the arrangement of list
        updateCounter.current += 1;
        return allNotes
            .filter(note => note.createdAt) // Filter only books that have a lastReadAt value
            .sort((a, b) => (b[NoteFields.UPDATED_AT] || b[NoteFields.CREATED_AT]).getTime() - (a[NoteFields.UPDATED_AT] ||  a[NoteFields.CREATED_AT]).getTime());
    }, [allNotes]);  

    const renderNoteItem = useCallback(({ item: note, index }: LegendListRenderItemProps<Note>) => {
        // console.log(note.color);
        return (
            <View>

                <NoteItemCard
                    noteId={note.id}  // Pass just the ID
                    title={note.title}  // Pass display data for list performance
                    bookTitle={note.bookTitle}
                    color={note.color || ""}
                    position={index}
                    note={note[NoteFields.CURRENT_TEXT] || note[NoteFields.INITIAL_TEXT]}
                    date={formatDate(note?.[NoteFields.UPDATED_AT] || note[NoteFields.CREATED_AT])}
                />
            </View>
        );
    }, []);

    // const book = useDatabaseItem<Book>(TableNames.BOOKS, "YAKbaCLgyo66fKpR");
    return(
        
        <View style={styles.mainView}>
            <LegendList
                data={sortedNotes}
                renderItem={renderNoteItem}
                estimatedItemSize={110}
                nestedScrollEnabled
                indicatorStyle="white"
                contentContainerStyle={styles.flashlistContentContainer}
                extraData={updateCounter.current}
                recycleItems
            />
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        
        flex: 1,
        
    },
    titleView: {
        marginTop: Margins.m,
    },
    title: {
        marginLeft: Margins.xxl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: colors.subtitleText
    },
    moreTextPressable: {
        textAlign: "right",
        marginRight: Margins.xl,
        marginVertical: Margins.m,
        alignSelf: "flex-end"
    },
    flashlistContentContainer: {
        paddingBottom: 140,
        paddingTop: 10
    },
})