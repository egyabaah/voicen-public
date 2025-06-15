import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import BaseDialogModal from "./BaseDialogModal";
import { TAlertDialogProps } from "@/src/types/props";



export default function DefaultAlertDialog({
    visible,
    changeVisibility,
    title,
    message,
    confirmText,
    cancelText,
    onConfirm,
    onCancel
}: TAlertDialogProps): React.JSX.Element {
    const { t } = useTranslation();

    function handleConfirm() {
        changeVisibility(false);
        onConfirm?.();
    }

    function handleCancel() {
        changeVisibility(false);
        onCancel?.();
    }

    return (
        <BaseDialogModal
            visible={visible}
            changeVisibility={changeVisibility}
        >
            <Pressable style={styles.mainView}>
                <View style={styles.content}>
                    {title && (
                        <View style={styles.titleTextView}>
                            <Text style={styles.titleText}>{title}</Text>
                        </View>
                    )}
                    <Text style={styles.messageText}>{message}</Text>
                </View>
                <View style={[styles.buttonsView, !cancelText && styles.centeredButtons]}>
                    {cancelText && (
                        <TextButton 
                            labelText={cancelText}
                            onPress={handleCancel}
                            marginTop={0}
                            marginRight={"auto"}
                            marginBottom={0}
                            textColor={Colors.light.primaryColor}
                            borderColor={Colors.light.primaryColor}
                            width={120}

                        />
                    )}
                    <PrimaryButton
                        labelText={confirmText || t("general.ok_text")}
                        onPress={handleConfirm}
                        marginTop={0}
                        marginBottom={0}
                        alignSelf={!cancelText ? "center" : undefined}
                        width={cancelText? 120: "100%"}
                        // min
                    />
                </View>
            </Pressable>
        </BaseDialogModal>
    );
}

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: Colors.general.white,
        width: 300,
        minHeight: 150,
        margin: "auto",
        marginHorizontal: 20,
        alignSelf: "center",
        padding: 24,
        borderRadius: 28,
        borderColor: Colors.general.white,
        elevation: 2,
        shadowColor: Colors.general.white,
        justifyContent: "center"
    },
    content: {
        flex: 1,
        // marginVertical: 16,
    },
    titleText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 16,
        color: Colors.light.activeTabLabel,
        // marginBottom: 12,
    },
    messageText: {
        fontFamily: FontStyles.subtitle.fontName,
        fontSize: 16,
        // color: Colors.light.text,
        color: Colors.light.mainText,
        // lineHeight: 22,
    },
    buttonsView: {
        flexDirection: "row",
        marginTop: Margins.xl
        // marginTop: 10,
    },
    centeredButtons: {
        justifyContent: "center",
    },
    titleTextView: {
        borderBottomWidth: 1, 
        borderBottomColor: Colors.light.primaryColor,
        marginBottom: Margins.l
    }
});