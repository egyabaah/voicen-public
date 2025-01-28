import React from "react";
import SmallFAB from "./SmallFAB";
import Colors from "../ui/colors";
import { StyleSheet } from "react-native";
import { Margins } from "../ui/styles/styles";
import { TAddNoteFABProps } from "@/src/types/props";

export default function AddNoteFAB(props: TAddNoteFABProps): React.JSX.Element {
    return(
        <SmallFAB 
            iconName="note-plus-outline" 
            iconSize={24} 
            iconColor={Colors.general.white} 
            pressableStyle={styles.pressable}
            onPress={props.onPress}
            rippleDuration={50}
        />
    )
}

const styles = StyleSheet.create({
    pressable: {
        marginBottom: Margins.l,
    }
})