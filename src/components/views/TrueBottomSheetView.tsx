import { useRef, useState } from "react";
import { SizeChangeEvent, TrueSheet } from "@lodev09/react-native-true-sheet";
import { ScrollView, StyleSheet, View } from "react-native";
import { TBaseTrueBottomSheetProps } from "../../types/props";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/PressableIcon";
import React from "react";
import Animated from "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AnimatedTrueSheet = Animated.createAnimatedComponent(TrueSheet)
export default function TrueBottomSheetView({children, shouldUseScrollView, style, sheetRef, stickyHeaderIndices, snapPoints, backgroundColor, topComponent, onPresent, onDismiss}: TBaseTrueBottomSheetProps) : React.JSX.Element  {
    const scrollViewRef = useRef<ScrollView>(null)
    const [isFullscreen, setIsFullscreen] = useState(false);
    const insets = useSafeAreaInsets();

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

    async function handleSizeChange(size: SizeChangeEvent) {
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
                cornerRadius={28}
                scrollRef={scrollViewRef}
                style={[style,]}
                backgroundColor={backgroundColor ? backgroundColor : Colors.light.primaryBackground}
                onSizeChange={handleSizeChange}
                onDismiss={handleDismiss}
                onPresent={handlePresent}
                edgeToEdge={true}
            >
                <GestureHandlerRootView style={{ flexGrow: 1, overflow: "hidden" }}>
                    <View style={{
                        width: "100%", 
                        height: "100%", 
                        overflow: "hidden",
                        backgroundColor: Colors.general.white,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                        paddingBottom: Math.max(insets.bottom, 20)
                    }}>

                    {shouldUseScrollView? 
                        <>
                            {isFullscreen && (
                                <Animated.View
                                    style={styles.closeView}
                                >
                                    <PressableIcon 
                                        iconName={"close"} 
                                        iconSize={20} iconColor={"black"} 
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
                                    // borderTopLeftRadius: 28,
                                    // borderTopRightRadius: 28,
                                    // overflow: "hidden"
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
                                    borderBottomColor: Colors.general.inactiveBorder,
                                    borderBottomWidth: 1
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
                    </View>
                </GestureHandlerRootView>
            </TrueSheet>
    )
}

const styles = StyleSheet.create({
    closeView: {
        marginLeft: "auto",
        marginRight: 20,
        marginTop: 10,
        height: 30,
        width: 30
    },
    closePressable: {
        width: "100%",
        height: "100%"
    }
})