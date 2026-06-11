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

  async update(request, response) {
    try {
      const vehicle = await container.updateVehicleUseCase.execute(
        Number(request.params.id),
        request.body,
      );
      return response.json(vehicle);
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }

  async delete(request, response) {
    try {
      await container.deleteVehicleUseCase.execute(Number(request.params.id));
      return response.status(204).send();
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }
}
