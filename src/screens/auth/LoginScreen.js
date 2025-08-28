import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import FormInput from '../../components/FormInput';
import Button from '../../components/Button';
import { email as emailRule, minLen } from '../../utils/validate';
import { useAuth } from '../../store/AuthContext';


export default function LoginScreen({ navigation }) {
const { login } = useAuth();
const [email, setEmail] = useState('test@example.com');
const [password, setPassword] = useState('123456');
const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({});


const onSubmit = async () => {
const errs = {};
errs.email = emailRule(email);
errs.password = minLen(password, 6, 'Password');
setErrors(errs);
if (errs.email || errs.password) return;
try { setLoading(true); await login(email, password); } catch (e) { setErrors({ general: e.message }); } finally { setLoading(false); }
};


return (
<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={s.container}>
<Text style={s.title}>Welcome back</Text>
{!!errors.general && <Text style={s.err}>{errors.general}</Text>}
<FormInput label="Email" value={email} onChangeText={setEmail} placeholder="you@domain.com" error={errors.email} />
<FormInput label="Password" value={password} onChangeText={setPassword} placeholder="••••••" secureTextEntry error={errors.password} />
<Button title="Login" onPress={onSubmit} loading={loading} />
<Text style={{ marginTop: 16 }}>No account? <Text style={s.link} onPress={() => navigation.navigate('Signup')}>Sign up</Text></Text>
</KeyboardAvoidingView>
);
}
const s = StyleSheet.create({ container: { flex: 1, padding: 20, justifyContent: 'center' }, title: { fontSize: 24, fontWeight: '700', marginBottom: 16 }, err: { color: '#ef4444', marginBottom: 8 }, link: { color: '#2563eb' } });