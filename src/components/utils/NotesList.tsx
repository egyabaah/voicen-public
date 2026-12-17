import { NoteFields } from "@/src/data/wmdb/enums/ModelFields";
import { NoteColumns } from "@/src/data/wmdb/enums/TableColumns";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import Note from "@/src/data/wmdb/models/Note";
import useDatabaseTable from "@/src/hooks/useDatabaseTable";
import { Q } from "@nozbe/watermelondb";
import React, { useCallback, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import NoteItemCard from "../cards/NoteItemCard";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { FontStyles, Margins } from "../ui/styles/styles";
import { formatDate } from "./displayUtils";
import { LegendList, LegendListRenderItemProps } from "@legendapp/list";

export default function NotesList() :  React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const allNotes = useDatabaseTable<Note>(TableNames.NOTES, [
        Q.where(NoteColumns.CREATED_AT, Q.notEq(null))
    ]);

    const sortedNotes = useMemo(() => {
        return allNotes
            .filter(note => note.createdAt)
            .sort((a, b) => (b[NoteFields.UPDATED_AT] || b[NoteFields.CREATED_AT]).getTime() - (a[NoteFields.UPDATED_AT] ||  a[NoteFields.CREATED_AT]).getTime());
    }, [allNotes]);

    const renderNoteItem = useCallback(({ item: note, index }: LegendListRenderItemProps<Note>) => {
        return (
            <View>
                <NoteItemCard
                    noteId={note.id}
                    title={note.title}
                    bookTitle={note.bookTitle}
                    color={note.color || ""}
                    position={index}
                    note={note[NoteFields.CURRENT_TEXT] || note[NoteFields.INITIAL_TEXT]}
                    date={formatDate(note?.[NoteFields.UPDATED_AT] || note[NoteFields.CREATED_AT])}
                />
            </View>
        );
    }, []);

    return(
        <View style={styles.mainView}>
            <LegendList
                data={sortedNotes}
                keyExtractor={(item) => item.id}
                renderItem={renderNoteItem}
                estimatedItemSize={110}
                nestedScrollEnabled
                indicatorStyle="white"
                contentContainerStyle={styles.flashlistContentContainer}
                extraData={sortedNotes}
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