import React, { useRef, useState } from "react";
import { Alert, Dimensions, ImageBackground, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import Colors from "../ui/colors";
import FormTextInput from "../forms/FormTextInput";
import PasswordTextInput from "../forms/PasswordTextInput";
import { AuthFieldNames } from "../../types/Enums";
import IntroText from "../forms/IntroText";
import PrimaryButton from "../buttons/PrimaryButton";
import TextButton from "../buttons/TextButton";
import { already_have_account_text, email_label, password_label, reset_password_label, reset_passworrd_intro_text_title, sign_up_label, signup_intro_text_subtitle, signup_intro_text_title } from "../others/strings";
import { TResetPasswordProps, TSignUpProps } from "../../types/props";
import { supabase } from "../lib/supabase";
import TrueBottomSheetView from "../views/TrueBottomSheetView";

export default function ResetPasswordScreen ({navigation} : TResetPasswordProps) : React.JSX.Element {

    const [scrollViewHeight, setScrollViewHeight] = useState(Dimensions.get('window').height)

    const onLayout = () => {
        setScrollViewHeight(Dimensions.get('window').height)
    }

    const [email, setEmail] = useState("")
    const emailTextInputRef = useRef<TextInput>(null);

    async function resetPassword() {

        console.log("EMAIL: ", email)
        // console.log("PASSWORD: ", password)

        // await supabase.auth.signOut();
        const {
            // data: { session },
            error,
        } = await supabase.auth.resetPasswordForEmail(email, {
        })

        // console.log("OS: ", session)
    
        // if (error) {
        //     Alert.alert(error.message);
        //     console.log("ERROR: ", error)
        // }
        // if (!session) Alert.alert('Please check your inbox for email verification!')
        // if (session) navigation.navigate("MainBottomTabNavigator")
    }
    
    function moveFocusTo(fieldName: string){
        switch (fieldName){
            case AuthFieldNames.EMAIL:
                emailTextInputRef.current?.focus();
                break
            case AuthFieldNames.PASSWORD:
                // passwordTextInputRef.current?.focus();
                break;
            case AuthFieldNames.CONFIRM_PASSWORD:
                // confirmPasswordTextInputRef.current?.focus();
                break;
            default:
                break;
        }
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS == "ios" ? 100 : 0}
            style={styles.keyboardAvoidingView}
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
                    {/* <BottomSheetView/> */}
                    {/* <Text></Text> */}
                    {/* <ImageBackground 
                        source={require("../../assets/images/mainBg1.png")}
                        style={[styles.fixed, styles.imageContainer]}
                    > */}
                        <IntroText title={reset_passworrd_intro_text_title} subtitle={signup_intro_text_subtitle}/>
                        <FormTextInput 
                            mainLabel={email_label} 
                            supportingText="Required*" 
                            inputValue={email}
                            setInputValue={setEmail}
                            inputMode="email"
                            enterKeyHint="done"
                            onSubmitEditing={()=>{}}
                            textInputRef={emailTextInputRef}
                        />
                        <PrimaryButton labelText={reset_password_label} onPress={resetPassword} width={"100%"} />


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
        // paddingTop: 50,
        paddingHorizontal: 40,
        flexGrow: 1,
        justifyContent: "center"
    },
    keyboardAvoidingView: {
        flex: 1
    },
    
})