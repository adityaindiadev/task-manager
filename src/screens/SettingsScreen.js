import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { useAuth } from '../store/AuthContext';
import { fakeApi } from '../api/fakeApi';
import { useTasks } from '../store/TaskContext';


export default function SettingsScreen() {
    const { logout } = useAuth();
    const { refresh } = useTasks();

    async function resetAll() {
       await fakeApi.resetAll()
       refresh()
    }

    return (
        <View style={s.container}>
            <Text style={s.title}>Settings</Text>
            <Button title="Log out" onPress={logout} />
            <View style={{ height: 8 }} />
            <Button title="Reset mock database" onPress={() => resetAll()} />
        </View>
    );
}
const s = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 22, fontWeight: '700', marginBottom: 10 } });