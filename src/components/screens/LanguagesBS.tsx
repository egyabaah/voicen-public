import React, { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import { TBaseTrueBottomSheetProps} from "../../types/props";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import LanguageCardView from "../cards/LanguageCardView";
import BSCurrentlySelectedVoice from "../views/BSCurrentlySelectedVoice";
import { sortedFinalVoices } from "../utils/addVoices";
import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { SupportedLanguages } from "../others/languages";
import BSTopMenu from "../views/BSTopMenu";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { Margins } from "../ui/styles/styles";
import BufferingSpinner from "../utils/BufferingSpinner";
import { useMMKVObject } from "react-native-mmkv";
import { ALL_VOICES_STORAGE_KEY, TTS_OFFLINE_VOICES_STORAGE_KEY } from "../others/constants";
import storage from "@/src/data/rnmmkv/storage";
import { TVoiceObject } from "@/src/types/types";
import { VoiceFilters } from "@/src/types/Enums";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";




export default function LanguagesBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    
    // Is sheetPresented
    const [isSheetPresented, setIsSheetPresented] = useState(false);

    const [filter, setFilter] = useState<VoiceFilters>(VoiceFilters.PREMIUM);
    
    const sortedFinalVoices = useMemo(()=> {
        const result = storage.getString(ALL_VOICES_STORAGE_KEY);
        if (result) {
            return JSON.parse(result) as Record<string, TVoiceObject[]> || []
        } else return [];
    }, [])
    // const sortedFinalVoicesObj = useMemo(()=> {
    //     return storage.getString(ALL_VOICES_STORAGE_KEY);
    // }, [])
    
    // const sortedFinalVoices: Record<string, TVoiceObject[]> = sortedFinalVoicesObj? as Record<string, TVoiceObject[]> || [];

    // const languagesData = useMemo(() => {return Object.keys(sortedFinalVoices)}, [sortedFinalVoices]);

    const filteredSortedFinalVoices = useMemo(() => {
        switch (filter) {
            case VoiceFilters.ALL:
                return sortedFinalVoices;
            case VoiceFilters.PREMIUM:
                return Object.fromEntries(
                    Object.entries(sortedFinalVoices).map(([language, voices]) => [
                        language,
                        voices.filter(voice => voice.premium) // Filter for premium voices
                    ]).filter(([_, voices]) => voices.length > 0) // Remove languages with no premium voices
                );
            case VoiceFilters.FREE:
                return Object.fromEntries(
                    Object.entries(sortedFinalVoices).map(([language, voices]) => [
                        language,
                        voices.filter(voice => !voice.premium) // Filter for free voices
                    ]).filter(([_, voices]) => voices.length > 0) // Remove languages with no free voices
                );
            case VoiceFilters.OFFLINE:
                return Object.fromEntries(
                    Object.entries(sortedFinalVoices).map(([language, voices]) => [
                        language,
                        voices.filter(voice => voice.offline) // Filter for free voices
                    ]).filter(([_, voices]) => voices.length > 0) // Remove languages with no free voices
                );
            default:
                return sortedFinalVoices;
        }
    }, [sortedFinalVoices, filter]);
    const languagesData = useMemo(() => {
        return Object.keys(filteredSortedFinalVoices);
    }, [filteredSortedFinalVoices, filter]);

    
    // const filteredLanguagesData = useMemo(() => {
    //     // switch (filter) {
    //     //     case VoiceFilters.ALL:
    //     //         return languagesData;
    //     //     case VoiceFilters.PREMIUM:
    //     //         return languagesData.filter(language => filteredSortedFinalVoices[language]?.length > 0);
    //     //     case VoiceFilters.FREE:
    //     //         return languagesData.filter(language => filteredSortedFinalVoices[language]?.length > 0);
    //     //     default:
    //     //         return languagesData;
    //     // }
    //         return languagesData;
    // }, [languagesData, filter, filteredSortedFinalVoices])

    
    

    const handlePresent = () => {
        setIsSheetPresented(true);
    }
    const handleDismiss = () => {
        setIsSheetPresented(false);
    }
    
    const handleFilterChange = (filter: VoiceFilters) => {
        setFilter(filter);
    }
    // Shared value to keep track of scroll position
    const scrollY = useSharedValue(0);
    const handleScroll = useAnimatedScrollHandler({
        // onScroll: (event) => {
        //     scrollY.value = event.contentOffset.y;
        // },

    }, []);

    // sheetRef.current?.
    const disappearingViewStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, 100], [1, 0], 'clamp');
        const height = interpolate(scrollY.value, [0, 100], [50, 0], 'clamp');
        return {
        opacity,
        height,
        };
    }, [scrollY]);
    const TopComponents = useMemo(() => {
        return(
            <>
                <Animated.View style={[disappearingViewStyle, styles.topMenuView]}>
                    <BSTopMenu
                        activeFilter={filter}
                        onFilterPress={handleFilterChange}
                    />
                </Animated.View>
                <BSCurrentlySelectedVoice/>
            </>
        );
    }, [filter])
    const RenderLanguageCard = ({item}: LegendListRenderItemProps<string>) => {
        return (
            <View>
                <LanguageCardView 
                    data={filteredSortedFinalVoices[item]} 
                    title={SupportedLanguages[item].language_name} 
                    cc={SupportedLanguages[item].country_code}
                    filter={filter}
                    language={item.split("-")[0]}
                    locale={item}
                />
            </View>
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
            style={{overflow: "hidden"}}
        >
                <Animated.ScrollView
                    onScroll={handleScroll}
                    // style={{flex: 1, paddingBottom: 40}}
                    // nestedScrollEnabled
                >
                    <View style={styles.languagesView}>
                        <LegendList 
                            estimatedItemSize={90}
                            data={isSheetPresented ? languagesData : []}
                            renderItem={RenderLanguageCard}
                            nestedScrollEnabled={true}
                            contentContainerStyle={{paddingBottom: 100}}
                            // onBlankArea={}
                            recycleItems
                            extraData={filter}
                        />
                        {
                            // isSheetPresented ?
                            // <></>
                            // // <BufferingSpinner/>
                            // :
                           !isSheetPresented && <ActivityIndicator size="large" color={Colors.light.primaryColor} style={{marginBottom: "auto"}}/>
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