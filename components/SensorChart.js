import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useTheme } from '../contexts/ThemeContext';

const screenWidth = Dimensions.get('window').width;

export default function SensorChart({ title, icon, data, labels, color, style }) {
  const { colors, isDark } = useTheme();

  const chartLabels = labels.length > 0 ? labels : ['--'];
  const chartData = data.length > 0 ? data : [0];

  // Only show every nth label to avoid overlap
  const maxLabels = 5;
  const step = Math.max(1, Math.ceil(chartLabels.length / maxLabels));
  const displayLabels = chartLabels.map((l, i) => (i % step === 0 ? l : ''));

  return (
    <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }, style]}>
      <View style={styles.titleRow}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      </View>
      <LineChart
        data={{
          labels: displayLabels,
          datasets: [{ data: chartData, color: () => color, strokeWidth: 2.5 }],
        }}
        width={screenWidth - 60}
        height={200}
        withInnerLines={false}
        withDots={chartData.length <= 12}
        withShadow={false}
        fromZero
        chartConfig={{
          backgroundColor: 'transparent',
          backgroundGradientFrom: 'transparent',
          backgroundGradientTo: 'transparent',
          decimalCount: 1,
          color: () => (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)'),
          labelColor: () => colors.chartTick,
          propsForLabels: { fontSize: 10 },
          propsForDots: {
            r: '3',
            strokeWidth: '2',
            stroke: color,
            fill: isDark ? '#1a2540' : '#fff',
          },
          fillShadowGradientFrom: color,
          fillShadowGradientTo: 'transparent',
          fillShadowGradientFromOpacity: 0.15,
          fillShadowGradientToOpacity: 0,
        }}
        bezier
        style={styles.chart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(130,149,192,0.18)',
  },
  icon: {
    fontSize: 16,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  chart: {
    borderRadius: 12,
    marginLeft: -16,
  },
});
