import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { AccentColors, AccentBg } from '../constants/theme';

const ICONS = {
  calendar: '📅',
  clock: '🕐',
  voltage: '🔌',
  current: '⚡',
  temperature: '🌡️',
  humidity: '💧',
  energy: '💡',
  occupancy: '👤',
  carbon: '🌿',
};

export default function MetricCard({ icon, label, value, unit, accentKey, style }) {
  const { colors } = useTheme();
  const accent = AccentColors[accentKey] || AccentColors.blue;
  const accentBg = AccentBg[accentKey] || AccentBg.blue;

  return (
    <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }, style]}>
      <View style={styles.head}>
        <View style={[styles.iconWrap, { backgroundColor: accentBg }]}>
          <Text style={styles.iconText}>{ICONS[icon] || '📊'}</Text>
        </View>
        <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color: colors.textPrimary }]}>{value}</Text>
        {unit ? <Text style={[styles.unit, { color: colors.textSecondary }]}>{unit}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 32,
  },
  unit: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
});
