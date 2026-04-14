import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import UploadScreen from '../screens/UploadScreen';
import FinalizeScreen from '../screens/FinalizeScreen';
import GalleryScreen from '../screens/GalleryScreen';
import SplashScreen from '../screens/SplashScreen';
import {BottomCamera, GalleryImage} from '../assest';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const RootStack = createNativeStackNavigator();

const COLORS = {
  tabBg: '#ffffff',
  active: '#1a2e44',
  inactive: '#6b8cae',
};

function TabIcon({emoji, image, label, focused}) {
  return (
    <View style={styles.tabIcon}>
      {image
        ? <Image source={image} style={[styles.tabImage, focused && styles.tabEmojiActive]} />
        : <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{emoji}</Text>}
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
    </View>
  );
}

function UploadStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="UploadHome" component={UploadScreen} />
      <Stack.Screen name="Finalize" component={FinalizeScreen} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
        }}>
        <Tab.Screen
          name="Upload"
          component={UploadStack}
          options={{
            tabBarIcon: ({focused}) => (
              <TabIcon image={BottomCamera} label="Upload" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Gallery"
          component={GalleryScreen}
          options={{
            tabBarIcon: ({focused}) => (
              <TabIcon image={GalleryImage} label="Gallery" focused={focused} />
            ),
          }}
        />
      </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{headerShown: false}}>
        <RootStack.Screen name="Splash" component={SplashScreen} />
        <RootStack.Screen name="Main" component={MainTabs} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.tabBg,
    borderTopWidth: 1,
    borderTopColor: '#e0e8f0',
    height: 64,
    paddingBottom: 8,
  },
  tabIcon: {alignItems: 'center', justifyContent: 'center', paddingTop: 6},
  tabImage: {width: 22, height: 22, resizeMode: 'contain'},
  tabEmojiActive: {color: COLORS.active},
  tabLabel: {fontSize: 11, color: COLORS.inactive, marginTop: 2},
  tabLabelActive: {color: COLORS.active, fontWeight: '700'},
});
