import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../config';

const API_BASE = Config.API_BASE;

let authToken: string | null = null;

export async function initToken() {
  authToken = await AsyncStorage.getItem('token');
}

async function request(method: string, path: string, body?: any, isForm?: boolean) {
  const headers: Record<string, string> = {};
  if (!isForm) headers['Content-Type'] = 'application/json';
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

  const opts: RequestInit = { method, headers };
  if (body) opts.body = isForm ? body : JSON.stringify(body);

  const res = await fetch(`${API_BASE}${path}`, opts);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Network error' }));
    throw new Error(err.detail || 'Request failed');
  }
  return res.json();
}

// Auth
export const auth = {
  register: (data: { email: string; password: string; nickname: string }) =>
    request('POST', '/auth/register', data).then(async (res) => {
      authToken = res.token;
      await AsyncStorage.setItem('token', res.token);
      return res;
    }),
  login: (data: { email: string; password: string }) =>
    request('POST', '/auth/login', data).then(async (res) => {
      authToken = res.token;
      await AsyncStorage.setItem('token', res.token);
      return res;
    }),
};

// User
export const user = {
  getProfile: () => request('GET', '/user/profile'),
  updateProfile: (data: any) => request('PUT', '/user/profile', data),
  setGoal: (data: { goal_weight: number; target_days: number }) =>
    request('PUT', '/user/goal', data),
  updatePreferences: (prefs: any) => request('PUT', '/user/preferences', prefs),
  updateTheme: (theme: string) => request('PUT', '/user/theme', { theme }),
};

// Budget
export const budget = {
  getToday: () => request('GET', '/budget/today'),
};

// Meals
export const meals = {
  getToday: () => request('GET', '/meals/today'),
  create: (data: any) => request('POST', '/meals', data),
  photoRecognize: async (uri: string) => {
    const formData = new FormData();
    formData.append('file', { uri, type: 'image/jpeg', name: 'meal.jpg' } as any);
    return request('POST', '/meals/photo', formData, true);
  },
  confirmPhoto: (data: any) => request('POST', '/meals/confirm', data),
  delete: (id: number) => request('DELETE', `/meals/${id}`),
};

// Exercises
export const exercises = {
  getTypes: () => request('GET', '/exercises/types'),
  getToday: () => request('GET', '/exercises/today'),
  create: (data: any) => request('POST', '/exercises', data),
  delete: (id: number) => request('DELETE', `/exercises/${id}`),
};

// Weights
export const weights = {
  record: (data: { weight: number }) => request('POST', '/weights', data),
  getTrend: () => request('GET', '/weights/trend'),
};

// Recipes
export const recipes = {
  getToday: () => request('GET', '/recipes/today'),
  swap: (data: any) => request('POST', '/recipes/swap', data),
  refresh: () => request('POST', '/recipes/refresh'),
};

// Foods
export const foods = {
  search: (q: string) => request('GET', `/foods/search?q=${encodeURIComponent(q)}`),
};

// Insights
export const insights = {
  heatmap: () => request('GET', '/insights/heatmap'),
  patterns: () => request('GET', '/insights/patterns'),
  milestones: () => request('GET', '/insights/milestones'),
};

// Cheat Days
export const cheatDays = {
  status: () => request('GET', '/cheat-days/status'),
  set: (date: string) => request('POST', '/cheat-days/set', { cheat_date: date }),
};
