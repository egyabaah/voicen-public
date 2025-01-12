import React, { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import { TBaseTrueBottomSheetProps} from "../../types/props";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import LanguageCardView from "../cards/LanguageCardView";
import BSCurrentlySelectedVoice from "../views/BSCurrentlySelectedVoice";
import { sortedFinalVoices } from "../utils/addVoices";
import { FlashList, ListRenderItem } from "@irisjae/flash-list";
import { SupportedLanguages } from "../others/languages";
import BSTopMenu from "../views/BSTopMenu";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { Margins } from "../ui/styles/styles";
import BufferingSpinner from "../utils/BufferingSpinner";
import { useMMKVObject } from "react-native-mmkv";
import { TTS_OFFLINE_VOICES_STORAGE_KEY } from "../others/constants";
import storage from "@/src/data/rnmmkv/storage";
import { TVoiceObject } from "@/src/types/types";



export default function LanguagesBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    
    // Is sheetPresented
    const [isSheetPresented, setIsSheetPresented] = useState(false);
    
    const [sortedFinalVoicesObj] = useMMKVObject(TTS_OFFLINE_VOICES_STORAGE_KEY, storage);
    const sortedFinalVoices: Record<string, TVoiceObject[]> = sortedFinalVoicesObj as Record<string, TVoiceObject[]> || []
    
    

    const handlePresent = () => {
        setIsSheetPresented(true);
    }
    const handleDismiss = () => {
        setIsSheetPresented(false);
    }
    
    // Shared value to keep track of scroll position
    const scrollY = useSharedValue(0);
    const handleScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },

    });

    // sheetRef.current?.
    const disappearingViewStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, 100], [1, 0], 'clamp');
        const height = interpolate(scrollY.value, [0, 100], [50, 0], 'clamp');
        return {
        opacity,
        height,
        };
    });
    const languagesData = useMemo(() => {return Object.keys(sortedFinalVoices)}, [sortedFinalVoices]);
    const TopComponents = useMemo(() => {
        return(
            <>
                <Animated.View style={[disappearingViewStyle, styles.topMenuView]}>
                    <BSTopMenu />
                </Animated.View>
                <BSCurrentlySelectedVoice/>
            </>
        );
    }, [])
    const RenderLanguageCard: ListRenderItem<string> = ({item}) => {
        return (
            <LanguageCardView 
                data={sortedFinalVoices[item]} 
                title={SupportedLanguages[item].language_name} 
                cc={SupportedLanguages[item].country_code} 
            />
        )
    
    }
    return (
        <TrueBottomSheetView 
            sheetRef={sheetRef} 
            shouldUseScrollView={true} 
            stickyHeaderIndices={[1]}
            topComponent={TopComponents}
            backgroundColor={"white"}
            onPresent={handlePresent}
            onDismiss={handleDismiss}
        >
                <Animated.ScrollView
                    onScroll={handleScroll}
                    // style={{flex: 1, paddingBottom: 40}}
                    // nestedScrollEnabled
                >
                    <View style={styles.languagesView}>
                        <FlashList 
                            estimatedItemSize={50}
                            data={isSheetPresented ? languagesData : []}
                            renderItem={RenderLanguageCard}
                            nestedScrollEnabled={true}
                            contentContainerStyle={{paddingBottom: 100}}
                            // onBlankArea={}
                        />
                        {
                            isSheetPresented ?
                            <></>
                            // <BufferingSpinner/>
                            :
                            <ActivityIndicator size="large" color={Colors.light.primaryColor}/>
                        }
                    </View>
                </Animated.ScrollView>
        </TrueBottomSheetView>
    )
}

const styles = StyleSheet.create({
    languagesView: {
        backgroundColor: Colors.light.primaryBackground,
        // paddingBottom: 20,
        minHeight: 200,
        // width: "100%",
        // height: "100%",
        // flex: 1
    },
    closePressable: {
        position: "absolute",
        right: 20,
        top: 10,
    },
    topComponentMainView: {
        paddingTop: 20
    },
    topMenuView: {
        marginBottom: Margins.l
    }
    
})