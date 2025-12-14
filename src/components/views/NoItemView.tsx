import { TNoItemViewProps } from "@/src/types/props"
import React from "react"
import { View, Text, StyleSheet, Pressable } from "react-native"
import { useThemedStyles } from "@/src/hooks/useThemedStyles"
import { TColorObject } from "../ui/colors"
import { useGeneralStyles } from '@/src/components/ui/styles/generalStyles';

export default function NoItemView(props: TNoItemViewProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const GeneralStyles = useGeneralStyles();
    return (
        <View style={styles.container}>
            <Pressable 
                onPress={props.onPress}
                style={styles.pressable}
            >
                <Text style={[GeneralStyles.subtitleText, styles.text]}>{props.text}</Text>
            </Pressable>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
        // flex: 1,
    },
    text: {
        // fontSize: 15,
    },
    pressable: {
        paddingHorizontal: 20
    }
})