import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { StyleSheet, Text, View } from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TColorObject } from "../ui/colors";
import { TLanguageCardViewProps } from "../../types/props";
import VoiceListItem from "../list-items/VoiceListItem";
import MaterialIcon from "../icons/DefMaterialIcon";
import FlagSvg from "../utils/FlagSvg";
import { TCurrentlySelectedVoiceObject, TVoiceObject } from "../../types/types";
import storage from "@/src/data/rnmmkv/storage";
import { SELECTED_VOICE_STORAGE_KEY } from "../others/constants";
import { useMMKVString } from "react-native-mmkv";
import { PlaybackService } from "@/src/services/playback/PlaybackService";
import { Gesture, GestureDetector, Pressable } from "react-native-gesture-handler";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";
import VoicePreferenceService from "@/src/data/wmdb/services/VoicePreferenceService";
import Animated from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";



export default function LanguageCardView(props: TLanguageCardViewProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        // console.log("Pressed In");
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        // console.log("Pressed Out");
        onPressOutAnimation();
        // setIsPressedIn(false);
    }

    const cursor = useRef(0);
    // Use MMKV to store the selected voice as a string
    const [storedVoice, setStoredVoice] = useMMKVString(SELECTED_VOICE_STORAGE_KEY, storage);
    // Parse the stored voice from MMKV
    const selectedVoice = useMemo(() => {
        // console.log("Stored Voice", storedVoice)
        return storedVoice ? JSON.parse(storedVoice) as TCurrentlySelectedVoiceObject : null;
    }, [storedVoice]);

    const [isExpanded, setIsExpanded] = useState(false);
    // const dataLength = useRef(props.data.length)
    // Define SvgFlag as a component
    const MemoizedFlagSvg = useMemo(() => {
        return (
            <FlagSvg cc={props.cc!} height={40} width={40}/>
        );
    }, [props.cc]); // Add 'cc' as a dependency to update when it changes
    const MemoizedSquareSvg = useMemo(() => {
        return (
            <FlagSvg cc={props.cc!} height={30} width={30}/>
        );
    }, [props.cc]); // Add 'cc' as a dependency to update when it changes

    const onSelectLanguage = useCallback(async (voiceInfo: TVoiceObject)=>{        
        // Store the currently selected voice
        storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({...voiceInfo, language: props.title, cc: props.locale.split("-")[1] || voiceInfo.defaultLocale?.split("-")[1] || props.cc, locale: props.locale}));
        // Save in db
        await VoicePreferenceService.createVoicePreference({language: props.language, locale: props.locale, voice: voiceInfo.id});
        const playbackService = PlaybackService.getInstance();
        await playbackService.stop();
        await playbackService.setVoice(voiceInfo.id);
        await playbackService.play();
        // if (voiceInfo.offline) {
        //     await playbackService.stop();
        //     await playbackService.setEngine("tts");
        //     await playbackService.setVoice(voiceInfo.id);
        //     await playbackService.play();
        // }

    }, [props.cc, props.title, props]);
    
    const RenderVoiceList = ({item, index}: LegendListRenderItemProps<TVoiceObject>) =>{
        return (
            <View>
                <VoiceListItem
                    cc={item.defaultLocale? item.defaultLocale.split("_")[1] : props.cc!}
                    isLastItem={index === props.data.length - 1}
                    position={index}
                    name={`${props.title} ${index}`}
                    SvgFlag={MemoizedFlagSvg}
                    voiceInfo={item}
                    isSelected={selectedVoice?.id === item.id && (selectedVoice.locale? selectedVoice.locale === props.locale : true)}
                    onPress={onSelectLanguage}
                    // onPress
                />
            </View>
        )
    }
    const MemoizedVoicesList = useMemo(()=>{
        return(
            <LegendList
                data={props.data}
                renderItem={RenderVoiceList}
                estimatedItemSize={70}
                nestedScrollEnabled
                extraData={selectedVoice}
                recycleItems
                // renderScrollComponent={ScrollView}
                // estimatedItemSize={50}
                // nestedScrollEnabled
                // renderScrollComponent={ScrollView}

            />
        )
    }, [props.data, selectedVoice])

    useEffect(()=>{
        setIsExpanded(false);
    }, [props.filter])


     // Optimize Pressable with useCallback
    const toggleExpand = useCallback(() => {
        // console.log("TOGGLER PRESSED")
        setIsExpanded((prevState) => !prevState);
    }, []);

    const tapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(500)
    .runOnJS(true)
    .onStart(() => {
        // console.log("Tapped
        toggleExpand();
        
    })
    
    return (

        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
        >

            <Pressable 
                style={[
                    styles.pressable,
                    {
                        minHeight: isExpanded ? Math.min(6, props.data.length) * 70 : 70
                    }
                ]}
                // onPress={toggleExpand}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <GestureDetector gesture={tapGesture}>
                    <View style={[
                        styles.contentContainer
                    ]}>
                        <View style={[
                            styles.titleView,
                            {
                                flex: isExpanded ? undefined : 1,
                                paddingTop: isExpanded ? 10 : 0,
                            }
                        ]}>
                            <Text style={[styles.title, { maxWidth: "80%" }]} numberOfLines={1}>{`${props.title} - ${props.cc!}`}</Text>
                            <View style={[
                                styles.imageView,
                                {
                                    borderWidth: 1
                                }
                            ]}
                            >
                                {MemoizedSquareSvg}
                            </View>
                            <MaterialIcon
                                name={isExpanded ? "arrow-drop-up" : "arrow-drop-down"}
                                iconColor={colors.subtitleText}
                                size={25}
                                style={[styles.icon]}
                            />
                        </View>
                        {isExpanded && MemoizedVoicesList}
                    </View>
                </GestureDetector>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        marginVertical: Margins.l,
        marginHorizontal: Margins.l,
        borderRadius: 12,
        backgroundColor: colors.cardBackground,
        overflow: "hidden",
        justifyContent: "center",


    },
    pressable: {
        width: "100%",
        height: "100%"
    },
    contentContainer: {
        width: "100%",
        height: "100%"
    },
    titleView: {
        paddingHorizontal: 10,
        flexDirection: "row",
    },
    title: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 20,
        color: colors.subtitleText,
        textAlignVertical: "center",
        marginVertical: "auto"
    },
    icon: {
        marginLeft: "auto",
        marginVertical: "auto"
    },
    imageView: {
        width: 31,
        height: 31,
        marginHorizontal: Margins.l,
        justifyContent: "center",
        borderRadius: 20,
        overflow: "hidden",
        alignSelf: "center",
        borderColor: colors.subtitleText,
    }
})