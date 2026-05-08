import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTheme } from '../theme/useTheme';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../services/api';
import RingProgress from '../components/RingProgress';
import MealCard from '../components/MealCard';
import EmotionBar from '../components/EmotionBar';
import EmptyState from '../components/EmptyState';

export default function DashboardScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const nav = useNavigation<any>();
  const [data, setData] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await api.budget.getToday();
      setData(d);
    } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  if (!data) return <View style={[ss.container, { backgroundColor: colors.bg }]} />;

  if (!user?.hasGoal) {
    return (
      <View style={[ss.container, { backgroundColor: colors.bg }]}>
        <EmptyState icon="🎯" title="还没有设定目标" subtitle="设定一个现实的减脂目标，开始你的旅程" actionLabel="设定目标" onAction={() => nav.navigate('Profile')} />
      </View>
    );
  }

  return (
    <ScrollView style={[ss.container, { backgroundColor: colors.bg }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <Text style={[ss.title, { color: colors.text }]}>今日概览</Text>
      <Text style={[ss.subtitle, { color: colors.textMuted }]}>
        5月8日 星期四{data.emotion?.event_type?.includes('streak') ? ` · 连续达标 ${data.emotion.event_type.split('_')[1]}天 🔥` : ''}
      </Text>

      <View style={ss.ringWrap}>
        <RingProgress remaining={data.remaining} budget={data.actual_budget} />
      </View>

      <View style={ss.statsRow}>
        {[
          { v: data.total_intake, l: '已摄入' },
          { v: data.actual_budget, l: '今日预算' },
          { v: data.total_exercise, l: '运动消耗', c: colors.success },
        ].map((s, i) => (
          <View key={i} style={ss.stat}>
            <Text style={[ss.statV, { color: s.c || colors.text }]}>{s.v}</Text>
            <Text style={[ss.statL, { color: colors.textMuted }]}>{s.l}</Text>
          </View>
        ))}
      </View>

      <Text style={[ss.section, { color: colors.text }]}>🍽️ 今日饮食</Text>
      {data.meals.length === 0 && (
        <EmptyState icon="📸" title="还没有记录" subtitle="拍一张午餐照片开始吧" actionLabel="📸 拍照记录" onAction={() => nav.navigate('Record', { tab: 'meals' })} />
      )}
      {data.meals.map((m: any) => (
        <MealCard key={m.id} icon={m.meal_type} name={m.food_name}
          detail={`${m.meal_type === 'breakfast' ? '早餐' : m.meal_type === 'lunch' ? '午餐' : m.meal_type === 'dinner' ? '晚餐' : '加餐'} · ${m.source === 'photo' ? '拍照' : m.source === 'recommended' ? '推荐' : '搜索'}`}
          calories={m.calories} done={true}
          onDelete={async () => { await api.meals.delete(m.id); load(); }}
        />
      ))}

      {data.emotion && <EmotionBar message={data.emotion.message} />}

      <View style={ss.actions}>
        <TouchableOpacity style={[ss.btn, { backgroundColor: colors.btnPrimary }]}
          onPress={() => nav.navigate('Record', { tab: 'meals' })}>
          <Text style={[ss.btnTxt, { color: colors.btnText }]}>📸 拍照记录</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[ss.btn, { backgroundColor: colors.btnSecondary }]}
          onPress={() => nav.navigate('Record', { tab: 'exercise' })}>
          <Text style={[ss.btnTxt, { color: colors.btnTextSecondary }]}>🏃 记录运动</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const ss = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 24, fontWeight: '700', paddingHorizontal: 20, paddingTop: 16 },
  subtitle: { fontSize: 13, paddingHorizontal: 20, marginBottom: 8 },
  ringWrap: { alignItems: 'center', paddingVertical: 8 },
  statsRow: { flexDirection: 'row', justifyContent: 'center', gap: 32, paddingVertical: 12 },
  stat: { alignItems: 'center' },
  statV: { fontSize: 22, fontWeight: '700' },
  statL: { fontSize: 11, marginTop: 2 },
  section: { fontSize: 15, fontWeight: '600', paddingHorizontal: 20, marginTop: 8, marginBottom: 4 },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginTop: 8 },
  btn: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center' },
  btnTxt: { fontSize: 14, fontWeight: '600' },
});
