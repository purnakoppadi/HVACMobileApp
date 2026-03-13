import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { controlLoad, resetRelay } from '../services/firebase';
import { AccentColors } from '../constants/theme';

export default function DeviceControl({ relayNum, deviceName, deviceType }) {
  const { colors, isDark } = useTheme();
  const [status, setStatus] = useState('off'); // 'on' | 'off' | 'reset'
  const spinAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const isLight = deviceType === 'light';
  const isFan = deviceType === 'fan';
  const isOn = status === 'on';

  // Fan spin animation
  useEffect(() => {
    if (isFan && isOn) {
      const spin = Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        })
      );
      spin.start();
      return () => spin.stop();
    } else {
      spinAnim.setValue(0);
    }
  }, [isOn, isFan]);

  // Light glow animation
  useEffect(() => {
    if (isLight && isOn) {
      const glow = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, { toValue: 1, duration: 1200, useNativeDriver: false }),
          Animated.timing(glowAnim, { toValue: 0, duration: 1200, useNativeDriver: false }),
        ])
      );
      glow.start();
      return () => glow.stop();
    } else {
      glowAnim.setValue(0);
    }
  }, [isOn, isLight]);

  const handleOn = async () => {
    setStatus('on');
    try {
      await controlLoad(relayNum, 'on');
    } catch (e) {
      console.error('Error:', e);
    }
  };

  const handleOff = async () => {
    setStatus('off');
    try {
      await controlLoad(relayNum, 'off');
    } catch (e) {
      console.error('Error:', e);
    }
  };

  const handleReset = async () => {
    setStatus('off');
    try {
      await resetRelay(relayNum);
    } catch (e) {
      console.error('Error:', e);
    }
  };

  const spinInterp = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowScale = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });

  const activeColor = isLight
    ? AccentColors.green
    : AccentColors.blue;

  const activeBorderColor = isLight
    ? 'rgba(16, 185, 129, 0.5)'
    : 'rgba(58, 123, 255, 0.5)';

  const statusText = isOn
    ? (isLight ? 'Active' : 'Running')
    : 'Offline';

  const statusColor = isOn ? activeColor : colors.textMuted;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.cardBg,
          borderColor: isOn ? activeBorderColor : colors.cardBorder,
        },
        isOn && {
          shadowColor: activeColor,
          shadowOpacity: 0.25,
          shadowRadius: 20,
          elevation: 10,
        },
      ]}
    >
      {/* Device Icon */}
      <Animated.View
        style={[
          styles.iconWrap,
          {
            backgroundColor: isOn
              ? (isLight ? 'rgba(16,185,129,0.15)' : 'rgba(58,123,255,0.15)')
              : (isDark ? 'rgba(30,42,66,0.6)' : 'rgba(255,255,255,0.5)'),
            borderColor: isOn ? activeBorderColor : (isDark ? 'rgba(132,153,193,0.3)' : 'rgba(255,255,255,0.7)'),
            transform: isFan
              ? [{ rotate: spinInterp }]
              : [{ scale: isOn ? glowScale : 1 }],
          },
        ]}
      >
        <Text style={[
          styles.iconEmoji,
          isOn && isLight && { textShadowColor: 'rgba(245,197,24,0.6)', textShadowRadius: 12 },
          isOn && isFan && { textShadowColor: 'rgba(58,123,255,0.6)', textShadowRadius: 12 },
        ]}>
          {isLight ? '💡' : '🌀'}
        </Text>
      </Animated.View>

      {/* Device Name */}
      <Text style={[styles.name, { color: colors.textPrimary }]}>{deviceName}</Text>

      {/* Status Badge */}
      <View style={[
        styles.statusBadge,
        { backgroundColor: isOn ? `${activeColor}15` : (isDark ? 'rgba(120,130,155,0.12)' : 'rgba(120,130,155,0.08)') }
      ]}>
        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
        <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
      </View>

      {/* Control Buttons */}
      <View style={styles.btnRow}>
        <TouchableOpacity
          style={[
            styles.btn,
            status === 'on' && styles.btnOnActive,
            { borderColor: isDark ? 'rgba(132,153,193,0.3)' : 'rgba(255,255,255,0.7)' },
            status !== 'on' && { backgroundColor: isDark ? 'rgba(34,47,72,0.8)' : 'rgba(255,255,255,0.45)' },
          ]}
          onPress={handleOn}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.btnText,
            { color: status === 'on' ? '#fff' : (isDark ? '#d9e5ff' : '#30405d') }
          ]}>ON</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btn,
            status === 'off' && styles.btnOffActive,
            { borderColor: isDark ? 'rgba(132,153,193,0.3)' : 'rgba(255,255,255,0.7)' },
            status !== 'off' && { backgroundColor: isDark ? 'rgba(34,47,72,0.8)' : 'rgba(255,255,255,0.45)' },
          ]}
          onPress={handleOff}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.btnText,
            { color: status === 'off' ? '#fff' : (isDark ? '#d9e5ff' : '#30405d') }
          ]}>OFF</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[
          styles.btnReset,
          { borderColor: isDark ? 'rgba(132,153,193,0.3)' : 'rgba(255,255,255,0.7)' },
          { backgroundColor: isDark ? 'rgba(34,47,72,0.8)' : 'rgba(255,255,255,0.45)' },
        ]}
        onPress={handleReset}
        activeOpacity={0.7}
      >
        <Text style={[styles.btnText, { color: AccentColors.blue }]}>RESET</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 14,
  },
  iconEmoji: {
    fontSize: 28,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 16,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
    width: '100%',
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnOnActive: {
    backgroundColor: '#0da56f',
    borderColor: 'rgba(13,165,111,0.95)',
    shadowColor: '#0da56f',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  btnOffActive: {
    backgroundColor: '#de4b59',
    borderColor: 'rgba(222,75,89,0.95)',
    shadowColor: '#de4b59',
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },
  btnReset: {
    width: '100%',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});
