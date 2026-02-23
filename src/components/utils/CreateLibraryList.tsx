import React, { useEffect, useRef, useState } from "react";
import { FlashList } from "@shopify/flash-list";
import { StyleSheet, View } from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import SingleItemCard from "../cards/SingleItemCard";
import { TLibraryListProps } from "@/src/types/props";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";

const sampleData = [1, 2, 3, 4, 5, 6, 3, 5, 2, 2, 5]
export default function LibraryList({data, ListHeaderComponent}: TLibraryListProps) :  React.JSX.Element {
    const styles = useThemedStyles(makeStyles);        
    return(
        
        <View style={styles.mainView}>
            <LegendList
                ListHeaderComponent={ListHeaderComponent}
                data={sampleData}
                renderItem={({item, index})=> {return <SingleItemCard title="Animal" position={index} iconName="folder-table-outline"/>}}
                estimatedItemSize={85}
                nestedScrollEnabled
                contentContainerStyle={{paddingBottom: sampleData.length > 0 ? 136: 0, paddingTop: 66}}
                recycleItems
            />
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        // paddingVertical: 10,
        // margin: 10,
        marginTop: Margins.zero,
        // marginBottom: -80,
        // paddingBottom: 10,
        // borderRadius: 12,
        // backgroundColor: "white",
        // overflow: "hidden",
        flex: 1
        // height: 
        
    },
})