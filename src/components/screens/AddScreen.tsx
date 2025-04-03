import React, { useEffect, useState } from "react";
import FileService from "@/src/services/io/FileService";
import { Routes } from "@/src/types/Enums";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Alert, Platform, ScrollView, StyleSheet, View } from "react-native";
import SingleItemCard from "../cards/SingleItemCard";
import { useSync } from "../contexts/SyncContext";
import LoadingModal from "../modals/LoadingModal";
import Colors from "../ui/colors";
import { createDefaultBook } from "../utils/bookUtils";


export default function AddScreen() : React.JSX.Element{
  const { filePath } = useLocalSearchParams(); // Get filePath param

  // console.log("File Path:", filePath); // Debugging
  const { t } = useTranslation();
  const [loadingModalVisible, setLoadingModalVisible] = useState(false);
  const { enqueueFileUpload } = useSync();
  function onFilePicked(){
    setLoadingModalVisible(true);
  }
    const handlePickFile = async (path?: string) => {
        try {
          if (Platform.OS === "android"){
            setLoadingModalVisible(true);
          }
          const result = await FileService.pickAndMoveDocument(path, onFilePicked);
          if (result) {
            // console.log('File successfully picked and moved:', result);
            // console.log(result.path)
            // Add document to book library
            const book = await createDefaultBook(result)

            if (book) {
              // console.log("enqueeFileUp", enqueueFileUpload)
              await enqueueFileUpload(book.id);
              // console.log('Document added to library:', book);
              // Makes back button redirect to home
              // await router.replace(Routes.HOME);
              router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
              setLoadingModalVisible(false);
              return;
            } else {
              throw new Error("Failed to create book")
            }
            // Alert.alert('File Picked', `File saved at: ${result.path}`);
          }
          setLoadingModalVisible(false);
          
        } catch (error) {
          console.log('Error picking file:', error);
          setLoadingModalVisible(false);
          Alert.alert(t("general.error_text"), t("alert.add_document_error"));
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

      const handleDocumentPress = async () => {
        await handlePickFile();
      };

      useEffect(()=>{
        if (filePath) {
          let finalFilePath = Array.isArray(filePath) ? filePath[0] : filePath;
          handlePickFile(finalFilePath);
        }
      }, [filePath])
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
                    onPress={handleDocumentPress}
                />
                {/* <SingleItemCard 
                    title={t("add.link_title")} 
                    subtitle={t("add.link_subtitle")} 
                    iconName="link-variant" 
                    position={3}
                /> */}
                {/* Convert to camera */}
                {/* <AddOptionItemCard title={add_link_title} subtitle={add_link_subtitle} iconName="camera" position={3}/> */}
                {/* TODO: Add a text view describing requires permission */}
                {/* <SingleItemCard title={add_list_documents_title} subtitle={add_list_documents_subtitle} iconName="format-list-bulleted-square" position={4}/> */}
                {/* TODO:
                    Add Scan Image
                 */}
                <LoadingModal
                  visible={loadingModalVisible} 
                  changeVisibility={(value: boolean)=>{}}
                  disableClosePressable={true}
                  loadingText={t("add.screen_loading_modal_text")}
                />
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
        paddingBottom: 140,
        paddingTop: 10
    }
})