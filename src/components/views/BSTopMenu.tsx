import React from "react";
import { StyleSheet, View } from "react-native";
import BottomSheetButton from "../buttons/BottomSheetButton";
import { TColorObject } from "../ui/colors";
import { VoiceFilters } from "@/src/types/Enums";
import { TBSTopMenuProps } from "@/src/types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function BSTopMenu({activeFilter, onFilterPress}: TBSTopMenuProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    return (
        <View style={[styles.topButtons]}>
            <BottomSheetButton
                labelText="All"
                onPress={() => {onFilterPress(VoiceFilters.ALL)}}
                borderColor={colors.listBottomDivider}
                width={70}
                isActive={activeFilter === VoiceFilters.ALL}
                rippleDuration={400}
            />
            <BottomSheetButton
                labelText="Premium"
                onPress={() => {onFilterPress(VoiceFilters.PREMIUM)}}
                borderColor={colors.listBottomDivider}
                width={100}
                marginLeft={10}
                isActive={activeFilter === VoiceFilters.PREMIUM}
                rippleDuration={400}
            />
            <BottomSheetButton
                labelText="Offline"
                onPress={() => {onFilterPress(VoiceFilters.OFFLINE)}}
                borderColor={colors.listBottomDivider}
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

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    topButtons: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        height: 60,
        backgroundColor: colors.cardBackground,

    },
})