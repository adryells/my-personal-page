import axios from 'axios';
import api from './api';

export async function login(email: string, password: string): Promise<void> {
  try {
    const response = await api.post<string>('user/login', { email, password });
    const token: string = response.data;
    sessionStorage.setItem('token', token);
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const msg = typeof error.response?.data === 'string' ? error.response.data : 'Login failed';
      throw new Error(msg);
    }
    throw new Error('Login failed');
  }
}
