import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { TSettingListItemProps } from "../../types/props";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import MaterialIcon from "../icons/DefMaterialIcon";
import Colors from "../ui/colors";
import GeneralStyles from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function SettingListItem(props : TSettingListItemProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);


    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    function handlePress(){
        // router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${props.bookId}`);
    }
    
    return (
        <AnimatedPressable 
            style={[styles.listItemPressable,  
                // {transform: [{translateX: translateXAnim}]}
                // {marginHorizontal: 5, borderRadius: props.borderCorners? 12 : 0}
            ]} 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut}
            onPress={props.onPress}
            // entering={SlideInRight}
        >
            {/* {props.isFirstItem ? null : <Divider/>} */}
            <RippleEffectView isPressedIn={isPressedIn} />
            <View style={styles.listItemView}>
                <View style={styles.imageView}>
                    { props.iconType === "MaterialIcons" ?
                        <MaterialIcon name={props.iconName || ""} size={25} style={styles.documentIcon} iconColor={props.color || Colors.light.iconInactiveTint}/>
                        :
                        <MaterialCommunityIcon name={props.iconName || ""} size={25} style={styles.documentIcon} iconColor={props.color || Colors.light.iconInactiveTint}/>
                    }
                </View>
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, {color: props.color}]} numberOfLines={1}>{props.name}</Text>
                </View>

                <View style={styles.arrowView}>

                    {!props.dropDownLabel?
                        <MaterialCommunityIcon name={"arrow-right"} size={25} style={styles.documentIcon} iconColor={Colors.light.iconInactiveTint}/>
                    :
                        <>
                            <Text style={[GeneralStyles.subtitleText]}>{props.dropDownLabel}</Text>
                            <MaterialIcon
                                name={"arrow-drop-down"}
                                iconColor={Colors.light.iconInactiveTint}
                                size={25}
                                style={[styles.documentIcon]}
                            />
                        </>
                    }
                </View>
                
            </View>
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        width: "100%",
        height: 56,
        backgroundColor: Colors.general.white,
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