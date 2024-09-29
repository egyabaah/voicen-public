import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Redirect, router, Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import { DatabaseProvider } from '@nozbe/watermelondb/react';
import { database } from '../data/wmdb/database';

import { useColorScheme } from '@/src/hooks/useColorScheme';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { RootState, store } from '@/src/state/redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { supabase } from '@/src/services/supabase/supabase';
import { setAuthState } from '@/src/state/redux/auth/authSlice';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function AppContent() : React.JSX.Element {
  const dispatch = useDispatch();
  const userSession = useSelector((state: RootState) => state.auth.session)
  useEffect(() => {
      
      const { data } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
        dispatch(setAuthState({ user: session ? session.user : null, session}));
        console.log("BEFORE ERROR.............")
        if (!userSession && session) {
          router.replace("/")
          // setLoggedIn(true);
          
        } else if (!session) {
          router.replace("/onboarding");
          // setLoggedIn(false);
        }
        console.log("DATA: ", session);
      });
  
      return () => {
        // console.log("UNMOUNTING..........")
        data.subscription.unsubscribe();
      };
  }, []);

  if (!userSession) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    // return <Redirect href="/onboarding" />;
}

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot/>
    </GestureHandlerRootView>
  )
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    "Poppins-Bold": require('../assets/fonts/Poppins-Bold.ttf'),
    "Poppins-SemiBold": require('../assets/fonts/Poppins-SemiBold.ttf'),
    "Poppins-Medium": require('../assets/fonts/Poppins-Medium.ttf'),
    "Poppins-Regular": require('../assets/fonts/Poppins-Regular.ttf'),
    "Poppins-Light": require('../assets/fonts/Poppins-Light.ttf'),
  });

  
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);
  
  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <DatabaseProvider database={database}>
            {/* <Slot/> */}
            {/* <GestureHandlerRootView style={{ flex: 1 }}>
              <Slot/>
            </GestureHandlerRootView> */}
              <AppContent/>
        </DatabaseProvider>
      </ThemeProvider>
    </Provider>
  );
}
