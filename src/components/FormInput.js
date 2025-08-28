import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';


export default function FormInput(props) {
    const { label, error, ...rest } = props;
    return (
        <View style={{ marginBottom: 12 }}>
            <Text style={s.label}>{label}</Text>
            <TextInput style={[s.input, !!error && s.inputErr]} {...rest} />
            {!!error && <Text style={s.err}>{error}</Text>}
        </View>
    );
}
const s = StyleSheet.create({ label: { marginBottom: 6, color: '#334155' }, input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12, backgroundColor: 'white' }, inputErr: { borderColor: '#ef4444' }, err: { color: '#ef4444', marginTop: 4, fontSize: 12 } });