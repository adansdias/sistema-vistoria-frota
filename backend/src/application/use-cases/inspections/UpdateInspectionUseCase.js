export class UpdateInspectionUseCase {
  constructor({ inspectionRepository }) {
    this.inspectionRepository = inspectionRepository;
  }

  async execute(id, data) {
    if (!id) {
      throw new Error('Inspection id is required.');
    }

    if (!data.vehicleId || !data.result) {
      throw new Error('Vehicle and result are required.');
    }

    return this.inspectionRepository.update(id, data);
  }
}
