import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import SearchBar from "./SearchBar";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import SearchView from "./GptSearchView";
import { TMainHeaderProps } from "../../types/props";
import MainHeaderRight from "./MainHeaderRight";
import HeaderTitle from "./HeaderTitle";

export default function MainHeader(props: TMainHeaderProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const [shouldShowSearchMenu, setShowSearchMenu] = useState(props.shouldShowSearchMenu);
    function onPressSearchIcon(){
        setShowSearchMenu(!shouldShowSearchMenu)
    }

    return (
        <View style={[styles.mainView]}>
            <View style={styles.contentView}>

                {shouldShowSearchMenu ? <SearchBar shouldAnimate={!props.shouldShowSearchMenu}/> : <HeaderTitle title={props.title}/>}
                {/* <SearchView onSelectResult={(result)=>{console.log(result)}}/> */}
                <MainHeaderRight shouldShowSearchMenu={shouldShowSearchMenu} shouldShowSearchIcon={props.shouldShowSearchIcon} onPressSearchIcon={onPressSearchIcon}/>
            </View>
        </View>
    )
} 

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        // height: 56,
        width: "100%",
        backgroundColor: colors.bottomTabHeaderColor,
        // borderBottomWidth: 0.3333333333333333333,
        elevation: 8,
        borderTopColor: colors.bottomTabHeaderBorderBottom,
        backgroundColor: colors.mainHeader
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