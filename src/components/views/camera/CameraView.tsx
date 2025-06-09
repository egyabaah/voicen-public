import React, { useRef, useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, GestureResponderEvent } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { Image, ImageBackground } from 'expo-image';
import Colors from '../../ui/colors';
import { useTranslation } from 'react-i18next';
import { useModal } from '../../contexts/ModalContext';
import { CameraViewProps, ScannedImage, ScannedImageSource } from '../../../types/props';
import { useCameraPermission } from '../../../hooks/useCameraPermission';
import PreviewButton from './PreviewButton';
import TopControls from './TopControls';
import { useIsFocused } from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import { TapGestureHandler } from 'react-native-gesture-handler';
import FileService from '@/src/services/io/FileService';
import { useIsForeground } from '@/src/hooks/useIsForeground';
import { CameraView as Camera, CameraType } from 'expo-camera';

const CameraView: React.FC<CameraViewProps> = ({
    onCameraInitialized,
    onImageScanned,
    onPreviewMode,
    scannedImages,
    onClose
}) => {
    const { t } = useTranslation();
    const { showAlert } = useModal();
    const camera = useRef<Camera>(null);
    const isPickerActive = useRef(false);
    const isCameraReady = useRef(false);
    const [isCameraActive, setIsCameraActive] = useState(true);
    const [facing, setFacing] = useState<CameraType>('back');
    const { hasPermission, handlePermissionRequest } = useCameraPermission();
    const [flash, setFlash] = useState<'off' | 'on'>('off');

    // const supportsFlash = device?.hasFlash ?? false
    // const canToggleNightMode = device?.supportsLowLightBoost ?? false

    
    // check if camera page is active
    const isFocused = useIsFocused();
    const isForeground = useIsForeground();
    const isActive = isFocused && isForeground;

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    const handleFlipCamera = useCallback(async () => {
        const hasCameraPermission = await handlePermissionRequest();
        if (!hasCameraPermission) return;
        toggleCameraFacing();
    }, [])
    const onFlashPressed = useCallback(() => {
        setFlash((f) => (f === 'off' ? 'on' : 'off'))
    }, [])

    //#region Tap Gesture
    // const onFocusTap = useCallback(
    //     ({ nativeEvent: event }: GestureResponderEvent) => {
    //     if (!device?.supportsFocus) return;
    //     camera.current?.focus({
    //         x: event.locationX,
    //         y: event.locationY,
    //     })
    // }, [device?.supportsFocus])
    
    const onDoubleTap = useCallback(() => {
        // handleFlipCamera();
    }, [handleFlipCamera])

    const handleCameraInitialized = () => {
        isCameraReady.current = true;
        onCameraInitialized?.();
    };

    const handleCapture = async () => {
        const hasCameraPermission = await handlePermissionRequest();
        if (!hasCameraPermission) return;

        // Using custom directory to be able to cleanup easily later
        // const photosDir = await FileService.getPhotosDirectory();

        try {
            if (camera.current && isCameraReady.current && isActive) {
                const photo = await camera.current.takePictureAsync({
                    // enableShutterSound: true,
                    // flash: flash,
                    // path: photosDir,
                    shutterSound: false,
                    quality: 0.8
                });

                // console.log('Captured photo:', photo.orientation);
                if (!photo) {
                    throw new Error("Failed to capture photo")
                }
                
                onImageScanned({
                    uri: photo.uri,
                    width: photo.width,
                    height: photo.height,
                    source: ScannedImageSource.Camera
                });
            }
        } catch (error) {
            console.error('Error capturing image:', error);
            showAlert({
                title: t('general.error_text'),
                message: t('scan.capture_error'),
                confirmText: 'OK'
            });
            setIsCameraActive(true); // Ensure camera is active even if capture fails
        }
    };

    const handlePickImage = async () => {
        if (isPickerActive.current) return;
        
        try {
            isPickerActive.current = true;
            setIsCameraActive(false);
            const result = await launchImageLibraryAsync({
                mediaTypes: "images",
                allowsMultipleSelection: true,
                orderedSelection: true,
                quality: 0.8,
            });
            
            if (!result.canceled && result.assets) {
                const newImages = result.assets.map(asset => ({
                    uri: asset.uri,
                    width: asset.width || 0,
                    height: asset.height || 0,
                    source: ScannedImageSource.Gallery
                }));
                for (let image of newImages){
                    onImageScanned(image);
                }
            }
        } catch (error) {
            console.error('Error picking image:', error);
            showAlert({
                title: t('general.error_text'),
                message: t('scan.pick_error'),
                confirmText: 'OK'
            });
        } finally {
            isPickerActive.current = false;
            setIsCameraActive(true);
        }
    };

    

    if (hasPermission === null) {
        return <View style={[styles.camera, styles.blackScreen]} />;
    }

    return (
        <View style={styles.container}>
            {/* <TapGestureHandler onEnded={onDoubleTap} numberOfTaps={2}> */}
                <View style={{height: "100%", width: "100%"}}>
                    {hasPermission ? (
                        <Camera
                            ref={camera}
                            style={styles.camera}
                            facing={facing}
                            active={isActive}
                            mode="picture"
                            mute={true}
                            responsiveOrientationWhenOrientationLocked
                            onCameraReady={handleCameraInitialized}
                            flash={flash}
                            // outputOrientation='portrait'
                            // orientation={'portrait'}
                        />
                    ) : (
                        <View style={[styles.camera, styles.blackScreen]}>
                            <Text style={styles.permissionText}>{t('scan.no_camera_permission')}</Text>
                        </View>
                    )}
                </View>
            {/* </TapGestureHandler> */}

            <TopControls
                onClose={onClose}
                onFlashToggle={onFlashPressed}
                flashEnabled={flash === 'on'}
                supportsFlash={true}
            />

            <View style={styles.bottomControls}>
                <PreviewButton 
                    scannedImages={scannedImages}
                    onPress={onPreviewMode}
                />

                <View style={styles.cameraControls}>
                    <TouchableOpacity
                        style={styles.flipButton}
                        onPress={handleFlipCamera}
                    >
                        <MaterialCommunityIcons name="camera-flip" size={30} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.captureButton}
                        onPress={handleCapture}
                    >
                        <View style={styles.captureButtonInner} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.galleryButton}
                        onPress={handlePickImage}
                    >
                        <MaterialCommunityIcons name="image-multiple" size={30} color="white" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.primaryBackground,
    },
    camera: {
        flex: 1,
    },
    blackScreen: {
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomControls: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingBottom: 30,
        backgroundColor: 'transparent',
    },
    cameraControls: {
        backgroundColor: 'transparent',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginTop: 20,
    },
    flipButton: {
        padding: 15,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 30,
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    captureButtonInner: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'white',
    },
    galleryButton: {
        padding: 15,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 30,
    },
    text: {
        color: Colors.light.primaryText,
        textAlign: 'center',
    },
    permissionText: {
        color: 'white',
        textAlign: 'center',
        padding: 20,
        fontSize: 16,
    },
});

export default CameraView; 