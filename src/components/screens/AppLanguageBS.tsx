import { SupportedAppLanguages } from "@/src/i18n/languages";
import { FlashList, ListRenderItem as LI1 } from "@shopify/flash-list";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, ListRenderItem, StyleSheet, View, Text, ScrollView } from "react-native";
import { interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { TBaseTrueBottomSheetProps } from "../../types/props";
import AppLanguageListItem from "../list-items/AppLanguageListItem";
import { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
// import { FlatList } from "react-native-gesture-handler";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { useMMKV, useMMKVString } from "react-native-mmkv";
import { useTranslation } from "react-i18next";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";
import { IS_IOS } from "../others/constants";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";


export default function AppLanguageBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const MMKV = useMMKV({id: "general"});
    const [selectedLanguage, setSelectedLanguage] = useMMKVString('user_language', MMKV);
    const { t, i18n } = useTranslation();

    async function setLanguage(language: string) {
        await i18n.changeLanguage(language);
        MMKV.delete("user_language");
        setSelectedLanguage(language);
        sheetRef.current?.dismiss();
        // MMKV.set('user_language', language);
    }
    
    // Is sheetPresented
    const RenderAppLanguageListItem = ({item, index}: LegendListRenderItemProps<string>) => {
        return (
            <AppLanguageListItem
                name={SupportedAppLanguages[item]}
                languageCode={item}
                isChecked={item === selectedLanguage}
                onPress={async () => await setLanguage(item)}
            />
        )
    
    }
    const [isSheetPresented, setIsSheetPresented] = useState(false);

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
    const languagesData = useMemo(() => {return Object.keys(SupportedAppLanguages)}, [SupportedAppLanguages]);
    const TopComponents = useMemo(() => {
        return(
            <View style={styles.topView}>
                <Text style={[GeneralStyles.titleText, {color: colors.subtitleText}]}>{t("settings.language").toUpperCase()}</Text>
            </View>
        );
    }, [])
    return (
        <TrueBottomSheetView 
            sheetRef={sheetRef} 
            shouldUseScrollView={true} 
            // stickyHeaderIndices={[1]}
            topComponent={TopComponents}
            backgroundColor={colors.cardBackground}
            onPresent={handlePresent}
            onDismiss={handleDismiss}
        >
            <ScrollView 
                style={[styles.languagesView, {marginTop: IS_IOS ? 30 : undefined}]}
            >
                <LegendList
                    estimatedItemSize={56}
                    data={languagesData}
                    renderItem={RenderAppLanguageListItem}
                    nestedScrollEnabled={true}
                    contentContainerStyle={{backgroundColor: colors.cardBackground, paddingVertical: IS_IOS ? 20 : undefined}}
                    recycleItems
                    extraData={selectedLanguage}
                    // onBlankArea={}
                />
            </ScrollView>
        </TrueBottomSheetView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    languagesView: {
        backgroundColor: colors.primaryBackground,
        // paddingBottom: 200,
        // minHeight: 2,
        // width: "100%",
        height: "100%",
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
    },
    topView: {
        width: "100%",
        height: 30,
        paddingHorizontal: 20
        // backgroundColor: "red",
        // position: "absolute",
        // bottom: 0,        
        // marginBottom: 10
    }
})