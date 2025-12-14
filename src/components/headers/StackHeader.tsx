import React, { useState } from "react";
import { StyleSheet, View, Text } from "react-native";
import { TStackHeaderProps } from "../../types/props";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import HeaderTitle from "./HeaderTitle";
import MainHeaderRight from "./MainHeaderRight";
import SearchBar from "./SearchBar";
import PressableIcon from "../buttons/PressableIcon";

export default function StackHeader(props: TStackHeaderProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const [shouldShowSearchMenu, setShowSearchMenu] = useState(props.shouldShowSearchMenu);
    function onPressSearchIcon(){
        setShowSearchMenu(!shouldShowSearchMenu)
    }

    return (
        <View style={[styles.mainView]}>
            <View style={styles.contentView}>

                <PressableIcon 
                    iconName={"chevron-left"} 
                    iconColor={"black"}
                    iconSize={25}      
                    hitSlop={10}
                    rippleDuration={0}        
                />
                {/* {shouldShowSearchMenu ? <SearchBar shouldAnimate={!props.shouldShowSearchMenu}/> : <HeaderTitle title={props.title}/>} */}
                <View style={styles.rightView}>
                    <Text>Hello world</Text>
                    {/* {props.headerRight} */}
                    {/* <SearchView onSelectResult={(result)=>{console.log(result)}}/> */}
                    {/* <MainHeaderRight shouldShowSearchMenu={shouldShowSearchMenu} shouldShowSearchIcon={props.shouldShowSearchIcon} onPressSearchIcon={onPressSearchIcon}/> */}
                </View>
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
        // flexDirection: "row",
        // alignItems: "center",
        // flex: 1
    },
    contentView: {
        flexDirection: "row",
        height: 56,
        width: "100%",
        alignItems: "center",
        // backgroundColor: "red",
        paddingRight: 10
    },
    rightView: {
        flexDirection: "row",
        backgroundColor: "green",
        marginLeft: "auto"
    }
})