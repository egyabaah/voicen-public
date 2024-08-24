import React from "react";
import SmallFAB from "./SmallFAB";
import Colors from "../ui/colors";
import { StyleSheet } from "react-native";
import { Margins } from "../ui/styles/styles";

export default function AddNoteFAB(): React.JSX.Element {
    return(
        <SmallFAB iconName="note-plus-outline" iconSize={24} iconColor={Colors.general.white} pressableStyle={styles.pressable}/>
    )
}

const styles = StyleSheet.create({
    pressable: {
        marginBottom: Margins.l,
    }
})