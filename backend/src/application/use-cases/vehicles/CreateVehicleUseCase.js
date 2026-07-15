export class CreateVehicleUseCase {
  constructor({ vehicleRepository }) {
    this.vehicleRepository = vehicleRepository;
  }

  async execute(data) {
    if (!data.plate || !data.brand || !data.model) {
      throw new Error('Plate, brand and model are required.');
    }

    return this.vehicleRepository.create(data);
  }
}
