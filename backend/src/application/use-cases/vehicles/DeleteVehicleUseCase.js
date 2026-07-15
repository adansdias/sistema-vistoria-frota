export class DeleteVehicleUseCase {
  constructor({ vehicleRepository }) {
    this.vehicleRepository = vehicleRepository;
  }

  async execute(id) {
    if (!id) {
      throw new Error('Vehicle id is required.');
    }

    await this.vehicleRepository.delete(id);
  }
}
