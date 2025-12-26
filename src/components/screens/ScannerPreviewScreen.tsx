import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useModal } from '../contexts/ModalContext';
import { router } from 'expo-router';
import { TColorObject } from '../ui/colors';
import { ScannedImage, ScannedImageSource } from '../../types/props';
import PreviewView from '../views/camera/PreviewView';
import PreviewParallaxView from '../views/camera/PreviewParallaxView';
import ImageCropPicker from 'react-native-image-crop-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeArea } from '@/src/components/contexts/SafeAreaContext';
import { SystemBars, SystemBarsEntry } from 'react-native-edge-to-edge';
import { Routes } from '@/src/types/Enums';
import { useIsFocused } from '@react-navigation/native';
import { removeScannedImage, setScannedImages, clearScannedImages } from '@/src/state/redux/scanner/scannerSlice';
import { RootState } from '@/src/state/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { Margins } from '../ui/styles/styles';
import PrimaryButton from '../buttons/PrimaryButton';
import { useSharedValue } from 'react-native-reanimated';
import { convertImagesToPDF } from '../utils/convertImagesToPDF';
import { createDefaultBook } from '../utils/bookUtils';
import FileService from "@/src/services/io/FileService";
import { DocumentSourceType } from "@/src/types/mimeTypes";
import { useSync } from '../contexts/SyncContext';
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

const ScannerPreviewScreen: React.FC = () => {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { t } = useTranslation();
    const { showLoading, hideLoading, showAlert } = useModal();
    const { enqueueFileUpload } = useSync();
    const dispatch = useDispatch();
    const scannedImages = useSelector((state: RootState) => state.scanner.scannedImages);
    const [isGridView, setIsGridView] = useState(false);

    const { setShouldShowPadding, setPaddingColor } = useSafeArea();
    const isFocused = useIsFocused();

    useEffect(() => {
        let systemBarEntry: SystemBarsEntry | undefined;
        
        if (isFocused) {
            // console.log("Preview capturing focus");
            // Hide system bars when component mounts
            systemBarEntry = SystemBars.pushStackEntry({
                hidden: false
            });
            setShouldShowPadding(true);
            setPaddingColor(colors.cardBackground);
        }
        // Show system bars when component unmounts
        return () => {
            if (systemBarEntry !== undefined) {
                // console.log("Preview losing focus");
                SystemBars.popStackEntry(systemBarEntry);
            }
        };
    }, [isFocused]);

    useEffect(()=>{
        if (scannedImages.length < 1) {
            router.back()
        }
    }, [scannedImages])

    const handleCropImage = async (index: number) => {
        try {
            const image = scannedImages[index];
            const croppedImage = await ImageCropPicker.openCropper({
                path: image.uri,
                mediaType: 'photo',
                cropperToolbarTitle: t('scan.crop_image'),
                cropperToolbarColor: colors.cardBackground.toString(),
                cropperTintColor: colors.primaryColor.toString(),
                // cropperStatusBarColor: Colors.general.white.toString(),
                cropperActiveWidgetColor: colors.primaryColor.toString(),
                cropperToolbarWidgetColor: colors.primaryColor.toString(),
                // hideBottomControls: true,
                cropperCancelText: t('general.cancel_text'),
                cropperChooseText: t('general.done_text'),
                freeStyleCropEnabled: true
            });

            const updatedImages = [...scannedImages];
            updatedImages[index] = {
                uri: croppedImage.path,
                width: croppedImage.width,
                height: croppedImage.height,
                source: updatedImages[index].source
            };
            // setScannedImages(updatedImages);
            handleImagesUpdated(updatedImages)
        } catch (error: any) {
            if (error.code !== 'E_PICKER_CANCELLED') {
                // console.error('Error cropping image:', error);
                showAlert({
                    title: t('general.error_text'),
                    message: t('scan.crop_error'),
                    confirmText: 'OK'
                });
            }
        }
    };

    const handleImagesUpdated = (images: ScannedImage[]) => {
        dispatch(setScannedImages(images));
    };

    const handleRemoveImage = (index: number) => {
        // const updatedImages = scannedImages.filter((_, i) => i !== index);
        // setScannedImages(updatedImages);
        dispatch(removeScannedImage(index))
    };

    const handleCameraMode = () => {
        router.back();
    };

    const handleProcess = async () => {
        if (scannedImages.length === 0) {
            showAlert({
                title: t('general.warning_text'),
                message: t('scan.no_images'),
                confirmText: 'OK'
            });
            return;
        }

        showLoading({ loadingText: t('scan.processing') });
        try {
            // Convert images to PDF
            const pdfPath = await convertImagesToPDF(scannedImages);

            const bookData = await FileService.pickAndMoveDocument(pdfPath);
            if (!bookData) {
                throw new Error("Failed to generate PDF file");
            }
            bookData.sourceType = DocumentSourceType.SCAN;
            const book = await createDefaultBook(bookData);

            try {
                await FileService.deleteFile(pdfPath);
            } catch (error) {
                console.error('Error deleting file:', error);
            }

            if (book) {
                // Add book to the upload list
                await enqueueFileUpload(book.id);
                try {
                    // Clean ImageCropPicker cache
                    await ImageCropPicker.clean();
                } catch (error) {
                    // console.error('Error cleaning ImageCropPicker cache:', error);
                }

                // Find and delete expo-camera images directory
                const cameraImage = scannedImages.find(img => img.source === ScannedImageSource.Camera);
                if (cameraImage) {
                    try {
                        // Get the directory path from the URI
                        const uriParts = cameraImage.uri.split('/');
                        const fileName = uriParts.pop(); // Remove the filename
                        const directoryPath = uriParts.join('/');
                        console.log("Directory path: ", directoryPath);
                        
                        // Delete the entire directory
                        await FileService.deleteFile(directoryPath + "/");
                    } catch (error) {
                        console.error('Error deleting camera images directory:', error);
                    }
                }

                // Clear scanned images store
                dispatch(clearScannedImages());
                router.replace(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
                // hideLoadingModal();
                return;
            } else {
                throw new Error("Failed to create book");
            }
        } catch (error) {
            console.error('Error processing images:', error);
            showAlert({
                title: t('general.error_text'),
                message: t('scan.process_error'),
                confirmText: 'OK'
            });
        } finally {
            hideLoading();
        }
    };

    const toggleView = () => {
        setIsGridView(!isGridView);
    };

    const progress = useSharedValue<number>(0);

    const sharedProps = {
        scannedImages,
        onUpdateImages: handleImagesUpdated,
        onCameraMode: handleCameraMode,
        onProcess: handleProcess,
        onCropImage: handleCropImage,
        onRemoveImage: handleRemoveImage,
    };
    const handleParallaxCrop = () => {
        const currentIndex = Math.round(progress.value);
        handleCropImage(currentIndex);
    
    }
    const handleParallaxRemove = () => {
        const currentIndex = Math.round(progress.value);
        handleRemoveImage(currentIndex);
    
    }

    return (
        <View style={styles.container}>
            {isGridView ? (
                <PreviewView 
                    {...sharedProps} 
                />
            ) : (
                <PreviewParallaxView 
                    progress={progress}
                    {...sharedProps} 
                />
            )}
            <View style={styles.bottomControls}>
                <View style={styles.controlBar}>
                    <TouchableOpacity
                        style={styles.controlButton}
                        onPress={handleCameraMode}
                    >
                        <MaterialCommunityIcons name="image-plus" size={24} color={colors.primaryColor} />
                    </TouchableOpacity>
                    {!isGridView && (<>
                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={handleParallaxCrop}
                            >
                                <MaterialCommunityIcons name="crop" size={24} color={colors.primaryColor} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={handleParallaxRemove}
                            >
                                <MaterialCommunityIcons name="delete" size={24} color={colors.primaryColor} />
                            </TouchableOpacity>
                        </>
                    )}
                    <TouchableOpacity
                        style={styles.controlButton}
                        onPress={toggleView}
                    >
                        <MaterialCommunityIcons 
                            name={isGridView ? "view-carousel" : "grid"} 
                            size={24} 
                            color={colors.primaryColor} 
                        />
                    </TouchableOpacity>
                </View>
                <PrimaryButton
                    labelText={t("general.listen_text").toUpperCase()}
                    onPress={handleProcess}
                    width={"100%"}
                    marginBottom={0}
                    marginTop={Margins.xl}
                    hitSlop={10}
                    disabled={scannedImages.length === 0}
                />
            </View>
        </View>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: Colors.light.primaryBackground,
        backgroundColor: colors.primaryBackground,
        borderTopWidth: 1,
        borderTopColor: colors.inactiveBorder,
    },
    viewToggle: {
        position: 'absolute',
        top: 20,
        right: 20,
        zIndex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 20,
        padding: 8,
    },
    addMoreButton: {
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 20,
        padding: 8,
    },
    bottomControls: {
        padding: 20,
        paddingTop: 0,
        // backgroundColor: Colors.light.primaryBackground,
        backgroundColor: colors.cardBackground,
        borderTopColor: colors.inactiveBorder,
        borderTopWidth: 1,
    },
    controlBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        // paddingBottom: 15,
        paddingHorizontal: 20,
        // borderTopWidth: 1,
        // borderTopColor: Colors.general.inactiveBorder,
        borderBottomWidth: 1,
        borderBottomColor: colors.inactiveBorder,
    },
    controlButton: {
        padding: 10,
    },
});

export default ScannerPreviewScreen; 