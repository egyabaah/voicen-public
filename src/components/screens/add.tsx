import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddOptionItemCard from "../cards/AddOptionItemCard";
import { add_document_subtitle, add_document_title, add_link_subtitle, add_link_title, add_list_documents_subtitle, add_list_documents_title, add_text_subtitle, add_text_title } from "../others/strings";


export default function AddScreen() : React.JSX.Element{
    return (
        <SafeAreaView>
            <ScrollView>
                <AddOptionItemCard title={add_text_title} subtitle={add_text_subtitle}/>
                <AddOptionItemCard title={add_document_title} subtitle={add_document_subtitle}/>
                <AddOptionItemCard title={add_link_title} subtitle={add_link_subtitle}/>
                {/* TODO: Add a text view describing requires permission */}
                <AddOptionItemCard title={add_list_documents_title} subtitle={add_list_documents_subtitle}/>
                {/* TODO:
                    Add Scan Image
                 */}
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    scrollView: {

    }
})