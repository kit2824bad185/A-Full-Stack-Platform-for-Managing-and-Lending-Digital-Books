import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data),
    changePassword: (data) => api.put('/auth/password', data),
};

// Books API
export const booksAPI = {
    getAll: (params) => api.get('/books', { params }),
    getOne: (id) => api.get(`/books/${id}`),
    getMyBooks: () => api.get('/books/user/my-books'),
    create: (data) => api.post('/books', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    update: (id, data) => api.put(`/books/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    delete: (id) => api.delete(`/books/${id}`),
};

// Lending API
export const lendingAPI = {
    borrow: (bookId, days) => api.post(`/lending/borrow/${bookId}`, { days }),
    return: (transactionId) => api.post(`/lending/return/${transactionId}`),
    getMyBorrowed: (status) => api.get('/lending/my-borrowed', { params: { status } }),
    getMyLent: (status) => api.get('/lending/my-lent', { params: { status } }),
    getStats: () => api.get('/lending/stats'),
    getAllTransactions: (params) => api.get('/lending/transactions', { params }),
};

// Users API (Admin)
export const usersAPI = {
    getAll: (params) => api.get('/users', { params }),
    getOne: (id) => api.get(`/users/${id}`),
    update: (id, data) => api.put(`/users/${id}`, data),
    delete: (id) => api.delete(`/users/${id}`),
    getDashboardStats: () => api.get('/users/stats/dashboard'),
};

// Activity API
export const activityAPI = {
    getMy: (params) => api.get('/activity', { params }),
    getAll: (params) => api.get('/activity/all', { params }),
};

export default api;
