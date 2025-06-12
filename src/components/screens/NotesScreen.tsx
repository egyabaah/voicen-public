import React, { useEffect } from "react";
import { StyleSheet, View} from "react-native";
import Colors from "../ui/colors";
import NotesList from "../utils/NotesList";


export default function NotesScreen() : React.JSX.Element{
    useEffect(() => {

    }, [])
    return (
        <View style={styles.safeAreaView}>
            {/* <ScrollView style={styles.scrollView}> */}
                <NotesList />
                {/* TODO:
                    Add Scan Image
                */}
            {/* </ScrollView> */}
        </View>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground
    },
    safeAreaView: {
        flex: 1,
        backgroundColor: Colors.light.primaryBackground
    },
})