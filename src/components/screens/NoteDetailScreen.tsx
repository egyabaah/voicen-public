import { NoteFields } from '@/src/data/wmdb/enums/ModelFields';
import { TableNames } from '@/src/data/wmdb/enums/TableNames';
import Book from '@/src/data/wmdb/models/Book';
import Note from '@/src/data/wmdb/models/Note';
import { useDatabaseItem } from '@/src/hooks/useDatabaseItem';
import { TNoteDetailScreen } from '@/src/types/props';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DEFAULT_NOTE_BACKGROUND_COLOR } from '../others/constants';
import { TColorObject } from '../ui/colors';
import { FontStyles, Margins } from '../ui/styles/styles';
import { formatDate } from '../utils/displayUtils';
import { useGeneralStyles } from '../ui/styles/generalStyles';
import { Stack, useNavigation } from 'expo-router';
import AddNoteModal from '../modals/AddNoteModal';
import PressableIcon from '../buttons/PressableIcon';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

export default function NoteDetailScreen({noteId}: TNoteDetailScreen): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t } = useTranslation();
    const note = useDatabaseItem<Note>(TableNames.NOTES, noteId);
    const book = useDatabaseItem<Book>(TableNames.BOOKS, note?.[NoteFields.BOOK]?.id || "");
    const [noteModalVisible, setNoteModalVisible] = useState(false);
    const navigation = useNavigation();

    useEffect(()=>{
        navigation.setOptions({
            headerRight: () => (
                <View style={{height: "100%", justifyContent: "center"}}>

                    <PressableIcon
                        iconName="square-edit-outline"
                        iconSize={24}
                        iconColor={colors.titleText}
                        onPress={handleOnHeaderRightPress}
                        hitSlop={10}
                        pressableStyle={{ marginRight: Margins.m, }}
                        materialCommunity={true}
                    />
                </View>
            )
        })

    }, [navigation])

    function changeNoteModalVisible(value: boolean) {
        // console.log("NOTE MODAL PRESSED")
        setNoteModalVisible(value)
    }

    function handleOnHeaderRightPress(){
        changeNoteModalVisible(true)
    }

    if (!note) {
        // return <LoadingSpinner />;
        return <Text>Loading...</Text>;
    }

    return (
        <>
            {/* <Stack.Screen
                // options={{
                //     headerRight: () => (
                //         <View style={{height: "100%"}}>

                //             <PressableIcon
                //                 iconName="square-edit-outline"
                //                 iconSize={24}
                //                 iconColor={Colors.general.black}
                //                 onPress={handleOnHeaderRightPress}
                //                 hitSlop={10}
                //                 pressableStyle={{ marginRight: Margins.m, backgroundColor: 'green', marginTop: 3, marginBottom: 3  }}
                //                 materialCommunity={true}
                //             />
                //         </View>
                //     )
                // }} 
            // /> */}
            <View style={styles.container}>
                <ScrollView
                    style={[
                        styles.contentContainer,
                        { backgroundColor: note?.color || DEFAULT_NOTE_BACKGROUND_COLOR }
                    ]}
                >
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>{note?.title}</Text>
                        <Text style={[GeneralStyles.subtitleText, styles.bookTitle]}>{book?.title || note[NoteFields.BOOK_TITLE]}</Text>
                    </View>
                    <View style={styles.noteContainer}>
                        <Text style={styles.content}>{note[NoteFields.CURRENT_TEXT] || note[NoteFields.INITIAL_TEXT]}</Text>
                    </View>
                    <View style={styles.dateContainer}>
                        <Text style={[GeneralStyles.subtitleText, styles.dateText]}>
                            {t('general.last_modified_text')}: {formatDate(note?.[NoteFields.UPDATED_AT] || note[NoteFields.CREATED_AT])}
                        </Text>
                        <Text style={[GeneralStyles.subtitleText, styles.dateText]}>
                            {t('general.created_at_text')}: {formatDate(note[NoteFields.CREATED_AT])}
                        </Text>
                    </View>
                </ScrollView>
                <AddNoteModal
                    visible={noteModalVisible}
                    changeVisibility={changeNoteModalVisible}
                    note={note}
                    // onDismissModal={handleNoteModalOnDismiss}
                />
            </View>
        </>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    contentContainer: {
        flex: 1,
        padding: Margins.l,
        borderRadius: 12,
    },
    titleContainer: {
        marginBottom: Margins.xl
    },
    noteContainer: {
        marginBottom: Margins.xl
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        // marginBottom: Margins.m,
        color: colors.primaryColor,
        fontFamily: FontStyles.title.fontName,
        marginBottom: 0
    },
    bookTitle: {
        // fontSize: 16,
        // color: Colors.light.secondaryText,
        marginTop: 0,
        fontStyle: "italic",
        // marginBottom: Margins.l,
    },
    content: {
        fontSize: 16,
        lineHeight: 24,
        // color: Colors.light.primaryText,
        color: colors.titleText,
        // marginBottom: Margins.xl,
        fontFamily: FontStyles.noteInput.fontName

    },
    dateContainer: {
        marginLeft: "auto",
        marginBottom: Margins.xl
    },
    dateText: {
        fontSize: 14,
        // color: Colors.light.tertiaryText,
        // marginTop: 'auto',
        textAlign: "right",
        
    },
}); 