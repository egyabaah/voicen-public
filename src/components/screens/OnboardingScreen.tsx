import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import { login_label, onboarding_subtitle_label, onboarding_welcome_label, sign_up_label } from "../others/strings";
import GeneralStyles from "../ui/styles/generalStyles";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import { TOnboardingProps } from "../../types/props";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Routes } from "@/src/types/Enums";
import { Image } from 'expo-image';
import { useTranslation } from "react-i18next";


export default function OnboardingScreen(): React.JSX.Element {
    const safeAreaInsets = useSafeAreaInsets();
    const { t } = useTranslation();
    function navigateToLoginScreen(){
        // navigation.navigate("Login")
        router.push(Routes.SIGNIN)
    }
    function navigateToSignupScreen(){
        // navigation.navigate("Login")
        router.push(Routes.SIGNUP)
    }
    return (
        <ScrollView 
            style={[
                styles.scrollView,
                {
                    marginTop: safeAreaInsets.top,
                    marginBottom: safeAreaInsets.bottom
                }
            ]}
            contentContainerStyle={[
                styles.scrollContent,
                {
                    // paddingTop:  30,
                    paddingBottom: 30,
                    paddingHorizontal: 10
                }
            ]}
        >
            <Text style={styles.title}>{t("onboarding.welcome_label")}</Text>
            <Image source={require("../../assets/images/onb21.png")} style={styles.image}/>
            <Text style={[GeneralStyles.subtitleText, styles.subtitleText]}>{t("onboarding.subtitle_label")}</Text>
            <View style={styles.ctaButtonsView}>
                <PrimaryButton 
                    labelText={t("auth.login_label")} 
                    onPress={navigateToLoginScreen}
                    pressableStyle={styles.zeroMarginsButtons}
                />
                <SecondaryButton 
                    labelText={t("auth.sign_up_label")} 
                    onPress={navigateToSignupScreen}
                    pressableStyle={styles.zeroMarginsButtons}
                />
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        // paddingTop: 30,
        // padding: 10,
        backgroundColor: Colors.general.white,
    },
    scrollContent: {
        // justifyContent: "center",
        marginTop: "auto",
        marginBottom: "auto"
        
    },
    title: {
        fontSize: FontStyles.onboardingHeader.fontSize,
        color: Colors.light.primaryColor,
        fontFamily: FontStyles.header.fontName,
        textAlign: "center",
        // marginBottom: 30
        marginBottom: Margins.l
    },
    image: {
        width: "100%",
        height: 310,
        marginVertical: 0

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