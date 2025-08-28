import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useTasks } from '../store/TaskContext';


const PRIORITIES = ['High', 'Medium', 'Low'];
const CATEGORIES = ['Work', 'Personal', 'Shopping'];


export default function EditTaskScreen() {
    const route = useRoute();
    const nav = useNavigation();
    const { items, add, update } = useTasks();


    const editing = useMemo(() => items.find((t) => t.id === route.params?.id), [items, route.params]);


    const [title, setTitle] = useState(editing?.title || '');
    const [description, setDescription] = useState(editing?.description || '');
    const [category, setCategory] = useState(editing?.category || 'Work');
    const [priority, setPriority] = useState(editing?.priority || 'Medium');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);


    const submit = async () => {
        if (!title.trim()) { setErrors({ title: 'Title is required' }); return; }
        try {
            setLoading(true);
            const payload = { title, description, category, priority, image: null, completed: false };
            if (editing) await update(editing.id, payload);
            else await add(payload);
            nav.goBack();
        } finally { setLoading(false); }
    };


    return (
        <View style={s.container}>
            <FormInput label="Title" value={title} onChangeText={setTitle} placeholder="Task title" error={errors.title} />
            <FormInput label="Description" value={description} onChangeText={setDescription} placeholder="Optional details" multiline />


            <Text style={s.label}>Category</Text>
            <View style={s.rowWrap}>
                {CATEGORIES.map((c) => (
                    <TouchableOpacity key={c} style={[s.pill, category === c && s.pillActive]} onPress={() => setCategory(c)}><Text>{c}</Text></TouchableOpacity>
                ))}
            </View>


            <Text style={s.label}>Priority</Text>
            <View style={s.rowWrap}>
                {PRIORITIES.map((p) => (
                    <TouchableOpacity key={p} style={[s.pill, priority === p && s.pillActive]} onPress={() => setPriority(p)}><Text>{p}</Text></TouchableOpacity>
                ))}
            </View>


            <View style={{ height: 12 }} />
            <Button title={editing ? 'Save changes' : 'Add task'} onPress={submit} loading={loading} />
        </View>
    );
}
const s = StyleSheet.create({ container: { flex: 1, padding: 16 }, label: { marginTop: 10, marginBottom: 6, color: '#334155' }, rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, pill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#e2e8f0' }, pillActive: { backgroundColor: '#bae6fd' } });
