'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { setAuthToken, removeAuthToken, getAuthToken, User, AuthResponse } from '@/lib/auth';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    register: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Check if user is logged in on mount
        const checkAuth = () => {
            getAuthToken(); // Check if token exists
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (username: string, password: string) => {
        try {
            const response = await api.post<AuthResponse>('/auth/login', { username, password });
            const { token, user } = response.data;

            setAuthToken(token);
            setUser(user);
            router.push('/products');
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Login failed';
            const apiError = error as { response?: { data?: { message?: string } } };
            throw new Error(apiError.response?.data?.message || message);
        }
    };

    const register = async (username: string, password: string) => {
        try {
            const response = await api.post<AuthResponse>('/auth/register', { username, password });
            const { token, user } = response.data;

            setAuthToken(token);
            setUser(user);
            router.push('/products');
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Registration failed';
            const apiError = error as { response?: { data?: { message?: string } } };
            throw new Error(apiError.response?.data?.message || message);
        }
    };

    const logout = () => {
        removeAuthToken();
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
