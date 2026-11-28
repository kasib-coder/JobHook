import { navigateToLogin } from "@/Services/AuthService";
import axios, { type InternalAxiosRequestConfig } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const axiosInstance = axios.create({
    baseURL: API_BASE_URL
});

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;

        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

export const SetupResponseInterceptor = (navigate: any) => {

    axiosInstance.interceptors.response.use(
        (response) => {
            return response;
        },

        (error) => {

            if (error.response?.status === 401) {
                if (window.location.pathname !== "/signup" && window.location.pathname !== "/login") {
                    navigateToLogin(navigate);
                }
            }
            return Promise.reject(error);
        }
    )
}

export default axiosInstance;