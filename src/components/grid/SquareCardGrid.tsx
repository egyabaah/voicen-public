import React from "react";
import MediumSquareCard from "../cards/SquareCard";
import { StyleSheet, View } from "react-native";
import { completed_text, favourites_text, now_reading_text } from "../others/strings";
import { Margins } from "../ui/styles/styles";
import { useTranslation } from "react-i18next";

export default function SquareCardGrid() : React.JSX.Element {
    const { t } = useTranslation();
    return (
        <View style={styles.gridView}>
                {/* <HomeSquareCard backgroundColor="#8B008B"/> */}
                <MediumSquareCard backgroundColor="#487368" title={t("library.favourites_text")}/>
                {/* <HomeSquareCard backgroundColor="#8B0000"/> */}
                <MediumSquareCard backgroundColor="#A05540" title={t("library.now_reading_text")}/>
                {/* <HomeSquareCard backgroundColor="#1E90FF"/> */}
                {/* <HomeSquareCard backgroundColor="#008B"/> */}
                <MediumSquareCard backgroundColor="#3C6277" title={t("library.completed_text")}/>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        flexDirection: "row",
        // flex: 1,
        // justifyContent: "space-between",
        gap: 2,
        margin: Margins.l,
        // marginVertical: 10

    },
    topView: {
        flexDirection: "row",
        flex: 1,
        gap: 8
    },
    bottomView: {
        alignItems: "center"
    }
})