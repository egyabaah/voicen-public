import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import { login_label, onboarding_subtitle_label, onboarding_welcome_label, sign_up_label } from "../others/strings";
import GeneralStyles from "../ui/styles/generalStyles";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import { TOnboardingProps } from "../../types/props";
import { router } from "expo-router";

export default function OnboardingScreen({navigation, route}: TOnboardingProps): React.JSX.Element {
    function navigateToLoginScreen(){
        // navigation.navigate("Login")
        router.push("/sign-in")
    }
    function navigateToSignupScreen(){
        // navigation.navigate("Login")
        router.push("/sign-up")
    }
    return (
        <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
        >
            <Text style={styles.title}>{onboarding_welcome_label}</Text>
            <Image source={require("../../assets/images/onb21.png")} style={styles.image}/>
            <Text style={[GeneralStyles.subtitleText, styles.subtitleText]}>{onboarding_subtitle_label}</Text>
            <View style={styles.ctaButtonsView}>
                <PrimaryButton labelText={login_label} onPress={navigateToLoginScreen}/>
                <SecondaryButton labelText={sign_up_label} onPress={navigateToSignupScreen}/>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        paddingTop: 30,
        padding: 10,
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
        marginBottom: 30
        // marginBottom: Margins.l
    },
    image: {
        width: "100%",
        height: 310,
        marginVertical: 0

    },
    subtitleText: {
        fontSize: 18,
        marginTop: 30,
        color: "black"
    },
    ctaButtonsView: {
        flexDirection: "row",
        alignItems: "center",
        alignContent: "center",
        width: "100%",
        alignSelf: "center",
        justifyContent: "space-around",
        maxWidth: 500,
        marginTop: 30,
        // marginLeft: "auto",
        // marginRight: "auto"
    }
})