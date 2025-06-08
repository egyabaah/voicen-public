import React from 'react';
import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { ImageBackground } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FontStyles } from '../../ui/styles/styles';
import { ScannedImage } from '../../../types/props';

interface PreviewButtonProps {
    scannedImages: ScannedImage[];
    onPress: () => void;
}

const PreviewButton: React.FC<PreviewButtonProps> = ({ scannedImages, onPress }) => {
    if (scannedImages.length === 0) return null;

    return (
        <TouchableOpacity
            style={styles.previewButton}
            onPress={onPress}
        >
            <ImageBackground 
                source={{ uri: scannedImages.at(-1)?.uri }} 
                style={styles.imageBackground} 
                imageStyle={styles.previewImage}
            >
                <View style={styles.checkMarkView}>
                    <View style={styles.checkMarkContainer}>
                        <MaterialCommunityIcons name="check-circle" size={28} color="white" />
                        <Text style={styles.checkMarkText}>{scannedImages.length}</Text>
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    previewButton: {
        position: 'absolute',
        right: 20,
        top: -120,
        height: 100,
        width: 100,
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    imageBackground: {
        width: "100%",
        height: "100%",
        borderRadius: 12,
    },
    previewImage: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
    checkMarkView: {
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    checkMarkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 6,
    },
    checkMarkText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 18,
        color: "white",
        fontWeight: '600',
    },
});

export default PreviewButton; 