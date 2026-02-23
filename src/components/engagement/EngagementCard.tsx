import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { selectStreak, selectDailyGoal, selectEngagementStats } from '@/src/state/redux/engagement/engagementSlice';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '../ui/colors';
import { FontStyles } from '../ui/styles/styles';
import { formatTimestamp } from '@/src/services/duration/utils';
import GoalSettingsBS from '../screens/GoalSettingsBS';

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

/**
 * Full-width card shown at the top of HomeScreen.
 * Displays a contextual greeting, streak, and animated daily goal progress bar.
 * Tapping the goal area opens the goal settings bottom sheet.
 */
export default function EngagementCard(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const streak = useSelector(selectStreak);
    const goal = useSelector(selectDailyGoal);
    const stats = useSelector(selectEngagementStats);
    const sheetRef = useRef<TrueSheet>(null) as React.RefObject<TrueSheet>;

    const progressValue = useSharedValue(0);

    useEffect(() => {
        progressValue.value = withTiming(goal.percentage, { duration: 700 });
    }, [goal.percentage]);

    const animatedBar = useAnimatedStyle(() => ({
        width: `${Math.min(progressValue.value, 100)}%`,
    }));

    const goalLabel = goal.type === 'time'
        ? `${formatTimestamp(goal.current)} / ${formatTimestamp(goal.target)}`
        : `${goal.current} / ${goal.target} sentences`;

    return (
        <>
            <View style={styles.card}>
                {/* Greeting row */}
                <View style={styles.greetingRow}>
                    <View>
                        <Text style={styles.greeting}>{getGreeting()} 👋</Text>
                        <Text style={styles.subGreeting}>
                            {goal.completedToday
                                ? "You've hit your goal today!"
                                : "Keep reading to hit your goal"}
                        </Text>
                    </View>
                    {streak > 0 && (
                        <View style={styles.streakBadge}>
                            <Text style={styles.streakFlame}>🔥</Text>
                            <Text style={styles.streakNumber}>{streak}</Text>
                            <Text style={styles.streakLabel}>day{streak !== 1 ? 's' : ''}</Text>
                        </View>
                    )}
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Goal progress */}
                <Pressable style={styles.goalSection} onPress={() => sheetRef.current?.present()}>
                    <View style={styles.goalHeader}>
                        <Text style={styles.goalTitle}>
                            {goal.completedToday ? '✅ Daily Goal Complete' : '📚 Daily Goal'}
                        </Text>
                        <Text style={styles.goalEdit}>Edit ›</Text>
                    </View>

                    <View style={styles.barTrack}>
                        <Animated.View
                            style={[
                                styles.barFill,
                                animatedBar,
                                goal.completedToday && styles.barComplete,
                            ]}
                        />
                    </View>

                    <View style={styles.goalFooter}>
                        <Text style={styles.goalProgress}>{goalLabel}</Text>
                        <Text style={styles.goalPct}>{Math.round(Math.min(goal.percentage, 100))}%</Text>
                    </View>
                </Pressable>

                {/* Stats row */}
                {stats.totalReadingDays > 0 && (
                    <View style={styles.statsRow}>
                        <StatChip label="Longest streak" value={`${stats.longestStreak}🔥`} colors={colors} />
                        <View style={styles.statDivider} />
                        <StatChip label="Total days read" value={`${stats.totalReadingDays}`} colors={colors} />
                    </View>
                )}
            </View>

            <GoalSettingsBS sheetRef={sheetRef} />
        </>
    );
}

function StatChip({ label, value, colors }: { label: string; value: string; colors: TColorObject }): React.JSX.Element {
    return (
        <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.primaryColor as string }}>{value}</Text>
            <Text style={{ fontSize: 11, color: colors.secondaryText as string, marginTop: 2 }}>{label}</Text>
        </View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: colors.cardBackground,
        borderRadius: 20,
        paddingTop: 18,
        paddingBottom: 14,
        paddingHorizontal: 18,
        shadowColor: '#000',
        shadowOpacity: 0.07,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
        elevation: 3,
    },
    greetingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    greeting: {
        fontSize: 18,
        fontFamily: 'Poppins-SemiBold',
        color: colors.titleText as string,
    },
    subGreeting: {
        fontSize: 12,
        fontFamily: 'Poppins-Regular',
        color: colors.secondaryText as string,
        marginTop: 2,
    },
    streakBadge: {
        alignItems: 'center',
        backgroundColor: colors.primaryBackground as string,
        borderRadius: 14,
        paddingVertical: 8,
        paddingHorizontal: 12,
        minWidth: 62,
    },
    streakFlame: { fontSize: 20 },
    streakNumber: {
        fontSize: 18,
        fontFamily: 'Poppins-Bold',
        color: colors.primaryColor as string,
        lineHeight: 22,
    },
    streakLabel: {
        fontSize: 10,
        color: colors.secondaryText as string,
    },
    divider: {
        height: 1,
        backgroundColor: colors.inactiveBorder as string,
        marginBottom: 14,
    },
    goalSection: {
        gap: 8,
    },
    goalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    goalTitle: {
        fontSize: 13,
        fontFamily: 'Poppins-Medium',
        color: colors.primaryText as string,
    },
    goalEdit: {
        fontSize: 12,
        color: colors.primaryColor as string,
        fontFamily: 'Poppins-Medium',
    },
    barTrack: {
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.activeTabIconBackground as string,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 5,
        backgroundColor: colors.primaryColor as string,
    },
    barComplete: {
        backgroundColor: '#22C55E',
    },
    goalFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    goalProgress: {
        fontSize: 12,
        color: colors.secondaryText as string,
        fontFamily: 'Poppins-Regular',
    },
    goalPct: {
        fontSize: 12,
        color: colors.primaryColor as string,
        fontFamily: 'Poppins-Medium',
    },
    statsRow: {
        flexDirection: 'row',
        marginTop: 14,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.inactiveBorder as string,
    },
    statDivider: {
        width: 1,
        backgroundColor: colors.inactiveBorder as string,
    },
});
