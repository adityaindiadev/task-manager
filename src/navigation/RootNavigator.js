import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';
import EditTaskScreen from '../screens/EditTaskScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useAuth } from '../store/AuthContext';


const Stack = createNativeStackNavigator();


export default function RootNavigator() {
const { user, loading } = useAuth();


if (loading) return null; 


return (
<NavigationContainer theme={DefaultTheme}>
<Stack.Navigator>
{user ? (
<>
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ title: 'Task' }} />
<Stack.Screen name="EditTask" component={EditTaskScreen} options={{ title: 'Add / Edit Task' }} />
<Stack.Screen name="Categories" component={CategoriesScreen} />
<Stack.Screen name="Settings" component={SettingsScreen} />
</>
) : (
<>
<Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
<Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Create Account' }} />
</>
)}
</Stack.Navigator>
</NavigationContainer>
);
}