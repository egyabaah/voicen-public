import { Alert, Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../ui/colors";
import SettingListItem from "../list-items/SettingListItem";
import { FontStyles } from "../ui/styles/styles";
import { Margins } from "../ui/styles/styles";
import SettingsGroupView from "../views/SettingsGroupView";
import SingleItemCard from "../cards/SingleItemCard";
import { ScrollView } from "react-native-gesture-handler";
import Share, { ShareOptions } from 'react-native-share';
import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import AppLanguageBottomSheetView from "./AppLanguageBS";
import { useMMKVString } from "react-native-mmkv";
import { useMMKV } from "react-native-mmkv";
import { SupportedAppLanguages } from "@/src/i18n/languages";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "@/src/state/redux/auth/authSlice";
import { AppDispatch, RootState } from "@/src/state/redux/store";
import LoadingModal from "../modals/LoadingModal";
import * as Linking from 'expo-linking';
import { supabase } from "@/src/services/supabase/supabase";
import { FunctionsHttpError } from "@supabase/supabase-js";
import Purchases from "react-native-purchases";
import { deletePremiumStatus } from "../utils/deletePremiumStatus";


export default function SettingScreen() : React.JSX.Element {
    const { t } = useTranslation();
    const MMKV = useMMKV({id: "general"});
    const [selectedLanguage, setSelectedLanguage] = useMMKVString('user_language', MMKV);
    const [loading, setLoading] = useState(false);
    const userEmail = useSelector((state: RootState) => state.auth.user?.email) || "Anonymous" || "Loading..."
    const [loadingModalText, setLoadingModalText] = useState(t("settings.modal_signout_loading_text"));

    const appLanguageBSRef = useRef<TrueSheet>(null);
    const dispatch = useDispatch<AppDispatch>();

    const loadLink = async (url: string) =>{
        // const canOpenUrl = await Linking.canOpenURL(url)
        // if (canOpenUrl){
            await Linking.openURL(url)
        // }
    }

    const url = Platform.OS === "ios" ? 'https://apps.apple.com/us/app/voicen/id6743101399' : 'https://play.google.com/store/apps/details?id=com.manny.voicen';
    const title = 'Read More In Less Time';
    const message = '🎧 Read more in less time with Voicen! Listen to PDFs, text, and more on the go. Try it now!\n\niOS:\nhttps://apps.apple.com/us/app/voicen/id6743101399\n\nAndroid:\nhttps://play.google.com/store/apps/details?id=com.manny.voicen\n';
    // const icon = 'data:<data_type>/<file_extension>;base64,<base64_data>';
    const shareOptions : ShareOptions = Platform.select({
        ios: {
            activityItemSources: [
            {
                // For sharing text.
                placeholderItem: { type: 'text', content: message },
                item: {
                default: { type: 'text', content: message },
                message: null, // Specify no text to share via Messages app.
                },
                subject:{
                default: title
                },
                linkMetadata: {
                // For showing app icon on share preview.
                title: message,
                },
            },
            ],
        },
        default: {
            title,
            subject: title,
            message: `${message} ${url}`,
        },
    });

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

    // https://www.termsfeed.com/live/67b669bf-a595-408e-9a40-075366e39b5d
    
    async function handleLanguage() {
        appLanguageBSRef.current?.present();
    }

    const dispatchSignOut = async (skipSync: boolean = false) => {
        try {
            setLoadingModalText(t("settings.modal_signout_loading_text"));
            setLoading(true);
            await dispatch(signOut(skipSync)).unwrap();
            // Handle successful signout if needed
        } catch (error: any) {
            // Handle any errors
            Alert.alert(
                'Sign Out Failed',
                error.message || 'Failed to sign out'
            );
            console.error('SignOut Error:', error);
        } finally {
            setLoading(false);
        }
    };
    const handleSignOut = async () => {
        await dispatchSignOut();
    };

    async function deleteAccount() {
        try {
            setLoadingModalText("Deleting Account...");
            setLoading(true);
            const { data: user, error: userError } = await supabase.auth.getUser();
            if (userError || !user?.user) {
                console.error('Unauthorized');
                throw new Error("DASEFE01: " + userError?.message || "Unauthorized")
            }
    
            const { error } = await supabase.functions.invoke('delete-user-account', {
                method: 'DELETE',
                body: { user_id: user.user.id },
            });
            if (error && error instanceof FunctionsHttpError){
                const errorMessage = await error.context.json();
                throw new Error("DASEFE02: " + errorMessage)
                // console.warn(errorMessage)
            }
            if (error) {
                // console.error(error);
                throw new Error("DASEFE03: " + error)

            }
            deletePremiumStatus();
            await dispatchSignOut(true);
            
        } catch (error) {
            console.log("Error thrown")
            Alert.alert('Error', 'Failed to delete the account. Please try again later.');
        } finally {
            setLoading(false);
        }
        

        
    }

    async function handlePrivacyPolicy() {
        await loadLink("https://www.termsfeed.com/live/67b669bf-a595-408e-9a40-075366e39b5d");

    }
    async function handleContactUs() {
        await loadLink("mailto:voicen2025@gmail.com")
    }

    async function handleDeleteAccount() {
        Alert.alert("WARNING", "Are you sure you want to delete your account?\nNB: This action is irreversible", 
            [
                {
                    text: "Cancel",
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
        setLoadingModalText("Restoring Purchases...");
        setLoading(true);
        try{
            // console.log("Here")
            const restore = await Purchases.restorePurchases();
            if (restore.activeSubscriptions.length < 1) {
                // console.log("No active subscriptions found.");
                Alert.alert("", "No active subscriptions found.");
            } else {
                Alert.alert("", "Purchases restored successfully.");
            }
        } catch (error) {
            console.log("ERR: ", error);
            Alert.alert("ERROR", "Failed to restore purchases. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    
    return (
        // <SafeAreaView style={styles.scrollView}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContentContainer} nestedScrollEnabled>
                <SingleItemCard 
                    title={userEmail} 
                    iconName="account-circle" 
                    position={0}
                    // subtitle={t("settings.upgrade_to_premium_text")}
                    noImageBackground={true}  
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
                        name={"36(0.2.0)"}
                        iconName="information-outline"
                    />
                </SettingsGroupView>
                <AppLanguageBottomSheetView
                    sheetRef={appLanguageBSRef}
                />
                <LoadingModal 
                    visible={loading} 
                    changeVisibility={()=>{}}
                    loadingText={loadingModalText}
                    disableClosePressable={true}
                />
            </ScrollView>

        // </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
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
        color: Colors.light.subtitleText
    },
})