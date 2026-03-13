import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import MetricCard from '../components/MetricCard';
import { fetchSensorData } from '../services/api';

const POLL_INTERVAL = 5000;

export default function OverviewScreen() {
  const { colors } = useTheme();
  const [sensor, setSensor] = useState(null);
  const [status, setStatus] = useState('loading');
  const [lastUpdate, setLastUpdate] = useState('--');
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef(null);

  const loadData = useCallback(async () => {
    try {
      setStatus('loading');
      const data = await fetchSensorData();
      setSensor(data);
      setStatus('online');
      setLastUpdate(data.time !== '--' ? data.time : new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Fetch error:', err);
      setStatus('offline');
    }
  }, []);

  useEffect(() => {
    loadData();
    timerRef.current = setInterval(loadData, POLL_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [loadData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const statusDotColor =
    status === 'online' ? '#11b37d' :
    status === 'offline' ? '#de4b59' : '#f59e0b';

  const statusLabel =
    status === 'online' ? 'Live' :
    status === 'offline' ? 'Disconnected' : 'Syncing...';

  const s = sensor || {};

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: 'transparent' }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.textMuted} />
      }
    >
      {/* Header */}
      <Text style={[styles.heading, { color: colors.textPrimary }]}>System Overview</Text>
      <View style={styles.statusRow}>
        <View style={[styles.statusPill, { backgroundColor: colors.cardBg, borderColor: colors.cardBorder }]}>  
          <View style={[styles.statusDot, { backgroundColor: statusDotColor }]} />
          <Text style={[styles.statusText, { color: colors.textSecondary }]}>{statusLabel}</Text>
        </View>
        <Text style={[styles.lastUpdate, { color: colors.textMuted }]}>Last update: {lastUpdate}</Text>
      </View>

      {/* Metric Grid — 2 columns */}
      <View style={styles.grid}>
        <View style={styles.gridCol}>
          <MetricCard icon="calendar" label="Date" value={s.date || '--'} accentKey="pink" />
          <MetricCard icon="voltage" label="Voltage" value={s.voltage != null ? s.voltage.toFixed(1) : '--'} unit="V" accentKey="purple" />
          <MetricCard icon="temperature" label="Temperature" value={s.temperature != null ? s.temperature.toFixed(1) : '--'} unit="°C" accentKey="red" />
          <MetricCard icon="energy" label="Energy" value={s.energy != null ? s.energy.toFixed(3) : '--'} unit="kWh" accentKey="green" />
        </View>
        <View style={styles.gridCol}>
          <MetricCard icon="clock" label="Time" value={s.time || '--'} accentKey="blue" />
          <MetricCard icon="current" label="Current" value={s.current != null ? s.current.toFixed(2) : '--'} unit="A" accentKey="amber" />
          <MetricCard icon="humidity" label="Humidity" value={s.humidity != null ? s.humidity.toFixed(1) : '--'} unit="%" accentKey="cyan" />
          <MetricCard
            icon="occupancy"
            label="Human Presence"
            value={s.occupancy != null ? (s.occupancy === 1 ? 'Present' : 'Absent') : '--'}
            accentKey="occupancy"
          />
        </View>
      </View>

      {/* Carbon Footprint — full width highlight card */}
      <MetricCard
        icon="carbon"
        label="Carbon Footprint"
        value={s.carbonFootprint != null ? s.carbonFootprint.toFixed(4) : '--'}
        unit="kg CO₂"
        accentKey="green"
        style={styles.carbonCard}
      />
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
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
    flexWrap: 'wrap',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  lastUpdate: {
    fontSize: 12,
  },
  grid: {
    flexDirection: 'row',
    gap: 10,
  },
  gridCol: {
    flex: 1,
  },
  carbonCard: {
    marginTop: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#0da56f',
  },
});
