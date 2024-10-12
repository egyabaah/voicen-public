/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { NavigationContainer } from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  StatusBar,
  StyleSheet,
} from 'react-native';
import getStoragePermission from './src/components/permissions/getStoragePermissions';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PlayingFooterView from './src/components/views/CurrentlyPlayingFooterView';
import { Provider, useDispatch, useSelector, useStore } from 'react-redux';
// import { RootState, store } from './src/state/redux/store';
import { DatabaseProvider } from '@nozbe/watermelondb/react';
import { database } from './src/data/wmdb/database';
import { setAuthState } from './src/state/redux/auth/authSlice';
import AuthStackNavigator from './src/components/navigators/AuthStackNavigator';
import AuthenticatedStackNavigator from './src/components/navigators/AuthenticatedStackNavigator';
// import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { store } from './src/state/redux/store';
import { supabase } from './src/services/supabase/supabase';


function AppContent(): React.JSX.Element {

  const dispatch = useDispatch();

  const [isLoggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // Listen for changes to authentication state
    const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
      // setSession(session)
      // setUser(session ? session.user : null)
      // setInitialized(true)
      // console.log("SESSION: ", session)
      if (session){
        setLoggedIn(true);
      }
      else{
        setLoggedIn(false);
      }
      dispatch(setAuthState({ user: session ? session.user : null, session, initialized: true }));
    })
    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  async function getOfflineLogin(){
    
  const isLoggedIn = await supabase.auth.getSession();
  console.log(isLoggedIn)
    setLoggedIn(isLoggedIn != null)
  }
  useEffect(()=>{
    getOfflineLogin();
    getStoragePermission();
  }, [])

  // const isLoggedIn = useSelector((state: RootState) => state.auth.session)
  // const isLoggedIn = supabase.auth.getSession();
  // const isLoggedIn = await supabase.auth.getUser();



  return (
    <DatabaseProvider database={database}>
      <Provider store={store}>
        <NavigationContainer>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
              {/* <BottomSheetModalProvider> */}
                {isLoggedIn ? <AuthenticatedStackNavigator/> : <AuthStackNavigator/>}
                {/* <PlayingFooterView/> */}
              {/* </BottomSheetModalProvider> */}
              <StatusBar
                translucent={true}
                // barStyle={"light-content"}
                barStyle={"dark-content"}
                animated={true}
                backgroundColor={"white"}
              />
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
