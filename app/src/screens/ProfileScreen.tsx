import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../theme/useTheme';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../services/api';

export default function ProfileScreen() {
  const { colors, theme, setTheme } = useTheme();
  const { user, refreshUser, logout } = useAuth();
  const [profile, setProfile] = useState<any>({});
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});

  const load = useCallback(async () => {
    try { const p = await api.user.getProfile(); setProfile(p); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleSave = async () => {
    await api.user.updateProfile(form);
    setEditing(false); load(); refreshUser();
  };

  const handleSetGoal = async () => {
    Alert.prompt ? Alert.prompt('目标体重(kg)', '', async (goal) => {
      Alert.prompt ? Alert.prompt('期望天数', '', async (days) => {
        if (goal && days) {
          const res = await api.user.setGoal({ goal_weight: parseFloat(goal), target_days: parseInt(days) });
          if (res.feasible === false) {
            Alert.alert('目标不可行', `${res.reason}\n最短需要 ${res.min_days} 天`, [
              { text: '接受建议', onPress: () => api.user.setGoal({ goal_weight: parseFloat(goal), target_days: res.min_days }).then(load) },
              { text: '取消' },
            ]);
          } else {
            Alert.alert('目标已设定', `每日预算 ${res.daily_budget} kcal`);
            load(); refreshUser();
          }
        }
      }) : null;
    }) : Alert.alert('提示', '请输入目标体重和期望天数');
  };

  const themes = [
    { key: 'a', label: '冷静克制', color: '#4A90D9' },
    { key: 'b', label: '温暖陪伴', color: '#C4956A' },
    { key: 'c', label: '清爽活力', color: '#FF6B35' },
  ];

  return (
    <ScrollView style={[s.container, { backgroundColor: colors.bg }]}>
      <Text style={[s.title, { color: colors.text }]}>我的</Text>

      {/* Profile card */}
      <View style={[s.card, { backgroundColor: colors.card }]}>
        <View style={[s.avatar, { backgroundColor: colors.iconBg }]}>
          <Text style={{ fontSize: 28 }}>👤</Text>
        </View>
        <Text style={[s.name, { color: colors.text }]}>{user?.nickname || '用户'}</Text>
        <Text style={[s.sub, { color: colors.textMuted }]}>
          {profile.has_goal ? `${profile.goal_weight}kg · ${profile.target_days}天计划` : '尚未设定目标'}
        </Text>
      </View>

      {/* Theme switcher */}
      <Text style={[s.section, { color: colors.text }]}>🎨 主题</Text>
      <View style={s.themeRow}>
        {themes.map(th => (
          <TouchableOpacity key={th.key} onPress={() => setTheme(th.key)}
            style={[s.themeBtn, { backgroundColor: theme === th.key ? th.color : colors.btnSecondary }]}>
            <Text style={{ color: theme === th.key ? '#fff' : colors.text, fontWeight: '600', fontSize: 13 }}>
              {th.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Menu */}
      <Text style={[s.section, { color: colors.text }]}>设置</Text>
      {[
        { icon: '🎯', label: '减脂目标', sub: profile.has_goal ? `${profile.start_weight}→${profile.goal_weight}kg · ${profile.target_days}天` : '点击设定', color: '#FF8F5E', onPress: handleSetGoal },
        { icon: '👤', label: '个人资料', sub: '身高/体重/年龄/性别', color: '#4A90D9', onPress: () => setEditing(!editing) },
        { icon: '🥗', label: '饮食偏好', sub: '忌口/喜好', color: '#66BB6A', onPress: () => {} },
        { icon: '🌟', label: '弹性日', sub: '本月剩余配额', color: '#C4956A', onPress: () => {} },
        { icon: '🚪', label: '退出登录', sub: '', color: '#E07050', onPress: logout },
      ].map((mu, i) => (
        <TouchableOpacity key={i} style={[s.menu, { backgroundColor: colors.card }]} onPress={mu.onPress}>
          <View style={[s.mIcon, { backgroundColor: mu.color + '20' }]}>
            <Text style={{ fontSize: 16 }}>{mu.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.mLabel, { color: colors.text }]}>{mu.label}</Text>
            {mu.sub ? <Text style={[s.mSub, { color: colors.textMuted }]}>{mu.sub}</Text> : null}
          </View>
          <Text style={[s.arrow, { color: colors.textMuted }]}>›</Text>
        </TouchableOpacity>
      ))}

      {/* Edit form */}
      {editing && (
        <View style={[s.card, { backgroundColor: colors.card, marginTop: 8 }]}>
          {[
            { key: 'height', label: '身高 (cm)', val: String(profile.height || '') },
            { key: 'weight', label: '体重 (kg)', val: String(profile.start_weight || '') },
            { key: 'birth_date', label: '出生日期', val: profile.birth_date || '' },
          ].map(f => (
            <View key={f.key} style={s.field}>
              <Text style={[s.fLabel, { color: colors.textMuted }]}>{f.label}</Text>
              <TextInput style={[s.fInput, { backgroundColor: colors.bg, color: colors.text }]}
                placeholder={f.label} placeholderTextColor={colors.textMuted}
                defaultValue={f.val} onChangeText={v => setForm((prev: any) => ({ ...prev, [f.key]: v }))} />
            </View>
          ))}
          <TouchableOpacity style={[s.saveBtn, { backgroundColor: colors.btnPrimary }]} onPress={handleSave}>
            <Text style={{ color: colors.btnText, fontWeight: '600' }}>保存</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 22, fontWeight: '700', paddingHorizontal: 20, paddingTop: 16 },
  card: { margin: 16, padding: 20, borderRadius: 14, alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '700' },
  sub: { fontSize: 13, marginTop: 4 },
  section: { fontSize: 14, fontWeight: '600', paddingHorizontal: 20, marginTop: 16, marginBottom: 8 },
  themeRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 8 },
  themeBtn: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  menu: { flexDirection: 'row', alignItems: 'center', padding: 14, marginHorizontal: 16, marginVertical: 3, borderRadius: 10 },
  mIcon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  mLabel: { fontSize: 14, fontWeight: '600' },
  mSub: { fontSize: 11, marginTop: 2 },
  arrow: { fontSize: 22 },
  field: { marginBottom: 10 },
  fLabel: { fontSize: 12, marginBottom: 4 },
  fInput: { padding: 12, borderRadius: 8, fontSize: 14 },
  saveBtn: { padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 8 },
});
