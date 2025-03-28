import { getOfflineSession } from "@/src/services/supabase/supabase";
import { setAuthState } from "@/src/state/redux/auth/authSlice";
import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { Session } from "@supabase/supabase-js";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";

export default function UnAuthenticatedLayout() {
    const dispatch = useDispatch();
    const session = useSelector((state: RootState) => state.auth.session);
    // const [session, setSession] = useState<Session | null>(null);
    const insets = useSafeAreaInsets();
    useEffect(()=>{
        // console.log("SESSION: ", session);
        if (session) {
            router.replace(Routes.HOME)
        }
    }, [session])
    async function getSession() {
        const localSession = await getOfflineSession();
        // console.log("LOCAL SESSION: ", localSession);
        if (localSession) {
            // setSession(localSession);
            dispatch(setAuthState({ user: localSession.user, session: localSession }));
        }
    }
    useEffect(()=>{
        if (!session) {
            getSession();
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