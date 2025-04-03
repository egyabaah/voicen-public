import React, { useEffect, useState } from "react";
import { StyleSheet, View, TextInput, useWindowDimensions, Keyboard, Alert } from "react-native";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PrimaryButton from "../buttons/PrimaryButton";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useTranslation } from "react-i18next";
import AddTextInputDialog from "../modals/AddTextInputDialog";
import FileService from "@/src/services/io/FileService";
import { Routes } from "@/src/types/Enums";
import { router, useLocalSearchParams } from "expo-router";
import { createDefaultBook } from "../utils/bookUtils";
import { useSync } from "../contexts/SyncContext";
import LoadingModal from "../modals/LoadingModal";

export default function InputTextScreen(): React.JSX.Element {
    const { initialText } = useLocalSearchParams(); // Get filePath param

    const { t } = useTranslation();
    const { height } = useWindowDimensions();
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [loadingModalVisible, setLoadingModalVisible] = useState(false);
    const [addTitleModalVisible, setAddTitleModalVisible] = useState(false);
    const [text, setText] = useState("");
    const { enqueueFileUpload } = useSync();

    function changeModalVisible(value: boolean) {
        // console.log("NOTE MODAL PRESSED")
        setAddTitleModalVisible(value)
    }


async function handleTextChange(newText: string) {
    setText(newText.replace(/￼/g, "\n\n"));
}

    function handleContinuePress() {
        if (!text.trim()) {
            Alert.alert(t("alert.input_text_dialog_error_title"), t("alert.input_text_dialog_error_message"));
            return;
        }
        changeModalVisible(true)
    }

    async function saveText(title: string) {
        try {
            setLoadingModalVisible(true);
            const result = await FileService.saveTextInputAsFile(text, title);
            const book = await createDefaultBook(result)

            if (book) {
                // console.log("enqueeFileUp", enqueueFileUpload)
                await enqueueFileUpload(book.id);
                // console.log('Document added to library:', book);
                // Makes back button redirect to home
                // await router.replace(Routes.HOME);
                router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
                setLoadingModalVisible(false);
                return;
            } else {
                throw new Error("Failed to create book");
            }
        } catch (error) {
            console.log("err");
            console.log('Error picking file:', error);
            setLoadingModalVisible(false);
            Alert.alert(t("general.error_text"), t("alert.add_document_error"));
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
        <KeyboardAwareScrollView
            style={styles.mainView}
            contentContainerStyle={[styles.scrollContentContainer, { height: isKeyboardVisible ? height - 10 : "100%" }]}
            keyboardShouldPersistTaps="handled"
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
            <LoadingModal
                visible={loadingModalVisible} 
                changeVisibility={(value: boolean)=>{}}
                disableClosePressable={true}
                loadingText={t("add.screen_loading_modal_text")}
            />
        </KeyboardAwareScrollView>
    );
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: Colors.light.secondaryBackground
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
    },
    buttonView: {
        marginTop: 'auto',
        marginHorizontal: Margins.l,
        // marginBottom: Margins.l,
        // flex: 1
    }
});