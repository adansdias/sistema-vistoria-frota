import { container } from '../../../infrastructure/container.js';

export class VehicleController {
  async index(_request, response) {
    const vehicles = await container.listVehiclesUseCase.execute();
    return response.json(vehicles);
  }

  async store(request, response) {
    try {
      const vehicle = await container.createVehicleUseCase.execute(request.body);
      return response.status(201).json(vehicle);
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }
}
