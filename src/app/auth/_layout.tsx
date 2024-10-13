import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { router, Stack } from "expo-router";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function UnAuthenticatedLayout() {
    const session = useSelector((state: RootState) => state.auth.session)
    useEffect(()=>{
        if (session) {
            router.replace(Routes.HOME)
        }
    }, [session])
    return (
        <Stack
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name="index" />
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="forgot-password" />
        </Stack>
    );
}