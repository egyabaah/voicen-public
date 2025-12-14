import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TMenuListItemProps } from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from '@/src/contexts/ThemeContext';
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import MaterialIcon from "../icons/DefMaterialIcon";
import Animated from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function MenuListItem(props: TMenuListItemProps) : React.JSX.Element {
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
    function handlePress(){
        // router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${props.bookId}`);
        console.log("Pressed")
    }
    
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
        >
            <Pressable 
                style={[styles.pressable,  
                    // {transform: [{translateX: translateXAnim}]}
                    // {marginHorizontal: 5, borderRadius: props.borderCorners? 12 : 0}
                ]} 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <View style={styles.listItemView}>
                    {/* <MemoizedFileIcon 
                        iconName={props.iconName || "account"} 
                        iconType={props.iconType || "FA6"}
                    /> */}
                    <View style={styles.imageView}>
                        {props.iconType === "MaterialIcons" ?
                            <MaterialIcon name={props.iconName} size={25} style={styles.documentIcon} iconColor={props.color ?? colors.iconInactiveTint}/>
                            :
                            <MaterialCommunityIcon name={props.iconName} size={25} style={styles.documentIcon} iconColor={props.color ?? colors.iconInactiveTint}/>
                        }
                    </View>
                    <View style={styles.textView}>
                        <Text style={[GeneralStyles.titleText, styles.titleText, {color: props.color ?? colors.titleText}]} numberOfLines={1}>{props.name}</Text>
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
    },
    pressable: {
        width: "100%",
        height: "100%",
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