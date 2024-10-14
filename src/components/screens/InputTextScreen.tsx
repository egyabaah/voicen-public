import React from "react";
import { StyleSheet, View, Text, TextInput, SafeAreaView  } from "react-native";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";

export default function InputTextScreen(): React.JSX.Element {
    return (
        <SafeAreaView style={styles.mainView}>
            <TextInput
                placeholder="Type, paste or edit text here"
                placeholderTextColor={"gray"}
                style={styles.textInput}
                multiline={true}
                textAlignVertical="top"
                
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        // backgroundColor: Colors.light.background,
        backgroundColor: Colors.light.secondaryBackground
    },
    textInput: {
        fontSize: 16,
        marginTop: Margins.l,
        paddingHorizontal: 10,
        height: "100%",
    }
})