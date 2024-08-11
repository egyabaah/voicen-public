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


function App(): React.JSX.Element {

  useEffect(()=>{
    getStoragePermission();
  }, [])


  return (
    <NavigationContainer>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <MainBottomTab/>
          {/* <PlayingFooterView/> */}
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  
});

export default App;
