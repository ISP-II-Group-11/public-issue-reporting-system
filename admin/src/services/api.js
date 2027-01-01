import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add the admin token to every request, if the admin is logged in
api.interceptors.request.use((config) => {
    const token =
        localStorage.getItem("adminToken") ||
        sessionStorage.getItem("adminToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;