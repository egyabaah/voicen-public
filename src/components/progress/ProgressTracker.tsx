import React from "react";
import { View, Text, StyleSheet } from "react-native";
import * as Progress from 'react-native-progress';
import { TColorObject } from "../ui/colors";
import MaterialIcon from "../icons/DefMaterialIcon";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
interface ProgressTrackerProps {
    progress: number;
    status: 'idle' | 'loading' | 'success' | 'error';
    type: 'upload' | 'download' | 'processing';
    showPercentage?: boolean;
    showIcon?: boolean;
    onComplete?: () => void;
    onError?: (error: Error) => void;
}


export default function ProgressTracker ({
    progress,
    status,
    type,
    showPercentage = true,
    showIcon = true,
    onComplete,
    onError
}: ProgressTrackerProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const getStatusIcon = () => {
        switch(status) {
            case 'loading': return 'sync';
            case 'success': return 'check-circle';
            case 'error': return 'error';
            default: return 'hourglass-empty';
        }
    };

    return (
        <View>
            {/* {showIcon && (
                <MaterialIcon 
                    name={getStatusIcon()} 
                    size={24} 
                    iconColor={status === 'error' ? Colors.light.accentColor : Colors.light.primaryColor} 
                />
            )} */}
            <Progress.Bar 
                progress={progress} 
                width={60}
                color={colors.primaryColor as string}
                animated={true}
            />
            {/* {showPercentage && (
                <Text style={styles.percentageText}>
                    {Math.round(progress)}%
                </Text>
            )} */}
        </View>
    )
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    progressContainer: {

    },
    percentageText: {
        
    }
})