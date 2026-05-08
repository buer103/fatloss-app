import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../theme/useTheme';

interface Props {
  icon: string;
  name: string;
  detail: string;
  calories: number | null;
  done: boolean;
  onPress?: () => void;
  onDelete?: () => void;
}

const MEAL_ICONS: Record<string, string> = {
  breakfast: '🥣', lunch: '🍗', dinner: '🐟', snack: '🍎',
};

export default function MealCard({ icon: mealType, name, detail, calories, done, onPress, onDelete }: Props) {
  const { colors } = useTheme();
  const icon = MEAL_ICONS[mealType] || '🍽️';

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card, opacity: done ? 1 : 0.5 }]}
      onPress={onPress} onLongPress={onDelete} activeOpacity={0.7}
    >
      <View style={[s.iconBox, { backgroundColor: colors.iconBg }]}>
        <Text style={s.icon}>{icon}</Text>
      </View>
      <View style={s.info}>
        <Text style={[s.name, { color: done ? colors.text : colors.textMuted }]}>{name}</Text>
        <Text style={[s.detail, { color: colors.textMuted }]}>{detail}</Text>
      </View>
      <Text style={[s.cal, { color: done ? colors.text : colors.textMuted }]}>
        {calories !== null ? calories : '—'}
      </Text>
      <View style={[s.check, done
        ? { backgroundColor: colors.accent }
        : { borderColor: colors.textMuted, borderWidth: 2 }]}>
        {done && <Text style={s.checkmark}>✓</Text>}
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, marginHorizontal: 4, marginVertical: 5 },
  iconBox: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  icon: { fontSize: 18 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600' },
  detail: { fontSize: 11, marginTop: 2 },
  cal: { fontSize: 16, fontWeight: '700', marginRight: 8 },
  check: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
