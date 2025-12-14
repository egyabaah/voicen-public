import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, Dimensions, StyleSheet, TextInput } from "react-native";
import { TColorObject } from "../ui/colors";
import FormTextInput from "../forms/FormTextInput";
import PasswordTextInput from "../forms/PasswordTextInput";
import { AuthFieldNames, Routes } from "../../types/Enums";
import IntroText from "../forms/IntroText";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import { router } from "expo-router";
import { supabase } from "@/src/services/supabase/supabase";
import { useTranslation } from "react-i18next";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useModal } from "../contexts/ModalContext";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function LoginScreen () : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { t } = useTranslation();
    const { showAlert } = useModal();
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
        return null;
    };
    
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
                break;
        }
    }

    async function signIn() {
        try {
            // Validate inputs
            const validationError = validateInputs();
            if (validationError) {
                showAlert({ 
                    title: t("auth.login_error_title"), 
                    message: validationError,
                    confirmText: "OK",
                });
                return;
            }

            setIsLoading(true);
            moveFocusTo("lose"); // Blur all inputs

            const { data, error } = await supabase.auth.signInWithPassword({ 
                email: email.trim(), 
                password: password 
            });

            // console.log("SS: ", data.session?.expires_in)
            if (error) {
                throw error;
            }

            // Success case - handled by auth state listener
        } catch (error: any) {
            showAlert({ 
                title: t("auth.login_error_title"), 
                message: error.message || t("auth.unexpected_error_text"),
                confirmText: "OK",
            });
            
            console.error('SignIn Error:', error);
        } finally {
            setIsLoading(false);
        }
        // const {data, error} = await supabase.auth.signInWithPassword({ email: email, password: password });
        // if (error) {
        //     console.log(error.message);
        //     return;
        // } else {
        //     // console.log(data.session);
        // }
        // dispatch(setAuthState({ user: data.user, session: data.session}));
        // router.replace(Routes.HOME);
    }

    function navigateToSignupScreen(){
        if (!isLoading){
            router.replace(Routes.SIGNUP);
        }
    }

    function navigateToResetPassword(){
        if (!isLoading){
            router.push(Routes.FORGOT_PASSWORD)
        }
    }

    async function getSession(){
        const {data, error} = await supabase.auth.getSession();
        // console.log("DATA: ", data)
    }

    useEffect(()=>{

    }, [])
    return (
        <KeyboardAwareScrollView 
            keyboardShouldPersistTaps="handled" 
            style={[styles.scrollView]} 
            contentContainerStyle={[
                styles.scrollContentContainer, {minHeight: scrollViewHeight}
            ]}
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
                nativeID="login_email"
            />
            <PasswordTextInput
                mainLabel={t("auth.password_label")}
                supportingText="Required*" 
                inputValue={password}
                setInputValue={setPassword}
                enterKeyHint="done"
                // onSubmitEditing={()=>moveFocusTo(AuthFieldNames.CONFIRM_PASSWORD)}
                textInputRef={passwordTextInputRef}
                nativeID="login_password"
            />
            <TextButton 
                labelText={t("auth.forgot_password_text")} 
                onPress={navigateToResetPassword}
                marginTop={0}
                alignSelf="flex-end"
                textColor={colors.primaryColor}
                marginBottom={0}
                disabled={isLoading}
            />
            {/* <PasswordTextInput
                mainLabel="Confirm Password" 
                supportingText="Required*" 
                inputValue={confirmPassword}
                setInputValue={setConfirmPassword}
                textInputRef={confirmPasswordTextInputRef}
            /> */}
            {isLoading && (
                    <ActivityIndicator color={colors.primaryColor} size={"large"}/>
                )}
            <PrimaryButton 
                labelText={t("auth.login_label")} 
                onPress={signIn} width={"100%"}
                disabled={isLoading}
            />

            <TextButton 
                labelText={t("auth.create_new_account_text")} 
                onPress={navigateToSignupScreen}
                marginTop={0}
                disabled={isLoading}
            />
        </KeyboardAwareScrollView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground,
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