import React, { useEffect, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, TouchableHighlight, View } from "react-native";
import Colors from "../ui/colors";
import MaterialIcon from "../icons/DefMaterialIcon";
import FileListItem from "../list-items/FileListItem";
import SearchView from "../views/SearchView";
import FileListItemCard from "../cards/FileListItemCard";

export default function HomeScreen(): React.JSX.Element {

    return (
        <ScrollView style={styles.scrollView}>
            {/* <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/>
            <FileListItem/> */}
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
            <FileListItemCard />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
    },
})