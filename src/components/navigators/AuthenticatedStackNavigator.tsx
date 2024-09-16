import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import MainBottomTab from "./MainBottomTab";
import { TAuthenticatedStackParamList} from "../../types/props";
import PDFViewerScreen from "../screens/PDFViewerScreen";
import TextScreen from "../screens/TextScreen";


const AuthenticatedStack = createStackNavigator<TAuthenticatedStackParamList>()

export default function AuthenticatedStackNavigator() : React.JSX.Element{
    return (
        <AuthenticatedStack.Navigator
            screenOptions={{

            }}
            initialRouteName="MainBottomTabNavigator"
            // initialRouteName="PDFViewerScreen"
        >
            <AuthenticatedStack.Screen 
                name="MainBottomTabNavigator"
                component={MainBottomTab}
                options={{
                    headerShown: false,
                }}
            />
            <AuthenticatedStack.Screen 
                name="PDFViewerScreen"
                component={PDFViewerScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AuthenticatedStack.Screen 
                name="TextScreen"
                component={TextScreen}
                options={{
                    headerShown: false,
                }}
            />
            {/* <AppStack.Screen 
                name="Onboarding"
                component={OnboardingScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AppStack.Screen 
                name="Signup"
                component={SignUpScreen}
                options={{
                    headerShown: false,
                }}
            />
            <AppStack.Screen 
                name="Login"
                component={LoginScreen}
                options={{
                    headerShown: false,
                }}
            /> */}
        </AuthenticatedStack.Navigator>
    )
}