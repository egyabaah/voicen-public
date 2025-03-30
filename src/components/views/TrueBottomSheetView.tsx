import { SizeInfo, TrueSheet } from "@lodev09/react-native-true-sheet";
import { useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { TBaseTrueBottomSheetProps } from "../../types/props";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/PressableIcon";
import React from "react";


export default function TrueBottomSheetView({children, shouldUseScrollView, style, sheetRef, stickyHeaderIndices, snapPoints, backgroundColor, topComponent, onPresent, onDismiss}: TBaseTrueBottomSheetProps) : React.JSX.Element  {
    const scrollViewRef = useRef<ScrollView>(null)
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

    const handlePresent = () => {
        onPresent?.();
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
        onDismiss?.();
    }

    return (
            <TrueSheet
                ref={sheetRef}
                sizes={snapPoints ?? ['medium', 'large']}
                cornerRadius={12}
                scrollRef={scrollViewRef}
                style={[style]}
                backgroundColor={backgroundColor ?? Colors.light.primaryBackground}
                onSizeChange={handleSizeChange}
                onDismiss={handleDismiss}
                onPresent={handlePresent}
            >
                    {shouldUseScrollView? 
                        <>
                            {isFullscreen && (<PressableIcon 
                                    iconName={"close"} 
                                    iconSize={20} iconColor={"black"} 
                                    pressableStyle={styles.closePressable}
                                    onPress={dismissModal}
                                    hitSlop={20}
                                />)}
                            {topComponent && (
                                <View style={{
                                    paddingTop: isFullscreen ? Margins.zero : Margins.xl,
                                    justifyContent: "center",
                                    borderBottomWidth: 0.333333333,
                                    borderBottomColor: Colors.general.listBottomDivider,
                                }}>
                                    {topComponent}
                                </View>
                            )}
                            <ScrollView 
                                ref={scrollViewRef} 
                                nestedScrollEnabled
                                style={{
                                    backgroundColor: backgroundColor ?? Colors.light.primaryBackground,
                                    width: "100%",
                                    overflow: "hidden",
                                }}
                                contentContainerStyle={{
                                    justifyContent: "center",
                                    height: "100%",
                                    width:"100%",
                                }}
                            >
                                <View>

                                    {children}
                                </View>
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
            </TrueSheet>
    )
}

const styles = StyleSheet.create({
    closePressable: {
        marginLeft: "auto",
        marginRight: 20,
        marginTop: 10
    }
})