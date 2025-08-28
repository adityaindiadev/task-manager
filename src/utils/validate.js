export const required = (val, field = 'Field') => {
if (!val || !val.trim()) return `${field} is required`;
return '';
};


export const email = (val) => {
if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Invalid email';
return '';
};


export const minLen = (val, n, field = 'Field') => {
if (!val || val.length < n) return `${field} must be at least ${n} chars`;
return '';
};