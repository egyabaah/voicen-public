import React from "react";
import AdProvider from "@/src/components/contexts/AdContext";
import { SheetProvider } from "@/src/components/contexts/DefBottomSheetContext";
import { SyncProvider } from "@/src/components/contexts/SyncContext";
import Colors, { TColorObject } from "@/src/components/ui/colors";
import { FontStyles, Margins } from "@/src/components/ui/styles/styles";
import DefaultBanner from "@/src/components/views/DefaultBannerView";
import { database } from "@/src/data/wmdb/database";
import { RootState } from "@/src/state/redux/store";
import { Routes } from "@/src/types/Enums";
import { DatabaseProvider } from "@nozbe/watermelondb/react";
import { Redirect, router, Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { HeaderBackButton } from "@react-navigation/elements";
import { UserProvider } from "@/src/components/contexts/UserContext";
import TtsErrorAlertHandler from "@/src/components/utils/TtsErrorAlertHandler";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function AppLayout() {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const session = useSelector((state: RootState) => state.auth.session);
    // const { t } = useTranslation();

    if (!session) {
        // On web, static rendering will stop here as the user is not authenticated
        // in the headless Node process that the pages are rendered in.
        return <Redirect href={Routes.AUTH} />;
    }


    const NavigateToHomeBackButton = () => {
        return <HeaderBackButton 
                onPress={()=>{
                        // router.replace(Routes.HOME);
                        router.dismissTo(Routes.HOME);
                }}
                tintColor={colors.normalIcon} />
    }


    // This layout can be deferred because it's not the root layout.
    return (
        <DatabaseProvider database={database}>
            <UserProvider>
                <TtsErrorAlertHandler />
                <SheetProvider>
                    <AdProvider>
                        <SyncProvider>
                            <Stack 
                                initialRouteName="(tabs)"
                                screenOptions={{ 
                                    animation: "slide_from_right",
                                    headerStyle: styles.headerStyle,
                                }}
                            >
                                <Stack.Screen 
                                    name="(tabs)" 
                                    options={{ 
                                        headerShown: false,
                                        animation: "slide_from_left"
                                    }} 
                                />
                                <Stack.Screen 
                                    name="document/[id]" 
                                    options={{ 
                                        headerShown: true,
                                        headerTitle: "", 
                                        headerBackTitle: "Back",
                                        headerLeft: NavigateToHomeBackButton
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
                                    name="(scanner)"
                                    options={{ 
                                        headerShown: false,
                                        headerTitle: "", 
                                        headerBackTitle: "Back" 
                                    }}  
                                />
                                <Stack.Screen 
                                    name="web-browser"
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
                                        // headerStyle: {
                                        //     // backgroundColor: "red",
                                            
                                        // },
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
            </UserProvider>
        </DatabaseProvider>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    titleView: {
        marginLeft: Margins.xl,
        marginTop: "auto",
        marginBottom: "auto"
    },
    titleText: {
        fontSize: 22,
        fontFamily: FontStyles.title.fontName,
        color: colors.primaryColor,
        textAlignVertical: "center",
        marginTop: "auto",
        marginBottom: "auto"
    },
    headerStyle: {
        backgroundColor: colors.cardBackground,
        // height: 56
    }
})