import axios from 'axios';

const httpClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

let refreshPromise = null;

httpClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;

        if (!originalRequest || status !== 401) {
            return Promise.reject(error);
        }

        const url = originalRequest.url ?? '';
        const isAuthRoute = 
            url.includes('auth/login') ||
            url.includes('auth/register') ||
            url.includes('auth/refresh');

            if (isAuthRoute || originalRequest._retry) {
                return Promise.reject(error);
            }
            
            originalRequest._retry = true;

        try {
            
            if (!refreshPromise) {
                refreshPromise = httpClient
                    .post('/auth/refresh')
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            await refreshPromise;
            return httpClient(originalRequest);

        } catch (refreshError) {
            return Promise.reject(refreshError);
        }
        
    }
)

export default httpClient;