import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { TColorObject } from '../ui/colors';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { THeaderRightProps } from '../../types/props';
import { router } from 'expo-router';
import { Routes } from '@/src/types/Enums';
import { useUser } from '../contexts/UserContext';

import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function MainHeaderRight(
    props: THeaderRightProps,
): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    
    const { isPremium, presentPaywall, fetchPremiumStatus, isNew } = useUser();

    useEffect(()=>{
        // console.log("IS Premium: ", isPremium)
    }, [isPremium])

    function handleAccountPress() {
        router.push(Routes.SETTINGS);
    }
    async function handleCrownPress() {
        // TODO: Make Loading Modal Global so it can be activated via a context
        await presentPaywall();
        await fetchPremiumStatus();
    }

    return (
        <View style={styles.rightView}>
            {props.shouldShowSearchIcon && !props.shouldShowSearchMenu ? (
                <Pressable onPress={props.onPressSearchIcon} style={styles.iconPressable}>
                    <Ionicons name="search" size={24} color={colors.primaryColor} />
                </Pressable>
            ) : null}
            {!isPremium && (
                <Pressable onPress={handleCrownPress} style={styles.crownBadge}>
                    <MaterialCommunityIcons name="crown" size={24} color="#FFFFFF" />
                </Pressable>
            )}
            <Pressable onPress={handleAccountPress}>
                <Ionicons name="person-circle" size={40} color={colors.primaryColor} />
            </Pressable>
        </View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    rightView: {
        position: 'absolute',
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    crownBadge: {
        backgroundColor: '#FFB800',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FFB800',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    iconPressable: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 40,
        height: 40,
    },
});
