import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Text, Pressable, TextInput, Platform, Animated } from "react-native";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { FontStyles, Margins } from "../ui/styles/styles";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { SlideInRight } from "react-native-reanimated";
import { useTranslation } from "react-i18next";


type TSearchBarProps = {
    onFocus?: ()=>{},
    onBlur?: ()=>{},
    shouldAnimate?: boolean
}
const isIOS = Platform.OS === "ios"
export default function SearchBar(props: TSearchBarProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const {t} = useTranslation();
    const textInputRef = useRef<TextInput>(null)
    function focusOnTextInput(){
        if (textInputRef.current) {
            textInputRef.current.blur()
            textInputRef.current.focus();
        }
    }
    const translateXAnim = useRef(new Animated.Value(props.shouldAnimate ? 230 : 0)).current

    function animateSearchToScreen(value: number){
        translateXAnim.setValue(230)
        Animated.timing(translateXAnim, {
            toValue: value,
            duration: 400,
            useNativeDriver: true
        }).start()
    }

    // useEffect(()=>{
    //     if (props.shouldAnimate){
    //         animateSearchToScreen(0)
    //     }
    // }, [])
    const [searchTerm, setSearchTerm] = useState("")
    return (
        <AnimatedPressable 
            onPress={focusOnTextInput} 
            style={[
                styles.mainView, 
                // {transform: [{translateX: translateXAnim}]}
            ]}
            entering={props.shouldAnimate ? SlideInRight : undefined}
        >
            <View style={styles.searchIconView}>
                <MaterialCommunityIcon name="magnify" iconColor={colors.normalIcon}/>
                {/* <Text style={{color: "#777777"}}>Enter Text here</Text> */}
                <TextInput
                    ref={textInputRef}
                    onFocus={props.onFocus}
                    onBlur={props.onBlur}
                    style={[styles.textInput, searchTerm ? styles.searchText : styles.placeholder]}
                    placeholder={t("search.home_placeholder")}
                    value={searchTerm}
                    onChangeText={text => {
                        setSearchTerm(text);
                        // setShowSuggestions(text.length > 0);
                    }}
                    enterKeyHint="search"
                />
            </View>
            {/* <Text>Enter Text here</Text> */}

        </AnimatedPressable>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        width: 220,
        height: 44,
        backgroundColor: colors.searchBackground,
        borderRadius: isIOS ? 12 :  50,
        marginLeft: Margins.xl,
        borderColor: colors.primaryColor,
        // borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden"
    },
    searchIconView: {
        // justifyContent: "center",
        height: "100%",
        marginLeft: Margins.xl,
        // marginHorizontal: 10,
        // backgroundColor: "red",
        alignItems: "center",
        flexDirection: "row",
        flex: 1
    },
    searchText: {
        fontFamily: FontStyles.inputText.fontName,
        fontSize: FontStyles.inputText.fontSize,
    },
    textInput: {
        // width: "100%"
        flex: 1,
        paddingRight: 20,
        color: colors.titleText
    },
    placeholder: {
        fontFamily: FontStyles.placeholder.fontName,
        fontSize: FontStyles.placeholder.fontSize,
        color: colors.searchPlaceholderText
    },
})