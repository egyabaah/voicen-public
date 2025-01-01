import React from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import SingleItemCard from "../cards/SingleItemCard";
import { add_document_subtitle, add_document_title, add_link_subtitle, add_link_title, add_list_documents_subtitle, add_list_documents_title, add_text_subtitle, add_text_title } from "../others/strings";
import Colors from "../ui/colors";
import FileService from "@/src/services/io/FileService";
import BookService from "@/src/data/wmdb/services/BookService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { router } from "expo-router";
import { Routes } from "@/src/types/Enums";
import { useTranslation } from "react-i18next";
import uploadFileToSupabase from "@/src/services/io/FileUploadService";
import { MimeTypes } from "@/src/types/mimeTypes";
import { useSelector } from "react-redux";
import { RootState } from "@/src/state/redux/store";


export default function AddScreen() : React.JSX.Element{
  const user = useSelector((state: RootState) => state.auth.user)
    const { t } = useTranslation();
    const handlePickFile = async () => {
        try {
          const result = await FileService.pickAndMoveDocument();
          if (result) {
            // console.log('File successfully picked and moved:', result);
            // console.log(result.path)
            // Add document to book library
            const book = await BookService.createBook({
              [BookFields.TITLE]: result.name,
              [BookFields.LOCAL_PATH]: result.path,
              [BookFields.FILE_SIZE]: result.size,
              [BookFields.FILE_TYPE]: result.mimeType,
              [BookFields.IS_DOWNLOADED]: true,
              [BookFields.LAST_READ_AT]: new Date(Date.now()),
              [BookFields.LAST_READ_PAGE]: 0,
              [BookFields.LAST_PARSED_PAGE]: 0,
              [BookFields.LAST_READ_SENTENCE]: 0,
              [BookFields.IS_COMPLETED_READING]: false,
              [BookFields.READ_PROGRESS]: 0,
              [BookFields.WORD_COUNT]: 0,
              [BookFields.IS_DELETED]: false,
              [BookFields.CREATED_AT]: new Date(Date.now()),
            })

            if (book) {
              console.log('Document added to library:', book);
              if(user){

                // await uploadFileToSupabase(book.localPath!, book.id, book.fileType as MimeTypes, user?.id);
              }
              router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`)
            }
            // Alert.alert('File Picked', `File saved at: ${result.path}`);
          }
        } catch (error) {
          console.log('Error picking file:', error);
          Alert.alert('Error', 'Failed to add selected document.\nPlease try again.');
        }
      };

      const handleSaveTextFile = async () => {
        if (textInput.trim().length === 0) {
          Alert.alert('Error', 'Please enter some text');
          return;
        }
    
        try {
          const result = await FileService.saveTextInputAsFile(textInput, fileName);
          if (result) {
            console.log('Text file saved:', result);
            Alert.alert('Success', `File saved at: ${result.path}`);
          }
        } catch (error) {
          Alert.alert('Error', 'Failed to save text input.');
        }
      };
    
      const handleDeleteFile = async (fileUri: string) => {
        try {
          await FileService.deleteDocument(fileUri);
          Alert.alert('Success', 'File deleted successfully.');
        } catch (error) {      
          Alert.alert('Error', 'Failed to delete the document.');
        }
      };
    return (
        // <SafeAreaView style={styles.safeAreaView}>
        <View style={styles.mainView}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContentContainer}>
                <SingleItemCard 
                    title={t("add.text_title")} 
                    subtitle={t("add.text_subtitle")} 
                    iconName="text-box-outline" 
                    position={1}
                    onPress={()=>{router.push(Routes.INPUTTEXT)}}
                />
                <SingleItemCard 
                    title={t("add.document_title")} 
                    subtitle={t("add.document_subtitle")} 
                    iconName="file-pdf-box" 
                    position={2}
                    onPress={handlePickFile}
                />
                <SingleItemCard 
                    title={t("add.link_title")} 
                    subtitle={t("add.link_subtitle")} 
                    iconName="link-variant" 
                    position={3}
                />
                {/* Convert to camera */}
                {/* <AddOptionItemCard title={add_link_title} subtitle={add_link_subtitle} iconName="camera" position={3}/> */}
                {/* TODO: Add a text view describing requires permission */}
                {/* <SingleItemCard title={add_list_documents_title} subtitle={add_list_documents_subtitle} iconName="format-list-bulleted-square" position={4}/> */}
                {/* TODO:
                    Add Scan Image
                 */}
            </ScrollView>
        </View>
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