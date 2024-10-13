import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import OnboardingScreen from "../screens/OnboardingScreen";
import SignUpScreen from "../screens/SignupScreen";
import { TAuthStackParamList } from "../../types/props";
import LoginScreen from "../screens/LoginScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";


const AuthStack = createStackNavigator<TAuthStackParamList>()

export default function AuthStackNavigator() : React.JSX.Element{
    return (
        <AuthStack.Navigator
            screenOptions={{

            }}
            // initialRouteName="MainBottomTabNavigator"
            initialRouteName="Onboarding"
        >
            <AuthStack.Screen 
                name="Onboarding"
                component={OnboardingScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AuthStack.Screen 
                name="Signup"
                component={SignUpScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AuthStack.Screen 
                name="Login"
                component={LoginScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AuthStack.Screen 
                name="ResetPassword"
                component={ForgotPasswordScreen}
                options={{
                    headerShown: true,
                    headerTitle: ""
                }}
            />
        </AuthStack.Navigator>
    )
}