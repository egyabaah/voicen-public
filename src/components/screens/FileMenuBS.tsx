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
import { FlatList } from "react-native-gesture-handler";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { useMMKV, useMMKVString } from "react-native-mmkv";
import { useTranslation } from "react-i18next";
import MenuListItem from "../list-items/MenuListItem";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";



export default function FileMenuBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t, i18n } = useTranslation();

    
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
                {/* <Text style={[GeneralStyles.titleText, {marginLeft: Margins.l, color: Colors.light.subtitleText}]}>{t("settings.language").toUpperCase()}</Text> */}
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
            snapPoints={["medium"]}
            // snapPoints={[300]}
        >
            <ScrollView 
                style={styles.menuView} 
                contentContainerStyle={{paddingBottom: 50}} 
            >
                    {/* <FlashList 
                        estimatedItemSize={50}
                        data={isSheetPresented ? languagesData : []}
                        renderItem={RenderAppLanguageListItem}
                        nestedScrollEnabled={fals}
                        // contentContainerStyle={{paddingBottom: 100}}
                        // onBlankArea={}
                    /> */}
                    <MenuListItem
                        name={"Rename"}
                        // onPress={async () => await setLanguage(item)}
                        iconName="alpha-a"
                    />
                    <MenuListItem
                        name={"Add To Favourites"}
                        // onPress={async () => await setLanguage(item)}
                        iconName="alpha-a"
                    />
                    <MenuListItem
                        name={"Add To Library"}
                        // onPress={async () => await setLanguage(item)}
                        iconName="alpha-a"
                    />
                    <MenuListItem
                        name={"Delete"}
                        // onPress={async () => await setLanguage(item)}
                        iconName="trash-can-outline"
                        color={colors.danger}
                    />
            </ScrollView>
        </TrueBottomSheetView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    menuView: {
        // backgroundColor: Colors.light.primaryBackground,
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
        paddingTop: Margins.l
    },
    topMenuView: {
        marginBottom: Margins.l
    },
    topView: {
        width: "100%",
        height: 30,
        // backgroundColor: "red",
        // position: "absolute",
        // bottom: 0,        
        // marginBottom: 10
    }
})