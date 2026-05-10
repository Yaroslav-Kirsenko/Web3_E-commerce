import axios from 'axios';

// Створюємо базовий клієнт
const api = axios.create({
    // УВАГА: Тут має бути порт твого Gateway-Service (зазвичай 8080)
    baseURL: 'http://localhost:8080',
});

// Автоматично додаємо JWT токен до кожного запиту (якщо він є)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;