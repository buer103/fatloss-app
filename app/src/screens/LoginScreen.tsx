import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen() {
  const { login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const handle = async () => {
    setError('');
    try {
      if (isRegister) {
        await register(email, password, nickname);
      } else {
        await login(email, password);
      }
    } catch (e: any) {
      setError(e.message || '操作失败');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={s.container}>
      <View style={s.inner}>
        <Text style={s.logo}>FitFuel</Text>
        <Text style={s.tagline}>减脂健身 · 热量伴侣</Text>

        {isRegister && (
          <TextInput style={s.input} placeholder="昵称" placeholderTextColor="#999"
            value={nickname} onChangeText={setNickname} autoCapitalize="none" />
        )}
        <TextInput style={s.input} placeholder="邮箱" placeholderTextColor="#999"
          value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <TextInput style={s.input} placeholder="密码" placeholderTextColor="#999"
          value={password} onChangeText={setPassword} secureTextEntry />

        {error ? <Text style={s.error}>{error}</Text> : null}

        <TouchableOpacity style={s.btn} onPress={handle}>
          <Text style={s.btnText}>{isRegister ? '注册' : '登录'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setIsRegister(!isRegister); setError(''); }}>
          <Text style={s.switch}>{isRegister ? '已有账号？登录' : '没有账号？注册'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB', justifyContent: 'center' },
  inner: { paddingHorizontal: 32 },
  logo: { fontSize: 36, fontWeight: '800', color: '#1A1A2E', textAlign: 'center' },
  tagline: { fontSize: 14, color: '#999', textAlign: 'center', marginBottom: 32, marginTop: 4 },
  input: { backgroundColor: '#fff', padding: 16, borderRadius: 12, fontSize: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E8ECF1' },
  btn: { backgroundColor: '#1A1A2E', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  error: { color: '#E07050', textAlign: 'center', marginBottom: 8 },
  switch: { color: '#4A90D9', textAlign: 'center', marginTop: 16, fontSize: 14 },
});
