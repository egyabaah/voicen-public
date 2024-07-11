import React, { useState } from "react";
import Colors from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet, ImageBackground } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { FontStyles } from "../ui/styles";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function FileListItem(): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable style={styles.listItemPressable} onPressIn={handlePressIn} onPressOut={handlePressOut}>
            <View style={styles.listItemView}>
                <ImageBackground resizeMode="stretch" source={require("../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                    <View style={styles.iconView}>
                        <FA6Icon name="file-pdf" size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>
                    </View>
                </ImageBackground>
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={styles.title}>Hello World.pdf</Text>
                    <Text style={styles.metadata}>2MB • 20% Read • 10 Apr 24</Text>


                </View>
                <Pressable style={styles.morePressable}>
                    <TouchableHighlight 
                        onPress={()=>{}}
                        underlayColor={Colors.general.rippleColor}
                        style={styles.moreTouchableHighlight}

                    >
                        <MaterialCommunityIcon name="dots-vertical" iconColor={Colors.general.black}/>
                    </TouchableHighlight>
                </Pressable>
            </View>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        width: "100%",
        height: 80,
        backgroundColor: Colors.general.white,
        borderBottomColor: Colors.general.listBottomDivider,
        borderBottomWidth: 0.5
    },
    listItemView: {
        flexDirection: "row",
        marginVertical: 10,
        marginRight: 10,
        marginLeft: 20
    },
    imageView: {
        width: 60,
        height: 60,
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: 10,
        borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center"
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 10
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
    textView: {
        justifyContent: "center"
    },
    text: {
        marginBottom: 10
    },
    morePressable: {
        marginLeft: "auto",
        justifyContent: "center",
    },
    moreTouchableHighlight: {
        borderRadius: 30,
        // width: "100%",
        // height: "100%",
        padding: 4
    },
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: 0
    },
    title: {
        fontFamily: FontStyles.pdfName.fontName,
        fontSize: FontStyles.pdfName.fontSize,
        color: Colors.general.black
    },
    metadata: {
        fontFamily: FontStyles.pdfMetadata.fontName,
        fontSize: FontStyles.pdfMetadata.fontSize,
        color: Colors.general.black,
        opacity: 0.8
    },
})