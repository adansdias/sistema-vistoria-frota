export class ListVehiclesUseCase {
  constructor({ vehicleRepository }) {
    this.vehicleRepository = vehicleRepository;
  }

  async execute() {
    return this.vehicleRepository.findAll();
  }
}
