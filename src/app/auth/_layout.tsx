import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { router, Stack } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

export default function UnAuthenticatedLayout() {
    const session = useSelector((state: RootState) => state.auth.session);
    const insets = useSafeAreaInsets();
    useEffect(()=>{
        if (session) {
            router.replace(Routes.HOME)
        }
    }, [session])
    return (
    <View style={{ flex: 1, paddingTop: insets.top, }}>
        <Stack
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="index" />
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="forgot-password" />
        </Stack>
    </View>
    );
}