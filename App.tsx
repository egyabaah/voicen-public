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


function App(): React.JSX.Element {

  useEffect(()=>{
    getStoragePermission();
  }, [])


  return (
    <NavigationContainer>
      <MainBottomTab/>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  
});

export default App;
