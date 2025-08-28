import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fakeApi } from '../api/fakeApi';


const AuthContext = createContext();
const KEY = 'AUTH_USER_V1';


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);


useEffect(() => {
(async () => {
const raw = await AsyncStorage.getItem(KEY);
if (raw) setUser(JSON.parse(raw));
setLoading(false);
})();
}, []);


const login = async (email, password) => {
const u = await fakeApi.login(email, password);
setUser(u);
await AsyncStorage.setItem(KEY, JSON.stringify(u));
};


const signup = async (name, email, password) => {
const u = await fakeApi.signup(name, email, password);
setUser(u);
await AsyncStorage.setItem(KEY, JSON.stringify(u));
};


const logout = async () => {
setUser(null);
await AsyncStorage.removeItem(KEY);
};


const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading]);
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


export const useAuth = () => {
const ctx = useContext(AuthContext);
if (!ctx) throw new Error('useAuth must be used within AuthProvider');
return ctx;
};