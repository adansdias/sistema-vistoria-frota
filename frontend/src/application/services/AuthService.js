import { api } from '@/infrastructure/http/api';
import { tokenStorage } from '@/infrastructure/storage/tokenStorage';

export const AuthService = {
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    tokenStorage.set(response.data.token);
    return response.data.user;
  },

  async me() {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout() {
    tokenStorage.remove();
  },
};
