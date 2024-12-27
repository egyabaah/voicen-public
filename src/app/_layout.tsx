import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Redirect, router, Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect,  } from 'react';
import 'react-native-reanimated';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SystemBars } from "react-native-edge-to-edge";
import { useColorScheme } from '@/src/hooks/useColorScheme';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { RootState, store } from '@/src/state/redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { supabase } from '@/src/services/supabase/supabase';
import { setAuthState } from '@/src/state/redux/auth/authSlice';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import initializePlayersAsync from '../services/playback/initializeEngines';
import { Routes } from '../types/Enums';
import "@/src/i18n";
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';



// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function AppContent() : React.JSX.Element {
  const dispatch = useDispatch();
  const userSession = useSelector((state: RootState) => state.auth.session)
  useEffect(() => {
      
      const { data } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
        dispatch(setAuthState({ user: session ? session.user : null, session}));
        // console.log("EVENT: ", event, session);
        if (session) {
          router.replace(Routes.HOME)
          // setLoggedIn(true);
        } else if (!session) {
          router.replace(Routes.AUTH);
          // setLoggedIn(false);
        }
      });

      return () => {
        // console.log("UNMOUNTING..........")
        data.subscription.unsubscribe();
      };
      
  }, []);
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, paddingBottom: insets.bottom}}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Slot/>
      </GestureHandlerRootView>
    </View>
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
      initializePlayersAsync();
    }
  }, [loaded]);
  
  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <KeyboardProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <SystemBars style="auto" />
          <AppContent/>
        </ThemeProvider>
      </KeyboardProvider>
    </Provider>
  );
}
