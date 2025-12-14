import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View, Pressable, Animated, TextInput } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import PressableIcon from "../buttons/PressableIcon";
import { FontStyles, Margins } from "../ui/styles/styles";
import { LabelTextDirection } from "../../types/Enums";
import { TFormTextInputProps } from "../../types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function PasswordTextInput(props: TFormTextInputProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const labelTextTranslateY = useRef(new Animated.Value(0)).current;

    const [labelTextOnTop, setLableTextOnTop] = useState(false);

    const textInputRef = props.textInputRef;

    
    const [textInputFocused, setTextInputFocused] = useState(false);

    const [secureText, setSecureText] = useState(true);


    function moveLabelText(direction: string) {
        let value: number;
        if (direction === "top") {
            value = LabelTextDirection.TOP
        }
        else if (direction === "bottom") {
            value = LabelTextDirection.BOTTOM
        }
        else {return;}
        Animated.timing(labelTextTranslateY, {
            toValue: value,
            useNativeDriver: true,
            duration: 100
        }).start()

    }

    function handlePress(){
        if (textInputFocused){
            return;
        }
        textInputRef.current?.focus();
    }
    
    function toggleSecureText(){
        setSecureText(!secureText)
        textInputRef.current?.focus();
    }

    useEffect(()=>{
        if (!textInputFocused && props.inputValue.trim() === ""){
            moveLabelText("bottom")
            setLableTextOnTop(false)
        } else{
            moveLabelText("top");
            setLableTextOnTop(true);
        }
    }, [textInputFocused])
    return (
        <View style={styles.mainView}>

            <Pressable 
                onPress={handlePress} 
                style={[
                    styles.pressable, 
                    {
                        borderWidth: textInputFocused ? 2 : 1,
                        borderColor: textInputFocused ? 
                        props.borderColor ?? colors.primaryColor : props.borderColor ?? colors.listBottomDivider
                    }
                ]}
                hitSlop={30}
            >
                
                <View style={styles.pressableView}>
                    
                    <TextInput
                        style={styles.textInput}
                        value={props.inputValue}
                        onChangeText={(text: string)=>{
                            props.setInputValue(text);
                        }}
                        onFocus={()=>{setTextInputFocused(true)}}
                        onBlur={()=>{setTextInputFocused(false)}}
                        ref={textInputRef}
                        underlineColorAndroid={"transparent"}
                        secureTextEntry={secureText} // for passwords
                        autoComplete= {props.autoCompleteMode}
                        inputMode={props.inputMode}
                        enterKeyHint={props.enterKeyHint}
                        onSubmitEditing={props.onSubmitEditing}
                        nativeID={props.nativeID}
                        // autoComplete= {"current-password", "new-password", "username", "username-new"//Android only}
                        // enterKeyHint="enter    done     next    search    send"
                        // enterKeyHint="enter    done     next    search    send"
                    />
                    {/* <View style={styles.iconView}> */}

                        <PressableIcon 
                            iconName={secureText ? "eye" : "eye-off" }
                            // iconName="eye-off" 
                            iconSize={25} 
                            iconColor={colors.subtitleText}
                            materialCommunity={true} 
                            pressableStyle={styles.iconPressable}
                            onPress={toggleSecureText}
                        />
                    {/* </View> */}
                </View>
                {/* Must find a permanent solution for this */}
                
                <Animated.Text style={[styles.labelText, 
                        {
                            fontSize: labelTextOnTop ? 14 : 16,
                            transform: [{translateY: labelTextTranslateY}],
                            color: labelTextOnTop && textInputFocused ? 
                            props.borderColor ?? colors.primaryColor : props.borderColor ?? colors.subtitleText,
                        }
                    ]}>
                    {props.mainLabel}
                </Animated.Text>

            </Pressable>
            {props.supportingText ?
                <View style={styles.supportingTextView}>
                    <Text style={[
                        styles.supportingText,
                        {color: props.supportingTextColor??colors.subtitleText}
                    ]}>{props.supportingText}</Text>
                </View>
            : null}
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        width: "100%",
        marginVertical: Margins.l

    },
    pressable: {
        width: "100%",
        height: 56,
        backgroundColor: colors.cardBackground,
        // backgroundColor: colors.activeTabIconBackground,
        // paddingTop: 30, // Must remove
        borderColor: colors.primaryColor,
        borderWidth: 1,
        paddingVertical: 8,
        paddingHorizontal: 12,
        justifyContent: "center",
        borderRadius: 4,
        flexDirection: "row",
        // overflow: "hidden"

    },
    pressableView: {
        width: "100%",
        height: "100%",
        flexDirection: "row",
        // overflow: "hidden",
        justifyContent: "center"
    },
    labelText: {
        position: "absolute",
        top: 12,
        left: 16,
        backgroundColor: colors.cardBackground,
        fontFamily: FontStyles.inputText.fontName,
    },
    iconView: {
        // justifyContent: "center",
        // width: 30
    },
    textInputView: {
        // margin
    },
    textInput: {
        flex: 1,
        fontFamily: FontStyles.inputText.fontName,
        fontSize: 16,
        textAlignVertical: "center",
        height: "100%",
        padding: 0,
        color: colors.titleText
    },
    iconPressable: {
        height: "100%",
        justifyContent: "center",
        width: 40
    },
    supportingTextView: {
        paddingHorizontal: 16,
        flexDirection: "row",
        paddingTop: 4
        // backgroundColor: "red"
    },
    supportingText: {
        fontFamily: FontStyles.subtitle.fontName,
        color: colors.subtitleText,
        fontSize: FontStyles.subtitle.fontSize,
        lineHeight: 18
    },
})