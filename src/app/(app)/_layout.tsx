import AdProvider from "@/src/components/contexts/AdContext";
import { SheetProvider } from "@/src/components/contexts/DefBottomSheetContext";
import { SyncProvider } from "@/src/components/contexts/SyncContext";
import Colors from "@/src/components/ui/colors";
import { FontStyles, Margins } from "@/src/components/ui/styles/styles";
import DefaultBanner from "@/src/components/views/DefaultBannerView";
import { database } from "@/src/data/wmdb/database";
import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { Redirect, Stack } from "expo-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Platform, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import Purchases, { LOG_LEVEL } from 'react-native-purchases';
import { REVENUECAT_APPLE_API_KEY, REVENUECAT_GOOGLE_API_KEY } from "@/src/components/others/constants";
import { presentPaywall, presentPaywallIfNeeded } from "@/src/components/purchases/presentPayWall";

export default function AppLayout() {
    const session = useSelector((state: RootState) => state.auth.session)
    const { t } = useTranslation();
    useEffect(()=>{
        if (session) {
            const userId = session.user.id;
            // Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
            Purchases.setLogLevel(LOG_LEVEL.DEBUG);

            if (Platform.OS === 'ios') {
                Purchases.configure({apiKey: REVENUECAT_APPLE_API_KEY, appUserID: userId});
            } else if (Platform.OS === 'android') {
                Purchases.configure({apiKey: REVENUECAT_GOOGLE_API_KEY, appUserID: userId});
            }

        }
    }, [session])

    if (!session) {
        // On web, static rendering will stop here as the user is not authenticated
        // in the headless Node process that the pages are rendered in.
        return <Redirect href={Routes.AUTH} />;
    }


    // This layout can be deferred because it's not the root layout.
    return (
        <DatabaseProvider database={database}>
            <SheetProvider>
                <AdProvider>
                    <SyncProvider>
                        <Stack 
                            initialRouteName="(tabs)"
                            // screenOptions={{ headerShown: false }}
                        >
                            <Stack.Screen 
                                name="(tabs)" 
                                options={{ headerShown: false }} 
                            />
                            <Stack.Screen 
                                name="document/[id]" 
                                options={{ 
                                    headerShown: true,
                                    headerTitle: "", 
                                    headerBackTitle: "Back"
                                }} 
                            />
                            <Stack.Screen 
                                name="note/[id]" 
                                options={{ 
                                    headerShown: true,
                                    headerTitle: "", 
                                    headerBackTitle: "Back" 
                                }} 
                            />
                            <Stack.Screen 
                                name="input-text"
                                options={{ 
                                    headerShown: true,
                                    headerTitle: "", 
                                    headerBackTitle: "Back" 
                                }}  
                            />
                            <Stack.Screen 
                                name="settings" 
                                options={{ 
                                    headerShown: true, 
                                    headerTitle: "Settings", 
                                    headerBackTitle: "Back",
                                    headerStyle: {
                                        // backgroundColor: "red",
                                        
                                    },
                                    headerTitleStyle: {
                                        fontSize: 20,
                                        fontFamily: FontStyles.title.fontName,
                                        // color: Colors.light.primaryColor,
                                    },
                                    
                                    // header: (props)=>{return <StackHeader {...props} shouldShowSearchMenu={false} shouldShowSearchIcon={true} title={t("library.screen_title")}/>}
                                }}
                            />
                        </Stack>
                        <DefaultBanner/>
                    </SyncProvider>
                </AdProvider>
            </SheetProvider>
        </DatabaseProvider>
    );
}

const styles = StyleSheet.create({
    titleView: {
        marginLeft: Margins.xl,
        marginTop: "auto",
        marginBottom: "auto"
    },
    titleText: {
        fontSize: 22,
        fontFamily: FontStyles.title.fontName,
        color: Colors.light.primaryColor,
        textAlignVertical: "center",
        marginTop: "auto",
        marginBottom: "auto"
    }
})