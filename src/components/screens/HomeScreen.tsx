/**
 * HomeScreen
 *
 * Design: Exact replica of the provided image.
 * Uses vector icons instead of hardcoded emojis.
 * Features a rich blue Daily Quest card and a clean 2x2 stats grid.
 */
import React, { useRef, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { useSelector } from 'react-redux';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '@/src/components/ui/colors';
import { Routes } from '@/src/types/Enums';
import { selectStreak, selectDailyGoal, selectEngagementStats } from '@/src/state/redux/engagement/engagementSlice';
import { formatTimestamp } from '@/src/services/duration/utils';
import { useHomeData } from '@/src/hooks/useHomeData';
import CurrentlyReadingCard from '@/src/components/cards/CurrentlyReadingCard';
import RecentlyAddedCard from '@/src/components/cards/RecentlyAddedCard';
import NoItemView from '@/src/components/views/NoItemView';
import GoalSettingsBS from '@/src/components/screens/GoalSettingsBS';

function getGreeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
}

export default function HomeScreen(): React.JSX.Element {
    const { t } = useTranslation();
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { allBooks, currentlyReadingBooks, recentlyAddedBooks } = useHomeData();
    const streak = useSelector(selectStreak);
    const goal = useSelector(selectDailyGoal);
    const stats = useSelector(selectEngagementStats);
    const sheetRef = useRef<TrueSheet>(null) as React.RefObject<TrueSheet>;

    const progressWidth = useSharedValue(0);
    useEffect(() => {
        progressWidth.value = withTiming(Math.min(goal.percentage, 100), { 
            duration: 1000,
            easing: Easing.out(Easing.exp)
        });
    }, [goal.percentage]);

    const barStyle = useAnimatedStyle(() => ({ width: `${progressWidth.value}%` }));

    const goalLabel = goal.type === 'time'
        ? `${formatTimestamp(goal.current)} / ${formatTimestamp(goal.target)}`
        : `${goal.current} / ${goal.target}`;

    if (!allBooks || allBooks.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <NoItemView text={t("home.no_item_text")} onPress={() => router.push(Routes.ADD)} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                {/* Header */}
                <View style={styles.headerRow}>
                    <View style={styles.headerLeft}>
                        <View style={styles.greetingRow}>
                            <Text style={styles.greeting} adjustsFontSizeToFit numberOfLines={1}>
                                {getGreeting()} 👋
                            </Text>
                        </View>
                        <Text style={styles.sub} adjustsFontSizeToFit numberOfLines={1}>
                            {goal.completedToday ? "You've crushed today's goal!" : "Here's your reading dashboard"}
                        </Text>
                    </View>
                </View>

                {/* Main Card: Daily Quest (Hero) */}
                <Pressable onPress={() => sheetRef.current?.present()} style={styles.questCardWrapper}>
                    <LinearGradient
                        colors={['#0D2B6B', '#3A7BD5']} // Deeper rich blue gradient from the image (dark top-left to light bottom-right)
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.questCard}
                    >
                        <View style={styles.questHeader}>
                            <View style={styles.questTitleRow}>
                                <MaterialCommunityIcons name="book-clock" size={40} color="#FFFFFF" />
                                <Text style={styles.questTitle}>Daily Quest</Text>
                            </View>
                            <View style={styles.questRewardBadge}>
                                <Text style={styles.questRewardText}>+50 XP</Text>
                            </View>
                        </View>
                        
                        <View style={styles.questProgressContainer}>
                            <View style={styles.questBarTrack}>
                                <Animated.View style={[styles.questBarFill, barStyle, goal.completedToday && styles.questBarDone]} />
                            </View>
                            <View style={styles.questProgressLabels}>
                                <Text style={styles.questProgressText}>{goalLabel}</Text>
                                <Text style={styles.questProgressPercent}>{Math.round(goal.percentage)}%</Text>
                            </View>
                        </View>
                        
                        <Text style={styles.questDescription}>
                            {goal.type === 'time' ? 'Read for ' + formatTimestamp(goal.target) : 'Read ' + goal.target + ' sentences'} today.
                        </Text>
                    </LinearGradient>
                </Pressable>

                {/* Active Books - Moved up for better UX */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Jump back in</Text>
                    {currentlyReadingBooks.length > 0 ? (
                        <CurrentlyReadingCard data={currentlyReadingBooks} />
                    ) : (
                        <Text style={styles.emptyText}>No active books. Start reading!</Text>
                    )}
                </View>

                {/* Stats Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Your Stats</Text>
                    {/* Top Cards: 2x2 Grid */}
                    <View style={styles.grid}>
                        {/* Streak */}
                        <View style={styles.tile}>
                            <View style={styles.tileTopRow}>
                                <MaterialCommunityIcons name="fire" size={32} color={colors.primaryColor} />
                                <Text style={styles.tileValue}>{streak}</Text>
                            </View>
                            <Text style={styles.tileLabel}>Day Streak</Text>
                        </View>

                        {/* Books Total */}
                        <View style={styles.tile}>
                            <View style={styles.tileTopRow}>
                                <MaterialCommunityIcons name="bookshelf" size={32} color={colors.primaryColor} />
                                <Text style={styles.tileValue}>{allBooks.length}</Text>
                            </View>
                            <Text style={styles.tileLabel}>Total Books</Text>
                        </View>

                        {/* Longest streak */}
                        <View style={styles.tile}>
                            <View style={styles.tileTopRow}>
                                <MaterialCommunityIcons name="chart-line" size={32} color={colors.primaryColor} />
                                <Text style={styles.tileValue}>{stats.longestStreak}</Text>
                            </View>
                            <Text style={styles.tileLabel}>Longest Streak</Text>
                        </View>

                        {/* Total days */}
                        <View style={styles.tile}>
                            <View style={styles.tileTopRow}>
                                <MaterialCommunityIcons name="calendar-month" size={32} color={colors.primaryColor} />
                                <Text style={styles.tileValue}>{stats.totalReadingDays}</Text>
                            </View>
                            <Text style={styles.tileLabel}>Total Days Read</Text>
                        </View>
                    </View>
                </View>
                {/* All Books / Recently Added */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>All Books</Text>
                    {recentlyAddedBooks.length > 0 ? (
                        <RecentlyAddedCard data={recentlyAddedBooks} />
                    ) : (
                        <Text style={styles.emptyText}>No books in your library yet.</Text>
                    )}
                </View>
            </ScrollView>

            <GoalSettingsBS sheetRef={sheetRef} />
        </View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    emptyContainer: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scroll: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
    },
    scrollContent: {
        paddingTop: 16,
        paddingBottom: 120,
        paddingHorizontal: 20,
    },

    /* Header Styles */
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 28,
    },
    headerLeft: {
        flex: 1,
        paddingRight: 12,
    },
    greetingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 2,
    },
    greeting: {
        fontSize: 32,
        fontFamily: 'Poppins-Bold',
        color: colors.titleText,
        flexShrink: 1,
    },
    sub: {
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        color: colors.titleText,
    },

    /* Quest Card Styles */
    questCardWrapper: {
        marginBottom: 24,
        borderRadius: 24,
        shadowColor: colors.primaryColor,
        shadowOpacity: 0.4,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
        elevation: 10,
    },
    questCard: {
        borderRadius: 24,
        padding: 20,
    },
    questHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    questTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    questTitle: {
        fontSize: 22,
        fontFamily: 'Poppins-Bold',
        color: '#FFFFFF',
        marginLeft: 12,
    },
    questRewardBadge: {
        backgroundColor: '#E5C05C', // Gold color from the image
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    questRewardText: {
        fontSize: 14,
        fontFamily: 'Poppins-Bold',
        color: '#8B6914', // Darker gold/brown for contrast
    },
    questProgressContainer: {
        marginBottom: 12,
        position: 'relative',
    },
    questBarTrack: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 4,
        marginBottom: 8,
        overflow: 'visible', // Allow the glow to bleed out
    },
    questBarFill: {
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        shadowColor: '#00E5FF', // Bright cyan/blue glow
        shadowOpacity: 1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 0 },
        elevation: 8,
    },
    questBarDone: {
        backgroundColor: '#4CAF50',
    },
    questProgressLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    questProgressText: {
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        color: '#FFFFFF',
    },
    questProgressPercent: {
        fontSize: 14,
        fontFamily: 'Poppins-Bold',
        color: '#FFFFFF',
    },
    questDescription: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: '#FFFFFF',
        opacity: 0.9,
        marginTop: 4,
    },

    /* 2x2 Grid Styles */
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    tile: {
        width: '48%',
        backgroundColor: colors.cardBackground,
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)', // Very light border
        shadowColor: colors.primaryColor, // Blueish tint
        shadowOpacity: 0.08, // Lightened opacity
        shadowRadius: 16, // Increased blur
        shadowOffset: { width: 0, height: 6 },
        elevation: 2, // Lower elevation for softer Android shadow
    },
    tileTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    tileValue: {
        fontSize: 28,
        fontFamily: 'Poppins-Bold',
        color: colors.titleText,
        marginLeft: 12,
    },
    tileLabel: {
        fontSize: 15,
        fontFamily: 'Poppins-Medium',
        color: colors.titleText,
    },

    /* Section Styles */
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: 'Poppins-Bold',
        color: colors.titleText,
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: colors.secondaryText,
        textAlign: 'center',
        marginTop: 20,
    },
});
