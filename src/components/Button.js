import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';


export default function Button({ title, onPress, disabled, loading }) {
return (
<TouchableOpacity style={[s.btn, (disabled || loading) && s.disabled]} onPress={onPress} disabled={disabled || loading}>
{loading ? <ActivityIndicator /> : <Text style={s.txt}>{title}</Text>}
</TouchableOpacity>
);
}
const s = StyleSheet.create({ btn: { backgroundColor: '#2563eb', padding: 14, borderRadius: 12, alignItems: 'center' }, txt: { color: '#fff', fontWeight: '600' }, disabled: { opacity: 0.6 } });