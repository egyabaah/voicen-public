import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors, { TColorObject } from '../../ui/colors';
import { FontStyles } from '../../ui/styles/styles';
import { PreviewViewProps } from '../../../types/props';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

const PreviewView: React.FC<PreviewViewProps> = ({
    scannedImages,
    onUpdateImages,
    onCameraMode,
    onProcess,
    onCropImage,
    onRemoveImage,
}) => {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    return (
        <View style={styles.container}>
            <ScrollView style={styles.previewContainer}>
                <View style={styles.previewGrid}>
                    {scannedImages.map((image, index) => (
                        <View key={index} style={styles.previewItem}>
                            <Image source={{ uri: image.uri }} style={styles.previewImage} />
                            <View style={styles.imageControls}>
                                <TouchableOpacity
                                    style={styles.cropButton}
                                    onPress={() => onCropImage(index)}
                                >
                                    <MaterialCommunityIcons name="crop" size={24} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.removeButton}
                                    onPress={() => onRemoveImage(index)}
                                >
                                    <MaterialCommunityIcons name="close-circle" size={24} color="white" />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.imageOverlay}>
                                <Text style={styles.imageNumber}>{index + 1}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    previewContainer: {
        flex: 1,
        // backgroundColor: Colors.light.primaryBackground,
        backgroundColor: colors.cardBackground,

    },
    previewGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
    },
    previewItem: {
        width: '33.33%',
        aspectRatio: 1,
        padding: 5,
    },
    previewImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    },
    imageControls: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        flexDirection: 'row',
        gap: 5,
    },
    cropButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 12,
        padding: 2,
    },
    removeButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 12,
    },
    previewControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.light.primaryBackground,
    },
    cameraButton: {
        padding: 10,
    },
    processButton: {
        backgroundColor: Colors.light.primaryColor,
        padding: 15,
        borderRadius: 25,
    },
    imageOverlay: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 12,
        padding: 4,
        minWidth: 24,
        alignItems: 'center',
    },
    imageNumber: {
        color: 'white',
        fontSize: 14,
        fontFamily: FontStyles.title.fontName,
    },
});

export default PreviewView; 