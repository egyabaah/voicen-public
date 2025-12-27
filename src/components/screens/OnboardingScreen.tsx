import { supabase } from "@/src/services/supabase/supabase";
import { Routes } from "@/src/types/Enums";
import { TSubscriptionResult } from "@/src/types/types";
import { Image } from 'expo-image';
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { FontStyles, Margins } from "../ui/styles/styles";
import { getDeviceId } from "../utils/getDeviceId";
import { storeUserSub } from "../utils/savedInLocalStorage";
import { useModal } from "../contexts/ModalContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import { initializeSampleBookForNewUser } from "@/src/services/firstTimeUserInitializer";
import { useSync } from "../contexts/SyncContext";

export default function OnboardingScreen(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t } = useTranslation();
    const { showAlert } = useModal();
    const [isLoading, setIsLoading] = useState(false);
    const { enqueueFileUpload } = useSync();

    const insets = useSafeAreaInsets();

    const { shouldReload } = useLocalSearchParams(); 

    const navigation = useNavigation();
    function clearHistory() {
        const state = navigation.getState();
        navigation.reset({
            ...state,
            routes: state.routes.map((route: any) => ({ ...route, state: undefined }))
        });
        // console.log(state.routes.length);
        const shouldReloadM = Array.isArray(shouldReload) ? shouldReload[0] : shouldReload;
        if (shouldReloadM) {
            location.reload();
        }
    }
    useEffect(() => {
        // console.log("ONBOARDING SCREEN");
        clearHistory();
    }, []);

    function navigateToLoginScreen(){
        // navigation.navigate("Login")
        router.push(Routes.SIGNIN)
    }
    function navigateToSignupScreen(){
        // navigation.navigate("Login")
        router.push(Routes.SIGNUP)
    }
    async function handleAnonymousLogin(){
        try {

            setIsLoading(true);
            const did = await getDeviceId();

            const { data, error } = await supabase.auth.signInAnonymously({
                options: {
                    data: {
                        did: did
                    }
                }
            });

            // console.log("SS: ", data.session?.expires_in)
            if (error) {
                throw error;
            }

            // Success case - handled by auth state listener
            const initialSubType: TSubscriptionResult = {i_s: false, st: "n"};
            // secStorage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, JSON.stringify(initialSubType));
            await storeUserSub(initialSubType);
            await initializeSampleBookForNewUser("pdf", enqueueFileUpload);
        } catch (error: any) {
            // Alert.alert(
            //     t("auth.login_error_title"),
            //     error.message || t("auth.unexpected_error_text")
            // );
            showAlert({ 
                title: t("auth.login_error_title"), 
                message: error.message || t("auth.unexpected_error_text"),
                confirmText: "OK",
            });
            console.error('SignIn Error:', error);
        } finally {
            setIsLoading(false);
        }
    } 
    return (
        <ScrollView 
            style={[
                styles.scrollView,
                {
                    paddingTop: insets.top
                }
            ]}
            contentContainerStyle={[
                styles.scrollContent,
                {
                    // paddingTop:  30,
                    paddingVertical: 10,
                    // paddingHorizontal: 10
                }
            ]}
        >
            <Text style={styles.title}>{t("onboarding.welcome_label")}</Text>
            <View style={styles.imageView}>
                <Image
                    source={require("../../assets/images/onb21.png")}
                    style={styles.image}
                    contentFit="contain"
                />
            </View>
            <Text style={[GeneralStyles.subtitleText, styles.subtitleText, {paddingHorizontal: 10}]}>{t("onboarding.subtitle_label")}</Text>
            <View style={styles.ctaButtonsView}>
                <PrimaryButton 
                    labelText={t("auth.login_label")} 
                    onPress={navigateToLoginScreen}
                    pressableStyle={styles.zeroMarginsButtons}
                    disabled={isLoading}
                />
                <SecondaryButton 
                    labelText={t("auth.sign_up_label")} 
                    onPress={navigateToSignupScreen}
                    pressableStyle={styles.zeroMarginsButtons}
                    disabled={isLoading}
                />
            </View>
            <View style={[styles.ctaButtonsView, {marginTop: 0, flexDirection: "column"}]}>
                <Text style={[GeneralStyles.titleText, {marginVertical: Margins.l}]}>OR</Text>
                {isLoading && (
                    <ActivityIndicator color={colors.primaryColor} size={"large"}/>
                )}
                <SecondaryButton 
                    // labelText={"Continue as Guest"} 
                    labelText={t("auth.skip_login_label")} 
                    onPress={handleAnonymousLogin}
                    pressableStyle={styles.zeroMarginsButtons}
                    width={"80%"}
                    disabled={isLoading}
                />
            </View>
        </ScrollView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        flex: 1,
        // paddingTop: 30,
        // padding: 10,
        backgroundColor: colors.primaryBackground,
    },
    scrollContent: {
        // justifyContent: "center",
        marginTop: "auto",
        marginBottom: "auto"
        
    },
    title: {
        fontSize: FontStyles.onboardingHeader.fontSize,
        color: colors.primaryColor,
        fontFamily: FontStyles.header.fontName,
        textAlign: "center",
        // marginBottom: 30
        marginBottom: Margins.l
    },
    imageView: {
        width: "100%",
        paddingHorizontal: 5
    },
    image: {
        width: '100%',
        aspectRatio: 1.105, // 1406 / 1272
        alignSelf: 'center',
        // resizeMode: 'contain', // or 'cover' if you want cropping

    },
    subtitleText: {
        fontSize: 18,
        // marginTop: 30,
        marginTop: Margins.xl,
        // color: "black"
    },
    ctaButtonsView: {
        flexDirection: "row",
        alignItems: "center",
        alignContent: "center",
        width: "100%",
        alignSelf: "center",
        justifyContent: "space-around",
        maxWidth: 500,
        // marginTop: 30,
        marginTop: Margins.xl,
        // marginLeft: "auto",
        // marginRight: "auto"
    },
    zeroMarginsButtons: {
        marginTop: 0,
        marginBottom: 0
    }
})