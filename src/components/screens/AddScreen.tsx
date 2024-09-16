import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SingleItemCard from "../cards/SingleItemCard";
import { add_document_subtitle, add_document_title, add_link_subtitle, add_link_title, add_list_documents_subtitle, add_list_documents_title, add_text_subtitle, add_text_title } from "../others/strings";
import Colors from "../ui/colors";
import MainPlayerView from "../views/MainPlayerView";


export default function AddScreen() : React.JSX.Element{
    return (
        // <SafeAreaView style={styles.safeAreaView}>
        <View style={styles.mainView}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContentContainer}>
                <SingleItemCard title={add_text_title} subtitle={add_text_subtitle} iconName="text-box-outline" position={1}/>
                <SingleItemCard title={add_document_title} subtitle={add_document_subtitle} iconName="file-pdf-box" position={2}/>
                <SingleItemCard title={add_link_title} subtitle={add_link_subtitle} iconName="link-variant" position={3}/>
                {/* Convert to camera */}
                {/* <AddOptionItemCard title={add_link_title} subtitle={add_link_subtitle} iconName="camera" position={3}/> */}
                {/* TODO: Add a text view describing requires permission */}
                <SingleItemCard title={add_list_documents_title} subtitle={add_list_documents_subtitle} iconName="format-list-bulleted-square" position={4}/>
                {/* TODO:
                    Add Scan Image
                 */}
            </ScrollView>
            {/* <MainPlayerView /> */}
        </View>
        // </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
    },
    mainView: {
        flex: 1
    },
    scrollViewContentContainer: {
        paddingBottom: 100,
        paddingTop: 10
    }
})