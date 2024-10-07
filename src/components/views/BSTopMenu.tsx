import React from "react";
import { StyleSheet, View } from "react-native";
import BottomSheetButton from "../buttons/BottomSheetButton";
import Colors from "../ui/colors";

export default function BSTopMenu(): React.JSX.Element {
    return (
        <View style={[styles.topButtons]}>
            <BottomSheetButton
                labelText="All"
                onPress={() => { }}
                borderColor={Colors.general.listBottomDivider}
                width={70}
                isActive={true}
            />
            <BottomSheetButton
                labelText="Languages"
                onPress={() => { }}
                // borderColor={"white"}
                borderColor={Colors.general.listBottomDivider}
                width={130}
                iconName="expand-more"
                iconSize={16}
                marginLeft={20}
                iconColor={Colors.general.listBottomDivider}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    topButtons: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        height: 60,

    },
})