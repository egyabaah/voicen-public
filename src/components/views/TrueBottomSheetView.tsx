import { useRef, useState } from "react";
import { PresentEvent, SizeChangeEvent, TrueSheet } from "@lodev09/react-native-true-sheet";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { TBaseTrueBottomSheetProps } from "../../types/props";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/PressableIcon";
import React from "react";
import Animated from "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AnimatedTrueSheet = Animated.createAnimatedComponent(TrueSheet)
export default function TrueBottomSheetView({
    children, 
    shouldUseScrollView, 
    style, 
    sheetRef, 
    stickyHeaderIndices, 
    snapPoints, 
    backgroundColor, 
    topComponent, 
    onPresent, 
    onDismiss,
    onHeightChange
}: TBaseTrueBottomSheetProps) : React.JSX.Element  {
    const scrollViewRef = useRef<ScrollView>(null)
    const [isFullscreen, setIsFullscreen] = useState(false);
    const insets = useSafeAreaInsets();
    const [height, setHeight] =  useState(0);
    const isAndroid = Platform.OS === "android";

    const bottomPadding = Math.max(insets.bottom, 20);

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

    const handlePresent = (event: PresentEvent) => {
        setHeight(event.nativeEvent.value);
        onHeightChange?.(event.nativeEvent.value - bottomPadding);
        onPresent?.();
    }

    async function handleSizeChange(size: SizeChangeEvent) {
        setHeight(size.nativeEvent.value);
        onHeightChange?.(size.nativeEvent.value - bottomPadding);
        // Add close Button to fullscreen
        if (size.nativeEvent.index ===  1) {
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
                sizes={snapPoints ?? ['70%', 'large']}
                cornerRadius={12}
                scrollRef={scrollViewRef as any}
                style={[style]}
                contentContainerStyle={{
                    width: "100%", 
                    height: height, 
                    // backgroundColor: "pink",
                    // paddingBottom: bottomPadding
                }}
                backgroundColor={backgroundColor ? backgroundColor : Colors.light.primaryBackground}
                onSizeChange={handleSizeChange}
                onDismiss={handleDismiss}
                onPresent={handlePresent}
                edgeToEdge={true}
                FooterComponent={
                    
                    !isAndroid ? (<View style={{
                        height: bottomPadding, 
                        backgroundColor: backgroundColor ? backgroundColor : Colors.light.primaryBackground,
                        borderTopColor: Colors.general.inactiveBorder,
                        borderTopWidth: 1,
                    }}/>) : undefined
                }
            >
                <GestureHandlerRootView style={{ flex: snapPoints ? undefined : 1, flexGrow: 1, overflow: "hidden"}}>
                    <View style={{
                        width: "100%", 
                        height: "100%", 
                        backgroundColor: backgroundColor ?? Colors.light.primaryBackground,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                        // backgroundColor: "green",
                        padding: 0,
                        zIndex: 1,
                        overflow: "hidden",
                        
                        paddingBottom: isAndroid ? bottomPadding : undefined
                    }}>

                    {shouldUseScrollView? 
                        <>
                            {isFullscreen && (
                                <Animated.View
                                    style={styles.closeView}
                                >
                                    <PressableIcon 
                                        iconName={"close"} 
                                        iconSize={20}
                                        iconColor={"black"} 
                                        pressableStyle={styles.closePressable}
                                        onPress={dismissModal}
                                        hitSlop={20}
                                        shouldUseRNGestureHandler={true}
                                    />
                                </Animated.View>
                            )}
                            <View style={{display: "contents"}}>
                                {topComponent && (
                                    <View style={{
                                        paddingTop: isFullscreen ? Margins.zero : Margins.xl,
                                        justifyContent: "center",
                                        backgroundColor: Colors.general.white,
                                        borderBottomWidth: 1,
                                        borderBottomColor: Colors.general.inactiveBorder,
                                        zIndex: 4
                                    }}>
                                        {topComponent}
                                    </View>
                                )}
                            </View>
                            <ScrollView 
                                ref={scrollViewRef} 
                                nestedScrollEnabled
                                style={[
                                    {
                                        backgroundColor: backgroundColor ?? Colors.light.primaryBackground,
                                        width: "100%",
                                        flexGrow: 1,
                                        overflow: "hidden",
                                        height: "100%",
                                        // height: height - 50,
                                        // backgroundColor: "yellow",
                                        zIndex: 2,
                                        
                                    },
                                    isAndroid ? {
                                        borderBottomColor: Colors.general.inactiveBorder,
                                        borderBottomWidth: 1,
                                    } : undefined
                                ]}
                                contentContainerStyle={{
                                    flexGrow: 1,
                                    width: "100%",
                                    height: "100%",
                                    zIndex: 3

                                }}
                            >
                                {/* <View style={{ flexGrow: 1 }}> */}
                                    {children}
                                {/* </View> */}
                            </ScrollView>   
                        </>
                    : 
                        <>
                            {isFullscreen && (
                                <Animated.View
                                    style={styles.closeView}
                                >
                                    <PressableIcon 
                                        iconName={"close"} 
                                        iconSize={20}
                                        iconColor={"black"} 
                                        pressableStyle={styles.closePressable}
                                        onPress={dismissModal}
                                        hitSlop={20}
                                        shouldUseRNGestureHandler={true}
                                    />
                                </Animated.View>
                            )}
                            {topComponent && (
                                <View style={{
                                    paddingTop: isFullscreen ? Margins.zero : Margins.xl,
                                    justifyContent: "center",
                                    backgroundColor: Colors.general.white,
                                    borderBottomWidth: 1,
                                    borderBottomColor: Colors.general.inactiveBorder,
                                    zIndex: 1
                                }}>
                                    {topComponent}
                                </View>
                            )}
                            <View style={{
                                flex: 1,
                                width: "100%",
                                marginTop: Margins.xl
                            }}>
                                {children}
                            </View>
                        </>
                    }
                    </View>
                </GestureHandlerRootView>
            </TrueSheet>
    )
}

const styles = StyleSheet.create({
    closeView: {
        // marginTop: 10,
        height: 40,
        width: "100%",
        backgroundColor: "white",
        zIndex: 4,
    },
    closePressable: {
        width: 30,
        height: "100%",
        marginRight: 20,
        marginLeft: "auto",
    },
    
})