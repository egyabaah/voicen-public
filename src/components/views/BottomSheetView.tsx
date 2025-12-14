import BottomSheet, { BottomSheetFlatList, BottomSheetModal, BottomSheetModalProvider, BottomSheetScrollView, BottomSheetView } from "@gorhom/bottom-sheet";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { TBaseBottomSheetProps} from "../../types/props";
import Colors, { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import PressableIcon from "../buttons/PressableIcon";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function DefBottomSheetModalView({children, shouldUseScrollView, style, sheetRef, stickyHeaderIndices, snapPoints: paramSnapPoints}: TBaseBottomSheetProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    // hooks
    
    const snapPoints = useMemo(() =>  paramSnapPoints ?? ["50%", "90%", "100%"], []);

    const [isFullscreen, setIsFullscreen] = useState(false)

    // callbacks

    const handleSheetChange = useCallback((index: number) => {
        // console.log("handleSheetChange", index);
        if (snapPoints[index]==="100%"){
            // sheetRef.current?.forceClose()
            setIsFullscreen(true);
        } else {
            setIsFullscreen(false);
        }
    }, []);
    function dismissModal(){
        sheetRef.current?.dismiss();
    }
    useEffect(()=>{
        // handleSnapPress(1)
        // sheetRef.current?.present()
    }, [])

    
    return (
                <BottomSheetModal
                    ref={sheetRef}
                    snapPoints={snapPoints}
                    onChange={handleSheetChange}
                    backgroundStyle={styles.containerBackground}
                    index={0}
                    containerStyle={{height: "100%", marginTop:0}}
                    // enableDismissOnClose={false}
                    // enableContentPanningGesture={false}
                    // failOffsetX={0}
                    
                >
                    {shouldUseScrollView? 
                        <BottomSheetScrollView stickyHeaderIndices={stickyHeaderIndices} contentContainerStyle={styles.innerScrollView} >
                            {isFullscreen && (<PressableIcon 
                                iconName={"close"} 
                                iconSize={20} iconColor={"black"} 
                                pressableStyle={styles.closePressable}
                                onPress={dismissModal}
                                hitSlop={20}
                            />)}
                            {children}
                        </BottomSheetScrollView>
                    : 
                        <BottomSheetView style={styles.unscrollableView}>
                            {children}
                        </BottomSheetView>
                    }
                    
                </BottomSheetModal>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        // paddingTop: 20,
        width: "100%",
        height: "100%",
        marginTop: "auto",
        // backgroundColor: "white",
        // position: "absolute",
        // bottom: 0,
        justifyContent: 'center',
        backgroundColor: 'grey',
    },
    contentContainer: {
        // backgroundColor: "white",
        width: "100%",
        height: "90%",
    },
    itemContainer: {
        padding: 6,
        margin: 6,
        backgroundColor: "#eee",
    },
    containerBackground: {
        backgroundColor: colors.cardBackground,
        // backgroundColor: colors.primaryBackground,
        borderColor: colors.listBottomDivider,
        borderWidth: 1,
        elevation: 3
    },
    innerScrollView: {
            // marginTop: Margins.xl,
            // backgroundColor: colors.primaryBackground,
            width: "100%",
            height: "100%",
            paddingTop: 10,
            // marginTop: "auto",
            // paddingHorizontal: 20
    },
    unscrollableView: {
        paddingTop: 10,
        // backgroundColor: colors.primaryBackground,
        justifyContent: "center",
        width: "100%",
        marginVertical: "auto",
        backgroundColor: colors.cardBackground
    },
    closePressable: {
        // position: "absolute",
        // right: 20,
        // top: 10,
        // marginBottom: Margins.xl,
        // backgroundColor: "red"
        marginLeft: "auto",
        marginRight: 20
    }
});
