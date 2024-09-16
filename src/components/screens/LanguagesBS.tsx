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
    const languagesData = useMemo(() => {return Object.keys(sortedFinalVoices)}, [sortedFinalVoices]);
    // const data = Object.keys(sortedFinalVoices)
    return (
        <TrueBottomSheetView sheetRef={sheetRef} shouldUseScrollView={true} stickyHeaderIndices={[1]}>
                <ScrollView
                    stickyHeaderIndices={[1]}
                >
                    <BSTopMenu/>
                    <BSCurrentlySelectedVoice/>
                    <View style={styles.languagesView}>
                        <FlashList 
                            estimatedItemSize={50}
                            data={languagesData}
                            renderItem={RenderLanguageCard}
                            // renderScrollComponent={ScrollView}
                            nestedScrollEnabled={true}
                        />
                    </View>
                </ScrollView>
        </TrueBottomSheetView>
    )
}

const styles = StyleSheet.create({
    languagesView: {
        backgroundColor: Colors.light.primaryBackground,
        // height: "100%",
        // flex: 1,
        // minHeight: 100
        paddingBottom: 20
    },
    closePressable: {
        position: "absolute",
        right: 20,
        top: 10,
        // marginBottom: Margins.xl,
        // backgroundColor: "red"
    }
    
})