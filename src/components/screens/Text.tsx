import React from "react";
import { StyleSheet, View, Text, TextInput  } from "react-native";
import Colors from "../ui/colors";

export default function TextScreen(): React.JSX.Element {
    return (
        <View style={styles.mainView}>
            <TextInput
                placeholder="Type, paste or edit text here"
                placeholderTextColor={"gray"}
                style={styles.textInput}
                multiline={true}
                textAlignVertical="top"
                
            />
        </View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        // backgroundColor: Colors.light.background,
        backgroundColor: Colors.light.mainBackground
    },
    textInput: {
        fontSize: 16,
        marginTop: 10,
        paddingHorizontal: 10,
        height: "100%",
    }
})