import { BottomTabHeaderProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import SearchBar from "./SearchBar";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import SearchView from "./GptSearchView";

export default function MainHeader(props: BottomTabHeaderProps) : React.JSX.Element {
    return (
        <View style={styles.mainView}>
            <SearchBar/>
            {/* <SearchView onSelectResult={(result)=>{console.log(result)}}/> */}
            <View style={styles.rightView}>
                <MaterialCommunityIcon name="crown-circle" iconColor={Colors.light.primaryColor} size={30} style={styles.crownIcon}/>
                <MaterialCommunityIcon name="account-circle-outline" iconColor={Colors.light.primaryColor} size={30}/>
            </View>

        </View>
    )
} 

const styles = StyleSheet.create({
    mainView: {
        height: 56,
        width: "100%",
        backgroundColor: Colors.light.bottomTabHeaderColor,
        borderBottomWidth: 0.2,
        elevation: 8,
        borderTopColor: Colors.general.bottomTabHeaderBorderBottom,
        flexDirection: "row",
        alignItems: "center"
    },
    rightView: {
        // flex: "fl"
        // alignSelf: "flex-end"
        position: "absolute",
        right: 20,
        flexDirection: "row"
    },
    crownIcon: {
        marginRight: 10
    }
})