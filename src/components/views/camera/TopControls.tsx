import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface TopControlsProps {
    onClose: () => void;
    onFlashToggle: () => void;
    flashEnabled: boolean;
    supportsFlash: boolean;
}

const TopControls: React.FC<TopControlsProps> = ({
    onClose,
    onFlashToggle,
    flashEnabled,
    supportsFlash
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={onClose}
            >
                <MaterialCommunityIcons name="close" size={28} color="white" />
            </TouchableOpacity>
            
            {supportsFlash && (
                <TouchableOpacity
                    style={styles.button}
                    onPress={onFlashToggle}
                >
                    <MaterialCommunityIcons 
                        name={flashEnabled ? "flash" : "flash-off"} 
                        size={28} 
                        color="white" 
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        zIndex: 1,
    },
    button: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default TopControls; 