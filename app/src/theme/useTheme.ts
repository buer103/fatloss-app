import { useState, useCallback } from 'react';
import { themes, ThemeColors } from './themes';
import * as api from '../services/api';

let currentTheme = 'a';
const listeners = new Set<() => void>();

export function getThemeColors() { return themes[currentTheme]; }

export function setTheme(t: string) {
  currentTheme = t;
  api.user.updateTheme(t).catch(() => {});
  listeners.forEach(l => l());
}

export function useTheme() {
  const [, force] = useState(0);
  const colors = themes[currentTheme];
  return { colors, theme: currentTheme, setTheme: useCallback((t: string) => { setTheme(t); force(n => n + 1); }, []) };
}
