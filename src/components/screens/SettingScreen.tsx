import { Alert, Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors, { TColorObject } from "../ui/colors";
import SettingListItem from "../list-items/SettingListItem";
import { FontStyles } from "../ui/styles/styles";
import { Margins } from "../ui/styles/styles";
import SettingsGroupView from "../views/SettingsGroupView";
import SingleItemCard from "../cards/SingleItemCard";
import { ScrollView } from "react-native-gesture-handler";
import Share from 'react-native-share';
import { useTranslation } from "react-i18next";
import { useCallback, useRef, useState } from "react";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import AppLanguageBottomSheetView from "./AppLanguageBS";
import ThemeBottomSheetView from "./ThemeBottomSheetView";
import { useMMKVString } from "react-native-mmkv";
import { useMMKV } from "react-native-mmkv";
import { SupportedAppLanguages } from "@/src/i18n/languages";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "@/src/state/redux/auth/authSlice";
import { AppDispatch, RootState } from "@/src/state/redux/store";
import * as Linking from 'expo-linking';
import { supabase } from "@/src/services/supabase/supabase";
import { FunctionsHttpError } from "@supabase/supabase-js";
import Purchases from "react-native-purchases";
import { useModal } from "../contexts/ModalContext";
import { shareOptions } from "../utils/setttingsScreenUtils";
import { useFocusEffect } from "expo-router";
import { useUser } from "../contexts/UserContext";
import * as Application from 'expo-application';
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import { ThemeMode } from "@/src/types/Enums";

export default function SettingScreen(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors, mode: currentThemeMode } = useTheme();
    const { t } = useTranslation();
    const { showLoading, showAlert, hideLoading} = useModal();
    const { isPremium, presentPaywall } = useUser()

    const MMKV = useMMKV({id: "general"});
    const [selectedLanguage, setSelectedLanguage] = useMMKVString('user_language', MMKV);
    const [loading, setLoading] = useState(false);
    const email = useSelector((state: RootState) => state.auth.user?.email);
    const userEmail = email || "Anonymous" || "Loading...";
    const [loadingModalText, setLoadingModalText] = useState(t("settings.modal_signout_loading_text"));
    const loadingModalTextRef = useRef<string>("");

    const [showLanguageSheet, setShowLanguageSheet] = useState(false);
    const [showThemeSheet, setShowThemeSheet] = useState(false);
    const appLanguageBSRef = useRef<TrueSheet>(null);
    const themeBSRef = useRef<TrueSheet>(null);
    const dispatch = useDispatch<AppDispatch>();

    const themeLabel = currentThemeMode === ThemeMode.DARK
        ? t("settings.theme_dark")
        : currentThemeMode === ThemeMode.LIGHT
            ? t("settings.theme_light")
            : t("settings.theme_system");

    useFocusEffect(
        // Callback should be wrapped in `React.useCallback` to avoid running the effect too often.
        useCallback(() => {
          // Invoked whenever the route is focused.
        //   console.log("Hello, I'm focused!");
            setShowLanguageSheet(true);
            setShowThemeSheet(true);
        
            // Return function is invoked whenever the route gets out of focus.
            return () => {
                // console.log('This route is now unfocused.');
            };
        }, [])
    );

    function showLoadingModal() {
        showLoading({
            loadingText: loadingModalTextRef.current,
            disableClosePressable: true,
        });
    }
    function hideLoadingModal() {
        hideLoading();
    }

    const loadLink = async (url: string) =>{
        // const canOpenUrl = await Linking.canOpenURL(url)
        // if (canOpenUrl){
            await Linking.openURL(url)
        // }
    }

    async function handleShare(){
        try {
            await Share.open(shareOptions);
            // console.log("HERE")
            
        } catch (error) {
            console.log(error)
        }
    }

    async function handleRate(){
        try {
            const androidPackageName = 'com.manny.voicen';
            const itunesItemId = 6743101399;

            const url = Platform.select({
                android: `market://details?id=${androidPackageName}&showAllReviews=true`,
                ios: `itms-apps://itunes.apple.com/app/viewContentsUserReviews/id${itunesItemId}?action=write-review`,
                default: ""
            })
            // Open the Store directly
            if (url){
                await Linking.openURL(url);
            }

            
        } catch (error) {
            console.log(error)
        }
    }
    
    async function handleLanguage() {
        // setShowLanguageSheet(true);
        appLanguageBSRef.current?.present();
    }

    const dispatchSignOut = async (skipSync: boolean = false) => {
        try {
            // setLoadingModalText(t("settings.modal_signout_loading_text"));
            // setLoading(true);
            loadingModalTextRef.current = t("settings.modal_signout_loading_text");
            showLoadingModal();
            await dispatch(signOut(skipSync)).unwrap();
            // Handle successful signout if needed
        } catch (error: any) {
            // Handle any errors
            // Alert.alert(
            //     'Sign Out Failed',
            //     error.message || 'Failed to sign out'
            // );
            showAlert({ 
                title: t("settings.sign_out_failed_title"), 
                message: error.message || t("settings.sign_out_failed_message"),
                confirmText: "OK",
            });
            
            // console.error('SignOut Error:', error);
        } finally {
            // setLoading(false);
            hideLoadingModal();
        }
    };
    const handleSignOut = async () => {
        await dispatchSignOut(!email);
    };

    async function deleteAccount() {
        try {
            loadingModalTextRef.current = t("settings.modal_deleting_account_text");
            showLoadingModal();
            const { data: user, error: userError } = await supabase.auth.getUser();
            if (userError || !user?.user) {
                // console.error('Unauthorized');
                throw new Error("DASEFE01: " + userError?.message || "Unauthorized")
            }
    
            const { error } = await supabase.functions.invoke('delete-user-account', {
                method: 'DELETE',
                body: { user_id: user.user.id },
            });
            if (error && error instanceof FunctionsHttpError){
                const errorMessage = await error.context.json();
                // console.warn(errorMessage, Object.keys(errorMessage));
                throw new Error("DASEFE02: " + errorMessage)
            }
            if (error) {
                // console.error(error);
                throw new Error("DASEFE03: " + error)

            }
            await dispatchSignOut(true);
            
        } catch (error) {
            // console.log("Error thrown", error)
            // Alert.alert('Error', 'Failed to delete the account. Please try again later.');
            showAlert({ 
                title: t("general.error_text"), 
                message: t("settings.delete_account_failed_message"),
                confirmText: "OK",
            });
        } finally {
            // setLoading(false);
            hideLoadingModal();
        }
        

        
    }

    async function handlePrivacyPolicy() {
        await loadLink("https://www.termsfeed.com/live/67b669bf-a595-408e-9a40-075366e39b5d");

    }
    async function handleContactUs() {
        await loadLink("mailto:voicen2025@gmail.com")
    }

    async function handleDeleteAccount() {
        Alert.alert(t("general.warning_text").toUpperCase(), t("alert.settings_delete_warning_message"), 
            [
                {
                    text: t("general.cancel_text"),
                    isPreferred: true,
                    style: 'default',
                },
                {
                    text: t("settings.delete_account"),
                    isPreferred: false,
                    onPress: deleteAccount,
                    style: 'destructive'
                }
            ],
            {
                cancelable: true
            }
        )
    } 

    async function handleRestorePurchase() {
        // setLoadingModalText("Restoring Purchases...");
        // setLoading(true);
        loadingModalTextRef.current = t("settings.modal_restoring_purchases_text");
        showLoadingModal();
        try{
            // console.log("Here")
            const restore = await Purchases.restorePurchases();
            if (restore.activeSubscriptions.length < 1) {
                showAlert({ 
                    title: t("general.sorry_text").toUpperCase(), 
                    message: t("settings.no_active_subscriptions_found"),
                    confirmText: "OK",
                });
            } else {
                // Alert.alert("", "Purchases restored successfully.");
                showAlert({ 
                    title: t("general.success_text").toUpperCase(), 
                    message: t("settings.purchases_restored_successfully"),
                    confirmText: "OK",
                });
            }
        } catch (error) {
            // console.log("ERR: ", error);
            // Alert.alert("ERROR", "Failed to restore purchases. Please try again later.");
            showAlert({ 
                title: t("general.error_text").toUpperCase(), 
                message: t("settings.restore_purchases_failed"),
                confirmText: "OK",
            });
        } finally {
            // setLoading(false);
            hideLoadingModal()
        }
    }

    
    return (
        // <SafeAreaView style={styles.scrollView}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContentContainer} nestedScrollEnabled>
                <SingleItemCard 
                    title={userEmail} 
                    iconName="account-circle" 
                    position={0}
                    subtitle={isPremium ? "Premium" : t("settings.upgrade_to_premium_text")}
                    noImageBackground={true}  
                    onPress={presentPaywall}
                />
                <SettingsGroupView 
                    title={t("settings.group.preferences_title")}
                >
                    {/* <SettingListItem 
                        name={t("settings.daily_tts_usage")}
                        iconName="volume-high"
                    /> */}
                    <SettingListItem 
                        name={t("settings.language")} 
                        dropDownLabel={SupportedAppLanguages[selectedLanguage || "en"]}
                        iconName="language"
                        iconType="MaterialIcons"
                        onPress={handleLanguage}
                    />
                    <SettingListItem 
                        name={t("settings.theme")}
                        dropDownLabel={themeLabel}
                        iconName="palette-outline"
                        onPress={() => {
                            themeBSRef.current?.present();
                        }}
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={t("settings.group.about_title")} 
                >
                    <SettingListItem 
                        name={t("settings.share")}
                        iconName="share-variant-outline"
                        onPress={handleShare}
                    />
                    <SettingListItem 
                        name={t("settings.privacy_policy")}
                        iconName="eye-outline"
                        onPress={handlePrivacyPolicy}
                    />
                    <SettingListItem 
                        name={t("settings.rate")}
                        iconName="star-outline"
                        onPress={handleRate}
                    />
                    <SettingListItem 
                        name={t("settings.contact_us")}
                        iconName="email-outline"
                        onPress={handleContactUs}
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={t("settings.group.account_title")}
                >
                    <SettingListItem 
                        name={t("settings.restore_purchase")}
                        iconName="restore"
                        onPress={handleRestorePurchase}
                    />
                    <SettingListItem 
                        name={t("settings.log_out")}
                        iconName="logout-variant"
                        color={Colors.light.danger}
                        onPress={handleSignOut}
                    />
                    <SettingListItem 
                        name={t("settings.delete_account")}
                        iconName="trash-can-outline"
                        color={Colors.light.danger}
                        onPress={handleDeleteAccount}
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={t("settings.group.build_title")}
                >
                    <SettingListItem 
                        name={`${Application.nativeBuildVersion}(${Application.nativeApplicationVersion})`}
                        iconName="information-outline"
                    />
                </SettingsGroupView>
                {showLanguageSheet && (<AppLanguageBottomSheetView
                    sheetRef={appLanguageBSRef}
                />)}
                {showThemeSheet && (
                    <ThemeBottomSheetView
                        sheetRef={themeBSRef}
                    />
                )}
            </ScrollView>

        // </SafeAreaView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground,
        flex: 1
    },
    mainView: {
        flex: 1  
    },
    scrollViewContentContainer: {
        paddingBottom: 100,
        paddingTop: 10
    },
    titleView: {
        marginVertical: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: colors.subtitleText
    },
})