import { useEffect } from "react";
import { supabase } from "@/src/services/supabase/supabase";
import { setAuthState } from "@/src/redux/auth/authSlice";
import { RootState } from "@/src/redux/store";
import { Redirect, Stack } from "expo-router";
import { useDispatch, useSelector } from "react-redux";

export default function AppLayout() {
    // const dispatch = useDispatch();

    // useEffect(() => {
    //     const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
    //     // if (session) {
    //     //   setLoggedIn(true);
    //     // } else {
    //     //   setLoggedIn(false);
    //     // }
    //     dispatch(setAuthState({ user: session ? session.user : null, session}));
    //     });

    //     return () => {
    //     data.subscription.unsubscribe();
    //     };
    // }, []);

    const session = useSelector((state: RootState) => state.auth.session)

    // You can keep the splash screen open, or render a loading screen like we do here.
    // if (isLoading) {
    //     return <Text>Loading...</Text>;
    // }

    // Only require authentication within the (app) group's layout as users
    // need to be able to access the (auth) group and sign in again.

    if (!session) {
        // On web, static rendering will stop here as the user is not authenticated
        // in the headless Node process that the pages are rendered in.
        return <Redirect href="/onboarding" />;
    }

    // This layout can be deferred because it's not the root layout.
    return (
        <Stack initialRouteName="(tabs)">
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            {/* <Stack.Screen name="pdf-viewer" /> */}
        </Stack>
    );

}