import React from "react";
import { StyleSheet, View } from "react-native";
import BottomSheetButton from "../buttons/BottomSheetButton";
import Colors from "../ui/colors";
import { VoiceFilters } from "@/src/types/Enums";
import { TBSTopMenuProps } from "@/src/types/props";

export default function BSTopMenu({activeFilter, onFilterPress}: TBSTopMenuProps): React.JSX.Element {
    return (
        <View style={[styles.topButtons]}>
            <BottomSheetButton
                labelText="All"
                onPress={() => {onFilterPress(VoiceFilters.ALL)}}
                borderColor={Colors.general.listBottomDivider}
                width={70}
                isActive={activeFilter === VoiceFilters.ALL}
                rippleDuration={400}
            />
            <BottomSheetButton
                labelText="Premium"
                onPress={() => {onFilterPress(VoiceFilters.PREMIUM)}}
                borderColor={Colors.general.listBottomDivider}
                width={100}
                marginLeft={10}
                isActive={activeFilter === VoiceFilters.PREMIUM}
                rippleDuration={400}
            />
            <BottomSheetButton
                labelText="Offline"
                onPress={() => {onFilterPress(VoiceFilters.OFFLINE)}}
                borderColor={Colors.general.listBottomDivider}
                width={100}
                marginLeft={10}
                isActive={activeFilter === VoiceFilters.OFFLINE}
                rippleDuration={400}
            />
            
            {/* <BottomSheetButton
                labelText="Languages"
                onPress={() => { }}
                // borderColor={"white"}
                borderColor={Colors.general.listBottomDivider}
                width={130}
                iconName="expand-more"
                iconSize={16}
                marginLeft={20}
                iconColor={Colors.general.listBottomDivider}
            /> */}
        </View>
    )
}

const styles = StyleSheet.create({
    topButtons: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        height: 60,
        backgroundColor: Colors.general.white

    },
})