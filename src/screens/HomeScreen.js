import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl, TextInput } from 'react-native';
import { useTasks } from '../store/TaskContext';
import TaskCard from '../components/TaskCard';
import { useNavigation } from '@react-navigation/native';


const CATEGORIES = ['Work', 'Personal', 'Shopping'];


export default function HomeScreen() {
    const { items, loading, refresh, update } = useTasks();
    const nav = useNavigation();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState();
    const [priority, setPriority] = useState();


    const data = useMemo(() => {
        return items.filter((t) => {
            if (category && t.category !== category) return false;
            if (priority && t.priority !== priority) return false;
            if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
            return true;
        });
    }, [items, category, priority, search]);

    console.log({loading});
    

    return (
        <View style={s.container}>
            <View style={s.rowBetween}>
                <Text style={s.title}>Tasks</Text>
                <TouchableOpacity onPress={() => nav.navigate('Settings')}><Text style={s.link}>Settings</Text></TouchableOpacity>
            </View>


            <TextInput style={s.search} placeholder="Search tasks" value={search} onChangeText={setSearch} />

            <View style={s.filters}>
                <TouchableOpacity style={[s.pill, !category && s.pillActive]} onPress={() => setCategory(undefined)}><Text>All</Text></TouchableOpacity>
                {CATEGORIES.map(p => (
                    <TouchableOpacity key={p} style={[s.pill, category === p && s.pillActive]} onPress={() => setCategory(category === p ? undefined : p)}>
                        <Text>{p}</Text>
                    </TouchableOpacity>
                ))}
            </View>


            <View style={s.filters}>
                <TouchableOpacity style={[s.pill, !priority && s.pillActive]} onPress={() => setPriority(undefined)}>
                        <Text>{'All'}</Text>
                    </TouchableOpacity>
                {['High', 'Medium', 'Low'].map(p => (
                    <TouchableOpacity key={p} style={[s.pill, priority === p && s.pillActive]} onPress={() => setPriority(priority === p ? undefined : p)}>
                        <Text>{p}</Text>
                    </TouchableOpacity>
                ))}
            </View>


            <FlatList
                data={data}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <TaskCard
                        task={item}
                        onPress={() => nav.navigate('TaskDetails', { id: item.id })}
                        onToggle={() => update(item.id, { completed: !item.completed })}
                    />
                )}
                ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 40, color: '#64748b' }}>No tasks yet</Text>}
                contentContainerStyle={{ paddingBottom: 120 }}
            />


            <TouchableOpacity style={s.fab} onPress={() => nav.navigate('EditTask')}>
                <Text style={{ fontSize: 26, color: 'white' }}>＋</Text>
            </TouchableOpacity>
        </View>
    );
}

const s = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: '700' },
    link: { color: '#2563eb' },
    search: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 10, padding: 10, marginTop: 12, backgroundColor: 'white' },
    filters: { flexDirection: 'row', gap: 8, marginVertical: 8 },
    pill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#e2e8f0' },
    pillActive: { backgroundColor: '#bae6fd' },
    fab: { position: 'absolute', right: 20, bottom: 30, width: 56, height: 56, borderRadius: 28, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center', elevation: 3 }
});