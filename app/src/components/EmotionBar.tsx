import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme/useTheme';

interface Props { message: string }

export default function EmotionBar({ message }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[s.bar, { backgroundColor: colors.emotionBg }]}>
      <Text style={[s.text, { color: colors.emotionText }]}>{message}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  bar: { padding: 14, borderRadius: 12, marginHorizontal: 8, marginVertical: 8 },
  text: { fontSize: 13, fontWeight: '500', textAlign: 'center' },
});
