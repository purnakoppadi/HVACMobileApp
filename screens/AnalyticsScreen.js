import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ScrollView, Text, StyleSheet, RefreshControl } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import SensorChart from '../components/SensorChart';
import { fetchSensorData } from '../services/api';
import { AccentColors } from '../constants/theme';

const POLL_INTERVAL = 5000;
const MAX_POINTS = 20;

export default function AnalyticsScreen() {
  const { colors } = useTheme();
  const [labels, setLabels] = useState([]);
  const [currentData, setCurrentData] = useState([]);
  const [tempData, setTempData] = useState([]);
  const [humidData, setHumidData] = useState([]);
  const [voltData, setVoltData] = useState([]);
  const [energyData, setEnergyData] = useState([]);
  const [occData, setOccData] = useState([]);
  const [carbonData, setCarbonData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef(null);

  const pushData = (arr, val) => {
    const next = [...arr, val];
    return next.length > MAX_POINTS ? next.slice(1) : next;
  };

  const loadData = useCallback(async () => {
    try {
      const d = await fetchSensorData();
      const timeLabel = d.time !== '--' ? d.time : new Date().toLocaleTimeString();

      setLabels((prev) => pushData(prev, timeLabel));
      setCurrentData((prev) => pushData(prev, d.current));
      setTempData((prev) => pushData(prev, d.temperature));
      setHumidData((prev) => pushData(prev, d.humidity));
      setVoltData((prev) => pushData(prev, d.voltage));
      setEnergyData((prev) => pushData(prev, d.energy));
      setOccData((prev) => pushData(prev, d.occupancy));
      setCarbonData((prev) => pushData(prev, d.carbonFootprint));
    } catch (err) {
      console.error('Chart fetch error:', err);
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

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.textMuted} />
      }
    >
      <Text style={[styles.heading, { color: colors.textPrimary }]}>
        📊  Analytics
      </Text>

      <SensorChart title="Current" icon="⚡" data={currentData} labels={labels} color={AccentColors.amber} />
      <SensorChart title="Temperature" icon="🌡️" data={tempData} labels={labels} color={AccentColors.red} />
      <SensorChart title="Humidity" icon="💧" data={humidData} labels={labels} color={AccentColors.cyan} />
      <SensorChart title="Voltage" icon="🔌" data={voltData} labels={labels} color={AccentColors.purple} />
      <SensorChart title="Energy" icon="💡" data={energyData} labels={labels} color={AccentColors.green} />
      <SensorChart title="Human Presence" icon="👤" data={occData} labels={labels} color={AccentColors.occupancy} />
      <SensorChart title="Carbon Footprint" icon="🌿" data={carbonData} labels={labels} color="#16a34a" />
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
