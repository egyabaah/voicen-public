import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TSettingListItemProps } from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import MaterialIcon from "../icons/DefMaterialIcon";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from '@/src/contexts/ThemeContext';
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import Animated from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function SettingListItem(props: TSettingListItemProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        onPressOutAnimation();
        // setIsPressedIn(false);
    }
    
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
        >
            <Pressable
                style={styles.pressable}
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                {/* {props.isFirstItem ? null : <Divider/>} */}
                <View style={styles.listItemView}>
                    <View style={styles.imageView}>
                        { props.iconType === "MaterialIcons" ?
                            <MaterialIcon name={props.iconName || ""} size={25} style={styles.documentIcon} iconColor={props.color || colors.iconInactiveTint}/>
                            :
                            <MaterialCommunityIcon name={props.iconName || ""} size={25} style={styles.documentIcon} iconColor={props.color || colors.iconInactiveTint}/>
                        }
                    </View>
                    <View style={styles.textView}>
                        <Text style={[GeneralStyles.titleText, {color: props.color?? colors.titleText}]} numberOfLines={1}>{props.name}</Text>
                    </View>

                    <View style={styles.arrowView}>

                        {!props.dropDownLabel?
                            <MaterialCommunityIcon name={"arrow-right"} size={25} style={styles.documentIcon} iconColor={colors.iconInactiveTint}/>
                        :
                            <>
                                <Text style={[GeneralStyles.subtitleText]}>{props.dropDownLabel}</Text>
                                <MaterialIcon
                                    name={"arrow-drop-down"}
                                    iconColor={colors.iconInactiveTint}
                                    size={25}
                                    style={[styles.documentIcon]}
                                />
                            </>
                        }
                    </View>
                    
                </View>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        width: "100%",
        height: 56,
        backgroundColor: colors.cardBackground,
        overflow: "hidden"
    },
    pressable: {
        width: "100%",
        height: "100%"
        // borderBottomColor: Colors.general.listBottomDivider,
        // borderBottomWidth: 0.5
    },
    listItemView: {
        flexDirection: "row",
        marginHorizontal: Margins.l,
        marginVertical: "auto",
        // marginTop: 1,
        // marginRight: 10,
        // marginLeft: 20,
        justifyContent: "center",
        // backgroundColor: "red"
    },
    imageView: {
        width: 25,
        // height: "100%",
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        // borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center",
        // backgroundColor: "red",
        // flex: 1

    },
    image: {
        width: 65,
        height: 65,
        borderRadius: 10
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
    textView: {
        justifyContent: "center",
        flex: 1,
    },
    text: {
        // marginBottom: Margins.l
    },
    arrowView: {
        marginLeft: "auto",
        justifyContent: "center",
        marginVertical: "auto",
        // width: 30,
        // height:30,
        flexDirection: "row",
        textAlignVertical: "center",
        maxWidth: 100
    },
    moreTouchableHighlight: {
        borderRadius: 50,
        // width: "100%",
        // height: "100%",
        padding: 5
    },
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: Margins.zero,
        marginVertical: "auto"
    },
    titleText: {
        // marginBottom: Margins.m
    },
    roundedCorners: {
        borderRadius: 12
    }
})