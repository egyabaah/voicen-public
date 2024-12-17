import React, { useRef, useState } from "react";
import { Alert, Dimensions, ImageBackground, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput } from "react-native";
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

export default function SignUpScreen () : React.JSX.Element {
    const { t } = useTranslation();
    const safeAreaInsets = useSafeAreaInsets();

    const [scrollViewHeight, setScrollViewHeight] = useState(Dimensions.get('window').height)

    const onLayout = () => {
        setScrollViewHeight(Dimensions.get('window').height)
    }

    const [email, setEmail] = useState("")
    const emailTextInputRef = useRef<TextInput>(null)
    const [password, setPassword] = useState("")
    const passwordTextInputRef = useRef<TextInput>(null)
    const [confirmPassword, setConfirmPassword] = useState("")
    const confirmPasswordTextInputRef = useRef<TextInput>(null);

    async function signUpWithEmail() {

        console.log("EMAIL: ", email)
        console.log("PASSWORD: ", password)

        // await supabase.auth.signOut();
        const {
            data: { session },
            error,
        } = await supabase.auth.signUp({
            email: email,
            password: password,
        })

        console.log("OS: ", session)
    
        if (error) {
            Alert.alert(error.message);
            console.log("ERROR: ", error)
        }
        if (!session) Alert.alert('Please check your inbox for email verification!')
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
                break;
        }
    }

    function navigateToLoginScreen(){
        // navigation.navigate("Login");
        router.replace(Routes.SIGNIN);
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
                    {/* <ImageBackground 
                        source={require("../../assets/images/mainBg1.png")}
                        style={[styles.fixed, styles.imageContainer]}
                    > */}
                        <IntroText title={t("auth.signup_intro_title")} subtitle={t("auth.signup_intro_subtitle")}/>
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
                        <PrimaryButton labelText={t("auth.sign_up_label")} onPress={signUpWithEmail} width={"100%"} />

                        <TextButton 
                            labelText={t("auth.already_have_account_text")} 
                            onPress={navigateToLoginScreen}
                            marginTop={0}
                        />
                    {/* </ImageBackground> */}

                    {/* <Text>
                        Already have an account?
                    </Text> */}

                </ScrollView>
        </KeyboardAvoidingView>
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