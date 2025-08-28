import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/store/AuthContext';
import { TaskProvider } from './src/store/TaskContext';


export default function Main() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <TaskProvider>
                    <RootNavigator />
                </TaskProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}