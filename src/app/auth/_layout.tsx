import { getOfflineSession, supabase } from "@/src/services/supabase/supabase";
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

    async function restoreSession() {
        await supabase.auth.stopAutoRefresh()
        await supabase.auth.startAutoRefresh()
        const { error } = await supabase.auth.initialize();
        if (error){
            console.error("RESTORING...", error)
        }
        const {data, error: err}  = await supabase.auth.getSession()
        if (err) {
            console.log(err);
        } else {
            console.log("SESS::....", data);
            if (!data){
                await supabase.auth.setSession({
                    access_token: session?.access_token!,
                    refresh_token: session?.refresh_token!
                })
            }
        }

    }
    useEffect(()=>{
        // console.log("SESSION: ", session);
        if (session) {
            // restoreSession();
            router.replace({pathname: Routes.HOME})
        }
    }, [session])
    async function getSession() {
        const localSession = await getOfflineSession();
        // console.log("LOCAL SESSION: ", localSession);
        if (localSession) {
            // setSession(localSession);
            // const {data, error} = await supabase.auth.setSession({
            //     // userSession.
            //     access_token: localSession?.access_token,
            //     refresh_token: localSession?.refresh_token
            //   });
            // if (error) {
            //     console.log("GETTING SESSION ERROR: ", JSON.stringify(error))
            // }
            dispatch(setAuthState({ user: localSession.user, session: localSession }));
        }
    }
    useEffect(()=>{
        if (!session) {
            getSession();
        }
    }, [])
    return (
    <View style={{ flex: 1, }}>
        <Stack
            screenOptions={{ 
                headerShown: false,
                animation: "slide_from_right"
            }}
        >
            <Stack.Screen 
                name="index"
                options={{headerShown: false}} 
            />
            <Stack.Screen 
                name="sign-in" 
                options={{
                    headerShown: true,
                    headerTitle: "", 
                    headerBackTitle: "Back",
                }}
            />
            <Stack.Screen 
                name="sign-up" 
                options={{
                    headerShown: true,
                    headerTitle: "", 
                    headerBackTitle: "Back",
                }}
            />
            <Stack.Screen 
                name="forgot-password" 
                options={{
                    headerShown: true,
                    headerTitle: "", 
                    headerBackTitle: "Back",
                }}
            />
        </Stack>
    </View>
    );
}