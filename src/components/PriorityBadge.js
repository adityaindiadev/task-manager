import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function PriorityBadge({ value }) {
const color = value === 'High' ? '#ef4444' : value === 'Medium' ? '#f59e0b' : '#10b981';
return (
<View style={[s.badge, { borderColor: color }]}>
<Text style={{ color }}>{value}</Text>
</View>
);
}
const s = StyleSheet.create({ badge: { paddingVertical: 4, paddingHorizontal: 8, borderWidth: 1, borderRadius: 999 } });