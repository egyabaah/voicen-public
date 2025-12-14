import React, { useEffect } from 'react';
import { View, StyleSheet, BackHandler } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useModal } from '../contexts/ModalContext';
import { router } from 'expo-router';
import { TColorObject } from '../ui/colors';
import { FontStyles } from '../ui/styles/styles';
import CameraView from '../views/camera/CameraView';
import { Routes } from '@/src/types/Enums';
import { SystemBars, SystemBarsEntry } from 'react-native-edge-to-edge';
import { useSafeArea } from '@/src/components/contexts/SafeAreaContext';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/src/state/redux/store';
import { setScannedImages, addScannedImage, clearScannedImages } from '@/src/state/redux/scanner/scannerSlice';
import { ScannedImage } from '@/src/types/props';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

const ScannerScreen: React.FC = () => {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { t } = useTranslation();
    const { showLoading, hideLoading, showAlert } = useModal();
    const dispatch = useDispatch();
    const scannedImages = useSelector((state: RootState) => state.scanner.scannedImages);

    const { setShouldShowPadding, setPaddingColor } = useSafeArea();
    const isFocused = useIsFocused();

    useEffect(() => {
        let systemBarEntry: SystemBarsEntry | undefined;
        if (isFocused) {
            systemBarEntry = SystemBars.pushStackEntry({ hidden: true });
            setShouldShowPadding(false);
        }
        return () => {
            if (systemBarEntry !== undefined) {
                SystemBars.popStackEntry(systemBarEntry);
            }
            setShouldShowPadding(true);
        };
    }, [isFocused]);

    // Handle hardware back press
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            if (isFocused) {
                dispatch(clearScannedImages());
                router.replace(Routes.ADD);
                return true;
            }
            return false;
        });
        return () => backHandler.remove();
    }, [isFocused, dispatch]);

    const handleImageScanned = (image: ScannedImage) => {
        dispatch(addScannedImage(image));
    };

    const handleImagesUpdated = (images: ScannedImage[]) => {
        dispatch(setScannedImages(images));
    };

    const handleProcessImages = async () => {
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
            // TODO: Process images and create document
            dispatch(clearScannedImages());
            router.replace(Routes.ADD);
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

    const onClose = () => {
        dispatch(clearScannedImages());
        router.replace(Routes.ADD);
    };

    const onPreviewMode = () => {
        if (scannedImages.length === 0) return;
        router.push(Routes.DOCUMENT_SCAN_PREVIEW);
    };

    return (
        <View style={styles.container}>
            <CameraView
                onImageScanned={handleImageScanned}
                onPreviewMode={onPreviewMode}
                scannedImages={scannedImages}
                onClose={onClose}
            />
        </View>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    bottomControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colors.primaryBackground,
    },
    previewToggle: {
        padding: 10,
    },
    processButton: {
        backgroundColor: colors.primaryColor,
        padding: 15,
        borderRadius: 25,
    },
    text: {
        ...FontStyles.body,
        color: colors.primaryText,
        textAlign: 'center',
        marginTop: 20,
    },
});

export default ScannerScreen; 