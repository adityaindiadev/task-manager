import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTasks } from '../store/TaskContext';
import Button from '../components/Button';


export default function TaskDetailsScreen() {
    const route = useRoute();
    const nav = useNavigation();
    const { items, remove, update } = useTasks();
    const task = useMemo(() => items.find((t) => t.id === route.params.id), [items, route.params]);


    if (!task) return <View style={s.container}><Text>Task not found</Text></View>;


    return (
        <View style={s.container}>
            <Text style={s.title}>{task.title}</Text>
            {!!task.description && <Text style={s.desc}>{task.description}</Text>}
            <Text style={s.meta}>Category: {task.category}</Text>
            <Text style={s.meta}>Priority: {task.priority}</Text>
            <Text style={s.meta}>Status: {task.completed ? 'Completed' : 'Pending'}</Text>


            <View style={{ height: 16 }} />
            <Button title="Edit" onPress={() => nav.navigate('EditTask', { id: task.id })} />
            <View style={{ height: 8 }} />
            <Button title={task.completed ? 'Mark as Pending' : 'Mark as Done'} onPress={() => update(task.id, { completed: !task.completed })} />
            <View style={{ height: 8 }} />
            <Button title="Delete" onPress={() => Alert.alert('Delete', 'Are you sure?', [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: () => remove(task.id) }])} />
        </View>
    );
}
const s = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 22, fontWeight: '700' }, desc: { marginTop: 8, color: '#475569' }, meta: { marginTop: 6, color: '#64748b' } });