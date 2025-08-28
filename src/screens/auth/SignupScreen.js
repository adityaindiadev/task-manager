import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FormInput from '../../components/FormInput';
import Button from '../../components/Button';
import { required, email as emailRule, minLen } from '../../utils/validate';
import { useAuth } from '../../store/AuthContext';


export default function SignupScreen() {
const { signup } = useAuth();
const [name, setName] = useState('John Doe');
const [email, setEmail] = useState('john@doe.com');
const [password, setPassword] = useState('123456');
const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({});


const onSubmit = async () => {
const errs = {};
errs.name = required(name, 'Name');
errs.email = emailRule(email);
errs.password = minLen(password, 6, 'Password');
setErrors(errs);
if (errs.name || errs.email || errs.password) return;
try { setLoading(true); await signup(name, email, password); } catch (e) { setErrors({ general: e.message }); } finally { setLoading(false); }
};


return (
<View style={s.container}>
<Text style={s.title}>Create account</Text>
{!!errors.general && <Text style={s.err}>{errors.general}</Text>}
<FormInput label="Name" value={name} onChangeText={setName} placeholder="Your name" error={errors.name} />
<FormInput label="Email" value={email} onChangeText={setEmail} placeholder="you@domain.com" error={errors.email} />
<FormInput label="Password" value={password} onChangeText={setPassword} placeholder="••••••" secureTextEntry error={errors.password} />
<Button title="Sign up" onPress={onSubmit} loading={loading} />
</View>
);
}
const s = StyleSheet.create({ container: { flex: 1, padding: 20 }, title: { fontSize: 24, fontWeight: '700', marginBottom: 16 }, err: { color: '#ef4444', marginBottom: 8 } });