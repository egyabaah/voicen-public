import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MaterialCommunityIcon from '../icons/DefMaterialCommunityIcon';
import Colors from '../ui/colors';
import SearchCircleIcon from '../icons/SearchCircleIcon';
import { THeaderRightProps } from '../../types/props';
import RippleEffectView from '../utils/RippleEffectView';
import { Margins } from '../ui/styles/styles';
import PressableIcon from '../buttons/PressableIcon';
import { router } from 'expo-router';
import { Routes } from '@/src/types/Enums';

export default function MainHeaderRight(
    props: THeaderRightProps,
): React.JSX.Element {
    const [isSearchIconPressedIn, setIsSearchIconPressedIn] = useState(false);
    const [isPremiumIconPressedIn, setIsPremiumIconPressedIn] = useState(false);
    const [isAccountIconPressedIn, setIsAccountIconPressedIn] = useState(false);
    function handlePressIn(set: React.Dispatch<React.SetStateAction<boolean>>) {
        set(true);
    }
    function handlePressOut(set: React.Dispatch<React.SetStateAction<boolean>>) {
        set(false);
    }
    function handleAccountPress() {
        router.push(Routes.SETTINGS);
    }
    return (
        <View style={styles.rightView}>
            {props.shouldShowSearchIcon && !props.shouldShowSearchMenu ? (
                <PressableIcon 
                    iconName="search"
                    iconSize={30}
                    iconColor={Colors.light.primaryColor}
                    iconComponent={<SearchCircleIcon />}
                    pressableStyle={styles.iconPressable}
                    onPress={props.onPressSearchIcon}
                />
            ) : null}
            {/* <Pressable
                style={styles.iconPressable}
                onPressIn={() => handlePressIn(setIsPremiumIconPressedIn)}
                onPressOut={() => handlePressOut(setIsPremiumIconPressedIn)}>
                <MaterialCommunityIcon
                    name="crown-circle"
                    iconColor={Colors.light.primaryColor}
                    size={30}
                />
                <RippleEffectView isPressedIn={isPremiumIconPressedIn} />
            </Pressable>
            <Pressable
                style={styles.iconPressable}
                onPressIn={() => handlePressIn(setIsAccountIconPressedIn)}
                onPressOut={() => handlePressOut(setIsAccountIconPressedIn)}>
                <MaterialCommunityIcon
                    name="account-circle-outline"
                    iconColor={Colors.light.primaryColor}
                    size={30}
                />
                <RippleEffectView isPressedIn={isAccountIconPressedIn} />
            </Pressable> */}
            {/* <PressableIcon 
                iconName="crown-circle" 
                iconColor={Colors.light.primaryColor} 
                iconSize={30} 
                materialCommunity={true}
                pressableStyle={styles.iconPressable}
            /> */}
            <PressableIcon 
                iconName="account-circle-outline" 
                iconColor={Colors.light.primaryColor} 
                iconSize={30} 
                materialCommunity={true}
                pressableStyle={styles.iconPressable}
                onPress={handleAccountPress}
                rippleDuration={1}
            />
            
        </View>
    );
}

const styles = StyleSheet.create({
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
