import React, { useEffect, useRef, useState } from "react";
import { FlashList } from "@shopify/flash-list";
import { StyleSheet, View } from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import NoteItemCard from "../cards/NoteItemCard";

const sampleData = [1, 2, 3, 4, 5, 6, 3, 5, 2, 2, 5]
export default function NotesList() :  React.JSX.Element {    
    return(
        
        <View style={styles.mainView}>
            <FlashList
                data={sampleData}
                renderItem={({item, index})=> {return <NoteItemCard title="Ananse In The Land of Idiots" bookTitle="Hey, how are you doing" position={index}/>}}
                estimatedItemSize={80}
                nestedScrollEnabled
                indicatorStyle="white"
                contentContainerStyle={styles.flashlistContentContainer}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        
        flex: 1,
        
    },
    titleView: {
        marginTop: Margins.m,
    },
    title: {
        marginLeft: Margins.xxl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: Colors.light.subtitleText
    },
    moreTextPressable: {
        textAlign: "right",
        marginRight: Margins.xl,
        marginVertical: Margins.m,
        alignSelf: "flex-end"
    },
    flashlistContentContainer: {
        paddingBottom: 140,
        paddingTop: 10
    },
})