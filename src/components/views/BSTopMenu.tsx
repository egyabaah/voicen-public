import React from "react";
import { StyleSheet, View } from "react-native";
import BottomSheetButton from "../buttons/BottomSheetButton";

export default function BSTopMenu(): React.JSX.Element {
    return (
        <View style={[styles.topButtons]}>
            <BottomSheetButton
                labelText="All"
                onPress={() => { }}
                borderColor={"white"}
                width={70}
                isActive={true}
            />
            <BottomSheetButton
                labelText="Languages"
                onPress={() => { }}
                borderColor={"white"}
                width={130}
                iconName="expand-more"
                iconSize={16}
                marginLeft={20}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    topButtons: {
        flexDirection: "row",
        // justifyContent: "center", 
        alignItems: "center",
        // marginTop: "auto",
        // marginBottom: "auto",
        // backgroundColor: Colors.light.activeTabIconBackground,
        paddingHorizontal: 20,
        height: 60,

    },
})