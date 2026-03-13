import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import DeviceControl from '../components/DeviceControl';

export default function ControlsScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[styles.heading, { color: colors.textPrimary }]}>
        🎛️  Device Controls
      </Text>

      <DeviceControl relayNum={1} deviceName="Light 1" deviceType="light" />
      <DeviceControl relayNum={2} deviceName="Light 2" deviceType="light" />
      <DeviceControl relayNum={3} deviceName="Fan" deviceType="fan" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 16,
  },
});
