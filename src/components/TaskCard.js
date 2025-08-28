import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import PriorityBadge from './PriorityBadge';


export default function TaskCard({ task, onPress, onToggle }) {
    const scale = React.useRef(new Animated.Value(1)).current;
    const onPressIn = () => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
    const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();


    return (
        <Animated.View style={{ transform: [{ scale }] }}>
            <TouchableOpacity style={[s.card, task.completed && s.done]} onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
                <View style={{ flex: 1 }}>
                    <Text style={[s.title, task.completed && s.titleDone]}>{task.title}</Text>
                    {!!task.description && <Text style={s.desc} numberOfLines={2}>{task.description}</Text>}
                    <View style={s.row}><Text style={s.cat}>{task.category}</Text><PriorityBadge value={task.priority} /></View>
                </View>
                <TouchableOpacity onPress={onToggle} style={s.toggle}>
                    <Text>{task.completed ? '↺' : '✓'}</Text>
                </TouchableOpacity>
            </TouchableOpacity>
        </Animated.View>
    );
}
const s = StyleSheet.create({ card: { backgroundColor: 'white', padding: 14, borderRadius: 16, marginBottom: 10, flexDirection: 'row', gap: 10, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 }, done: { opacity: 0.6 }, title: { fontSize: 16, fontWeight: '600', color: '#0f172a' }, titleDone: { textDecorationLine: 'line-through' }, desc: { color: '#64748b', marginTop: 4 }, row: { marginTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, cat: { color: '#475569' }, toggle: { padding: 8, borderRadius: 10, backgroundColor: '#f1f5f9' } });