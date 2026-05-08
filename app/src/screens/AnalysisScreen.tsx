import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Line, Circle, Text as SvgText, Rect } from 'react-native-svg';
import { useTheme } from '../theme/useTheme';
import * as api from '../services/api';

const { width: SW } = Dimensions.get('window');

export default function AnalysisScreen() {
  const { colors } = useTheme();
  const [trend, setTrend] = useState<any[]>([]);
  const [heatmap, setHeatmap] = useState<any[]>([]);
  const [patterns, setPatterns] = useState<any[]>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [seg, setSeg] = useState(0);

  const load = useCallback(async () => {
    try {
      const t = await api.weights.getTrend();
      setTrend(t.records || []);
      const h = await api.insights.heatmap();
      setHeatmap(h.data || []);
      const p = await api.insights.patterns();
      setPatterns(p.patterns || []);
      const m = await api.insights.milestones();
      setMilestones(m.milestones || []);
    } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <ScrollView style={[s.container, { backgroundColor: colors.bg }]}>
      <Text style={[s.title, { color: colors.text }]}>分析</Text>

      {/* Segment tabs */}
      <View style={s.segRow}>
        {['体重', '摄入', '洞察'].map((l, i) => (
          <View key={l} style={[s.seg, { backgroundColor: seg === i ? colors.btnPrimary : colors.btnSecondary }]}>
            <Text style={{ color: seg === i ? colors.btnText : colors.btnTextSecondary, fontWeight: '600', fontSize: 12 }}
              onPress={() => setSeg(i)}>{l}</Text>
          </View>
        ))}
      </View>

      {seg === 0 && (
        <View>
          <Text style={[s.section, { color: colors.text }]}>体重趋势</Text>
          {trend.length > 0 ? (
            <View style={[s.card, { backgroundColor: colors.card }]}>
              <Svg width={SW - 48} height={200}>
                {trend.map((r, i) => {
                  const x = 20 + (i / Math.max(trend.length - 1, 1)) * (SW - 88);
                  const maxW = Math.max(...trend.map(t => t.weight), 1);
                  const minW = Math.min(...trend.map(t => t.weight), maxW - 1);
                  const y = 20 + ((maxW - r.weight) / Math.max(maxW - minW, 1)) * 140;
                  return <Circle key={i} cx={x} cy={y} r={3} fill={colors.accent} />;
                })}
                {trend.map((r, i) => {
                  if (!r.avg_7d) return null;
                  const x = 20 + (i / Math.max(trend.length - 1, 1)) * (SW - 88);
                  const maxW = Math.max(...trend.map(t => t.weight), 1);
                  const minW = Math.min(...trend.map(t => t.weight), maxW - 1);
                  const y = 20 + ((maxW - r.avg_7d) / Math.max(maxW - minW, 1)) * 140;
                  return <Circle key={`a${i}`} cx={x} cy={y} r={2} fill={colors.success} />;
                })}
              </Svg>
              <Text style={[s.chartLegend, { color: colors.textMuted }]}>● 实际体重  ● 7日均线</Text>
            </View>
          ) : <Text style={[s.empty, { color: colors.textMuted }]}>暂无体重数据</Text>}

          {/* Stats */}
          <View style={s.statRow}>
            {[
              { v: trend[trend.length - 1]?.weight || '—', l: '当前' },
              { v: trend.length > 0 ? (trend[0].weight - trend[trend.length - 1].weight).toFixed(1) : '—', l: '已减', c: colors.success },
            ].map((st, i) => (
              <View key={i} style={s.statBox}>
                <Text style={[s.statV, { color: st.c || colors.text }]}>{st.v}</Text>
                <Text style={[s.statL, { color: colors.textMuted }]}>{st.l}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {seg === 1 && (
        <View>
          <Text style={[s.section, { color: colors.text }]}>摄入热力图</Text>
          <View style={[s.card, { backgroundColor: colors.card }]}>
            <View style={s.heatRow}>
              {['一','二','三','四','五','六','日'].map(d => (
                <Text key={d} style={[s.heatDay, { color: colors.textMuted }]}>{d}</Text>
              ))}
            </View>
            <View style={s.heatGrid}>
              {heatmap.slice(0, 28).map((h, i) => {
                const heatColors = ['#F0F4F8', '#D6EAF8', '#A9CCE3', '#7FB3D8', '#5499C7'];
                return (
                  <View key={i} style={[s.heatCell, { backgroundColor: heatColors[h.level - 1] || '#F0F4F8' }]} />
                );
              })}
            </View>
            <Text style={[s.chartLegend, { color: colors.textMuted }]}>颜色越深 = 摄入越高</Text>
          </View>
        </View>
      )}

      {seg === 2 && (
        <View>
          <Text style={[s.section, { color: colors.text }]}>模式洞察</Text>
          {patterns.map((p, i) => (
            <View key={i} style={[s.card, { backgroundColor: colors.emotionBg }]}>
              <Text style={[s.patternText, { color: colors.emotionText }]}>📊 {p.detail}</Text>
            </View>
          ))}

          <Text style={[s.section, { color: colors.text }]}>🏆 里程碑</Text>
          {milestones.map((m, i) => (
            <View key={i} style={{ flexDirection: 'row', paddingLeft: 20 }}>
              <View style={{ alignItems: 'center' }}>
                <View style={[s.dot, { backgroundColor: colors.accent }]} />
                {i < milestones.length - 1 && <View style={[s.line, { backgroundColor: colors.border }]} />}
              </View>
              <View style={[s.msCard, { backgroundColor: colors.card }]}>
                <Text style={[s.msText, { color: colors.text }]}>{m.text}</Text>
                <Text style={[s.msDate, { color: colors.textMuted }]}>{m.date}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 22, fontWeight: '700', paddingHorizontal: 20, paddingTop: 16 },
  segRow: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  seg: { flex: 1, padding: 10, borderRadius: 8, alignItems: 'center' },
  section: { fontSize: 14, fontWeight: '600', paddingHorizontal: 20, marginTop: 12, marginBottom: 8 },
  card: { marginHorizontal: 16, padding: 16, borderRadius: 12 },
  empty: { textAlign: 'center', padding: 40, fontSize: 14 },
  chartLegend: { fontSize: 11, textAlign: 'center', marginTop: 8 },
  statRow: { flexDirection: 'row', justifyContent: 'center', gap: 32, paddingVertical: 16 },
  statBox: { alignItems: 'center' },
  statV: { fontSize: 22, fontWeight: '700' },
  statL: { fontSize: 11, marginTop: 2 },
  heatRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 6 },
  heatDay: { fontSize: 10 },
  heatGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  heatCell: { width: (SW - 80) / 7 - 4, height: 18, borderRadius: 3 },
  patternText: { fontSize: 13 },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  line: { width: 1, flex: 1, marginTop: 2 },
  msCard: { flex: 1, padding: 10, marginLeft: 12, marginBottom: 8, borderRadius: 8 },
  msText: { fontSize: 13, fontWeight: '500' },
  msDate: { fontSize: 11, marginTop: 2 },
});
