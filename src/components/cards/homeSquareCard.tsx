import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import MaterialIcon from "../icons/DefMaterialIcon";
import { HomeCardSquareProps } from "../types/props";

export default function HomeSquareCard(props: HomeCardSquareProps): React.JSX.Element {
    return (
        <View style={styles.mainView}>
            <View style={[styles.topView, props.backgroundColor? {backgroundColor: props.backgroundColor}: null]}>
                <MaterialIcon name="download"/>
            </View>
            <View style={[styles.bottomView, props.backgroundColor? {backgroundColor: props.backgroundColor}: null]}>
            {/* <View style={[styles.bottomView, ]}> */}
                <Text style={{color: "white"}}>{props.title}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        // width: "33.33%",
        flex: 1,
        height: 100,
        // borderWidth: 1,
        borderRadius: 12,
        // elevation: 2,
        // borderColor: "white"
    },
    topView: {
        flex: 1,
        backgroundColor: "tomato",
        borderTopStartRadius: 11,
        borderTopEndRadius: 11,
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
        // height: 70,
    },
    bottomView: {
        flex: 1,
        // backgroundColor: Colors.light.primaryBackground,
        // backgroundColor: "white",
        borderBottomStartRadius: 11,
        borderBottomEndRadius: 11,
        alignContent: "center",
        alignItems: "center",
        backgroundColor: Colors.light.primaryColor,

        // height: 50
    }
})