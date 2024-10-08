import { RootState } from "@/src/state/redux/store";
import { Redirect, Stack } from "expo-router";
import { useSelector } from "react-redux";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { database } from "@/src/data/wmdb/database";
import { Routes } from "@/src/types/Enums";

export default function AppLayout() {

    const session = useSelector((state: RootState) => state.auth.session)
    if (!session) {
        // On web, static rendering will stop here as the user is not authenticated
        // in the headless Node process that the pages are rendered in.
        return <Redirect href={Routes.AUTH} />;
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