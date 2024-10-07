import { useEffect } from "react";
import { RootState } from "@/src/state/redux/store";
import { Redirect, Stack } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { database } from "@/src/data/wmdb/database";

export default function AppLayout() {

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
        <DatabaseProvider database={database}>
            <Stack 
                initialRouteName="(tabs)"
                screenOptions={{ headerShown: false }}
            >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="document/[id]" options={{ headerShown: false }} />
                <Stack.Screen name="input-text" />
            </Stack>
        </DatabaseProvider>
    );

}