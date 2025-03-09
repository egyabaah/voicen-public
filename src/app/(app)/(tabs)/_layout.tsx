import React, { useRef } from 'react';
import { Tabs } from 'expo-router';

// import { ExpoTabBarIcon } from '@/src/components/navigation/TabBarIcon';
// import { Colors } from '@/src/constants/Colors';
import { useColorScheme } from '@/src/hooks/useColorScheme';
import Colors from '@/src/components/ui/colors';
import TabBarIcon from '@/src/components/navigation/components/TabBarIcon';
import { StyleSheet, View } from 'react-native';
import MainHeader from '@/src/components/headers/MainHeader';
import TabBarLabel from '@/src/components/navigation/components/TabBarLabel';
import { add_screen_title, library_screen_title, notes_screen_title } from '@/src/components/others/strings';
import { useTranslation } from 'react-i18next';
import MiniPlayerView from '@/src/components/views/MiniPlayerView';
import FileMenuBottomSheetView from '@/src/components/screens/FileMenuBS';
import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { useSheet } from '@/src/components/contexts/DefBottomSheetContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DownloadBottomSheetView from '@/src/components/screens/DownloadBS';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const {fileMenuSheetRef, downloadSheetRef} = useSheet();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, }}>

      <Tabs
        screenOptions={{
          // tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          tabBarActiveTintColor: Colors.light.primaryColor.toString(),
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarStyle: styles.tabBar,
          tabBarHideOnKeyboard: true,
          tabBarItemStyle: {height: 56}
          // headerShown: false,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            // title: 'Home',
            tabBarIcon: ({focused}) => {
                return <TabBarIcon focused={focused} activeName={"home-variant"} inactiveName={"home-variant-outline"}/>
            },
            // header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={true}/>},
            header: (props)=>{return <MainHeader {...props} title='Voicen'/>},
            headerStyle: {
                // height: 56,
            },
            tabBarLabel: (props) => (TabBarLabel({...props, label: t("bottom_tab.label_home")}))
          }}
        />
        <Tabs.Screen
          name="add"
          options={{
            // title: 'Add',
            tabBarIcon: ({focused}) => {
              return <TabBarIcon focused={focused} activeName={"plus-circle"} inactiveName={"plus-circle-outline"}/>
            },
            header: (props)=>{return <MainHeader {...props} title={t("add.screen_title")}/>},
            headerStyle: {
                // height: 56,
            },
            tabBarLabelStyle: styles.tabBarLabel,
            tabBarLabel: (props) => (TabBarLabel({...props, label: t("bottom_tab.label_add")}))
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            title: 'Library',
            href: null,
            tabBarIcon: ({focused}) => {
              return <TabBarIcon focused={focused} activeName={"bookshelf"} inactiveName={"bookshelf"}/>
            },
            header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={false} shouldShowSearchIcon={true} title={t("library.screen_title")}/>},
            headerStyle: {
                // height: 56,
            },
            tabBarLabel: (props) => (TabBarLabel({...props, label: t("bottom_tab.label_library")}))
          }}
        />
        <Tabs.Screen
          name="notes"
          options={{
            title: 'Notes',
            tabBarIcon: ({focused}) => {
              return <TabBarIcon focused={focused} activeName={"notebook"} inactiveName={"notebook-outline"}/>
          },
          header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={false} shouldShowSearchIcon={false} title={t("notes.screen_title")}/>},
          headerStyle: {
              // height: 56,
          },
          // tabBarIcon: (props) => {return <MaterialCommunityIcon name="notebook-outline" iconColor={"black"}/>},
          tabBarLabel: (props) => (TabBarLabel({...props, label: t("bottom_tab.label_notes")}))
          }}
        />
      </Tabs>
      <MiniPlayerView/>
      <FileMenuBottomSheetView sheetRef={fileMenuSheetRef} />
      <DownloadBottomSheetView sheetRef={downloadSheetRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarLabel: {
      fontSize: 12
  },
  tabBar: {
      height: 56,
  },
})
