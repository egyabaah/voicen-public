import React from "react";
import { FlatList, ListRenderItem, ListRenderItemInfo, ScrollView, StyleSheet } from "react-native";
import FileListItem from "../list-items/FileListItem";
import Colors, { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function SearchView(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const data = [0, 1, 2, 3, 4, 5, 6]
    function renderItem({item} : ListRenderItemInfo<number>) {
        return <FileListItem/>
    }
    return (
        // <ScrollView style={styles.scrollView}>
        <FlatList
            data={data}
            renderItem={renderItem}
            style={styles.flatList}
        />
        // </ScrollView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    flatList: {
        flex: 1,
        backgroundColor: colors.primaryBackground
    },
    scrollView: {
        backgroundColor: colors.primaryBackground
    }
})