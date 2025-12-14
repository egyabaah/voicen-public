import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import MaterialIcon from "../icons/DefMaterialIcon";
import { THomeCardSquareProps } from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function MediumSquareCard(props: THomeCardSquareProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    return (
        <View style={styles.mainView}>
            <View style={[styles.topView, props.backgroundColor? {backgroundColor: props.backgroundColor}: null]}>
                <MaterialCommunityIcon name="heart-outline" />
            </View>
            <View style={[styles.bottomView, !props.backgroundColor? {backgroundColor: props.backgroundColor}: null]}>
            {/* <View style={[styles.bottomView, ]}> */}
                <Text style={styles.titleText}>{props.title}</Text>
            </View>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        // width: "33.33%",
        flex: 1,
        height: 100,
        borderWidth: 1,
        borderRadius: 10,
        overflow: "hidden",
        borderColor: colors.primaryBackground,
        backgroundColor: "red"
        // elevation: 2,
        // borderColor: "white"
    },
    topView: {
        flex: 1,
        // backgroundColor: "tomato",
        backgroundColor: "coral",
        // borderTopStartRadius: 11,
        // borderTopEndRadius: 11,
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
        // height: 70,
    },
    bottomView: {
        flex: 1,
        // backgroundColor: colors.primaryBackground,
        backgroundColor: colors.cardBackground,
        // borderBottomStartRadius: 11,
        // borderBottomEndRadius: 11,
        alignContent: "center",
        alignItems: "center",
        // backgroundColor: colors.primaryColor,

        // height: 50
    },
    titleText: {
        color: colors.primaryColor
        // color: "white"
    }
})