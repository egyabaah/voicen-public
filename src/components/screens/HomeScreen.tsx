import React, { useEffect, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, TouchableHighlight, View } from "react-native";
import Colors from "../ui/colors";
import MaterialIcon from "../icons/DefMaterialIcon";
import FileListItem from "../list-items/FileListItem";
import SearchView from "../views/SearchView";
import FileListItemCard from "../cards/FileListItemCard";
import SquareCardGrid from "../grid/SquareCardGrid";
import ParallaxBanner from "../carousels/parallax";
import ListCardView from "../cards/ListCardView";
import RecentlyAddedCard from "../cards/RecentlyAddedCard";
import CurrentlyReadingCard from "../cards/CurrentlyReadingCard";

export default function HomeScreen(): React.JSX.Element {

    return (
        <ScrollView style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContentContainer}
        >
            {/* <FileListItem position={1}/>
            <FileListItem position={2}/>
            <FileListItem position={3}/>
            <FileListItem position={4}/>
            <FileListItem position={5}/> */}
            {/* <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/> */}
            {/* <HomeSquareCardGrid/> */}
            <ParallaxBanner/>
            <CurrentlyReadingCard />
            <RecentlyAddedCard />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
        // backgroundColor: "white",
    },
    scrollViewContentContainer: {
        paddingBottom: 100
    },
})