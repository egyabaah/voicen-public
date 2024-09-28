import { Tabs } from 'expo-router';
import React from 'react';

// import { ExpoTabBarIcon } from '@/src/components/navigation/TabBarIcon';
// import { Colors } from '@/src/constants/Colors';
import { useColorScheme } from '@/src/hooks/useColorScheme';
import Colors from '@/src/components/ui/colors';
import TabBarIcon from '@/src/components/navigation/components/TabBarIcon';
import { StyleSheet } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        // tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarActiveTintColor: Colors.light.primaryColor.toString(),
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarStyle: styles.tabBar,
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon focused={focused} activeName={"home-variant"} inactiveName={"home-variant-outline"}/>
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon focused={focused} activeName={"plus-circle"} inactiveName={"plus-circle-outline"}/>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarLabel: {
      fontSize: 12
  },
  tabBar: {
      height: 56,
      // marginTop: 50,
  },
})
