import { SheetProvider } from "@/src/components/contexts/DefBottomSheetContext";
import { SyncProvider } from "@/src/components/contexts/SyncContext";
import { database } from "@/src/data/wmdb/database";
import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { Redirect, Stack } from "expo-router";
import { useSelector } from "react-redux";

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
            <SheetProvider>
                <SyncProvider>
                    <Stack 
                        initialRouteName="(tabs)"
                        screenOptions={{ headerShown: false }}
                    >
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        <Stack.Screen name="document/[id]" options={{ headerShown: false }} />
                        <Stack.Screen name="input-text" />
                        <Stack.Screen name="settings" options={{ headerShown: true, headerTitle: "Settings" }}/>
                    </Stack>
                </SyncProvider>
            </SheetProvider>
        </DatabaseProvider>
    );
}