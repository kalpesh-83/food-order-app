import api from './api';
import Cookies from 'js-cookie';
import { User, Token } from '@/types';

export const login = async (email: string, password: string): Promise<Token> => {
  const response = await api.post<Token>('/auth/login', { email, password });
  if (response.data.access_token) {
    Cookies.set('auth_token', response.data.access_token, { expires: 7 });
  }
  return response.data;
};

export const register = async (email: string, password: string, role?: string): Promise<User> => {
  const endpoint = role === 'hotel_owner' ? '/auth/hotel-owner/register' : '/auth/register';
  const response = await api.post<User>(endpoint, { email, password, role: role || 'customer' });
  return response.data;
};

export const logout = (): void => {
  Cookies.remove('auth_token');
  if (typeof window !== 'undefined') {
    window.location.href = '/customer';
  }
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<User>('/auth/me');
  return response.data;
};

export const isAuthenticated = (): boolean => {
  return !!Cookies.get('auth_token');
};

