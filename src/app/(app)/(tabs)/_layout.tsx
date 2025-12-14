import { Tabs } from 'expo-router';
import React from 'react';

// import { ExpoTabBarIcon } from '@/src/components/navigation/TabBarIcon';
// import { Colors } from '@/src/constants/Colors';
import { useSheet } from '@/src/components/contexts/DefBottomSheetContext';
import MainHeader from '@/src/components/headers/MainHeader';
import TabBarIcon from '@/src/components/navigation/components/TabBarIcon';
import TabBarLabel from '@/src/components/navigation/components/TabBarLabel';
import DownloadBottomSheetView from '@/src/components/screens/DownloadBS';
import FileMenuBottomSheetView from '@/src/components/screens/FileMenuBS';
import Colors from '@/src/components/ui/colors';
import MiniPlayerView from '@/src/components/views/MiniPlayerView';
import { useColorScheme } from '@/src/hooks/useColorScheme';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PlatformPressable } from '@react-navigation/elements';
import { TColorObject } from '@/src/components/ui/colors';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

export default function TabLayout() {
  const styles = useThemedStyles(makeStyles);
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const {fileMenuSheetRef, downloadSheetRef} = useSheet();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, }}>

      <Tabs
        screenOptions={{
          // tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          tabBarActiveTintColor: colors.primaryColor.toString(),
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarStyle: styles.tabBar,
          tabBarHideOnKeyboard: true,
          tabBarItemStyle: {height: 56},
          tabBarLabelPosition: "below-icon",
          tabBarButton: (props) => (
            <PlatformPressable
              {...props}
              android_ripple={{ color: 'transparent' }}  // Disables the ripple effect for Android
            />
          ),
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
            header: (props)=>{return <MainHeader {...props} title='Voicen AI'/>},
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

const makeStyles = (colors: TColorObject) => StyleSheet.create({
  tabBarLabel: {
      fontSize: 12
  },
  tabBar: {
      height: 56,
      backgroundColor: colors.cardBackground
  },
})
