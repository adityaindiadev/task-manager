

import { loadJSON, saveJSON } from '../utils/persist';

const LATENCY = 350; // ms, simulated network delay
const USERS_KEY = 'FAKEAPI_USERS_V1';
const TASKS_KEY = 'FAKEAPI_TASKS_V1';

let users = [
    { id: 1, email: 'test@example.com', name: 'John Doe', password: '123456' },
];

let tasks = [
    {
        id: 1,
        title: 'Finish React Native project',
        description: 'Complete assessment features and polish UI',
        category: 'Work',
        priority: 'High',
        completed: false,
        image: null,
        createdAt: Date.now() - 86400000,
    },
    {
        id: 2,
        title: 'Buy groceries',
        description: '',
        category: 'Shopping',
        priority: 'Medium',
        completed: true,
        image: null,
        createdAt: Date.now() - 2 * 86400000,
    },
];

async function hydrate() {
    try {
        const u = await loadJSON(USERS_KEY, null);
        const t = await loadJSON(TASKS_KEY, null);
        if (Array.isArray(u)) users = u;
        if (Array.isArray(t)) tasks = t;
    } catch (err) {
        console.warn('fakeApi hydrate error', err.message || err);
    }
}

function persist() {
    try {
        saveJSON(USERS_KEY, users);
        saveJSON(TASKS_KEY, tasks);
    } catch (err) {
        console.warn('fakeApi persist error', err.message || err);
    }
}

hydrate().catch(() => { });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const fakeApi = {
    async login(email, password) {
        await wait(LATENCY);
        const found = users.find((u) => u.email === email && u.password === password);
        if (!found) throw new Error('Invalid credentials');
        const { password: _pw, ...user } = found;
        return user;
    },

    async signup(name, email, password) {
        await wait(LATENCY);
        if (users.some((u) => u.email === email)) throw new Error('Email already registered');
        const user = { id: Date.now(), name, email, password };
        users.push(user);
        persist();
        const { password: _pw, ...u } = user;
        return u;
    },

    async getTasks() {
        await wait(LATENCY);
        return tasks.slice().sort((a, b) => b.createdAt - a.createdAt);
    },

    async addTask(data) {
        await wait(LATENCY);
        if (!data || !data.title || !data.title.trim()) throw new Error('Title is required');
        const task = {
            id: Date.now(),
            title: data.title,
            description: data.description || '',
            category: data.category || 'Personal',
            priority: data.priority || 'Low',
            completed: !!data.completed,
            image: data.image ?? null,
            createdAt: Date.now(),
        };
        tasks.push(task);
        persist();
        return task;
    },

    async updateTask(id, patch) {
        await wait(LATENCY);
        const idx = tasks.findIndex((t) => t.id === id);
        if (idx === -1) throw new Error('Task not found');
        const merged = {
            ...tasks[idx],
            ...patch,
            id: tasks[idx].id,
            createdAt: tasks[idx].createdAt,
        };
        tasks[idx] = merged;
        persist();
        return tasks[idx];
    },

    async deleteTask(id) {
        await wait(LATENCY);
        const before = tasks.length;
        tasks = tasks.filter((t) => t.id !== id);
        if (tasks.length === before) throw new Error('Task not found');
        persist();
        return;
    },

    async getCategories() {
        await wait(LATENCY);
        const set = new Set(tasks.map((t) => t.category || 'Uncategorized'));
        return Array.from(set);
    },

    async resetAll() {
        await wait(150);
        users = [{ id: 1, email: 'test@example.com', name: 'John Doe', password: '123456' }];
        tasks = [];
        persist();
        return;
    },
};
