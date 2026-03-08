import React, { createContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../utils/api';

// Create the Context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Will hold decoded token info
    const [token, setToken] = useState(null);
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true); // For initial check

    // Initial load: check for token in localStorage and validate
    useEffect(() => {
        const initializeAuth = () => {
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                try {
                    const decoded = jwtDecode(storedToken);
                    const currentTime = Date.now() / 1000;

                    if (decoded.exp < currentTime) {
                        // Token expired
                        logout();
                    } else {
                        // Token valid
                        setToken(storedToken);
                        setUser(decoded);
                        setRole(decoded.role || 'user');
                    }
                } catch (error) {
                    console.error('Invalid token found in storage.');
                    logout();
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await api.post('/auth/login', { email, password });

            const newToken = res.data.token;
            localStorage.setItem('token', newToken);
            setToken(newToken);

            const decoded = jwtDecode(newToken);
            setUser(decoded);
            setRole(decoded.role || 'user');

            return { success: true, message: res.data.message };
        } catch (error) {
            // Axios error from interceptor mock will arrive here
            return {
                success: false,
                message: error?.response?.data?.message || 'Login failed'
            };
        }
    };

    const register = async (name, email, password) => {
        try {
            const res = await api.post('/auth/register', { name, email, password });

            const newToken = res.data.token;
            localStorage.setItem('token', newToken);
            setToken(newToken);

            const decoded = jwtDecode(newToken);
            setUser(decoded);
            setRole(decoded.role || 'user');

            return { success: true, message: res.data.message };
        } catch (error) {
            return {
                success: false,
                message: error?.response?.data?.message || 'Registration failed'
            };
        }
    };

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setRole(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, role, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
