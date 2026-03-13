import React from 'react';
import { View, TouchableOpacity, StyleSheet, StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from 'react-native';

import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import OverviewScreen from './screens/OverviewScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import ControlsScreen from './screens/ControlsScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ label, focused }) {
  const icons = {
    Overview: '📊',
    Analytics: '📈',
    Controls: '🎛️',
  };
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: focused ? 22 : 18 }}>{icons[label] || '📊'}</Text>
    </View>
  );
}

function AppContent() {
  const { colors, isDark, toggleTheme } = useTheme();

  const bgColors = isDark
    ? [colors.bg1, colors.bg2, colors.bg3]
    : [colors.bg1, colors.bg2, colors.bg3];

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <LinearGradient colors={bgColors} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={StyleSheet.absoluteFill} />

      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: {
              backgroundColor: colors.navBg,
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: colors.cardBorder,
            },
            headerTintColor: colors.textPrimary,
            headerTitleStyle: {
              fontWeight: '800',
              fontSize: 18,
            },
            headerRight: () => (
              <TouchableOpacity
                onPress={toggleTheme}
                style={[
                  styles.themeBtn,
                  {
                    backgroundColor: colors.glassBgStrong,
                    borderColor: colors.glassBorder,
                  },
                ]}
              >
                <Text style={{ fontSize: 18 }}>{isDark ? '☀️' : '🌙'}</Text>
              </TouchableOpacity>
            ),
            headerTitle: '⚡ Live Dashboard',
            headerBackground: () => (
              <View style={[StyleSheet.absoluteFill, {
                backgroundColor: colors.navBg,
                borderBottomWidth: 1,
                borderBottomColor: colors.cardBorder,
              }]} />
            ),
            tabBarStyle: {
              backgroundColor: colors.navBg,
              borderTopColor: colors.cardBorder,
              borderTopWidth: 1,
              paddingTop: 6,
              paddingBottom: Platform.OS === 'ios' ? 24 : 8,
              height: Platform.OS === 'ios' ? 88 : 64,
              elevation: 0,
            },
            tabBarActiveTintColor: '#3a7bff',
            tabBarInactiveTintColor: colors.textMuted,
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '700',
              letterSpacing: 0.3,
              textTransform: 'uppercase',
              marginTop: 2,
            },
            tabBarIcon: ({ focused }) => <TabIcon label={route.name} focused={focused} />,
            sceneStyle: { backgroundColor: 'transparent' },
          })}
        >
          <Tab.Screen name="Overview" component={OverviewScreen} />
          <Tab.Screen name="Analytics" component={AnalyticsScreen} />
          <Tab.Screen name="Controls" component={ControlsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 14,
  },
});
