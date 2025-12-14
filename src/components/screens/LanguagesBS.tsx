import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View, Text, Platform, useWindowDimensions } from "react-native";
import { TColorObject } from "../ui/colors";
import { TBaseTrueBottomSheetProps} from "../../types/props";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import LanguageCardView from "../cards/LanguageCardView";
import BSCurrentlySelectedVoice from "../views/BSCurrentlySelectedVoice";
import { SupportedLanguages } from "../others/languages";
import BSTopMenu from "../views/BSTopMenu";
import Animated, { interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { Margins } from "../ui/styles/styles";
import { VoiceFilters } from "@/src/types/Enums";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";
import VoiceStore from "@/src/services/VoiceStore";
import { ScrollView } from "react-native-gesture-handler";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IS_IOS } from "../others/constants";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";


export default function LanguagesBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    
    // Is sheetPresented
    const [isSheetPresented, setIsSheetPresented] = useState(false);

    const [filter, setFilter] = useState<VoiceFilters>(VoiceFilters.PREMIUM);

    const [isLoading, setIsLoading] = useState(true);

    const [sheetHeight, setSheetHeight] = useState(0);

    // const insets = useSafeAreaInsets();

    // const bottomPadding = Math.max(insets.bottom, 20);

    // const { height: windowHeight } = useWindowDimensions();
    
    const sortedFinalVoices = useMemo(()=> {
        return VoiceStore.getInstance().loadVoices();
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

    useEffect(() => {
        setIsLoading(false);
    }, [])

    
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
    
    const handleFilterChange = (newFilter: VoiceFilters) => {
        // No need to rerender since filter is the same
        if (newFilter === filter) {
            return;
        }
        setIsLoading(true);
        setFilter(newFilter);
        setTimeout(() => setIsLoading(false), 200);
    }
    // const handleSheetHeightChange = (height: number) => {
    //     let newHeight = 0;
    //     if (sheetHeight <= 0) {
    //         if (isNaN(height) || height < bottomPadding) {
    //             newHeight = windowHeight * 0.7;
    //         } else {
    //             newHeight = height;
    //         }
    //     }
    //     setSheetHeight(newHeight - bottomPadding);
    // }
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
            backgroundColor={colors.cardBackground}
            onPresent={handlePresent}
            onDismiss={handleDismiss}
            // onHeightChange={handleSheetHeightChange}
            style={{overflow: "hidden"}}
        >
                    <ScrollView
                        // onScroll={handleScroll}
                        style={{width: "100%", height: "100%", marginTop: IS_IOS ? 131 : undefined}}
                        contentContainerStyle={{width: "100%", height: "100%"}}
                        // nestedScrollEnabled
                    >
                        {
                            (!isSheetPresented || isLoading) && (
                                <View
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        backgroundColor: colors.cardBackground,
                                        justifyContent: "center"
                                    }}
                                >
                                    <ActivityIndicator size="large" color={colors.primaryColor}/>
                                </View>
                            )
                        }
                        <View style={styles.languagesView}>
                            {languagesData.length  < 1 && !isLoading && (
                                <View style={styles.noVoicesView}>
                                    <Text style={[styles.noVoicesText, GeneralStyles.titleText]}>No {filter} voices available for your device</Text>
                                </View>
                            )}
                            {(isSheetPresented && !isLoading && languagesData.length > 1) && (
                                <LegendList 
                                    estimatedItemSize={90}
                                    data={isSheetPresented ? languagesData : []}
                                    renderItem={RenderLanguageCard}
                                    nestedScrollEnabled={true}
                                    style={{height: "100%", width: "100%"}}
                                    contentContainerStyle={{paddingBottom: 20, paddingTop: IS_IOS ? 20 : undefined}}
                                    // onBlankArea={}
                                    recycleItems
                                    extraData={filter}
                                    // drawDistance={100}
                            />
                            )}
                            
                        </View>
                    </ScrollView>
        </TrueBottomSheetView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    languagesView: {
        backgroundColor: colors.primaryBackground,
        // paddingBottom: 20,
        // minHeight: 200,
        width: "100%",
        height: "100%",
    },
    noVoicesView: {
        width: "100%", 
        height: "100%", 
        justifyContent: "center"
    },
    noVoicesText: {
        paddingHorizontal: 20,
        textAlignVertical: "center", 
        textAlign: "center",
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