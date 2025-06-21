import { Stack } from 'expo-router';
import { useSafeArea } from '../../../components/contexts/SafeAreaContext';
import { useEffect } from 'react';
import { SystemBars } from 'react-native-edge-to-edge';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function ScannerLayout() {
    return (
        <Stack
            screenOptions={{
                contentStyle: { backgroundColor: "black", height: "100%" },
                headerShown: false,
                animation: "slide_from_right"
            }}
            initialRouteName="camera"
        >
            <Stack.Screen 
                name="camera"
                options={{ 
                    headerShown: false,
                    headerTitle: "", 
                    headerBackTitle: "Back" 
                }}  
            />
            <Stack.Screen 
                name="preview"
                options={{ 
                    headerShown: true,
                    headerTitle: "", 
                    headerBackTitle: "Back" ,
                    animation: 'slide_from_right',
                    
                }}  
            />
        </Stack>
    );
} 