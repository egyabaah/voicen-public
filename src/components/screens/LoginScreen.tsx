import React, { useRef, useState } from "react";
import { Dimensions, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import Colors from "../ui/colors";
import FormTextInput from "../forms/FormTextInput";
import PasswordTextInput from "../forms/PasswordTextInput";
import { AuthFieldNames, Routes } from "../../types/Enums";
import IntroText from "../forms/IntroText";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import { already_have_account_text, create_new_account_text, email_label, forgot_password_text, login_intro_text_subtitle, login_intro_text_title, login_label, password_label } from "../others/strings";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import { supabase } from "@/src/services/supabase/supabase";
import { setAuthState } from "@/src/state/redux/auth/authSlice";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";

export default function LoginScreen () : React.JSX.Element {
    const { t } = useTranslation();
    const safeAreaInsets = useSafeAreaInsets();

    const dispatch = useDispatch();
    const [scrollViewHeight, setScrollViewHeight] = useState(Dimensions.get('window').height)

    const onLayout = () => {
        setScrollViewHeight(Dimensions.get('window').height)
    }

    const [email, setEmail] = useState("")
    const emailTextInputRef = useRef<TextInput>(null)
    const [password, setPassword] = useState("")
    const passwordTextInputRef = useRef<TextInput>(null)
    const [confirmPassword, setConfirmPassword] = useState("")
    const confirmPasswordTextInputRef = useRef<TextInput>(null)
    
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
                break;
        }
    }

    async function signIn() {
        const {data, error} = await supabase.auth.signInWithPassword({ email: email, password: password });
        if (error) {
            console.log(error.message);
            return;
        } else {
            console.log(data.session);
        }
        // dispatch(setAuthState({ user: data.user, session: data.session}));
        // router.replace(Routes.HOME);
    }

    function navigateToSignupScreen(){
        // navigation.navigate("Signup")
        router.replace(Routes.SIGNUP);
    }

    function navigateToResetPassword(){
        // navigation.navigate("ResetPassword")
        router.push(Routes.FORGOT_PASSWORD)
    }
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS == "ios" ? 100 : 0}
            style={[
                styles.keyboardAvoidingView,
                {
                    marginTop: safeAreaInsets.top,
                    marginBottom: safeAreaInsets.bottom
                }
            ]}
        >

            <ScrollView
                style={[styles.scrollView]}
                contentContainerStyle={[
                    styles.scrollContentContainer,
                    {minHeight: scrollViewHeight}
                ]}
                keyboardShouldPersistTaps="handled"
                onLayout={onLayout}
            >
                {/* <Text></Text> */}
                <IntroText title={t("auth.login_intro_title")} subtitle={t("auth.login_intro_subtitle")} />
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
                <TextButton 
                    labelText={t("auth.forgot_password_text")} 
                    onPress={navigateToResetPassword}
                    marginTop={0}
                    alignSelf="flex-end"
                    textColor={Colors.light.primaryColor}
                    marginBottom={0}
                />
                {/* <PasswordTextInput
                    mainLabel="Confirm Password" 
                    supportingText="Required*" 
                    inputValue={confirmPassword}
                    setInputValue={setConfirmPassword}
                    textInputRef={confirmPasswordTextInputRef}
                /> */}
                <PrimaryButton labelText={t("auth.login_label")} onPress={signIn} width={"100%"} />

                <TextButton 
                    labelText={t("auth.create_new_account_text")} 
                    onPress={navigateToSignupScreen}
                    marginTop={0}
                />
                {/* <Text>
                    Already have an account?
                </Text> */}

            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.general.white,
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