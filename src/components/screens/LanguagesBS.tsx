import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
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


const RenderLanguageCard: ListRenderItem<string> = ({item}) => {
    return (
        <LanguageCardView 
            data={sortedFinalVoices[item]} 
            title={SupportedLanguages[item].language_name} 
            cc={SupportedLanguages[item].country_code} 
        />
    )

}

export default function LanguagesBottomSheetView ({sheetRef}: TBaseTrueBottomSheetProps) : React.JSX.Element {

    // Shared value to keep track of scroll position
    const scrollY = useSharedValue(0);
    const handleScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },

    });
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
    return (
        <TrueBottomSheetView 
            sheetRef={sheetRef} 
            shouldUseScrollView={true} 
            stickyHeaderIndices={[1]}
            topComponent={TopComponents}
            backgroundColor={"white"}
        >
                <Animated.ScrollView
                    onScroll={handleScroll}
                >
                    <View style={styles.languagesView}>
                        <FlashList 
                            estimatedItemSize={50}
                            data={languagesData}
                            renderItem={RenderLanguageCard}
                            nestedScrollEnabled={true}
                        />
                    </View>
                </Animated.ScrollView>
        </TrueBottomSheetView>
    )
}

const styles = StyleSheet.create({
    languagesView: {
        backgroundColor: Colors.light.primaryBackground,
        paddingBottom: 20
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