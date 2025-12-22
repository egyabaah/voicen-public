import React, { useEffect, useState } from "react";
import { StyleSheet, View, TextInput, useWindowDimensions, Keyboard} from "react-native";
import { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PrimaryButton from "../buttons/PrimaryButton";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { useTranslation } from "react-i18next";
import AddTextInputDialog from "../modals/AddTextInputDialog";
import FileService from "@/src/services/io/FileService";
import { Routes } from "@/src/types/Enums";
import { router, useLocalSearchParams } from "expo-router";
import { createDefaultBook } from "../utils/bookUtils";
import { useSync } from "../contexts/SyncContext";
import { useModal } from "../contexts/ModalContext";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function InputTextScreen(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { initialText } = useLocalSearchParams(); // Get filePath param

    const { showLoading, hideLoading, showAlert, hideAlert } = useModal();


    const { t } = useTranslation();
    const { height } = useWindowDimensions();
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [addTitleModalVisible, setAddTitleModalVisible] = useState(false);
    const [text, setText] = useState("");
    const { enqueueFileUpload } = useSync();

    function changeModalVisible(value: boolean) {
        // console.log("NOTE MODAL PRESSED")
        setAddTitleModalVisible(value)
    }

    function showLoadingModal() {
        showLoading({
            loadingText: t("add.screen_loading_modal_text"),
            disableClosePressable: true,
        });
    }
    function hideLoadingModal() {
        hideLoading();
    }


    async function handleTextChange(newText: string) {
        setText(newText.replace(/￼/g, "\n\n"));
    }

    function handleContinuePress() {
        if (!text.trim()) {
            showAlert({ 
                title: t("alert.input_text_dialog_error_title"), 
                message: t("alert.input_text_dialog_error_message"),
                confirmText: "OK",
            });
            return;
        }
        changeModalVisible(true)
    }

    async function saveText(title: string) {
        try {
            showLoadingModal();
            const result = await FileService.saveTextInputAsFile(text, title);
            const book = await createDefaultBook(result);

            if (book) {
                // console.log("enqueeFileUp", enqueueFileUpload)
                await enqueueFileUpload(book.id);
                router.replace(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
                // hideLoadingModal();
                return;
            } else {
                throw new Error("Failed to create book");
            }
        } catch (error) {
            // console.log("err");
            console.log('Error picking file:', error);
            hideLoadingModal();
            showAlert({
                title: t("general.error_text"), 
                message: t("alert.add_document_error"),
                confirmText: "OK",
            });
        }
    }
    

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
                // console.log('Keyboard is shown');
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
                // console.log('Keyboard is hidden');
            }
        );

        // Cleanup function
        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    useEffect(()=>{
        if (initialText) {
            let finalInitialText = Array.isArray(initialText) ? initialText[0] : initialText;
            handleTextChange(finalInitialText);
        }
    }, [initialText])
    return (
        <KeyboardAvoidingView
            style={styles.mainView}
            behavior="translate-with-padding"
            keyboardVerticalOffset={80}
        >
            <View style={styles.contentContainer}>
                <TextInput
                    placeholder={t("add.input_text_placeholder")}
                    placeholderTextColor={"gray"}
                    value={text}
                    onChangeText={handleTextChange}
                    style={styles.textInput}
                    multiline={true}
                    textAlignVertical="top"
                />
            </View>
            <View style={styles.buttonView}>
                <PrimaryButton
                    labelText={t("general.continue_text").toUpperCase()}
                    onPress={handleContinuePress}
                    width={"100%"}
                    marginBottom={Margins.xl}
                    marginTop={0}
                    hitSlop={10}
                />
            </View>
            <AddTextInputDialog
                visible={addTitleModalVisible}
                changeVisibility={changeModalVisible}
                onSave={saveText}
            />
        </KeyboardAvoidingView>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: colors.secondaryBackground
    },
    scrollContentContainer: {
        // flexGrow: 1, // Important for filling the screen
    },
    contentContainer: {
        flex: 1,
        // padding: Margins.l,
    },
    textInput: {
        fontSize: 16,
        paddingVertical: Margins.l,
        paddingHorizontal: 10,
        flex: 1,
        color: colors.titleText,
    },
    buttonView: {
        marginTop: 'auto',
        backgroundColor: colors.cardBackground,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderTopColor: colors.inactiveBorder,
        borderTopWidth: 1,
        // marginBottom: Margins.l,
        // flex: 1
    }
});