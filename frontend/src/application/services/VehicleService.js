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

  async update(id, data) {
    const response = await api.put(`/vehicles/${id}`, data);
    return response.data;
  },

  async delete(id) {
    await api.delete(`/vehicles/${id}`);
  },
};
