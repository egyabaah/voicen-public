import React, { useEffect, useRef } from "react"
import { StyleSheet, View, Animated, Text } from "react-native"
import Colors from "../ui/colors"
import BoxProgressBar from "../utils/BoxProgressBar"
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon"
import PdfIcon from "../icons/DefPdfIcon"
import { Margins } from "../ui/styles/styles"

export default function PlayingFooterView() : React.JSX.Element {
    
    return (
        <View style={styles.mainView}>
            <View style={styles.contentView}>
                <View style={styles.iconView}>
                    <PdfIcon iconSize={20} />
                </View>
                <View style={styles.titleView}>
                    <Text numberOfLines={1}>Ananse in the land</Text>
                </View>
                <View style={styles.rightView}>

                    <View style={styles.playIconView}>
                        <MaterialCommunityIcon name="pause" size={30} 
                            iconColor={Colors.general.black} />
                    </View>
                </View>
            </View>
            <BoxProgressBar/>
        </View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: "100%",
        height: 50,
        backgroundColor: "white",
        position: "absolute",
        bottom: 56,
        marginTop: Margins.xl,
        borderTopWidth: 0.7,
        borderTopColor: Colors.general.listBottomDivider,

    },
    contentView: {
        width: "100%",
        height: 45,
        paddingHorizontal: 15,
        paddingVertical: 5,
        flexDirection: "row",
        // backgroundColor: "red",
        // justifyContent: "center",
        alignItems: "center",
    },
    iconView: {
        width: 36,
        height: "100%",
        marginTop: "auto",
        marginBottom: "auto",
        // alignSelf: "center"
    },
    title: {

    },
    titleView: {
        marginHorizontal: Margins.l,
    },
    playIconView: {
        // position: "absolute",
        // right: 20
        // marginRight: 10
    },
    rightView: {
        position: "absolute",
        right: 30
    }
    
})