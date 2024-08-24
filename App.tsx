/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { NavigationContainer } from '@react-navigation/native';
import React, {useEffect} from 'react';
import {
  StyleSheet,
} from 'react-native';
import MainBottomTab from './src/components/navigators/MainBottomTab';
import getStoragePermission from './src/components/permissions/getStoragePermissions';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PlayingFooterView from './src/components/views/CurrentlyPlayingFooterView';
import { Provider, useDispatch } from 'react-redux';
import { store } from './src/state/redux/store';
import { DatabaseProvider } from '@nozbe/watermelondb/react';
import { database } from './src/data/wmdb/database';
import { supabase } from './src/components/lib/supabase';
import { setAuthState } from './src/state/redux/auth/authSlice';


function AppContent(): React.JSX.Element {

  const dispatch = useDispatch();

  useEffect(() => {
    // Listen for changes to authentication state
    const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
      // setSession(session)
      // setUser(session ? session.user : null)
      // setInitialized(true)
      dispatch(setAuthState({ user: session? session.user : null, session, initialized: true }));
      console.log("SESSION: ", session?.user)
    })
    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  useEffect(()=>{
    getStoragePermission();
  }, [])


  return (
    <DatabaseProvider database={database}>
      <Provider store={store}>
        <NavigationContainer>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
              <MainBottomTab/>
              {/* <PlayingFooterView/> */}
            </SafeAreaProvider>
          </GestureHandlerRootView>
        </NavigationContainer>
      </Provider>
    </DatabaseProvider>
  );
}

// Main app component with all providers
const App = () => (
  <Provider store={store}>
    <DatabaseProvider database={database}>
      <AppContent />
    </DatabaseProvider>
  </Provider>
);

const styles = StyleSheet.create({
  
});

export default App;
