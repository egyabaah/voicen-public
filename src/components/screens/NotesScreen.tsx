import React from "react";
import { ScrollView, StyleSheet, SafeAreaView, View} from "react-native";
// import { SafeAreaView, Vi } from "react-native-safe-area-context";
// import SingleItemCard from "../cards/SingleItemCard";
// import { add_document_subtitle, add_document_title, add_link_subtitle, add_link_title, add_list_documents_subtitle, add_list_documents_title, add_text_subtitle, add_text_title } from "../others/strings";
import Colors from "../ui/colors";
import NotesList from "../utils/NotesList";


export default function NotesScreen() : React.JSX.Element{
    return (
        <SafeAreaView style={styles.safeAreaView}>
            {/* <ScrollView style={styles.scrollView}> */}
                <NotesList />
                {/* TODO:
                    Add Scan Image
                */}
            {/* </ScrollView> */}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground
    },
    safeAreaView: {
        flex: 1,
        backgroundColor: Colors.light.primaryBackground

    }
})