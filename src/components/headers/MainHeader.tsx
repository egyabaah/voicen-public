import { BottomTabHeaderProps } from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import SearchBar from "./SearchBar";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import SearchView from "./GptSearchView";
import { TMainHeaderProps } from "../../types/props";
import MainHeaderRight from "./MainHeaderRight";
import HeaderTitle from "./HeaderTitle";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MainHeader(props: TMainHeaderProps) : React.JSX.Element {
    const insets = useSafeAreaInsets()
    const [shouldShowSearchMenu, setShowSearchMenu] = useState(props.shouldShowSearchMenu);
    function onPressSearchIcon(){
        setShowSearchMenu(!shouldShowSearchMenu)
    }

    return (
        <View style={[styles.mainView, {paddingTop: insets.top}]}>
            <View style={styles.contentView}>

                {shouldShowSearchMenu ? <SearchBar shouldAnimate={!props.shouldShowSearchMenu}/> : <HeaderTitle title={props.title}/>}
                {/* <SearchView onSelectResult={(result)=>{console.log(result)}}/> */}
                <MainHeaderRight shouldShowSearchMenu={shouldShowSearchMenu} shouldShowSearchIcon={props.shouldShowSearchIcon} onPressSearchIcon={onPressSearchIcon}/>
            </View>
        </View>
    )
} 

const styles = StyleSheet.create({
    mainView: {
        // height: 56,
        width: "100%",
        backgroundColor: Colors.light.bottomTabHeaderColor,
        // borderBottomWidth: 0.3333333333333333333,
        elevation: 8,
        borderTopColor: Colors.general.bottomTabHeaderBorderBottom,
        // flexDirection: "row",
        // alignItems: "center",
        // flex: 1
    },
    contentView: {
        flexDirection: "row",
        height: 56,
        width: "100%",
        alignItems: "center"
    }
})