import { api } from '@/infrastructure/http/api';

export const InspectionService = {
  async list() {
    const response = await api.get('/inspections');
    return response.data;
  },

  async create(data) {
    const response = await api.post('/inspections', data);
    return response.data;
  },

  async update(id, data) {
    const response = await api.put(`/inspections/${id}`, data);
    return response.data;
  },

  async delete(id) {
    await api.delete(`/inspections/${id}`);
  },
};
