import React, { useEffect, useRef, useState } from "react";
import { FlashList } from "@shopify/flash-list";
import { Pressable, StyleSheet, Text, View } from "react-native";
import FileListItem from "../list-items/FileListItem";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import { TListCardViewProps } from "../../types/props";
import GeneralStyles from "../ui/styles/generalStyles";
import { more_text } from "../others/strings";

const sampleData = [1, 2, 3]
const positionMapper = [0, 3, 2, 1]
export default function ListCardView(props: TListCardViewProps) :  React.JSX.Element {
    const [data, setData] = useState<any[]>([]);
    // Index of last item added to data; Index according to full list
    const cursor = useRef(0)
    // Length of full list
    const fileListLength = props.data.length
    /**
     * Function to add 3 items a time to be current data array displayed by Flashlist
     */
    function addFiles() {
        let lastIndexToBeAdded = cursor.current + 3 < fileListLength ? cursor.current + 3 : fileListLength
        if (cursor.current < fileListLength){
            
            // List to hold new items to be added to data to be displayed
            // let newFilesToBeDisplayed : any[] = []
            let newFilesToBeDisplayed = props.data.slice(cursor.current, lastIndexToBeAdded);
            cursor.current = lastIndexToBeAdded;
            setData([...data, ...newFilesToBeDisplayed])
        }
    }

    useEffect(()=>{
        // Automatically add first 3 items to data to be displayed on first render
        addFiles();
    }, [])
    
    return(
        <View>
            <View style={styles.titleView}>
                <Text style={styles.title}>{props.title}</Text>
            </View>
            <View style={styles.mainView}>
                <FlashList
                    data={data}
                    renderItem={({item, index})=> {return <FileListItem isLastItem={index === data.length - 1} position={positionMapper[cursor.current-index]} isFirstItem={index === 0}/>}}
                    estimatedItemSize={85}
                    nestedScrollEnabled
                />
                <Pressable style={styles.moreTextPressable} onPress={addFiles}>
                    <Text style={GeneralStyles.titleText}>{more_text}</Text>
                </Pressable>
            </View>
            {/* // <View></View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        // paddingVertical: 10,
        margin: Margins.l,
        marginTop: Margins.m,
        borderRadius: 12,
        backgroundColor: "white",
        overflow: "hidden",
        elevation: 3,
        shadowColor: "#000000"
        // height: 290.5
        
    },
    titleView: {
        marginTop: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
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