import React from "react";
import HomeSquareCard from "../cards/homeSquareCard";
import { StyleSheet, View } from "react-native";

export default function HomeSquareCardGrid() : React.JSX.Element {
    return (
        <View style={styles.gridView}>
                {/* <HomeSquareCard backgroundColor="#8B008B"/> */}
                <HomeSquareCard backgroundColor="#487368" title="Favourites"/>
                {/* <HomeSquareCard backgroundColor="#8B0000"/> */}
                <HomeSquareCard backgroundColor="#A05540" title="Now Reading"/>
                {/* <HomeSquareCard backgroundColor="#1E90FF"/> */}
                {/* <HomeSquareCard backgroundColor="#008B"/> */}
                <HomeSquareCard backgroundColor="#3C6277" title="Completed"/>
                

            
        </View>
    )
}

const styles = StyleSheet.create({
    gridView: {
        flexDirection: "row",
        flex: 1,
        // justifyContent: "space-between",
        gap: 8,
        margin: 20,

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