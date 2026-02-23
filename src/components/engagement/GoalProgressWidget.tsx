import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { selectDailyGoal } from '@/src/state/redux/engagement/engagementSlice';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '../ui/colors';
import { formatTimestamp } from '@/src/services/duration/utils';

interface GoalProgressWidgetProps {
    onPress?: () => void;
}

/**
 * Displays today's reading goal progress as an animated bar.
 * Shows time remaining or a completion message.
 */
export default function GoalProgressWidget({ onPress }: GoalProgressWidgetProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const goal = useSelector(selectDailyGoal);

    const progressValue = useSharedValue(0);

    useEffect(() => {
        progressValue.value = withTiming(goal.percentage, { duration: 600 });
    }, [goal.percentage]);

    const animatedBarStyle = useAnimatedStyle(() => ({
        width: `${progressValue.value}%`,
    }));

    const remaining = Math.max(goal.target - goal.current, 0);
    const remainingLabel = goal.type === 'time'
        ? formatTimestamp(remaining)
        : `${remaining} sentences`;

    return (
        <Pressable style={styles.container} onPress={onPress}>
            <View style={styles.header}>
                <Text style={styles.label}>
                    {goal.completedToday ? '✅ Goal complete!' : `📚 Daily Goal`}
                </Text>
                <Text style={styles.percentage}>{Math.round(goal.percentage)}%</Text>
            </View>

            <View style={styles.barBackground}>
                <Animated.View style={[styles.barFill, animatedBarStyle, goal.completedToday && styles.barComplete]} />
            </View>

            {!goal.completedToday && (
                <Text style={styles.remaining}>{remainingLabel} remaining</Text>
            )}
        </Pressable>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        backgroundColor: colors.cardBackground ?? colors.primaryBackground,
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primaryText ?? '#000',
    },
    percentage: {
        fontSize: 13,
        color: colors.secondaryText ?? '#666',
        fontWeight: '500',
    },
    barBackground: {
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.activeTabIconBackground ?? '#eee',
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 4,
        backgroundColor: colors.primaryColor ?? '#6C47FF',
    },
    barComplete: {
        backgroundColor: '#22C55E',
    },
    remaining: {
        marginTop: 6,
        fontSize: 12,
        color: colors.secondaryText ?? '#888',
    },
});
