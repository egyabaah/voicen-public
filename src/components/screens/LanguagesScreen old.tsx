import React, { useEffect, useRef, useState } from "react";
import { Button, Dimensions, KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import { TDefBottomSheetProps, TNotesBottomTabProps} from "../../types/props";
import { supabase } from "../lib/supabase";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import SecondaryButton from "../buttons/SecondaryButton";
import BottomSheetButton from "../buttons/BottomSheetButton";
import LanguageCardView from "../cards/LanguageCardView";
import BSCurrentlySelectedVoice from "../views/BSCurrentlySelectedVoice";
import { sortedFinalVoices } from "../utils/addVoices";
import { FlashList } from "@shopify/flash-list";
import { SupportedLanguages } from "../others/languages";
import BSTopMenu from "../views/BSTopMenu";
import DefBottomSheetModalView from "../views/BottomSheetView";
import BottomSheet from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheet/BottomSheet";
import { BottomSheetFlatList, BottomSheetModal } from "@gorhom/bottom-sheet";
import { ScrollView } from "react-native-gesture-handler";
import PressableIcon from "../buttons/PressableIcon";
import { Margins } from "../ui/styles/styles";

export default function LanguagesBottomSheetView ({sheetRef}: TDefBottomSheetProps) : React.JSX.Element {
    return (
        <DefBottomSheetModalView sheetRef={sheetRef} shouldUseScrollView={true} stickyHeaderIndices={[1]}>
            <BSTopMenu/>
            <BSCurrentlySelectedVoice/>
            <View style={styles.languagesView}>
                <FlashList 
                    estimatedItemSize={50}
                    data={Object.keys(sortedFinalVoices)}
                    renderItem={({item})=>{
                        return <LanguageCardView 
                            data={sortedFinalVoices[item]} 
                            title={SupportedLanguages[item]["language_name"]} 
                            cc={SupportedLanguages[item].country_code} 
                        />
                    }}
                    renderScrollComponent={ScrollView}
                />
            </View>
        </DefBottomSheetModalView>
    )
}

const styles = StyleSheet.create({
    languagesView: {
        backgroundColor: Colors.light.primaryBackground,
        // height: "100%",,,
        flex: 1
    },
    closePressable: {
        position: "absolute",
        right: 20,
        top: 10,
        // marginBottom: Margins.xl,
        // backgroundColor: "red"
    }
    
})