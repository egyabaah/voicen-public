import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from '../screens/HomeScreen';


const Stack = createStackNavigator()

export default function StackNavigator() : React.JSX.Element{
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name="Go"
                component={HomeScreen}
            />
        </Stack.Navigator>
    )
}