import { api } from '@/infrastructure/http/api';

export const VehicleService = {
  async list() {
    const response = await api.get('/vehicles');
    return response.data;
  },
};
