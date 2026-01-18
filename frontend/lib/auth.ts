import Cookies from 'js-cookie';

export interface User {
    id: string;
    username: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    token: string;
    user: User;
}

export const setAuthToken = (token: string) => {
    Cookies.set('token', token, { expires: 7, secure: process.env.NODE_ENV === 'production' });
};

export const getAuthToken = (): string | undefined => {
    return Cookies.get('token');
};

export const removeAuthToken = () => {
    Cookies.remove('token');
};

export const isAuthenticated = (): boolean => {
    return !!getAuthToken();
};
