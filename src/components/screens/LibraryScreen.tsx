import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import SquareCardGrid from "../grid/SquareCardGrid";
import CreateLibraryFAB from "../buttons/CreateLibraryFAB";
import LibraryList from "../utils/CreateLibraryList";

export default function LibraryScreen() : React.JSX.Element {
    
    return (
        <View style={styles.safeAreaView}>
            {/* <MainHeader/> */}
            {/* <View style={{margin: 10}}> */}
                {/* <SquareCardGrid /> */}
                <LibraryList
                    ListHeaderComponent={<SquareCardGrid/>}
                    data={[]}
                />
                <View style={{flex: 0, position: "absolute", bottom: 56, left: 0, right: 0}}>
                    <CreateLibraryFAB />
                </View>
            {/* </View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    safeAreaView: {
        flex: 1,
        backgroundColor: Colors.light.primaryBackground,
        // paddingBottom: 40
    },
    header: {
        width: "100%"
    },
})
