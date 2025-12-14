import React from "react";
import { StyleSheet, View } from "react-native";
import { FA6Icon } from "./DefMaterialCommunityIcon";
import { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import { ImageBackground } from 'expo-image';
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

type TPDFIconProps = {
    width?: number,
    height?: number,
    iconSize?: number

}
export default function PdfIcon(props: TPDFIconProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    return (
        <ImageBackground contentFit="fill" source={require("../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={[styles.image,]}>
            <View style={styles.iconView}>
                <FA6Icon name={"file-pdf"}  size={props.iconSize} style={styles.documentIcon} iconColor={colors.primaryColor}/>
            </View>
        </ImageBackground>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: Margins.zero
    },
    imageView: {
        // width: 60,
        // height: 60,
        width: "100%",
        height: "100%",
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        // borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center"
    },
    image: {
        // width: 60,
        // height: 60,
        width: "100%",
        height: "100%",
        // borderRadius: 12
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
})