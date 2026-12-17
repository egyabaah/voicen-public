import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SystemBars } from "react-native-edge-to-edge";
import { ThemeProvider as AppThemeProvider } from '@/src/contexts/ThemeContext';
import { ThemedNavigationWrapper } from '@/src/components/navigation/ThemedNavigationWrapper';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, store } from '@/src/state/redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { supabase } from '@/src/services/supabase/supabase';
import { setAuthState } from '@/src/state/redux/auth/authSlice';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import initializePlayersAsync from '../services/playback/initializeEngines';
import "@/src/i18n";
import { Linking, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Sentry from '@sentry/react-native';
import initializeStorage from '../components/utils/initalializeStorage';
import deepLinkHandler from '../components/utils/deepLinkHandler';
import { ShareIntentProvider, useShareIntentContext } from "expo-share-intent";
import shareIntentHandler from '../components/utils/shareIntentHandler';
import { useNetInfo } from '@react-native-community/netinfo';
import { ModalProvider } from '../components/contexts/ModalContext';
import { SafeAreaProvider, useSafeArea } from '../components/contexts/SafeAreaContext';
import { initializeTrackPlayer } from '../state/redux/player/playerSlice';
import { initI18n } from '@/src/i18n';
import { renameExistingDatabase } from '../data/wmdb/database';
import { useEngagement } from '../hooks/useEngagement';
import AchievementToast from '../components/engagement/AchievementToast';



// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// Construct a new integration instance. This is needed to communicate between the integration and React
// const navigationIntegration = Sentry.ReactNavigationInstrumentation({
//   enableTimeToInitialDisplay: true,
// });

const sentryDsn = process.env.EXPO_PUBLIC_SENTRY_DSN ?? "";

Sentry.init({
  dsn: sentryDsn,
  enabled: Boolean(sentryDsn),
  debug: __DEV__, // If `true`, Sentry will try to print out useful debugging information if something goes wrong with sending the event. Set it to `false` in production
  tracesSampleRate: __DEV__ ? 1.0 : 0.2, // Set tracesSampleRate to 1.0 to capture 100% of transactions for tracing. Adjusting this value in production.
  // profilesSampleRate: 1.0,
  integrations: [
    // Pass integration
    // navigationIntegration,
  ],
  // enableNativeFramesTracking: true, // Tracks slow and frozen frames in the application
});


function AppContent() : React.JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const userSession = useSelector((state: RootState) => state.auth.session);
  const { hasShareIntent, shareIntent, resetShareIntent } = useShareIntentContext();
  const isConnected = useNetInfo().isConnected;
  const insets = useSafeAreaInsets();
  const { shouldShowPadding, paddingColor } = useSafeArea();
  useEngagement(); // load engagement state + subscribe to events
  useEffect(() => {
    dispatch(initializeTrackPlayer());
  }, [dispatch]);
  useEffect(() => {
      
      const { data } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
        dispatch(setAuthState({ user: session ? session.user : null, session}));
        // console.log("EVENT: ", event, session);
        // if (session) {
        //   router.replace(Routes.HOME)
        //   // setLoggedIn(true);
        // } else if (!session) {
        //   router.replace(Routes.AUTH);
        //   // setLoggedIn(false);
        // }
      });

      return () => {
        // console.log("UNMOUNTING..........")
        data.subscription.unsubscribe();
      };
      
  }, []);
  useEffect(() => {
    if (hasShareIntent){
      shareIntentHandler(shareIntent);
      resetShareIntent();
      
    }
    
  }, [hasShareIntent])

  // Handle deep links and open intents
  // useEffect(() => {

  //   // This event will be fired when the app is already open and the notification is clicked
  //   const subscription = Linking.addEventListener('url', deepLinkHandler);

  //   // When you launch the closed app from the notification or any other link
  //   Linking.getInitialURL().then((url) => {deepLinkHandler({url})});

  //   return () => {
  //     subscription.remove();
  //   };
  // }, []);

  async function refreshSession(){
    if (userSession) {
      await supabase.auth.setSession(userSession);
    }
  }
  useEffect(()=>{
    if (isConnected) {
      // refreshSession();
  }

  }, [])

  return (
    <View style={{ 
      flex: 1, 
      paddingBottom: shouldShowPadding ? insets.bottom : 0,
      backgroundColor: paddingColor 
    }}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Slot/>
      </GestureHandlerRootView>
      <AchievementToast />
    </View>
  )
}

function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    "Poppins-Bold": require('../assets/fonts/Poppins-Bold.ttf'),
    "Poppins-SemiBold": require('../assets/fonts/Poppins-SemiBold.ttf'),
    "Poppins-Medium": require('../assets/fonts/Poppins-Medium.ttf'),
    "Poppins-Regular": require('../assets/fonts/Poppins-Regular.ttf'),
    "Poppins-Light": require('../assets/fonts/Poppins-Light.ttf'),
  });
  const [i18nReady, setI18nReady] = useState(false);

    // Ensure i18n is initialized
    useEffect(() => {
      const ensureI18nReady = async () => {
        try {
          await initI18n();
          await renameExistingDatabase();
          setI18nReady(true);
        } catch (error) {
          console.error('Failed to initialize i18n:', error);
          setI18nReady(true); // Still set to true to avoid blocking the app
        }
      };
      ensureI18nReady();
    }, []);
  

  
  useEffect(() => {
    if (loaded && i18nReady) {
      SplashScreen.hideAsync();
      initializeStorage();
      // initializePlayersAsync();
    }
  }, [loaded, i18nReady]);

  

  
  
  if (!loaded || !i18nReady) {
    return null;
  }

  return (
    <Provider store={store}>
      <ShareIntentProvider
        options={{
          debug: false,
          resetOnBackground: true,
        }}
      >
        <KeyboardProvider>
          <AppThemeProvider>
            <ThemedNavigationWrapper>
              <SafeAreaProvider>
                <ModalProvider>
                  <AppContent/>
                </ModalProvider>
              </SafeAreaProvider>
            </ThemedNavigationWrapper>
          </AppThemeProvider>
        </KeyboardProvider>
      </ShareIntentProvider>
    </Provider>
  );
}

// Wrap the Root Layout route component with `Sentry.wrap` to capture gesture info and profiling data.
export default Sentry.wrap(RootLayout);


