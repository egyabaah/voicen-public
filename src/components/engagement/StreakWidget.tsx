import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import { selectStreak } from '@/src/state/redux/engagement/engagementSlice';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { TColorObject } from '../ui/colors';

interface StreakWidgetProps {
    onPress?: () => void;
}

/**
 * Displays the user's current reading streak with a flame icon.
 * Tapping opens the achievements/stats sheet.
 */
export default function StreakWidget({ onPress }: StreakWidgetProps): React.JSX.Element | null {
    const styles = useThemedStyles(makeStyles);
    const streak = useSelector(selectStreak);

    if (streak === 0) return null;

    return (
        <Pressable style={styles.container} onPress={onPress}>
            <Text style={styles.flame}>🔥</Text>
            <View style={styles.textContainer}>
                <Text style={styles.streakCount}>
                    {streak}
                </Text>
                <Text style={styles.label}>day streak</Text>
            </View>
        </Pressable>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.cardBackground ?? colors.primaryBackground,
        borderRadius: 16,
        paddingVertical: 10,
        paddingHorizontal: 16,
        gap: 8,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    flame: {
        fontSize: 24,
    },
    textContainer: {
        alignItems: 'center',
    },
    streakCount: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.primaryText ?? '#000',
        lineHeight: 22,
    },
    atRisk: {
        opacity: 0.5,
    },
    label: {
        fontSize: 11,
        color: colors.secondaryText ?? '#666',
        marginTop: 1,
    },
});
