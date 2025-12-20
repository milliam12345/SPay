import api from './api';

export interface User {
    id: string;
    names: string;
    email: string;
    role: string;
    phoneNumber?: string;
    active: boolean;
}

export interface LoginOtpResponse {
    email: string;
    message: string;
}

export interface LoginResponse {
    token: string;
    id: string;
    email: string;
    role: string;
    names: string;
    phoneNumber?: string;
    message: string;
}

const authService = {
    login: async (email: string, password: string): Promise<LoginOtpResponse> => {
        const response = await api.post<LoginOtpResponse>( '/auth/login', { email, password });
        return response.data;
    },

    verifyResetOtp: async ( email: string, otp: string ): Promise<LoginResponse> => {
        const response = await api.post<LoginResponse>( '/auth/verify-resetPassword', { email, otp } );
        return response.data;
    },

    verifyLoginOtp: async ( email: string, otp: string ): Promise<LoginResponse> => {
        const response = await api.post<LoginResponse>( '/auth/verify-login', { email, otp });

        localStorage.setItem('token', response.data.token);

        const user: User = {
            id: response.data.id,
            names: response.data.names,
            email: response.data.email,
            role: response.data.role,
            phoneNumber: response.data.phoneNumber,
            active: true
        };

        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('userId', user.id);
        localStorage.setItem('userRole', user.role);

        return response.data;
    },

    forgotPassword: async (email: string): Promise<any> => {
        const response = await api.post(  '/auth/forgot-password',  { email } );
        return response.data;
    },

    resetPassword: async ( email: string, newPassword: string ): Promise<any> => {

        const response = await api.post( '/auth/reset-password',  { email,  password: newPassword }  );
        return response.data;
    },

    logout: async (): Promise<void> => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        }
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('userId');
        localStorage.removeItem('userRole');
    },

    getCurrentUser: (): User | null => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    getToken: (): string | null => {
        return localStorage.getItem('token');
    },

    isAuthenticated: (): boolean => {
        return !!localStorage.getItem('token');
    },

    isAdmin: (): boolean => {
        return localStorage.getItem('userRole') === 'Admin';
    }
};

export default authService;
