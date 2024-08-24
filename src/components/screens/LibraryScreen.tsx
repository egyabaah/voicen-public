import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import MainHeader from "../headers/MainHeader";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { TLibraryBottomTabProps } from "../../types/props";
import SquareCardGrid from "../grid/SquareCardGrid";
import CreateLibraryFAB from "../buttons/CreateLibraryFAB";
import LibraryList from "../utils/CreateLibraryList";

export default function LibraryScreen({route, navigation} : TLibraryBottomTabProps) : React.JSX.Element {
    
    return (
        <SafeAreaView style={styles.safeAreaView}>
            {/* <MainHeader/> */}
            {/* <View style={{margin: 10}}> */}
                <SquareCardGrid />
                <LibraryList />
                <View style={{flex: 0}}>
                    <CreateLibraryFAB />
                </View>
            {/* </View> */}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeAreaView: {
        flex: 1,
        backgroundColor: Colors.light.primaryBackground
    },
    header: {
        width: "100%"
    },
})
