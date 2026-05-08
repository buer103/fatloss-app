import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../theme/useTheme';
import * as api from '../services/api';
import MealCard from '../components/MealCard';

export default function RecordScreen({ route }: any) {
  const { colors } = useTheme();
  const [tab, setTab] = useState<'meals' | 'exercise'>('meals');
  const [meals, setMeals] = useState<any[]>([]);
  const [exercises, setExercises] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [exTypes, setExTypes] = useState<any[]>([]);
  const [selectedEx, setSelectedEx] = useState('');
  const [duration, setDuration] = useState('30');

  const load = useCallback(async () => {
    try {
      setMeals((await api.meals.getToday()) || []);
      setExercises((await api.exercises.getToday()) || []);
      setExTypes((await api.exercises.getTypes()) || []);
    } catch {}
  }, []);

  useFocusEffect(useCallback(() => {
    load();
    if (route?.params?.tab === 'exercise') setTab('exercise');
  }, [load, route]));

  const handleSearch = async (q: string) => {
    setSearch(q);
    if (q.length > 1) setSearchResults(await api.foods.search(q));
    else setSearchResults([]);
  };

  const addMeal = async (food: any) => {
    await api.meals.create({ meal_type: 'lunch', food_name: food.name, calories: food.calories_per_100g * 1.5, grams: 150, source: 'manual' });
    setSearch(''); setSearchResults([]); load();
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) { Alert.alert('需要相机权限'); return; }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled) {
      try {
        const res = await api.meals.photoRecognize(result.assets[0].uri);
        Alert.alert('识别结果', res.items.map((i: any) => `${i.name}: ${i.calories}kcal`).join('\n'), [
          { text: '取消' },
          { text: '确认', onPress: () => api.meals.confirmPhoto({ items: res.items, meal_type: 'lunch' }).then(load) },
        ]);
      } catch { Alert.alert('识别失败，请重试'); }
    }
  };

  const addExercise = async () => {
    if (!selectedEx) return;
    await api.exercises.create({ exercise_type: selectedEx, duration_minutes: parseInt(duration) });
    setSelectedEx(''); setDuration('30'); load();
  };

  return (
    <View style={[s.container, { backgroundColor: colors.bg }]}>
      {/* Tabs */}
      <View style={s.tabRow}>
        {['meals', 'exercise'].map(t => (
          <TouchableOpacity key={t} onPress={() => setTab(t as any)}
            style={[s.tab, { backgroundColor: tab === t ? colors.accent : colors.btnSecondary }]}>
            <Text style={{ color: tab === t ? '#fff' : colors.text, fontWeight: '600', fontSize: 13 }}>
              {t === 'meals' ? '🍽️ 饮食' : '🏃 运动'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'meals' ? (
        <View style={s.flex}>
          {/* Search + Photo */}
          <View style={s.searchRow}>
            <TextInput style={[s.input, { backgroundColor: colors.card, color: colors.text }]}
              placeholder="🔍 搜索食物..." placeholderTextColor={colors.textMuted}
              value={search} onChangeText={handleSearch} />
            <TouchableOpacity style={[s.camBtn, { backgroundColor: colors.accent }]} onPress={takePhoto}>
              <Text style={{ fontSize: 20 }}>📸</Text>
            </TouchableOpacity>
          </View>

          {searchResults.length > 0 && (
            <FlatList data={searchResults} keyExtractor={f => f.name}
              style={[s.results, { backgroundColor: colors.card }]}
              renderItem={({ item }) => (
                <TouchableOpacity style={[s.resultItem, { borderBottomColor: colors.border }]} onPress={() => addMeal(item)}>
                  <Text style={[s.rName, { color: colors.text }]}>{item.name}</Text>
                  <Text style={[s.rCal, { color: colors.textMuted }]}>{item.calories_per_100g} kcal/100g</Text>
                  <Text style={{ color: colors.accent, fontSize: 18 }}>+</Text>
                </TouchableOpacity>
              )} />
          )}

          <Text style={[s.section, { color: colors.text }]}>今日记录</Text>
          <FlatList data={meals} keyExtractor={m => String(m.id)}
            renderItem={({ item }) => (
              <MealCard icon={item.meal_type} name={item.food_name}
                detail={item.meal_type} calories={item.calories} done={true}
                onDelete={async () => { await api.meals.delete(item.id); load(); }} />
            )} />
        </View>
      ) : (
        <View style={s.flex}>
          <Text style={[s.section, { color: colors.text, marginTop: 12 }]}>选择运动类型</Text>
          <View style={s.exGrid}>
            {exTypes.map((ex: any) => (
              <TouchableOpacity key={ex.type} onPress={() => setSelectedEx(ex.type)}
                style={[s.exItem, { backgroundColor: selectedEx === ex.type ? colors.accent : colors.card }]}>
                <Text style={{ fontSize: 24 }}>{ex.icon}</Text>
                <Text style={[s.exName, { color: selectedEx === ex.type ? '#fff' : colors.text }]}>{ex.type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {selectedEx && (
            <View style={[s.exForm, { backgroundColor: colors.card }]}>
              <Text style={[s.exLabel, { color: colors.text }]}>时长 (分钟)</Text>
              <TextInput style={[s.input, { backgroundColor: colors.bg, color: colors.text }]}
                value={duration} onChangeText={setDuration} keyboardType="numeric" />
              <TouchableOpacity style={[s.exBtn, { backgroundColor: colors.btnPrimary }]} onPress={addExercise}>
                <Text style={[s.exBtnTxt, { color: colors.btnText }]}>✓ 记录运动</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={[s.section, { color: colors.text }]}>今日运动</Text>
          {exercises.map((e: any) => (
            <View key={e.id} style={[s.exCard, { backgroundColor: colors.card }]}>
              <Text style={[s.exCardName, { color: colors.text }]}>{e.exercise_type} {e.duration_minutes}分钟</Text>
              <Text style={[s.exCardCal, { color: colors.success }]}>{e.calories_burned} kcal</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  tabRow: { flexDirection: 'row', padding: 12, gap: 8 },
  tab: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  searchRow: { flexDirection: 'row', paddingHorizontal: 12, gap: 8 },
  input: { flex: 1, padding: 12, borderRadius: 10, fontSize: 14 },
  camBtn: { width: 46, height: 46, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  results: { marginHorizontal: 12, borderRadius: 10, maxHeight: 200 },
  resultItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 0.5 },
  rName: { flex: 1, fontSize: 14, fontWeight: '600' },
  rCal: { fontSize: 12, marginRight: 10 },
  section: { fontSize: 14, fontWeight: '600', padding: 12 },
  exGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8, gap: 8 },
  exItem: { width: '30%', padding: 12, borderRadius: 10, alignItems: 'center' },
  exName: { fontSize: 11, fontWeight: '600', marginTop: 4 },
  exForm: { margin: 12, padding: 16, borderRadius: 12 },
  exLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  exBtn: { padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  exBtnTxt: { fontSize: 14, fontWeight: '600' },
  exCard: { flexDirection: 'row', padding: 14, marginHorizontal: 12, marginVertical: 4, borderRadius: 10, justifyContent: 'space-between' },
  exCardName: { fontSize: 13, fontWeight: '600' },
  exCardCal: { fontSize: 14, fontWeight: '700' },
});
