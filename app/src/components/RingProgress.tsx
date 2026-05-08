import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../theme/useTheme';

interface Props {
  remaining: number;
  budget: number;
  size?: number;
}

export default function RingProgress({ remaining, budget, size = 180 }: Props) {
  const { colors } = useTheme();
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const intake = budget - remaining;
  const pct = budget > 0 ? Math.min(intake / budget, 1) : 0;

  const status = pct < 0.8 ? colors.success : pct < 0.95 ? colors.accent : pct <= 1.05 ? colors.warning : colors.danger;

  return (
    <View style={[s.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle cx={size/2} cy={size/2} r={radius}
          stroke={colors.ringBg} strokeWidth={strokeWidth} fill="none" />
        <Circle cx={size/2} cy={size/2} r={radius}
          stroke={status} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct)}
          strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`} />
      </Svg>
      <View style={s.center}>
        <Text style={[s.remaining, { color: colors.text }]}>{Math.round(remaining)}</Text>
        <Text style={[s.label, { color: colors.textMuted }]}>剩余 kcal</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  center: { position: 'absolute', alignItems: 'center' },
  remaining: { fontSize: 32, fontWeight: '800' },
  label: { fontSize: 13, marginTop: 4 },
});
