import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { TColorObject } from '../ui/colors';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import SearchCircleIcon from '../icons/SearchCircleIcon';
import { THeaderRightProps } from '../../types/props';
import { Margins } from '../ui/styles/styles';
import PressableIcon from '../buttons/PressableIcon';
import { router } from 'expo-router';
import { Routes } from '@/src/types/Enums';
import { useUser } from '../contexts/UserContext';

export default function MainHeaderRight(
    props: THeaderRightProps,
): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    
    const { isPremium, presentPaywall, fetchPremiumStatus, isNew } = useUser();
    const [isSearchIconPressedIn, setIsSearchIconPressedIn] = useState(false);
    const [isPremiumIconPressedIn, setIsPremiumIconPressedIn] = useState(false);
    const [isAccountIconPressedIn, setIsAccountIconPressedIn] = useState(false);

    useEffect(()=>{
        // console.log("IS Premium: ", isPremium)
    }, [isPremium])

    function handlePressIn(set: React.Dispatch<React.SetStateAction<boolean>>) {
        set(true);
    }
    function handlePressOut(set: React.Dispatch<React.SetStateAction<boolean>>) {
        set(false);
    }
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
                <PressableIcon 
                    iconName="search"
                    iconSize={30}
                    iconColor={colors.primaryColor}
                    iconComponent={<SearchCircleIcon />}
                    pressableStyle={styles.iconPressable}
                    onPress={props.onPressSearchIcon}
                />
            ) : null}
            {!isPremium && (<PressableIcon 
                iconName="crown-circle" 
                // iconColor={Colors.light.primaryColor} 
                iconColor={colors.gold} 
                iconSize={30} 
                materialCommunity={true}
                pressableStyle={styles.iconPressable}
                onPress={handleCrownPress}
                rippleDuration={1}
            />)}
            <PressableIcon 
                iconName="account-circle-outline" 
                iconColor={colors.primaryColor} 
                iconSize={30} 
                materialCommunity={true}
                pressableStyle={styles.iconPressable}
                onPress={handleAccountPress}
                rippleDuration={1}
            />
            
        </View>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    rightView: {
        // flex: "fl"
        // alignSelf: "flex-end"
        position: 'absolute',
        right: 10,
        flexDirection: 'row',
    },
    crownIcon: {
        marginRight: Margins.l,
    },
    searchIcon: {
        marginRight: Margins.l,
        // borderWidth: 2,
        // borderColor: Colors.light.primaryColor,
        // borderRadius: 200,
        // padding: 3
    },
    iconPressable: {
        marginRight: Margins.m,
        // padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
        width: 40,
        height: 40,
        // borderRadius: 20,
        overflow: 'hidden',
    },
});
