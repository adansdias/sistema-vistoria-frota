import { api } from '@/infrastructure/http/api';

export const VehicleService = {
  async list() {
    const response = await api.get('/vehicles');
    return response.data;
  },

  async create(data) {
    const response = await api.post('/vehicles', data);
    return response.data;
  },
};
