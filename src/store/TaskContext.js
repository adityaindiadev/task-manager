import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { fakeApi } from '../api/fakeApi';


const initialState = { items: [], loading: false, filter: {} };


function reducer(state, action) {
    switch (action.type) {
        case 'SET_TASKS':
            return { ...state, items: action.payload };
        case 'SET_LOADING':
            return { ...state, loading: action.payload };
        case 'SET_FILTER':
            return { ...state, filter: { ...state.filter, ...action.payload } };
        default:
            return state;
    }
}


const TaskContext = createContext();


export const TaskProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);


    const refresh = async () => {
        dispatch({ type: 'SET_LOADING', payload: true });
        const items = await fakeApi.getTasks();
        dispatch({ type: 'SET_TASKS', payload: items });
        dispatch({ type: 'SET_LOADING', payload: false });
    };


    useEffect(() => { (async () => { await refresh(); })(); }, []);


    const add = async (t) => { await fakeApi.addTask(t); await refresh(); };
    const update = async (id, patch) => { await fakeApi.updateTask(id, patch); await refresh(); };
    const remove = async (id) => { await fakeApi.deleteTask(id); await refresh(); };


    const value = useMemo(() => ({ ...state, refresh, add, update, remove }), [state]);
    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};


export const useTasks = () => {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error('useTasks must be used within TaskProvider');
    return ctx;
};