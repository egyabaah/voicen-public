import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
    selectPendingAchievements,
    clearPendingAchievements,
} from '@/src/state/redux/engagement/engagementSlice';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '../ui/colors';
import type { AppDispatch } from '@/src/state/redux/store';
import { Achievement } from '@/src/services/engagement/AchievementService';

/**
 * Displays a slide-in toast at the top of the screen when a new achievement is unlocked.
 * Auto-dismisses after 4 seconds. Stacks multiple achievements sequentially.
 */
export default function AchievementToast(): React.JSX.Element | null {
    const styles = useThemedStyles(makeStyles);
    const dispatch = useDispatch<AppDispatch>();
    const pending = useSelector(selectPendingAchievements);
    const translateY = useRef(new Animated.Value(-120)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    const current: Achievement | undefined = pending[0];

    useEffect(() => {
        if (!current) return;

        Animated.parallel([
            Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 60, friction: 10 }),
            Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]).start();

        const timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(translateY, { toValue: -120, duration: 300, useNativeDriver: true }),
                Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
            ]).start(() => {
                dispatch(clearPendingAchievements());
            });
        }, 4000);

        return () => {
            clearTimeout(timer);
            translateY.setValue(-120);
            opacity.setValue(0);
        };
    }, [current?.id]);

    if (!current) return null;

    return (
        <Animated.View style={[styles.toast, { transform: [{ translateY }], opacity }]}>
            <Pressable style={styles.content} onPress={() => dispatch(clearPendingAchievements())}>
                <Text style={styles.icon}>{current.icon}</Text>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>Achievement Unlocked!</Text>
                    <Text style={styles.name}>{current.name}</Text>
                    <Text style={styles.description}>{current.description}</Text>
                </View>
            </Pressable>
        </Animated.View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    toast: {
        position: 'absolute',
        top: 60,
        left: 16,
        right: 16,
        zIndex: 9999,
        borderRadius: 16,
        backgroundColor: colors.cardBackground ?? '#fff',
        shadowColor: '#000',
        shadowOpacity: 0.18,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 10,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 14,
    },
    icon: {
        fontSize: 36,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
        color: colors.primaryColor ?? '#6C47FF',
        marginBottom: 2,
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        color: colors.primaryText ?? '#000',
    },
    description: {
        fontSize: 12,
        color: colors.secondaryText ?? '#666',
        marginTop: 2,
    },
});
