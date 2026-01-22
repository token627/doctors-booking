'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { message } from 'antd';

export interface Patient {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    gender: string;
    dob: string; // YYYY-MM-DD
    isSelf: boolean;
}

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    patients: Patient[];
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string) => Promise<void>;
    register: (name: string, email: string, phone: string) => Promise<void>;
    logout: () => void;
    addPatient: (patient: Omit<Patient, 'id'>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            } catch (e) {
                console.error("Failed to parse user from local storage", e);
            }
        }
        setLoading(false);
    }, []);

    const login = async (email: string) => {
        setLoading(true);
        // Mock API call
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                // Simple mock: if user "exists" in our fake DB (localStorage for now or just success)
                // For this demo, we'll just simulate a successful login with a mock user matching the email
                // In a real app, we'd verify password.

                // Mocking a user for demo purposes if not strictly "found"
                const mockUser: User = {
                    id: 'user-123',
                    name: 'John Doe',
                    email: email,
                    patients: [
                        { id: 'p-1', name: 'John Doe', gender: 'Male', dob: '1990-01-01', isSelf: true }
                    ]
                };

                setUser(mockUser);
                localStorage.setItem('user', JSON.stringify(mockUser));
                message.success('Logged in successfully');
                setLoading(false);
                resolve();
            }, 1000);
        });
    };

    const register = async (name: string, email: string, phone: string) => {
        setLoading(true);
        // Mock API call
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                const newUser: User = {
                    id: `user-${Date.now()}`,
                    name,
                    email,
                    phone,
                    patients: [
                        { id: `p-${Date.now()}`, name: name, gender: '', dob: '', isSelf: true, email, phone }
                    ]
                };
                setUser(newUser);
                localStorage.setItem('user', JSON.stringify(newUser));
                message.success('Registered successfully');
                setLoading(false);
                resolve();
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        message.success('Logged out');
    };

    const addPatient = async (patientData: Omit<Patient, 'id'>) => {
        if (!user) return;
        const newPatient = { ...patientData, id: `p-${Date.now()}` };
        const updatedUser = { ...user, patients: [...user.patients, newPatient] };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        message.success('Patient added');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, addPatient }}>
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
