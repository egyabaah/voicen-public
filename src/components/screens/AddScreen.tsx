import React, { useEffect, useState } from "react";
import FileService from "@/src/services/io/FileService";
import { Routes } from "@/src/types/Enums";
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { Alert, Platform, ScrollView, StyleSheet, View } from "react-native";
import SingleItemCard from "../cards/SingleItemCard";
import { useSync } from "../contexts/SyncContext";
import Colors, { TColorObject } from "../ui/colors";
import { createDefaultBook } from "../utils/bookUtils";
import { useModal } from "../contexts/ModalContext";
import AddWebPageDialog from "../modals/AddWebPageDialog";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";


export default function AddScreen() : React.JSX.Element{
  const styles = useThemedStyles(makeStyles);
  const { filePath } = useLocalSearchParams(); // Get filePath param

  const { showLoading, hideLoading, showAlert, hideAlert } = useModal();

  // console.log("File Path:", filePath); // Debugging
  const { t } = useTranslation();
  const { enqueueFileUpload } = useSync();

  const [addWebPageModalVisible, setAddWebPageModalVisible] = useState(false);

  function changeAddWebPageModalVisible(value: boolean) {
      // console.log("NOTE MODAL PRESSED")
      setAddWebPageModalVisible(value);
  }
  async function openUrl(url: string) {
    setAddWebPageModalVisible(false);
    router.push({pathname: Routes.ADD_LINK, params: {url: url}});
  }

  function showLoadingModal() {
    showLoading({
      loadingText: t("add.screen_loading_modal_text"),
      disableClosePressable: true,
    });
  }
  function hideLoadingModal() {
    hideLoading();
  }
  function onFilePicked(){
    // setLoadingModalVisible(true);
    showLoadingModal();
  }
    const handlePickFile = async (path?: string) => {
        try {
          if (Platform.OS === "android"){
            // setLoadingModalVisible(true);
            showLoadingModal();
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
              router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
              hideLoadingModal();
              return;
            } else {
              throw new Error("Failed to create book")
            }
            // Alert.alert('File Picked', `File saved at: ${result.path}`);
          }
          hideLoadingModal();
          
        } catch (error) {
          console.log('Error picking file:', error);
          hideLoadingModal();
          showAlert({
            title: t("general.error_text"), 
            message: t("alert.add_document_error"),
            confirmText: t("modal.dismiss_text")
          });
        }
      };
    
      const handleDeleteFile = async (fileUri: string) => {
        try {
          await FileService.deleteFile(fileUri);
          Alert.alert('Success', 'File deleted successfully.');
        } catch (error) {      
          Alert.alert('Error', 'Failed to delete the document.');
        }
      };

      const handleDocumentPress = async () => {
        await handlePickFile();
      };

      const handleInputTextPress = async () => {
        router.push(Routes.INPUTTEXT);
      }
      const handleLinkPress = async () => {
        changeAddWebPageModalVisible(true);
      }

      const handleScanPress = async () => {
        router.replace(Routes.DOCUMENT_SCAN);
      }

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
                    onPress={handleInputTextPress}
                />
                <SingleItemCard 
                    title={t("add.document_title")} 
                    subtitle={t("add.document_subtitle")} 
                    iconName="file-pdf-box" 
                    position={2}
                    onPress={handleDocumentPress}
                />
                <SingleItemCard 
                    title={t("scan.title")} 
                    subtitle={t("scan.subtitle")} 
                    iconName="camera" 
                    position={3}
                    onPress={handleScanPress}
                />
                <SingleItemCard 
                    title={t("add.link_title")} 
                    subtitle={t("add.link_subtitle")} 
                    iconName="link-variant" 
                    position={4}
                    onPress={handleLinkPress}
                />
                <AddWebPageDialog
                    visible={addWebPageModalVisible}
                    changeVisibility={changeAddWebPageModalVisible}
                    onOpen={openUrl}
                />
            </ScrollView>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground,
    },
    mainView: {
        flex: 1
    },
    scrollViewContentContainer: {
        paddingBottom: 140,
        paddingTop: 10
    }
})