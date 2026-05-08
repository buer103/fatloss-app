export interface ThemeColors {
  bg: string;
  card: string;
  text: string;
  textMuted: string;
  accent: string;
  border: string;
  iconBg: string;
  btnPrimary: string;
  btnSecondary: string;
  btnText: string;
  btnTextSecondary: string;
  emotionBg: string;
  emotionText: string;
  tabActive: string;
  tabInactive: string;
  success: string;
  warning: string;
  danger: string;
  ringBg: string;
}

export const themes: Record<string, ThemeColors> = {
  a: { // 冷静克制
    bg: '#F8F9FB', card: '#FFFFFF', text: '#1A1A2E',
    textMuted: '#999999', accent: '#4A90D9', border: '#E8ECF1',
    iconBg: '#F0F4F8', btnPrimary: '#1A1A2E', btnSecondary: '#E8ECF1',
    btnText: '#FFFFFF', btnTextSecondary: '#1A1A2E',
    emotionBg: '#EEF3F9', emotionText: '#4A6D8C',
    tabActive: '#4A90D9', tabInactive: '#BBBBBB',
    success: '#44AA99', warning: '#FF9800', danger: '#E07050',
    ringBg: '#E8ECF1',
  },
  b: { // 温暖陪伴
    bg: '#FDFAF5', card: '#FAF5ED', text: '#3D3226',
    textMuted: '#B0A590', accent: '#C4956A', border: '#E8DDD0',
    iconBg: '#F0E8D8', btnPrimary: '#3D3226', btnSecondary: '#F0E8D8',
    btnText: '#FDFAF5', btnTextSecondary: '#3D3226',
    emotionBg: '#FAF3E8', emotionText: '#8B7355',
    tabActive: '#C4956A', tabInactive: '#BBBBBB',
    success: '#6B9080', warning: '#D4A574', danger: '#C07050',
    ringBg: '#E8DDD0',
  },
  c: { // 清爽活力
    bg: '#1A1A2E', card: '#252540', text: '#F0F0F5',
    textMuted: '#8888AA', accent: '#FF6B35', border: '#333355',
    iconBg: '#333355', btnPrimary: '#FF6B35', btnSecondary: '#333355',
    btnText: '#FFFFFF', btnTextSecondary: '#F0F0F5',
    emotionBg: '#332222', emotionText: '#FFAA7A',
    tabActive: '#FF6B35', tabInactive: '#666688',
    success: '#44AA99', warning: '#FF8F5E', danger: '#FF8F5E',
    ringBg: '#333355',
  },
};
