export class UpdateVehicleUseCase {
  constructor({ vehicleRepository }) {
    this.vehicleRepository = vehicleRepository;
  }

  async execute(id, data) {
    if (!id) {
      throw new Error('Vehicle id is required.');
    }

    if (!data.plate || !data.brand || !data.model) {
      throw new Error('Plate, brand and model are required.');
    }

    return this.vehicleRepository.update(id, data);
  }
}
