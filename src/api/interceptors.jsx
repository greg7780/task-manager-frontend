import api from "./axios";

export const setupInterceptors = (handleRefresh, handleLogout) => {
    api.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;
                try {
                    await handleRefresh();
                    return api(originalRequest);
                } catch {
                    handleLogout();
                }
            }

            return Promise.reject(error);
        }
    );
};