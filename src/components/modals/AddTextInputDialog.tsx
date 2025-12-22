import { TAddTextInputDialogProps, TDefaultModalProps } from "@/src/types/props";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from '@/src/contexts/ThemeContext';
import { FontStyles } from "../ui/styles/styles";
import BaseDialogModal from "./BaseDialogModal";


export default function AddTextInputDialog({visible, changeVisibility, onDismissModal, onSave}: TAddTextInputDialogProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const {t} = useTranslation();
    const { colors } = useTheme();

    // const [modalVisible, setModalVisible] = useState(true);
    const [title, setTitle] = useState<string>("");
    function onTitleChange(value: string){
        setTitle(value)
    }
    
    function dismissModal(){
        changeVisibility(false);
        return true; // Important to return true to prevent default behavior
    }
    async function saveText(){
        if (!title.trim().length) {
            Alert.alert(
                t("alert.input_text_dialog_error_title"), 
                t("alert.add_text_input_dialog_error_message")
            );
            return;
        }
        await onSave(title);
    }
    // useEffect(() => {
    //     if (note) {
    //         setTitle(note.title)
    //         setDescription(note.currentText || note.initialText);
    //         setSelectedColor(note.color!)
    //     }
    // }, [note])
    return (
        <BaseDialogModal
            visible={visible}
            changeVisibility={changeVisibility}
            dismissModalOnOutsidePress={true}
        >
            <Pressable style={styles.mainView}>
                {/* <Text 
                    style={[GeneralStyles.centerAlignedText, GeneralStyles.titleText]} 
                >{t("modal.edit_note_label_text")}</Text> */}
                <View style={styles.title}>
                    <Text style={styles.titleText}>{t("modal.title_label")}</Text>
                    <TextInput
                        value={title}
                        onChangeText={onTitleChange}
                        style={[
                            styles.textInput,
                            title ? styles.inputText : styles.placeholder
                        ]}
                        placeholder={t("modal.add_text_input_add_title_placeholder")}
                    />

                </View>
                <View style={styles.buttonsView}>
                    <TextButton 
                        labelText={t("modal.dismiss_text")} 
                        // onPress={navigateToResetPassword}
                        onPress={dismissModal}
                        marginTop={0}
                        marginRight={"auto"}
                        // alignSelf="flex-end"
                        marginBottom={0}
                        textColor={colors.primaryColor}
                    />
                    <PrimaryButton
                        labelText={t("modal.save_text")}
                        onPress={saveText}
                        marginTop={0}
                        marginBottom={0}
                    />
                </View>
            </Pressable> 
        </BaseDialogModal>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        backgroundColor: "#00000099",
        width: "100%",
    },
    mainView: {
        backgroundColor: colors.cardBackground, 
        // minWidth: 300, 
        // width: "100%",
        // maxWidth: 500, 
        width: 300,
        height: 200, 
        margin: "auto", 
        marginHorizontal: 20, 
        alignSelf: "center", 
        padding: 24,
        borderRadius: 28,
        borderColor: colors.cardBackground,
        elevation: 2,
        shadowColor: colors.cardBackground,
        // flexGrow: 1,
    },
    title: {
        marginVertical: 16
    },
    titleText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: colors.activeTabLabel
    },
    textInput: {
        // width: "100%",
        height: 50,
        backgroundColor: colors.primaryBackground,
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
        color: colors.titleText
    },
    placeholder: {
        fontFamily: FontStyles.placeholder.fontName,
        fontSize: FontStyles.placeholder.fontSize,
    },
})