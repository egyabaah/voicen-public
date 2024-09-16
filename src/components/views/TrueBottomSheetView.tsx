import { SizeInfo, TrueSheet } from "@lodev09/react-native-true-sheet";
import { FC, useMemo, useRef, useState } from "react";
import { Button, StyleSheet, View } from "react-native";
import { TBaseBottomSheetProps, TBaseTrueBottomSheetProps } from "../../types/props";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import BottomSheetView from "./BottomSheetView";
import { Gesture, GestureDetector, GestureHandlerRootView, ScrollView } from "react-native-gesture-handler";
import PressableIcon from "../buttons/IconPressable";


export default function TrueBottomSheetView({children, shouldUseScrollView, style, sheetRef, stickyHeaderIndices, snapPoints}: TBaseTrueBottomSheetProps) : React.JSX.Element  {
    // const sheetRef = useRef<TrueSheet>(null)
    const scrollViewRef = useRef<ScrollView>(null)

    // Handles dynamic addition of close button
    const adjustedStickyHeaderIndices = useMemo(()=>{
        // if (stickyHeaderIndices && isFullscreen){
        //     let indices = stickyHeaderIndices.map(index => index++)
        //     indices.push(0);
        //     return indices;
        // }
        return stickyHeaderIndices;
    }, [])


    const [isFullscreen, setIsFullscreen] = useState(false);

    // Present the sheet ✅
    const present = async () => {
        await sheetRef.current?.present()
        // await sheetRef.current?.snapToPosition("50%")
        console.log('horray! sheet has been presented 💩')
    }

    // Dismiss the sheet ✅
    const dismiss = async () => {
        await sheetRef.current?.dismiss()
        console.log('Bye bye 👋')
    }

    async function handleSizeChange(size:SizeInfo) {
        // Add close Button to fullscreen
        if (size.index ===  1) {
            setIsFullscreen(true);
        } else {
            setIsFullscreen(false);
        }
    }

    function dismissModal(){
        sheetRef.current?.dismiss();
    }

    function handleDismiss(){
        setIsFullscreen(false)
    }
    return (
            <TrueSheet
                ref={sheetRef}
                sizes={snapPoints ?? ['medium', 'large']}
                cornerRadius={24}
                scrollRef={scrollViewRef}
                style={[style]}
                backgroundColor={Colors.light.primaryBackground}
                onSizeChange={handleSizeChange}
                onDismiss={handleDismiss}
            >
                {/* <GestureHandlerRootView  style={{flex: 1}}> */}
                    {shouldUseScrollView? 
                        <>
                            {isFullscreen && (<PressableIcon 
                                    iconName={"close"} 
                                    iconSize={20} iconColor={"black"} 
                                    pressableStyle={styles.closePressable}
                                    onPress={dismissModal}
                                    hitSlop={20}
                                />)}
                            <ScrollView 
                                ref={scrollViewRef} 
                                nestedScrollEnabled
                                style={{
                                    marginTop: isFullscreen ? Margins.l : Margins.xl,
                                    backgroundColor: Colors.light.primaryBackground,
                                    width: "100%",
                                    overflow: "hidden",
                                    // flex: 1,
                                    // paddingHorizontal: 20,
                                }}
                                contentContainerStyle={{
                                    justifyContent: "center",
                                    // alignItems: "center",
                                    // flex: 1,
                                    height: "100%",
                                    width:"100%",
                                    // backgroundColor: "red",
                                }}
                                // stickyHeaderIndices={adjustedStickyHeaderIndices}
                            >
                                
                                {children}
                            </ScrollView>   
                        </>
                    : 
                        <View style={{
                            height: "100%", 
                            width: "100%",
                            marginTop: Margins.xl
                        }}>
                            {children}
                        </View>
                    }
                {/* </GestureHandlerRootView> */}
                {/* <Button onPress={dismiss} title="Dismiss" /> */}
            </TrueSheet>
    )
}

const styles = StyleSheet.create({
    closePressable: {
        // position: "absolute",
        // right: 20,
        // top: 10,
        // marginBottom: Margins.xl,
        // backgroundColor: "red",
        marginLeft: "auto",
        marginRight: 20,
        marginTop: 10
    }
})