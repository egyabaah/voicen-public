import React, { useRef, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, ImageBackground, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import Colors from "../ui/colors";
import FormTextInput from "../forms/FormTextInput";
import PasswordTextInput from "../forms/PasswordTextInput";
import { AuthFieldNames, Routes } from "../../types/Enums";
import IntroText from "../forms/IntroText";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import { already_have_account_text, email_label, password_label, sign_up_label, signup_intro_text_subtitle, signup_intro_text_title } from "../others/strings";
import { router } from "expo-router";
import { supabase } from "@/src/services/supabase/supabase";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import delay from "../utils/delay";
import { getDeviceId } from "../utils/getDeviceId";
import { secStorage } from "@/src/data/rnmmkv/storage";
import { TSubscriptionResult } from "@/src/types/types";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY } from "../others/constants";
import { storeUserSub } from "../utils/savedInLocalStorage";

export default function SignUpScreen () : React.JSX.Element {
    const { t } = useTranslation();

    const [scrollViewHeight, setScrollViewHeight] = useState(Dimensions.get('window').height)

    const [email, setEmail] = useState("")
    const emailTextInputRef = useRef<TextInput>(null)
    const [password, setPassword] = useState("")
    const passwordTextInputRef = useRef<TextInput>(null)
    const [confirmPassword, setConfirmPassword] = useState("")
    const confirmPasswordTextInputRef = useRef<TextInput>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const validateInputs = (): string | null => {
        if (!email.trim() || email.trim().length < 3) {
            return t("auth.email_required");
        }
        if (!password.trim()) {
            return t("auth.password_required");
        }
        if (password.length < 8) {
            return t("auth.password_length_error");
        }
        // Add more validation as needed
        return null;
    };

    async function signUpWithEmail() {

        try {
            // Validate inputs
            const validationError = validateInputs();
            if (validationError) {
                Alert.alert(t("auth.validation_error_title_text"), validationError);
                return;
            }

            setIsLoading(true);
            moveFocusTo("lose"); // Blur all inputs
            // await delay(20000)
            const did = await getDeviceId();


            const { data, error } = await supabase.auth.signUp({
                email: email.trim(),
                password: password,
                options:{
                    data: {
                        did: did
                    }
                }
            });

            if (error) {
                throw error;
            }

            if (!data.session) {
                Alert.alert(
                    t("auth.verification_required_error_title_text"),
                    t("auth.verification_required_error_message_text"),
                    [
                        {
                            text: 'OK',
                            onPress: () => router.replace(Routes.SIGNIN)
                        }
                    ]
                );
            }
            // Success case is handled by auth state change listener
            const initialSubType: TSubscriptionResult = {i_s: false, st: "n"};
            // secStorage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, JSON.stringify(initialSubType));
            await storeUserSub(initialSubType);
        } catch (error: any) {
            console.log(error.code)
            Alert.alert(
                t("auth.sign_up_error_title"),
                error.message || t("auth.unexpected_error_text")
            );
            console.error('SignUp Error:', error);
        } finally {
            setIsLoading(false);
        }
        // if (session) navigation.navigate("MainBottomTabNavigator")
    }
    
    function moveFocusTo(fieldName: string){
        switch (fieldName){
            case AuthFieldNames.EMAIL:
                emailTextInputRef.current?.focus();
                break
            case AuthFieldNames.PASSWORD:
                passwordTextInputRef.current?.focus();
                break;
            case AuthFieldNames.CONFIRM_PASSWORD:
                confirmPasswordTextInputRef.current?.focus();
                break;
            default:
                emailTextInputRef.current?.blur();
                passwordTextInputRef.current?.blur();
                confirmPasswordTextInputRef.current?.blur();
                break;
        }
    }

    function navigateToLoginScreen(){
        if (!isLoading) {
            router.replace(Routes.SIGNIN);
        }
    }
    return (
        <KeyboardAwareScrollView 
            keyboardShouldPersistTaps="handled" 
            style={[styles.scrollView]} 
            contentContainerStyle={[
                styles.scrollContentContainer, {minHeight: scrollViewHeight}
            ]}
        >
            {/* <Text></Text> */}
            {/* <ImageBackground 
                source={require("../../assets/images/mainBg1.png")}
                style={[styles.fixed, styles.imageContainer]}
            > */}
                <IntroText 
                    title={t("auth.signup_intro_title")} 
                    subtitle={t("auth.signup_intro_subtitle")}
                />
                <FormTextInput 
                    mainLabel={t("auth.email_label")} 
                    supportingText="Required*" 
                    inputValue={email}
                    setInputValue={setEmail}
                    inputMode="email"
                    enterKeyHint="next"
                    onSubmitEditing={()=>moveFocusTo(AuthFieldNames.PASSWORD)}
                    textInputRef={emailTextInputRef}
                />
                <PasswordTextInput
                    mainLabel={t("auth.password_label")}
                    supportingText="Required*" 
                    inputValue={password}
                    setInputValue={setPassword}
                    enterKeyHint="done"
                    // onSubmitEditing={()=>moveFocusTo(AuthFieldNames.CONFIRM_PASSWORD)}
                    textInputRef={passwordTextInputRef}
                />
                {/* <PasswordTextInput
                    mainLabel="Confirm Password" 
                    supportingText="Required*" 
                    inputValue={confirmPassword}
                    setInputValue={setConfirmPassword}
                    textInputRef={confirmPasswordTextInputRef}
                /> */}
                {isLoading && (
                    <ActivityIndicator color={Colors.light.primaryColor} size={"large"}/>
                )}
                <PrimaryButton 
                    labelText={t("auth.sign_up_label")} 
                    onPress={signUpWithEmail} 
                    width={"100%"} 
                    disabled={isLoading}
                />

                <TextButton 
                    labelText={t("auth.already_have_account_text")} 
                    onPress={navigateToLoginScreen}
                    marginTop={0}
                    disabled={isLoading}
                />
            {/* </ImageBackground> */}
        </KeyboardAwareScrollView>
    )
}

const styles = StyleSheet.create({
    imageContainer:{
        // width: "100%",
        // height: "100%"
        // flex: 1
    },
    fixed:{
        position: "absolute",
        left: 0,
        right: 0,
        // top: 0,
        // bottom: 0
    },
    scrollView: {
        backgroundColor: Colors.general.white,
        // backgroundColor: "transparent",
        // backgroundColor: "#dee4e9",
        flex: 1

    },
    scrollContentContainer: {
        paddingTop: 50,
        paddingHorizontal: 40,
        flexGrow: 1,
        justifyContent: "center"
    },
    keyboardAvoidingView: {
        flex: 1
    },
    
})