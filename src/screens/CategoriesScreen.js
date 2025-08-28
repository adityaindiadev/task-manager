import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function CategoriesScreen() {
    const categories = ['Work', 'Personal', 'Shopping'];
    return (
        <View style={s.container}>
            <Text style={s.title}>Categories</Text>
            {categories.map(c => <Text key={c} style={s.item}>• {c}</Text>)}
            <Text style={{ marginTop: 12, color: '#64748b' }}>Extend: Add create/delete categories, and group tasks.</Text>
        </View>
    );
}
const s = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 22, fontWeight: '700', marginBottom: 10 }, item: { paddingVertical: 8 } });