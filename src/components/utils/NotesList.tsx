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
            />
        </View>
    )
}

const styles = StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        // paddingVertical: 10,
        marginVertical: Margins.l,
        // marginTop: 0,
        // marginBottom: -70,
        // paddingBottom: 10,
        // borderRadius: 12,
        // backgroundColor: "white",
        // overflow: "hidden",
        flex: 1,
        // height: 
        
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
        // // marginLeft: 35,
        // fontFamily: FontStyles.title.fontName,
        // fontSize: 15,
        // color: Colors.light.titleText,
        // width: "100%",
        textAlign: "right",
        marginRight: Margins.xl,
        marginVertical: Margins.m,
        alignSelf: "flex-end"
    }
})