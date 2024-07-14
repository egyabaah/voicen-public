import React, { useRef, useState } from "react";
import { StyleSheet, View, Text, Pressable, TextInput, Platform } from "react-native";
import Colors from "../ui/colors";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { FontStyles } from "../ui/styles/styles";


type TSearchBarProps = {
    onFocus?: ()=>{},
    onBlur?: ()=>{},
}
const isIOS = Platform.OS === "ios"
export default function SearchBar(props: TSearchBarProps): React.JSX.Element {
    const textInputRef = useRef<TextInput>(null)
    function focusOnTextInput(){
        if (textInputRef.current) {
            textInputRef.current.blur()
            textInputRef.current.focus();
        }
    }
    const [searchTerm, setSearchTerm] = useState("")
    return (
        <Pressable onPress={focusOnTextInput} style={styles.mainView}>
            <View style={styles.searchIconView}>
                <MaterialCommunityIcon name="magnify" iconColor={"black"}/>
                {/* <Text style={{color: "#777777"}}>Enter Text here</Text> */}
                <TextInput
                    ref={textInputRef}
                    onFocus={props.onFocus}
                    onBlur={props.onBlur}
                    style={[styles.textInput, searchTerm ? styles.searchText : styles.placeholder]}
                    placeholder="Search..."
                    value={searchTerm}
                    onChangeText={text => {
                        setSearchTerm(text);
                        // setShowSuggestions(text.length > 0);
                    }}
                    enterKeyHint="search"
                />
            </View>
            {/* <Text>Enter Text here</Text> */}

        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: 230,
        height: 44,
        backgroundColor: Colors.light.searchBackground,
        borderRadius: isIOS ? 12 :  50,
        marginLeft: 20,
        borderColor: Colors.light.primaryColor,
        // borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden"
    },
    searchIconView: {
        // justifyContent: "center",
        height: "100%",
        marginLeft: 20,
        // marginHorizontal: 10,
        // backgroundColor: "red",
        alignItems: "center",
        flexDirection: "row",
        flex: 1
    },
    searchText: {
        fontFamily: FontStyles.searchText.fontName,
        fontSize: FontStyles.searchText.fontSize,
    },
    textInput: {
        // width: "100%"
        flex: 1,
        paddingRight: 20
    },
    placeholder: {
        fontFamily: FontStyles.placeholder.fontName,
        fontSize: FontStyles.placeholder.fontSize,
    },
})