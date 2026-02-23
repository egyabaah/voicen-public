import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import {
    selectEngagementStats,
    selectDailyGoal,
} from '@/src/state/redux/engagement/engagementSlice';
import { AchievementService, Achievement } from '@/src/services/engagement/AchievementService';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { TColorObject } from '../ui/colors';
import { formatTimestamp } from '@/src/services/duration/utils';
import { useTheme } from '@/src/contexts/ThemeContext';

/**
 * Full-screen achievements and stats panel.
 * Shows streaks, goal settings, and all badge progress.
 */
export default function AchievementsScreen(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const stats = useSelector(selectEngagementStats);
    const goal = useSelector(selectDailyGoal);
    const allAchievements = AchievementService.getAllAchievements();

    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            {/* Stats Row */}
            <View style={styles.statsRow}>
                <StatBox label="Streak" value={`${stats.streak}🔥`} colors={colors} />
                <StatBox label="Longest" value={`${stats.longestStreak} days`} colors={colors} />
                <StatBox label="Total Days" value={`${stats.totalReadingDays}`} colors={colors} />
            </View>

            {/* Today's Goal */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Today's Goal</Text>
                <View style={styles.goalRow}>
                    <Text style={styles.goalValue}>
                        {goal.type === 'time'
                            ? formatTimestamp(goal.current)
                            : `${goal.current} sentences`}
                    </Text>
                    <Text style={styles.goalSeparator}>/</Text>
                    <Text style={styles.goalTarget}>
                        {goal.type === 'time'
                            ? formatTimestamp(goal.target)
                            : `${goal.target} sentences`}
                    </Text>
                </View>
            </View>

            {/* Achievements */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                    Achievements ({allAchievements.filter(a => a.unlockedAt).length}/{allAchievements.length})
                </Text>
                <View style={styles.badgesGrid}>
                    {allAchievements.map(achievement => (
                        <AchievementBadge key={achievement.id} achievement={achievement} colors={colors} />
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

function StatBox({ label, value, colors }: { label: string; value: string; colors: any }): React.JSX.Element {
    return (
        <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.cardBackground ?? colors.primaryBackground, borderRadius: 12, padding: 12, marginHorizontal: 4 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.primaryText ?? '#000' }}>{value}</Text>
            <Text style={{ fontSize: 11, color: colors.secondaryText ?? '#888', marginTop: 2 }}>{label}</Text>
        </View>
    );
}

function AchievementBadge({ achievement, colors }: { achievement: Achievement; colors: any }): React.JSX.Element {
    const isUnlocked = !!achievement.unlockedAt;
    return (
        <View style={{
            width: '46%',
            margin: '2%',
            backgroundColor: colors.cardBackground ?? colors.primaryBackground,
            borderRadius: 14,
            padding: 14,
            alignItems: 'center',
            opacity: isUnlocked ? 1 : 0.4,
            borderWidth: isUnlocked ? 1.5 : 0,
            borderColor: colors.primaryColor ?? '#6C47FF',
        }}>
            <Text style={{ fontSize: 32, marginBottom: 6 }}>{achievement.icon}</Text>
            <Text style={{ fontSize: 13, fontWeight: '600', color: colors.primaryText ?? '#000', textAlign: 'center' }}>
                {achievement.name}
            </Text>
            <Text style={{ fontSize: 11, color: colors.secondaryText ?? '#888', textAlign: 'center', marginTop: 3 }}>
                {achievement.description}
            </Text>
            {isUnlocked && achievement.unlockedAt && (
                <Text style={{ fontSize: 10, color: colors.primaryColor ?? '#6C47FF', marginTop: 6 }}>
                    ✓ Unlocked
                </Text>
            )}
        </View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scroll: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    content: {
        padding: 16,
        paddingBottom: 40,
    },
    statsRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primaryText ?? '#000',
        marginBottom: 12,
    },
    goalRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
    },
    goalValue: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.primaryColor ?? '#6C47FF',
    },
    goalSeparator: {
        fontSize: 18,
        color: colors.secondaryText ?? '#aaa',
    },
    goalTarget: {
        fontSize: 18,
        color: colors.secondaryText ?? '#aaa',
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
});
