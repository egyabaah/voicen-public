import { NoteFields } from "@/src/data/wmdb/enums/ModelFields";
import NoteService from "@/src/data/wmdb/services/NoteService";
import { TAddNoteModalProps } from "@/src/types/props";
import { useEffect, useState } from "react";
import { ActivityIndicator, ColorValue, Modal, Pressable, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import Colors, { NotesColors } from "../ui/colors";
import GeneralStyles from "../ui/styles/generalStyles";
import { FontStyles } from "../ui/styles/styles";
import ColorSwatch from "../views/ColorSwatch";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function AddNoteModal({visible, changeVisibility, note, onDismissModal}: TAddNoteModalProps): React.JSX.Element {
    const {t} = useTranslation();

    // const [modalVisible, setModalVisible] = useState(true);
    const [title, setTitle] = useState<string>(note?.title || "");
    const [description, setDescription] = useState<string>(note?.currentText || note?.initialText || "");
    const [selectedColor, setSelectedColor] = useState<ColorValue>(note?.color! || "")
    const {height} = useWindowDimensions();
    function onTitleChange(value: string){
        setTitle(value)
    }
    function onDescriptionChange(value: string){
        setDescription(value);
    }
    function dismissModal(){
        changeVisibility(false);
        return true; // Important to return true to prevent default behavior
    }
    async function updateNote(){
        await NoteService.updateNote(note!.id, {
            [NoteFields.TITLE]: title,
            [NoteFields.CURRENT_TEXT]: description,
            [NoteFields.COLOR]: selectedColor as string
        })
        dismissModal();
        onDismissModal?.();
    }
    const insets = useSafeAreaInsets();
    useEffect(() => {
        if (note) {
            setTitle(note.title)
            setDescription(note.currentText || note.initialText);
            setSelectedColor(note.color!)
        }
    }, [note])
    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={dismissModal}
        >
            <Pressable
                onPress={dismissModal}
            >

                <KeyboardAwareScrollView
                    style={[styles.container, {height: height, paddingTop: insets.top, paddingBottom: insets.bottom}]}
                    contentContainerStyle={{justifyContent: "center", marginVertical: "auto"}}
                    
                >
                    {note ?
                        <Pressable style={styles.mainView}>
                            <Text 
                                style={[GeneralStyles.centerAlignedText, GeneralStyles.titleText]} 
                            >{t("modal.edit_note_label_text")}</Text>
                            <View style={styles.noteTitle}>
                                <Text style={styles.noteTitleText}>{t("modal.edit_note_note_title_label")}</Text>
                                <TextInput
                                    value={title}
                                    onChangeText={onTitleChange}
                                    style={[
                                        styles.textInput,
                                        title ? styles.inputText : styles.placeholder
                                    ]}
                                    placeholder={t("modal.edit_note_note_title_placeholder_text")}
                                />

                            </View>
                            <View>
                                <Text style={styles.noteTitleText}>{t("modal.edit_note_note_description_label")}</Text>
                                <TextInput
                                    value={description}
                                    onChangeText={onDescriptionChange}
                                    multiline={true}
                                    style={[
                                        styles.textInput, 
                                        {height: 120, textAlignVertical: "top"},
                                        description ? styles.inputText : styles.placeholder
                                    ]}
                                    placeholder={t("modal.edit_note_note_description_placeholder_text")}
                                />
                            </View>
                            <View style={styles.colorsView}>
                                <ColorSwatch
                                    colors={NotesColors}
                                    onSelect={(color: ColorValue)=>{setSelectedColor(color)}}
                                    selectedColor={selectedColor}
                                />
                            </View>
                            <View style={styles.buttonsView}>
                                <TextButton 
                                    labelText={t("modal.edit_note_dismiss_text")} 
                                    // onPress={navigateToResetPassword}
                                    onPress={dismissModal}
                                    marginTop={0}
                                    marginRight={"auto"}
                                    // alignSelf="flex-end"
                                    marginBottom={0}
                                    textColor={Colors.light.primaryColor}
                                />
                                <PrimaryButton
                                    labelText={t("modal.edit_note_save_text")}
                                    onPress={updateNote}
                                    marginTop={0}
                                    marginBottom={0}
                                />
                            </View>
                        </Pressable> 
                        :
                        <View style={{width: "100%", height: "100%", justifyContent: "center"}}>

                            <ActivityIndicator size={"large"} color={Colors.light.primaryColor}/>
                        </View>
                    }
                    {/* <View style={styles.container}> */}
                        
                    {/* </View> */}
                </KeyboardAwareScrollView>
            </Pressable>

        </Modal>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#00000099",
        width: "100%",
    },
    mainView: {
        backgroundColor: Colors.general.white, 
        // minWidth: 300, 
        // width: "100%",
        // maxWidth: 500, 
        width: 300,
        height: 450, 
        margin: "auto", 
        marginHorizontal: 20, 
        alignSelf: "center", 
        padding: 24,
        borderRadius: 28,
        borderColor: Colors.general.white,
        elevation: 2,
        shadowColor: Colors.general.white,
        // flexGrow: 1,
    },
    titleText: {

    },
    noteTitle: {
        marginVertical: 16
    },
    noteTitleText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: Colors.light.activeTabLabel
    },
    textInput: {
        // width: "100%",
        height: 50,
        backgroundColor: Colors.light.primaryBackground,
        borderRadius: 10,
        padding: 10,
        // flexShrink: 1,
        // minWidth: 0,
        // flexGrow:1, 
        // marginHorizontal: "auto",
        // flex: 1,
        maxWidth: 500    
    },
    colorsView: {
        marginVertical: 16
    },
    buttonsView: {
        flexDirection: "row",
        marginTop: 10
    },
    inputText: {
        fontFamily: FontStyles.inputText.fontName,
        fontSize: 15,
    },
    placeholder: {
        fontFamily: FontStyles.placeholder.fontName,
        fontSize: FontStyles.placeholder.fontSize,
    },
})