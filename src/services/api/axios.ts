import axios from 'axios';
import { supabase } from "../supabase/supabase";

const supabaseApi = axios.create({
    baseURL: process.env.EXPO_PUBLIC_SUPABASE_URL,
});

// Request interceptor
supabaseApi.interceptors.request.use(
    // Attaches Supabase auth headers to outgoing API requests when a session exists.
    async (config) => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            
            if (session) {
                config.headers['Authorization'] = `Bearer ${session.access_token}`;
                config.headers['apikey'] = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
            }
            
            return config;
        } catch (error) {
            return config;
        }
    },
    // Propagates request setup errors to the caller.
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
supabaseApi.interceptors.response.use(
    // Returns successful responses unchanged.
    (response) => response,
    // Refreshes expired tokens once and retries the failed request.
    async (error) => {
        const originalRequest = error.config;

        // If the error is due to an invalid/expired token
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Refresh the session
                const { data: { session }, error: refreshError } = await supabase.auth.refreshSession();
                
                if (refreshError || !session) {
                    throw refreshError || new Error('Session refresh failed');
                }

                // Update the original request with new token
                originalRequest.headers['Authorization'] = `Bearer ${session.access_token}`;
                
                // Retry the original request
                return supabaseApi(originalRequest);
            } catch (refreshError) {
                console.error('Token refresh failed:', refreshError);
                // Handle refresh failure (e.g., redirect to login)
                throw refreshError;
            }
        }

        return Promise.reject(error);
    }
);

export default supabaseApi;